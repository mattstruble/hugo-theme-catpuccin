// Sidenote popovers: anchor the card at its marker, clamped to the content
// column, on hover/keyboard focus. Pure CSS cannot know the marker's
// x-position (column-centering is the no-JS fallback in 40-post.css; CSS
// anchor positioning is not cross-browser yet). In margin mode (--huge) the
// note is statically placed by CSS and positioning is skipped.
const column = document.querySelector(".post-content");
if (column) {
  const marginMode = window.matchMedia("(min-width: 1600px)");
  const open = (marker) => {
    if (marginMode.matches) {
      return;
    }
    const card = marker.querySelector(".sidenote");
    if (!card) {
      return;
    }
    // CSS `left` on the absolutely-positioned card is measured from the
    // containing block's edge (.post-content), and the CSS translateX(-50%)
    // then centers the box on that point — so work in containing-block
    // coordinates throughout: visual center = c.left + leftValue.
    const m = marker.getBoundingClientRect();
    const c = column.getBoundingClientRect();
    const half = card.offsetWidth / 2;
    const want = m.left + m.width / 2 - c.left;
    const lo = half + 8;
    const hi = c.width - half - 8;
    // Card wider than the column (tiny viewports): centering is the only
    // sane placement; Math.min(Math.max(want, lo), hi) with lo > hi would
    // otherwise pin the card hard against one edge.
    const center = lo > hi ? c.width / 2 : Math.min(Math.max(want, lo), hi);
    card.style.left = `${Math.round(center)}px`;
  };
  const close = (marker) => {
    const card = marker.querySelector(".sidenote");
    if (card) {
      card.style.left = "";
    }
  };
  document.querySelectorAll(".sidenote-marker").forEach((marker) => {
    marker.addEventListener("mouseenter", () => open(marker));
    marker.addEventListener("focusin", () => open(marker));
    marker.addEventListener("mouseleave", () => close(marker));
    marker.addEventListener("focusout", () => close(marker));
  });
}
