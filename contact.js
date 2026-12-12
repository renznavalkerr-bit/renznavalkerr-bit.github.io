/* Enquiry form: opens the visitor's email app or WhatsApp with their message ready to send. */
const WHATSAPP = "639656459043"; // country code + number, no + or spaces
(function () {
  const wa = document.getElementById("waLink");
  if (wa) wa.href = "https://wa.me/" + WHATSAPP;
  const f = document.getElementById("enq");
  if (!f) return;
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const via = (e.submitter && e.submitter.dataset.via) || "email";
    const el = f.elements, name = el.name.value.trim(), email = el.email.value.trim(), msg = el.msg.value.trim();
    if (!name || !msg) { f.reportValidity(); return; }
    const to = typeof EMAIL !== "undefined" ? EMAIL : "renatonavalkerr@gmail.com";
    const text = `Hi Renz,\n\n${msg}\n\n${name}${email ? "\n" + email : ""}`;
    if (via === "wa") window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    else location.href = "mailto:" + to + "?subject=" + encodeURIComponent("Enquiry from " + name) + "&body=" + encodeURIComponent(text);
  });
})();
