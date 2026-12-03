const grano = document.querySelector<HTMLElement>(".portada-grano");
if (!grano) {
  /* no-op */
} else if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  /* grain stays; fade is motion */
} else if (CSS.supports("animation-timeline", "scroll()")) {
  /* CSS scroll timeline drives opacity */
} else {
  const paint = () => {
    const range = Math.max(160, window.innerHeight * 0.4);
    grano.style.opacity = String(Math.max(0, 0.45 * (1 - window.scrollY / range)));
  };
  paint();
  window.addEventListener("scroll", paint, { passive: true });
}
