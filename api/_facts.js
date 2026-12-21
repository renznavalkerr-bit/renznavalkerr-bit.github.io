/* Builds the plain-text fact sheet the chat answers from, using the same data the site shows:
   data.js (work, case studies, tools, apps, testimonials) and the homepage's hero, stats and About text.
   Built once per cold start. vercel.json ships data.js and index.html with the chat function. The underscore keeps Vercel from serving this file as its own endpoint. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");

const strip = (html) => html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ")
  .replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const section = (html, re) => { const m = html.match(re); return m ? strip(m[0]) : ""; };

function buildFacts() {
  const box = {};
  // data.js declares top-level consts; expose the ones we need from inside the sandbox
  vm.runInNewContext(fs.readFileSync(path.join(root, "data.js"), "utf8") +
    "\n;Object.assign(__out, { BRANDS, CATEGORIES, WORK, TOOLS, APPS, SKILLS, TESTIMONIALS });", { __out: box });
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const L = [];
  L.push("ABOUT RENZ (from the homepage)");
  L.push(section(html, /<div class="hero-txt">[\s\S]*?<\/div>\s*<div class="hero-art">/).replace(/ ?See the work → Download CV/, ""));
  L.push("Headline numbers: " + section(html, /<div class="stats">[\s\S]*?<\/div>\s*<\/div>/));
  L.push(section(html, /<section class="about block"[\s\S]*?<\/section>/));
  L.push("Brands: " + Object.values(box.BRANDS).join(", "));
  L.push("\nKINDS OF WORK IN THE PORTFOLIO");
  box.CATEGORIES.forEach((c) => L.push(`- ${c.label}: ${c.blurb}`));
  L.push("\nCASE STUDIES (real results; quote these numbers exactly)");
  box.WORK.filter((w) => w.case).forEach((w) => {
    const c = w.case;
    L.push(`\n## ${w.title} (${w.year || ""}, ${c.kick})`);
    L.push(`${c.big} ${c.bigLabel}. ${c.head}`);
    if (c.lede) L.push(c.lede);
    (c.stats || []).forEach((s) => L.push(`- ${s[0]}: ${s[1]}`));
    (c.points || []).forEach((p) => L.push(`- ${p[0]}: ${p[1]}`));
    if (c.fine) L.push(`Source: ${c.fine}`);
  });
  L.push("\nTOOLS RENZ BUILT");
  box.TOOLS.forEach((t) => L.push(`- ${t.title} (${t.tech}): ${t.note}`));
  L.push("\nAPPS: " + box.APPS.map((a) => a[0]).join(", "));
  L.push("ALSO GOOD AT: " + box.SKILLS.join(", "));
  L.push("\nWHAT PEOPLE SAY");
  box.TESTIMONIALS.forEach((t) => L.push(`- ${t.name}, ${t.role}: ${[].concat(t.quote).join(" ")}`));
  L.push("\nCONTACT: WhatsApp +63 965 645 9043, the enquiry form on this site, or LinkedIn (linkedin.com/in/renznavalkerr). Works remotely from Pampanga, Philippines. Has worked UK hours since 2022 and is open to remote roles worldwide.");
  return L.join("\n");
}

let cached;
module.exports = () => (cached ??= buildFacts());
