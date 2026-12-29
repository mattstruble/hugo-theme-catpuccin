const chart_resolveThemeVariables = () => {
  const styles = getComputedStyle(document.documentElement);
  const variable = (name, fallback) =>
    styles.getPropertyValue(name).trim() || fallback;

  return {
    textColor: variable("--fg1", "#333333"),
    gridColor: variable("--gray1", "#999999"),
    // Categorical palette for datasets that don't specify their own colors.
    palette: [
      variable("--blue", "#1e66f5"),
      variable("--red", "#bb0000"),
      variable("--green", "#40a02b"),
      variable("--yellow", "#df8e1d"),
      variable("--peach", "#fe640b"),
      variable("--teal", "#179299"),
      variable("--lavender", "#7287fd"),
      variable("--pink", "#ea76cb"),
    ],
  };
};

const isSet = (value) =>
  value !== undefined &&
  value !== null &&
  !(Array.isArray(value) && value.length === 0);

// Colors the payload doesn't set explicitly come from the active catppuccin
// palette. A color authored on a property the theme writes explicitly wins:
// dataset borderColor/backgroundColor, legend label color, and per-scale
// ticks/grid/title color. The chart-wide options.color is honored for
// chart-wide text but does not cascade into the per-property legend and scale
// overwrites. `config` is the pristine
// parsed payload: theme colors are derived from it, never from the chart state
// a previous pass already colored.
const chart_applyTheme = (chart, config, theme) => {
  const { options } = chart;
  const authoredOptions = config.options ?? {};

  // Chart-wide text color follows the theme unless the payload authored one;
  // an author-set color wins, matching the documented contract.
  if (!isSet(authoredOptions.color)) {
    options.color = theme.textColor;
  }
  // Legend text follows the theme unless the payload authored a color for it;
  // an author-set legend color wins, matching the documented contract.
  const authoredLegendLabels = authoredOptions.plugins?.legend?.labels;
  if (
    isSet(options.plugins?.legend?.labels) &&
    !isSet(authoredLegendLabels?.color)
  ) {
    options.plugins.legend.labels.color = theme.textColor;
  }
  // Scale ticks/grid/title follow the theme per-property unless the payload
  // authored a color for that scale; author-set colors win.
  for (const [id, scale] of Object.entries(options.scales ?? {})) {
    const authoredScale = authoredOptions.scales?.[id] ?? {};
    if (!isSet(authoredScale.ticks?.color)) {
      scale.ticks = { ...scale.ticks, color: theme.textColor };
    }
    if (!isSet(authoredScale.grid?.color)) {
      scale.grid = { ...scale.grid, color: theme.gridColor };
    }
    if (!isSet(authoredScale.title?.color)) {
      scale.title = { ...scale.title, color: theme.textColor };
    }
  }

  const authoredDatasets = config.data?.datasets ?? [];
  chart.data.datasets.forEach((dataset, index) => {
    const authored = authoredDatasets[index] ?? {};
    if (isSet(authored.borderColor) || isSet(authored.backgroundColor)) {
      return;
    }

    const fallback = theme.palette[index % theme.palette.length];
    dataset.borderColor = fallback;
    dataset.pointBorderColor = fallback;
    dataset.pointBackgroundColor = fallback;
    if (config.type === "line") {
      dataset.backgroundColor = "transparent";
      dataset.fill = false;
    } else if (
      config.type === "pie" ||
      config.type === "doughnut" ||
      config.type === "polarArea"
    ) {
      // Pie/doughnut/polarArea index backgroundColor per slice, so a single
      // scalar fill would paint every segment the same color. Give each data
      // point its own palette color, cycling when there are more slices than
      // palette entries.
      const points = Array.isArray(authored.data) ? authored.data : [];
      dataset.backgroundColor = Array.from(
        { length: points.length },
        (_, i) => theme.palette[i % theme.palette.length],
      );
    } else {
      // Bar (and other non-line) marks paint with backgroundColor; their
      // borderWidth defaults to 0, so borderColor alone would leave them
      // unfilled. Give them a themed fill instead of Chart.js's default.
      dataset.backgroundColor = fallback;
    }
  });
};

const charts = [];

// Re-theme and repaint one chart, isolating failures so a throw on one chart
// doesn't skip the charts after it (init path and themechange alike).
const chart_retheme = (entry) => {
  const { chart, config } = entry;
  try {
    chart_applyTheme(chart, config, chart_resolveThemeVariables());
    chart.update();
  } catch (error) {
    console.error("Chart.js: failed to retheme chart", error);
  }
};

const chart_initializeAndRun = () => {
  if (!window.Chart) {
    console.warn(
      "Chart.js: library not loaded (CDN fetch failed?); charts will not render.",
    );
    return;
  }

  document.querySelectorAll("canvas[id^='chart-']").forEach((canvas) => {
    if (canvas.dataset.chartInitialized) {
      return;
    }
    const payload = document.querySelector(
      `script[type="application/json"][data-chart-config="${canvas.id}"]`,
    );
    if (!payload) {
      return;
    }

    let config;
    let chart;
    try {
      config = JSON.parse(payload.textContent);
      // Chart.js gets a deep copy because theming writes into the chart's
      // dataset objects, and `config` must stay pristine so every later theme
      // pass can still tell author-set colors from theme-set ones.
      const cloned = structuredClone(config);
      // Chart.js 4.4.x ships a colors plugin that colorizes every dataset in
      // beforeLayout, inside the Chart constructor — before chart_applyTheme
      // runs. Disable it on the cloned config *before* construction so the
      // catppuccin palette is the only source of colors; doing it after would
      // be too late.
      cloned.options = cloned.options ?? {};
      cloned.options.plugins = cloned.options.plugins ?? {};
      cloned.options.plugins.colors = cloned.options.plugins.colors ?? {};
      cloned.options.plugins.colors.enabled = false;
      chart = new window.Chart(canvas, cloned);
    } catch (error) {
      // Covers JSON syntax *and* configs Chart.js rejects (unknown type,
      // missing data). Isolating the throw here keeps one bad chart from
      // aborting the ones after it.
      console.error(`Chart.js: invalid config in #${canvas.id}`, error);
      return;
    }

    canvas.dataset.chartInitialized = "true";
    const entry = { chart, config };
    charts.push(entry);
    chart_retheme(entry);
  });
};

// assets/js/dark-mode.js dispatches this after swapping the data-theme
// attribute, so the freshly resolved CSS variables are the new palette.
document.addEventListener("themechange", () => {
  charts.forEach((entry) => chart_retheme(entry));
});

chart_initializeAndRun();
window.initializeAndRunCharts = chart_initializeAndRun;
