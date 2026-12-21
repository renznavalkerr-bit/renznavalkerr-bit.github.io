/* Enquiry form: sends by email through /api/enquiry (Vercel), or opens the visitor's email app or WhatsApp with their message ready. */
const WHATSAPP = "639656459043"; // country code + number, no + or spaces
(function () {
  const wa = document.getElementById("waLink");
  if (wa) wa.href = "https://wa.me/" + WHATSAPP;
  const f = document.getElementById("enq");
  if (!f) return;
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const via = (e.submitter && e.submitter.dataset.via) || "email";
    const el = f.elements;
    [el.name, el.email, el.msg].forEach((x) => (x.value = x.value.trim()));
    // An email with no address to reply to is a dead end; WhatsApp already shows who is writing
    el.email.required = via === "email";
    if (!f.reportValidity()) return;
    const name = el.name.value, email = el.email.value, msg = el.msg.value;
    const to = typeof EMAIL !== "undefined" ? EMAIL : "renatonavalkerr@gmail.com";
    const text = `Hi Renz,\n\n${msg}\n\n${name}${email ? "\n" + email : ""}`;
    if (via === "wa") window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    else {
      // On Vercel /api/enquiry emails Renz directly; anywhere else (or if it fails) open the visitor's email app as before
      const note = f.querySelector(".enq-note"), btns = f.querySelectorAll("button");
      btns.forEach((x) => (x.disabled = true));
      note.textContent = "Sending…";
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, msg, hp_x: el.hp_x ? el.hp_x.value : "" }) }).catch(() => null);
      btns.forEach((x) => (x.disabled = false));
      if (r && r.ok) { f.reset(); f.classList.remove("unsent"); f.classList.add("sent"); note.textContent = "Sent! Thanks " + name.split(" ")[0] + ", I'll reply soon."; return; }
      // No email app set up means nothing opens, so say what happened and give a way that works
      const a = document.createElement("a");
      a.href = "mailto:" + to + "?subject=" + encodeURIComponent("Enquiry from " + name) + "&body=" + encodeURIComponent(text);
      a.textContent = to;
      note.replaceChildren("Opening your email app to send this. Nothing opened? Use the WhatsApp button, or email me at ", a, ". Your message is still here.");
      f.classList.add("unsent");
      a.click();
    }
  });
})();
