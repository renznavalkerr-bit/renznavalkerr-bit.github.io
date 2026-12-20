/* Subtle scroll animations: things fade and rise in as they come into view. */
(() => {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement;
  root.classList.add("motion");
  const groups = [".sec-h", ".pagehead > *", ".feat", ".kinds a", ".q", ".tl", ".about .inner > div:not(.about-apps)", ".xp > div",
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

/* Logo skate-in: on the homepage the deck rolls in from the left to the middle,
   does an ollie, then rolls back to its spot in the top bar. */
(() => {
  const deck = document.querySelector(".bar .deck");
  if (!deck || !deck.animate || !document.getElementById("featured")) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const run = () => {
    const r = deck.getBoundingClientRect();
    const start = -(r.right + 40);
    const mid = innerWidth / 2 - (r.left + r.width / 2);
    deck.style.position = "relative";
    deck.style.zIndex = "5";
    deck.animate([
      { transform: `translateX(${start}px)`, easing: "cubic-bezier(.2,.7,.3,1)" },
      { transform: `translateX(${mid}px) rotate(0deg)`, offset: 0.38, easing: "ease-out" },
      { transform: `translateX(${mid}px) translateY(-7px) rotate(-12deg)`, offset: 0.5, easing: "ease-in" },
      { transform: `translateX(${mid}px) translateY(0) rotate(0deg)`, offset: 0.6 },
      { transform: `translateX(${mid}px) translateY(0) rotate(0deg)`, offset: 0.66, easing: "cubic-bezier(.5,0,.3,1)" },
      { transform: "translateX(0) rotate(0deg)" }
    ], { duration: 2600, fill: "backwards" });
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run); else run();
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

/* Work page: the deck skates off to the right ("work mode"), then Peek pops in. */
(() => {
  const name = document.querySelector(".bar .name.wm");
  if (!name) return;
  const deck = name.querySelector(".deck"), peek = name.querySelector(".peek-logo");
  if (!deck || !peek || !deck.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Coming from Off the Clock (the 8-ball already crashed the party): skip the deck, Peek is already there
  try { if (document.referrer && /\/offclock\.html$/.test(new URL(document.referrer).pathname)) return; } catch (e) {}
  const run = () => {
    name.classList.add("go");
    const r = deck.getBoundingClientRect();
    const away = innerWidth - r.left + 40;
    peek.animate([{ opacity: 0, transform: "scale(.6)" }, { opacity: 0, transform: "scale(.6)", offset: 0.55 },
      { opacity: 1, transform: "scale(1.08)", offset: 0.85 }, { opacity: 1, transform: "scale(1)" }],
      { duration: 1700, easing: "ease-out" });
    const a = deck.animate([
      { transform: "translateX(0) rotate(0deg)" },
      { transform: "translateX(-14px) rotate(0deg)", offset: 0.15, easing: "ease-in-out" },
      { transform: "translateX(30px) translateY(-6px) rotate(-10deg)", offset: 0.32, easing: "ease-in" },
      { transform: `translateX(${away}px) rotate(0deg)` }
    ], { duration: 1300, easing: "linear" });
    a.onfinish = () => name.classList.remove("go");
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run); else run();
})();

// Vercel Web Analytics: only Vercel serves /_vercel/insights, so skip GitHub Pages and local previews.
if (!/github\.io$|^localhost$|^127\./.test(location.hostname)) {
  const s = document.createElement("script");
  s.defer = true;
  s.src = "/_vercel/insights/script.js";
  document.head.appendChild(s);
}
