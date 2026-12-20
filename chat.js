/* Chat bubble: opens a small panel with WhatsApp and the enquiry form. "Online" follows the hours below (Manila time). */
(() => {
  // Online Mon to Fri, 1pm to 3am Manila time (UK working hours). The late-night part counts as the day before.
  const WA = typeof WHATSAPP !== "undefined" ? WHATSAPP : "639656459043";
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Manila" }));
  const t = new Date(now.getTime() - 3 * 3600e3), hr = t.getHours() + 3, day = t.getDay();
  let online = day >= 1 && day <= 5 && hr >= 13 && hr < 27;
  const root = document.createElement("div");
  root.className = "chat" + (online ? " on" : "");
  root.innerHTML = `
    <section class="chat-panel" id="chatPanel" role="dialog" aria-label="Chat with Renz" hidden>
      <header><span class="chat-av">RK</span><div><b>Renz Kerr</b><small><i></i>${online ? "Online now" : "Away right now"}</small></div><button type="button" class="chat-x" aria-label="Close chat">×</button></header>
      <div class="chat-body">
        <p class="chat-msg">${online ? "Hi, I'm around! 👋 What can I help you with?" : "Hi! I'm away at the moment, but leave me a message and I'll get back to you as soon as I'm back."}</p>
        <p class="chat-sub">${online ? "Usually replies within a few hours." : "Usually replies within a day."}</p>
      </div>
      <div class="chat-acts">
        <a class="wa" href="https://wa.me/${WA}" target="_blank" rel="noopener">Chat on WhatsApp</a>
        <a class="msg" href="#enq">${online ? "Send a message" : "Leave a message"}</a>
      </div>
    </section>
    <button type="button" class="chat-btn" aria-expanded="false" aria-controls="chatPanel" aria-label="Chat with Renz"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="8.5" cy="11" r="1.2" fill="currentColor"/><circle cx="12" cy="11" r="1.2" fill="currentColor"/><circle cx="15.5" cy="11" r="1.2" fill="currentColor"/></svg><i class="chat-dot"></i></button>`;
  document.body.appendChild(root);
  const btn = root.querySelector(".chat-btn"), panel = root.querySelector(".chat-panel");
  const set = (o) => { panel.hidden = !o; root.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); if (o) panel.querySelector("a").focus({ preventScroll: true }); };
  btn.addEventListener("click", () => set(panel.hidden));
  root.querySelector(".chat-x").addEventListener("click", () => { set(false); btn.focus(); });
  root.querySelector(".msg").addEventListener("click", (e) => { const f = document.getElementById("enq"); if (!f) return; e.preventDefault(); set(false); f.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => f.querySelector("input").focus({ preventScroll: true }), 600); });
  // On phones the bubble waits until you scroll, so it never covers the first screen (styles.css)
  const wait = () => root.classList.toggle("wait", scrollY < 300);
  addEventListener("scroll", wait, { passive: true }); wait();
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { set(false); btn.focus(); } });
})();
