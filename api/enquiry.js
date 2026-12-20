/* Vercel function: the enquiry form posts here and Renz gets an email (via Resend).
   Needs RESEND_API_KEY in Vercel's environment variables; ENQUIRY_TO is optional.
   Any non-200 answer makes the page fall back to opening the visitor's email app. */
const MAX = 5000;
const clean = (v) => String(v ?? "").trim();
const oneLine = (v) => clean(v).replace(/[\r\n]+/g, " ");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const b = req.body || {};
  const name = oneLine(b.name), email = oneLine(b.email), msg = clean(b.msg);
  if (!name || !msg) return res.status(400).json({ error: "Name and message are required." });
  if ([name, email, msg].some((v) => v.length > MAX)) return res.status(400).json({ error: "That's a bit long, please trim it." });
  if (clean(b.company)) return res.status(200).json({ ok: true }); // honeypot: bots fill the hidden field
  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(503).json({ error: "Email sending isn't set up." });

  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio enquiry <onboarding@resend.dev>",
      to: process.env.ENQUIRY_TO || "renatonavalkerr@gmail.com",
      subject: `Enquiry from ${name.slice(0, 80)}`,
      reply_to: replyTo,
      text: `${msg}\n\n${name}${email ? "\n" + email : ""}`,
    }),
  }).catch(() => null);
  if (!r || !r.ok) return res.status(502).json({ error: "Couldn't send right now." });
  res.status(200).json({ ok: true });
};
