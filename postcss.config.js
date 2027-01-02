const path = require("path");

// Hugo >=0.161 runs PostCSS under Node's permission model, which restricts
// filesystem reads to the project directory. Browserslist otherwise walks
// parent directories looking for config and browserslist-stats.json, which
// trips ERR_ACCESS_DENIED and fails the build. Keep its search inside the
// project root; the resolved targets are unchanged.
if (!process.env.BROWSERSLIST_ROOT_PATH) {
  process.env.BROWSERSLIST_ROOT_PATH = __dirname;
}

module.exports = () => ({
  plugins: [
    require("postcss-import")({
      path: [
        // Check for imports in <theme-dir>/css/assets
        // TODO use Hugo's built-in inlineImports?
        path.posix.join(__dirname, "assets", "css"),
      ],
    }),
    require("postcss-url")([
      {
        filter: "**/typeface-*/files/*",
        url: (asset) => {
          // Construct font path relative to <publish-dir>/css/bundle.css
          // Fonts must be mounted into static/ dir
          return path.posix.join("/", "fonts", path.basename(asset.pathname));
        },
      },
    ]),
    require("postcss-nesting"),
    require("postcss-custom-media"),
    ...(process.env.HUGO_ENVIRONMENT === "production"
      ? [
          require("postcss-preset-env"),
          require("cssnano"),
          require("@fullhuman/postcss-purgecss")({
            content: ["./hugo_stats.json"],
            defaultExtractor: (content) => {
              let els = JSON.parse(content).htmlElements;
              return els.tags.concat(els.classes, els.ids);
            },
            // can-scroll-* (scroll-fade.js) and header--hidden (header-hide.js)
            // are toggled at runtime, so they never appear in hugo_stats.json.
            safelist: [
              "data-theme",
              "can-scroll-left",
              "can-scroll-right",
              "header--hidden",
            ],
          }),
        ]
      : []),
  ],
});
