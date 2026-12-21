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

/* Leaving for Off the Clock: the laptop logo closes, turns into the skateboard and skates off, then the page changes */
(() => {
  const name = document.querySelector(".bar .name"), tpl = document.getElementById("deckTpl"), peek = name && name.querySelector(".peek-logo");
  if (!tpl || !peek || !peek.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let leaving = false, timer = 0, anims = [], deck = null;
  const D = 1200;
  addEventListener("pageshow", (e) => { // back button: put the laptop back
    if (!e.persisted) return;
    clearTimeout(timer); anims.forEach((a) => a.cancel()); anims = []; if (deck) deck.remove(); leaving = false;
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href="offclock.html"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (leaving) return; // a second click goes straight there
    e.preventDefault(); leaving = true;
    const play = (el, frames) => anims.push(el.animate(frames, { duration: D, fill: "both" }));
    const part = (c) => peek.querySelector(c);
    play(part(".p-hands"), [{ opacity: 1 }, { opacity: 0, offset: 0.08 }, { opacity: 0 }]);
    play(part(".p-head"), [{ transform: "none", opacity: 1 }, { transform: "translateY(62px) scale(.6)", opacity: 1, offset: 0.16 }, { transform: "translateY(62px) scale(.6)", opacity: 0, offset: 0.17 }, { transform: "translateY(62px) scale(.6)", opacity: 0 }]);
    play(part(".p-lid"), [{ transform: "scaleY(1)" }, { transform: "scaleY(1)", offset: 0.17, easing: "ease-in" }, { transform: "scaleY(0)", offset: 0.36 }, { transform: "scaleY(0)" }]);
    play(peek.querySelector("span"), [{ opacity: 1 }, { opacity: 1, offset: 0.17 }, { opacity: 0, offset: 0.34 }, { opacity: 0 }]);
    play(peek, [{ opacity: 1 }, { opacity: 1, offset: 0.4 }, { opacity: 0, offset: 0.46 }, { opacity: 0 }]);
    deck = tpl.content.firstElementChild.cloneNode(true);
    name.append(deck);
    const away = innerWidth - deck.getBoundingClientRect().left + 40;
    play(deck, [
      { transform: "scale(.3,.12)", opacity: 0 },
      { transform: "scale(.3,.12)", opacity: 0, offset: 0.38, easing: "ease-out" },
      { transform: "translateY(-5px) scale(1.04)", opacity: 1, offset: 0.52, easing: "ease-in-out" },
      { transform: "translateX(-10px)", opacity: 1, offset: 0.64, easing: "cubic-bezier(.5,0,.9,.6)" },
      { transform: `translateX(${away}px)`, opacity: 1 },
    ]);
    timer = setTimeout(() => {
      try { sessionStorage.setItem("skated", "1"); } catch (err) {} // Off the Clock then skips its own skate-off
      location.href = a.href;
    }, D);
  });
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
