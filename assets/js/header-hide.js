// Fixed header: measure its height into --header-h (the .layout grid row and
// the rail's sticky offset read it), then slide it away on scroll-down and
// back on scroll-up past a small threshold, so the nav is reachable at any
// depth without the bar squatting on the text while reading down.
const header = document.querySelector("header");
if (header) {
  const setVar = () => {
    const h = header.offsetHeight + "px";
    document.documentElement.style.setProperty("--header-h", h);
  };
  setVar();
  // Font swaps change text metrics after first paint — re-measure.
  document.fonts.ready.then(setVar);
  window.addEventListener("resize", setVar);

  const burger = document.querySelector(".menu__burger input");
  // A transform clamps the fixed mobile menu overlay to the header box, so
  // the header must be transform-free while the menu is open — including
  // while scrolling with it open (no scroll lock exists on the overlay).
  const menuOpen = () => burger && burger.checked;
  let lastY = window.scrollY;
  let up = 0;
  const show = () => {
    up = 0;
    header.classList.remove("header--hidden");
  };
  const onScroll = () => {
    const y = Math.max(window.scrollY, 0);
    const dy = y - lastY;
    lastY = y;
    if (menuOpen() || y <= header.offsetHeight) {
      show();
      return;
    }
    if (dy > 0) {
      up = 0;
      header.classList.add("header--hidden");
    } else if (dy < 0) {
      up -= dy;
      if (up > 40) {
        header.classList.remove("header--hidden");
      }
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  if (burger) {
    burger.addEventListener("change", show);
  }
  // Same for keyboard focus into the header (search, theme toggle).
  header.addEventListener("focusin", show);
}
