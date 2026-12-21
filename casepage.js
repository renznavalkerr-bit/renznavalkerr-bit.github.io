/* Case studies page: reads the case entries from data.js and lays them out as collapsible cards. */
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const titleCase = (t) => String(t || "").replace(/(^|[\s(\/-])([a-z])/g, (m, p, c) => p + c.toUpperCase());
const CASES = WORK.filter((w) => w.case);
const slug = (w, i) => "cs" + (i + 1);
function chartHTML(ch) {
  const mx = Math.max(...ch.bars.map((b) => b[1]));
  if (ch.compact) { // lots of thin bars: no labels under each, a legend and a few axis labels instead
    const bars = ch.bars.map((b) => `<i class="${b[3] ? "y2" : ""}${b[4] ? " pk" : ""}" style="--h:${Math.max(3, Math.round(b[1] / mx * 100))}%" title="${esc(b[0] + ": " + b[2])}"${b[4] ? ` data-l="${esc(b[4])}"` : ""}></i>`).join("");
    const axis = (ch.axis || []).map((a) => `<span style="flex:${a[1]}">${esc(a[0])}</span>`).join("");
    const key = (ch.key || []).map((k) => `<span class="${k[1] ? "y2" : ""}">${esc(k[0])}</span>`).join("");
    return `<div class="chart"><h3>${esc(ch.title)}</h3><p>${esc(ch.sub)}</p><div class="bars">${bars}</div><div class="axis">${axis}</div><div class="key">${key}</div></div>`;
  }
  return `<div class="chart"><h3>${esc(ch.title)}</h3><p>${esc(ch.sub)}</p><div class="cb-row" style="--n:${ch.bars.length}">${ch.bars.map((b) => `<div class="cb"><span class="cv">${esc(b[2])}</span><div class="cbar"><i class="${b[3] ? "hi" : ""}" style="--h:${Math.max(3, Math.round(b[1] / mx * 100))}%"></i></div><small>${esc(b[0])}</small></div>`).join("")}</div></div>`;
}
function caseHTML(w, i) {
  const c = w.case, n = (c.stats || []).length, id = slug(w, i);
  return `<article class="case csv" id="${id}"><button class="cshead" type="button" aria-expanded="false" aria-controls="${id}p"><span class="csl"><span class="kick">${esc(c.kick)}${w.year ? " · " + esc(w.year) : ""}</span><span class="sec-title">${esc(titleCase(w.title))}</span><span class="csh">${esc(c.head)}</span></span><span class="csbig"><b>${esc(c.big)}</b><small>${esc(c.bigLabel)}</small></span><span class="cschev" aria-hidden="true"></span></button><div class="cspanel" id="${id}p" hidden><div class="inner"><p class="lede">${esc(c.lede)}</p>${n ? `<div class="case-stats" style="--n:${n}">${c.stats.map((s) => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("")}</div>` : ""}${c.chart ? chartHTML(c.chart) : ""}<div class="how">${c.points.map((p) => `<div><h4>${esc(p[0])}</h4><p>${esc(p[1])}</p></div>`).join("")}</div>${c.link ? `<p class="cslk-wrap"><a class="cslk" href="${esc(c.link[1])}">${esc(c.link[0])}</a></p>` : ""}${c.fine ? `<p class="fine">${esc(c.fine)}</p>` : ""}</div></div></article>`;
}
// Strongest results first (top: true in data.js). Ids follow the order in data.js, so links like #cs9 keep working.
const cards = (top) => CASES.map((w, i) => (!!w.case.top === top ? caseHTML(w, i) : "")).join("");
$("#csList").innerHTML = `${cards(true)}<h2 class="csmore">More results</h2><div class="csrest">${cards(false)}</div>`;
function setOpen(art, on) {
  const b = art.querySelector(".cshead"), p = art.querySelector(".cspanel");
  b.setAttribute("aria-expanded", on); p.hidden = !on; art.classList.toggle("open", on);
}
$("#csList").addEventListener("click", (e) => { const b = e.target.closest(".cshead"); if (b) setOpen(b.parentElement, b.getAttribute("aria-expanded") !== "true"); });
// Links like case-studies.html#cs3 open that card and scroll to it
function openFromHash() {
  const art = document.getElementById(location.hash.slice(1));
  if (art && art.classList.contains("csv")) { setOpen(art, true); setTimeout(() => art.scrollIntoView({ behavior: "smooth", block: "start" }), 60); }
}
addEventListener("hashchange", openFromHash); openFromHash();
$("#csAll").addEventListener("click", (e) => {
  const open = e.currentTarget.dataset.open !== "1";
  document.querySelectorAll("#csList .csv").forEach((a) => setOpen(a, open));
  e.currentTarget.dataset.open = open ? "1" : "0"; e.currentTarget.textContent = open ? "Collapse all" : "Expand all";
});
if ($("#mailLink")) { $("#mailLink").href = "mailto:" + EMAIL; $("#mailLink").textContent = EMAIL; }
