// Scroll affordance: toggles can-scroll-left/right on horizontal scrollers
// (pre blocks, table wrappers) so the CSS edge shadows only show while
// content remains in that direction. No-JS just means no indicator.
//
// Mermaid sources are excluded on purpose: the raw <pre class="mermaid">
// text can overflow before mermaid.run() swaps in an SVG that never
// overflows (max-width: 100%), so measuring it only produces ghost shadows.
//
// Assumes LTR scrollLeft semantics; the theme has no RTL support, and RTL
// engines report negative scrollLeft, which would invert both indicators.
const scrollerSelector = "pre:not(.mermaid), .table-wrapper";
const scrollers = document.querySelectorAll(scrollerSelector);

const updateScroller = (el) => {
  const max = el.scrollWidth - el.clientWidth;
  el.classList.toggle("can-scroll-left", el.scrollLeft > 1);
  el.classList.toggle("can-scroll-right", el.scrollLeft < max - 1);
};

const onScroll = (event) => updateScroller(event.currentTarget);
const updateAll = () => scrollers.forEach(updateScroller);

// rAF-debounced: resize storms (mobile URL bar, window drag) shouldn't
// thrash class writes against scrollWidth reads.
let resizePending = false;
const onResize = () => {
  if (resizePending) return;
  resizePending = true;
  requestAnimationFrame(() => {
    resizePending = false;
    updateAll();
  });
};

for (const el of scrollers) {
  el.addEventListener("scroll", onScroll, { passive: true });
  // Catches scrollers that gain size later — codetabs hidden panels going
  // display:none -> visible, content injected after parse.
  new ResizeObserver(() => updateScroller(el)).observe(el);
}
window.addEventListener("resize", onResize);
// window.load does not wait for @font-face swaps; fonts.ready does.
document.fonts.ready.then(updateAll);
window.addEventListener("load", updateAll);
updateAll();
