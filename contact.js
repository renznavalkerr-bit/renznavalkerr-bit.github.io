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
    const el = f.elements, name = el.name.value.trim(), email = el.email.value.trim(), msg = el.msg.value.trim();
    if (!name || !msg) { f.reportValidity(); return; }
    const to = typeof EMAIL !== "undefined" ? EMAIL : "renatonavalkerr@gmail.com";
    const text = `Hi Renz,\n\n${msg}\n\n${name}${email ? "\n" + email : ""}`;
    if (via === "wa") window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    else {
      // On Vercel /api/enquiry emails Renz directly; anywhere else (or if it fails) open the visitor's email app as before
      const note = f.querySelector(".enq-note"), btns = f.querySelectorAll("button");
      btns.forEach((x) => (x.disabled = true));
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, msg, company: el.company ? el.company.value : "" }) }).catch(() => null);
      btns.forEach((x) => (x.disabled = false));
      if (r && r.ok) { f.reset(); f.classList.add("sent"); note.textContent = "Sent! Thanks " + name.split(" ")[0] + ", I'll reply soon."; note.setAttribute("role", "status"); return; }
      location.href = "mailto:" + to + "?subject=" + encodeURIComponent("Enquiry from " + name) + "&body=" + encodeURIComponent(text);
    }
  });
})();
