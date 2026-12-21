/* Homepage-only fun. The Work page stays in serious mode and never loads this file. */
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SWEETS = ["🍬", "🍭", "🍫", "🍩", "🧁", "🍪"];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  // A layer for flying sweets
  const layer = document.createElement("div");
  layer.className = "fun-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  const sweet = (x, y, size) => {
    const s = document.createElement("span");
    s.textContent = pick(SWEETS);
    s.style.left = x + "px"; s.style.top = y + "px"; s.style.fontSize = (size || 26) + "px";
    layer.appendChild(s);
    return s;
  };

  // Burst of sweets from a point
  const burst = (x, y, n) => {
    if (calm) return;
    for (let i = 0; i < n; i++) {
      const s = sweet(x, y, 18 + Math.random() * 16);
      const ang = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 120;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 60;
      const rot = (Math.random() - 0.5) * 540;
      s.animate([
        { transform: "translate(-50%,-50%) scale(.4)", opacity: 1 },
        { transform: `translate(calc(-50% + ${dx * 0.7}px), calc(-50% + ${dy}px)) rotate(${rot / 2}deg) scale(1)`, opacity: 1, offset: 0.45 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 220}px)) rotate(${rot}deg) scale(.9)`, opacity: 0 }
      ], { duration: 1100 + Math.random() * 500, easing: "cubic-bezier(.2,.6,.4,1)" }).onfinish = () => s.remove();
    }
  };

  // Sweets raining down the whole page (easter egg)
  let raining = false;
  const rain = () => {
    if (calm || raining) return;
    raining = true;
    for (let i = 0; i < 70; i++) {
      const s = sweet(Math.random() * innerWidth, -50, 22 + Math.random() * 22);
      const drift = (Math.random() - 0.5) * 160, rot = (Math.random() - 0.5) * 720;
      s.animate([
        { transform: "translate(-50%,0) rotate(0deg)" },
        { transform: `translate(calc(-50% + ${drift}px), ${innerHeight + 100}px) rotate(${rot}deg)` }
      ], { duration: 2200 + Math.random() * 2000, delay: Math.random() * 1500, easing: "cubic-bezier(.4,0,.8,1)", fill: "backwards" })
        .onfinish = () => s.remove();
    }
    setTimeout(() => { raining = false; }, 4000);
  };

  // 1. Ka-ching stats: count up like a live sales counter
  const stats = [...document.querySelectorAll(".stats b")];
  const parsed = stats.map((b) => {
    const m = b.textContent.match(/^(\D*)([\d,]+)(.*)$/);
    return m && { b, pre: m[1], n: parseInt(m[2].replace(/,/g, ""), 10), commas: m[2].includes(","), post: m[3] };
  }).filter(Boolean);
  const fmt = (p, v) => p.pre + (p.commas ? v.toLocaleString("en-GB") : String(v)) + p.post;
  const count = (p) => {
    const t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      p.b.textContent = fmt(p, Math.round(p.n * e));
      if (k < 1) requestAnimationFrame(step);
      else p.b.animate([{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }], { duration: 320, easing: "ease-out" });
    };
    requestAnimationFrame(step);
  };
  if (!calm && parsed.length && "IntersectionObserver" in window) {
    parsed.forEach((p) => { p.b.textContent = fmt(p, 0); });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const p = parsed.find((x) => x.b === e.target);
      setTimeout(() => count(p), 500 + parsed.indexOf(p) * 120);
    }), { threshold: 0.6 });
    parsed.forEach((p) => io.observe(p.b));
  }

  // 2. Clicking the logo goes back to the top (5 quick taps = sweet rain, for phones)
  const name = document.querySelector(".bar .name");
  let taps = [];
  if (name) name.addEventListener("click", (ev) => {
    ev.preventDefault();
    scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    const now = Date.now();
    taps = taps.filter((t) => now - t < 2500).concat(now);
    if (taps.length >= 5) { taps = []; rain(); }
  });

  // Leaving for Off the Clock: the laptop closes, turns into the skateboard and skates off, then the page changes
  const tpl = document.getElementById("deckTpl"), peek = name && name.querySelector(".peek-logo");
  if (!calm && tpl && peek && peek.animate) {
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
  }

  // 3. Hero sweets you can pop
  document.querySelectorAll(".hero .sweet").forEach((c) => {
    c.classList.add("poppable");
    c.addEventListener("click", () => {
      if (c.classList.contains("popped")) return;
      const r = c.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 14);
      c.classList.add("popped");
      setTimeout(() => c.classList.remove("popped"), 2200);
    });
  });

  // 4. Easter egg: type "sweets" or the Konami code
  const codes = ["sweets", "arrowuparrowuparrowdownarrowdownarrowleftarrowrightarrowleftarrowrightba"];
  let buf = "";
  addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input, textarea")) return;
    buf = (buf + e.key.toLowerCase()).slice(-80);
    if (codes.some((c) => buf.endsWith(c))) { buf = ""; rain(); }
  });
})();
