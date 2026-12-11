// Off the Clock logo: the deck skates off, the RK 8-ball rolls in.
// Leaving the page: the 8-ball rolls off to the right and the page "crashes".
(() => {
  const name = document.querySelector(".bar .name.oc8");
  if (!name) return;
  const deck = name.querySelector(".deck"), ball = name.querySelector(".ball");
  if (!deck || !ball || !deck.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const run = () => {
    name.classList.add("go");
    const away = innerWidth - deck.getBoundingClientRect().left + 40;
    deck.animate([
      { transform: "translateX(0) rotate(0deg)" },
      { transform: "translateX(-14px) rotate(0deg)", offset: 0.15, easing: "ease-in-out" },
      { transform: "translateX(30px) translateY(-6px) rotate(-10deg)", offset: 0.32, easing: "ease-in" },
      { transform: `translateX(${away}px) rotate(0deg)` }
    ], { duration: 1300, easing: "linear" }).onfinish = () => name.classList.remove("go");
    ball.animate([
      { transform: "translateX(-160px) rotate(-720deg)", opacity: 0 },
      { opacity: 0, offset: 0.35 },
      { transform: "translateX(-140px) rotate(-640deg)", opacity: 1, offset: 0.4, easing: "cubic-bezier(.2,.7,.3,1)" },
      { transform: "translateX(6px) rotate(10deg)", offset: 0.82, easing: "ease-in-out" },
      { transform: "translateX(-2px) rotate(-4deg)", offset: 0.92 },
      { transform: "translateX(0) rotate(0deg)" }
    ], { duration: 1900, fill: "backwards" });
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run); else run();

  // Leaving: roll right, crash, then go
  let leaving = false, timers = [], anims = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    leaving = false; timers.forEach(clearTimeout); timers = []; anims.forEach((a) => a.cancel()); anims = [];
    document.body.classList.remove("crashing", "glitch"); document.querySelectorAll(".crash-screen").forEach((x) => x.remove());
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || leaving || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.protocol !== location.protocol) return;
    if (url.pathname === location.pathname && url.search === location.search) return; // same-page jumps stay put
    e.preventDefault(); leaving = true;
    const go = () => { location.href = url.href; };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !ball.animate) return go();
    const bar = document.querySelector(".bar"); if (bar) bar.classList.remove("open");
    const r = ball.getBoundingClientRect();
    anims.push(ball.animate([
      { transform: "translateX(0) rotate(0deg)" },
      { transform: "translateX(-10px) rotate(-30deg)", offset: 0.12, easing: "ease-in" },
      { transform: `translateX(${innerWidth - r.left + 60}px) rotate(${Math.round((innerWidth - r.left) / 1.2)}deg)` }
    ], { duration: 650, fill: "forwards" }));
    later(() => document.body.classList.add("crashing"), 380);
    later(() => document.body.classList.add("glitch"), 520);
    later(() => {
      document.querySelectorAll("main, .oc-foot").forEach((el, i) => anims.push(el.animate(
        [{ transform: "none" }, { transform: `translateY(${innerHeight * 1.2}px) rotate(${i ? -6 : 7}deg)` }],
        { duration: 650, easing: "cubic-bezier(.5,0,.9,.6)", fill: "forwards" })));
    }, 640);
    later(() => {
      const s = document.createElement("div");
      s.className = "crash-screen"; s.setAttribute("role", "status");
      s.innerHTML = "<b>Off the Clock<br>crashed</b><span>Clocking back in…</span>";
      document.body.appendChild(s); requestAnimationFrame(() => s.classList.add("on"));
    }, 1050);
    later(go, 3300);
  });
})();
