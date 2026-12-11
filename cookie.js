// The cookie pop-up: the edible kind, with a Reject button that has other ideas
(function cookie() {
  try { if (sessionStorage.getItem("oc-cookie")) return; } catch (e) {}
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const box = document.createElement("div");
  box.className = "cookie"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Cookies (the edible kind)");
  box.innerHTML = `<button class="x" type="button" aria-label="Close">×</button><h3>🍪 Cookies?</h3>
    <p>This page uses cookies. The edible kind. Renz is off the clock, so nobody's tracking you, it's just vibes.</p>
    <div class="row"><button class="yes" type="button">Accept all sweets</button><button class="no" type="button">Reject</button></div>`;
  document.body.appendChild(box);
  const yes = box.querySelector(".yes"), no = box.querySelector(".no");
  const done = () => { try { sessionStorage.setItem("oc-cookie", "1"); } catch (e) {} box.classList.add("out"); setTimeout(() => box.remove(), 600); };
  setTimeout(() => box.classList.add("in"), 3500);

  // Reject runs away (mouse), or argues back (touch)
  let dodges = 0, taps = 0;
  const LINES = ["Reject", "Nope", "Too slow", "Fine, you win"];
  if (matchMedia("(pointer: fine)").matches && !calm) {
    no.addEventListener("pointerenter", () => {
      if (dodges >= 3) return;
      dodges++;
      no.style.position = "relative";
      no.style.left = (Math.random() < .5 ? -1 : 1) * (40 + Math.random() * 60) + "px";
      no.style.top = (Math.random() < .5 ? -1 : 1) * (14 + Math.random() * 24) + "px";
      no.style.transform = `rotate(${(Math.random() - .5) * 24}deg)`;
      no.textContent = LINES[dodges];
    });
  }
  const TAPS = ["You sure? They're free.", "Rejected. Rude. 🥲"];
  no.addEventListener("click", () => {
    if (dodges >= 3 || taps >= 1) { no.textContent = TAPS[1]; setTimeout(done, 900); return; }
    taps++; no.textContent = TAPS[0];
  });
  box.querySelector(".x").addEventListener("click", done);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && box.isConnected) done(); });

  // Accept: it rains sweets
  yes.addEventListener("click", () => {
    yes.textContent = "Good choice 🍭";
    if (!calm) for (let i = 0; i < 24; i++) {
      const s = document.createElement("span");
      s.className = "sweet-rain"; s.setAttribute("aria-hidden", "true");
      s.textContent = ["🍬", "🍭", "🍪", "🍫", "🍩"][i % 5];
      s.style.left = Math.random() * 100 + "vw";
      document.body.appendChild(s);
      s.animate([{ transform: "translateY(0) rotate(0)" }, { transform: `translateY(${innerHeight + 80}px) rotate(${(Math.random() - .5) * 720}deg)` }],
        { duration: 1400 + Math.random() * 1200, delay: Math.random() * 500, easing: "cubic-bezier(.4,0,.8,1)", fill: "forwards" }).onfinish = () => s.remove();
    }
    setTimeout(done, 700);
  });
})();
