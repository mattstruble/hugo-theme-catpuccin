// Scroll affordance: toggles can-scroll-left/right on horizontal scrollers
// (pre blocks, table wrappers) so the CSS edge shadows only show while
// content remains in that direction. No-JS just means no indicator.
const scrollers = document.querySelectorAll("pre, .table-wrapper");

const updateScroller = (el) => {
  const max = el.scrollWidth - el.clientWidth;
  el.classList.toggle("can-scroll-left", el.scrollLeft > 1);
  el.classList.toggle("can-scroll-right", el.scrollLeft < max - 1);
};

const onScroll = (event) => updateScroller(event.currentTarget);
const updateAll = () => scrollers.forEach(updateScroller);

for (const el of scrollers) {
  el.addEventListener("scroll", onScroll, { passive: true });
}
window.addEventListener("resize", updateAll);
// Web fonts can change text widths after first paint.
window.addEventListener("load", updateAll);
updateAll();
