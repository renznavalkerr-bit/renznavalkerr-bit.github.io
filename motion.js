/* Subtle scroll animations: things fade and rise in as they come into view. */
(() => {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement;
  root.classList.add("motion");
  const groups = [".sec-h", ".pagehead > *", ".olist a", ".q", ".tl", ".about .inner > div:not(.about-apps)", ".xp > div",
    ".about-apps .mini", ".apps span", ".skills span", ".contact h2", ".links", ".enq"];
  // Browsers with scroll-driven animations reveal in CSS (styles.css, "Scroll reveals"); the observer is the fallback
  const sda = CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
  if (sda) root.classList.add("sda");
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
      if (sda) el.classList.add("in"); else io.observe(el);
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

/* Mobile menu toggle */
(() => {
  const bar = document.querySelector(".bar"), btn = document.querySelector(".menu-btn");
  if (!bar || !btn) return;
  const set = (open) => { bar.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => set(!bar.classList.contains("open")));
  document.querySelectorAll(".mnav a").forEach((a) => a.addEventListener("click", () => set(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
})();

// Vercel Web Analytics: only Vercel serves /_vercel/insights, so skip GitHub Pages and local previews.
if (!/github\.io$|^localhost$|^127\./.test(location.hostname)) {
  const s = document.createElement("script");
  s.defer = true;
  s.src = "/_vercel/insights/script.js";
  document.head.appendChild(s);
}
