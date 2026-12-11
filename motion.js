/* Subtle scroll animations: things fade and rise in as they come into view. */
(() => {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement;
  root.classList.add("motion");
  const groups = [".sec-h", ".pagehead > *", ".card", ".q", ".tl", ".about .inner > div:not(.about-apps)", ".xp > div",
    ".about-apps .mini", ".apps span", ".skills span", ".contact h2", ".contact .big", ".links", ".enq"];
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  groups.forEach((sel) => {
    const els = [...document.querySelectorAll(sel)];
    els.forEach((el, i) => {
      // stagger siblings in the same parent a little
      const idx = [...el.parentElement.children].filter((c) => c.matches(sel)).indexOf(el);
      el.style.setProperty("--d", Math.min(idx, 8) * 60 + "ms");
      el.classList.add("rv");
      io.observe(el);
    });
  });
  // gentle parallax on the floating circles
  const dots = [...document.querySelectorAll(".sweet")];
  let tick = false;
  addEventListener("scroll", () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      dots.forEach((d, i) => { d.style.translate = `0 ${(y * (0.06 + i * 0.03)).toFixed(1)}px`; });
      tick = false;
    });
  }, { passive: true });
})();
