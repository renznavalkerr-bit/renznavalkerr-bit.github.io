// Off the Clock opener (about 3 seconds): a short "clocking out" screen with falling binary,
// plain-English lines, a quick glitch, then the welcome. Once per visit, skippable, never with reduced motion.
(() => {
  window.__ocIntro = false;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let seen = false, reload = false;
  try { seen = sessionStorage.getItem("ocIntro") === "1"; } catch (e) {}
  try { const n = performance.getEntriesByType("navigation")[0]; reload = !!n && (n.type === "reload" || n.type === "back_forward"); } catch (e) {}
  if (reduce || seen || reload || !document.body) return;
  try { sessionStorage.setItem("ocIntro", "1"); } catch (e) {}
  window.__ocIntro = true;
  const css = document.createElement("style");
  css.textContent = ".oci{position:fixed;inset:0;z-index:200;background:#0A1424;color:#F4F0E8;display:grid;place-items:center;overflow:hidden;transition:opacity .45s ease}" +
    ".oci.out{opacity:0;pointer-events:none}.oci canvas{position:absolute;inset:0;width:100%;height:100%;opacity:.55;transition:opacity .35s}" +
    ".oci.calm canvas{opacity:.18}" +
    ".oci-t{position:relative;font:600 clamp(15px,2.2vw,20px)/1.9 ui-monospace,'SFMono-Regular',Menlo,Consolas,monospace;color:#6EE7F9;letter-spacing:.04em;min-height:4em;padding:0 24px;text-align:left}" +
    ".oci-t div{white-space:nowrap}.oci-t i{font-style:normal;color:#D6B970}" +
    ".oci-w{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;padding:0 24px;opacity:0;visibility:hidden}" +
    ".oci-w b{display:block;font:400 clamp(40px,8vw,96px)/1.05 'Sedgwick Ave Display',cursive;color:#D6B970;text-shadow:3px 3px 0 #FF6B8B;transform:rotate(-3deg)}" +
    ".oci-w span{display:block;margin:20px auto 0;max-width:30ch;font:500 clamp(16px,2vw,21px)/1.45 'Inter Tight',system-ui,sans-serif;color:#C9D2DE}" +
    ".oci.show .oci-t{display:none}.oci.show .oci-w{opacity:1;visibility:visible;animation:ociIn .35s ease-out}" +
    ".oci.glitch{animation:ociShake .3s steps(2) 1}.oci.glitch .oci-t{filter:drop-shadow(5px 0 0 rgba(255,107,139,.85)) drop-shadow(-5px 0 0 rgba(110,231,249,.85))}" +
    ".oci-skip{position:absolute;right:16px;bottom:16px;z-index:2;font:600 13px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase;color:#C9D2DE;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);border-radius:99px;padding:11px 16px;min-height:44px;cursor:pointer}" +
    ".oci-skip:hover{background:rgba(255,255,255,.16)}" +
    "@keyframes ociIn{from{opacity:0;transform:translateY(-46%)}to{opacity:1;transform:translateY(-50%)}}" +
    "@keyframes ociShake{0%{transform:translateX(0)}25%{transform:translateX(-7px)}50%{transform:translateX(6px)}75%{transform:translateX(-4px)}100%{transform:none}}";
  document.head.appendChild(css);
  const el = document.createElement("div");
  el.className = "oci"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite");
  el.innerHTML = '<canvas aria-hidden="true"></canvas><div class="oci-t" aria-hidden="true"></div>' +
    '<div class="oci-w"><b>Welcome to Off the Clock!</b><span>Where I make music, play games, chase ideas and appreciate art.</span></div>' +
    '<button type="button" class="oci-skip">Skip →</button>';
  document.body.appendChild(el);
  const prevOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = "hidden";
  const cv = el.querySelector("canvas"), cx = cv.getContext("2d"), term = el.querySelector(".oci-t");
  const dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight, fs = W < 600 ? 14 : 17;
  cv.width = W * dpr; cv.height = H * dpr; cx.scale(dpr, dpr);
  const cols = Math.ceil(W / fs), drops = Array.from({ length: cols }, () => Math.random() * -H / fs);
  let raf = 0, last = 0, rain = true;
  const frame = (t) => {
    raf = requestAnimationFrame(frame);
    if (t - last < 45) return; last = t;
    cx.fillStyle = "rgba(10,20,36,.16)"; cx.fillRect(0, 0, W, H);
    cx.font = fs + "px ui-monospace,Menlo,Consolas,monospace";
    for (let i = 0; i < cols; i++) {
      if (rain && drops[i] * fs > -fs) { cx.fillStyle = Math.random() < .06 ? "#D6B970" : "#6EE7F9"; cx.fillText(Math.random() < .5 ? "0" : "1", i * fs, drops[i] * fs); }
      if (rain || drops[i] * fs < H) { drops[i] += 1; if (drops[i] * fs > H && Math.random() > .96) drops[i] = 0; }
    }
  };
  raf = requestAnimationFrame(frame);
  const timers = [], later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const type = (txt, done) => { const d = document.createElement("div"); term.appendChild(d); let i = 0;
    const tick = () => { d.textContent = "> " + txt.slice(0, i++); if (i <= txt.length) timers.push(setTimeout(tick, 28)); else if (done) done(); }; tick(); return d; };
  let finished = false;
  const finish = () => {
    if (finished) return; finished = true;
    timers.forEach(clearTimeout); cancelAnimationFrame(raf);
    el.classList.add("out"); document.documentElement.style.overflow = prevOverflow;
    window.__ocIntro = false; dispatchEvent(new Event("oc-intro-done"));
    setTimeout(() => { css.remove(); el.remove(); }, 520);
  };
  later(() => type("clocking out…"), 250);
  later(() => { const d = type("work mode: off"); later(() => { d.innerHTML = "&gt; work mode: off <i>✓</i>"; }, 520); }, 950);
  later(() => { el.classList.add("glitch", "calm"); }, 1650);
  later(() => { el.classList.remove("glitch"); rain = false; el.classList.add("show"); }, 1950);
  later(finish, 3050);
  later(finish, 6000); // failsafe
  el.querySelector(".oci-skip").addEventListener("click", (e) => { e.stopPropagation(); finish(); });
  el.addEventListener("click", finish);
  addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); });
  addEventListener("pagehide", () => { document.documentElement.style.overflow = prevOverflow; });
})();

// Off the Clock logo: the deck skates off, the RK 8-ball rolls in.
// Leaving the page: the 8-ball rolls off to the right and the page "crashes".
(() => {
  const name = document.querySelector(".bar .name.oc8");
  if (!name) return;
  const deck = name.querySelector(".deck"), ball = name.querySelector(".ball");
  if (!deck || !ball || !deck.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Coming from a page with the laptop logo, the deck has already skated off there, so only the 8-ball rolls in
  let skated = false;
  try { skated = !!sessionStorage.getItem("skated"); sessionStorage.removeItem("skated"); } catch (e) {}
  const run = () => {
    if (!skated) name.classList.add("go");
    const away = innerWidth - deck.getBoundingClientRect().left + 40;
    if (!skated) deck.animate([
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
  const start = () => { if (document.fonts && document.fonts.ready) document.fonts.ready.then(run); else run(); };
  if (window.__ocIntro) addEventListener("oc-intro-done", start, { once: true }); else start();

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
