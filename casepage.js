/* Case studies page: reads the case entries from data.js and lays them out one after another. */
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const titleCase = (t) => String(t || "").replace(/(^|[\s(\/-])([a-z])/g, (m, p, c) => p + c.toUpperCase());
const CASES = WORK.filter((w) => w.case);
const slug = (w, i) => "cs" + (i + 1);
function caseHTML(w, i) {
  const c = w.case, n = (c.stats || []).length;
  const bars = c.chart ? (() => { const mx = Math.max(...c.chart.bars.map((b) => b[1])); return `<div class="chart"><h3>${esc(c.chart.title)}</h3><p>${esc(c.chart.sub)}</p><div class="cb-row" style="--n:${c.chart.bars.length}">${c.chart.bars.map((b) => `<div class="cb"><span class="cv">${esc(b[2])}</span><div class="cbar"><i class="${b[3] ? "hi" : ""}" style="--h:${Math.max(3, Math.round(b[1] / mx * 100))}%"></i></div><small>${esc(b[0])}</small></div>`).join("")}</div></div>` ; })() : "";
  return `<article class="case csv" id="${slug(w, i)}"><div class="inner"><span class="kick">${esc(c.kick)}${w.year ? " · " + esc(w.year) : ""}</span><h2 class="sec-title">${esc(titleCase(w.title))}</h2><p class="csh">${esc(c.head)}</p><p class="lede">${esc(c.lede)}</p>${n ? `<div class="case-stats" style="--n:${n}">${c.stats.map((s) => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("")}</div>` : ""}${bars}<div class="how">${c.points.map((p) => `<div><h4>${esc(p[0])}</h4><p>${esc(p[1])}</p></div>`).join("")}</div>${c.fine ? `<p class="fine">${esc(c.fine)}</p>` : ""}</div></article>`;
}
$("#csNav").innerHTML = CASES.map((w, i) => `<a href="#${slug(w, i)}"><b>${esc(w.case.big)}</b><span>${esc(titleCase(w.title))}</span></a>`).join("");
$("#csList").innerHTML = CASES.map(caseHTML).join("");
if ($("#mailLink")) { $("#mailLink").href = "mailto:" + EMAIL; $("#mailLink").textContent = EMAIL; }
