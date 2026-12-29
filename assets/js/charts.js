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
// palette, so author-specified colors always win. `config` is the pristine
// parsed payload: theme colors are derived from it, never from the chart state
// a previous pass already colored.
const chart_applyTheme = (chart, config, theme) => {
  const { options } = chart;

  options.color = theme.textColor;
  if (isSet(options.plugins?.legend?.labels)) {
    options.plugins.legend.labels.color = theme.textColor;
  }
  for (const scale of Object.values(options.scales ?? {})) {
    scale.ticks = { ...scale.ticks, color: theme.textColor };
    scale.grid = { ...scale.grid, color: theme.gridColor };
    scale.title = { ...scale.title, color: theme.textColor };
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
    }
  });
};

const charts = [];

const chart_initializeAndRun = () => {
  if (!window.Chart) {
    return;
  }
  const theme = chart_resolveThemeVariables();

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
      chart = new window.Chart(canvas, structuredClone(config));
      chart_applyTheme(chart, config, theme);
      chart.update();
    } catch (error) {
      // Covers JSON syntax *and* configs Chart.js rejects (unknown type,
      // missing data). Isolating the throw here keeps one bad chart from
      // aborting the ones after it.
      console.error(`Chart.js: invalid config in #${canvas.id}`, error);
      return;
    }

    canvas.dataset.chartInitialized = "true";
    charts.push({ chart, config });
  });
};

// assets/js/dark-mode.js dispatches this after swapping the data-theme
// attribute, so the freshly resolved CSS variables are the new palette.
document.addEventListener("themechange", () => {
  const theme = chart_resolveThemeVariables();
  charts.forEach(({ chart, config }) => {
    chart_applyTheme(chart, config, theme);
    chart.update();
  });
});

chart_initializeAndRun();
window.initializeAndRunCharts = chart_initializeAndRun;
