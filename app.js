/* Shared code for index.html (home) and work.html. Your content lives in data.js. */
const BRAND_GROUPS = [
  { id: "SMM", label: "Sweet Mouthful Mixes", short: "SMM", color: "var(--smm)", tint: "#E8D6D4" },
  { id: "FDS", label: "Freeze Dried Sweets", short: "FDS", color: "var(--fds)", tint: "#DCDEEA" },
  { id: "Whitchurch", label: "Whitchurch Sweets", short: "Whitchurch", color: "var(--whit)", tint: "#D6DFE8" },
];
const TINTS = ["#D6DFE8", "#DCDEEA", "#E8D6D4", "#E9DDD8", "#D8DAE2"];
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const RATIO = { email: "3/4", popup: "1/1", gif: "3/2", web: "16/10", banner: "12/5", story: "9/16", product: "1/1" };

function prep() { WORK.forEach((w, i) => { w.n = i + 1; w.C = CATEGORIES.find((c) => c.id === w.cat); }); }
prep();
let cat = "all", sub = "All", brand = "all", shown = [], open = -1;
// "Everything" on the work page shows this many pieces at first, then a "View more" button adds the next lot
const PAGE = 15;
let limit = PAGE;

function brandsOf(w) { return [...new Set([].concat(w.brand || []).map((b) => (b === "FDS Wholesale" ? "FDS" : b)).filter((b) => BRAND_GROUPS.some((g) => g.id === b)))]; }
const group = (id) => BRAND_GROUPS.find((g) => g.id === id);
const RAW = { base: "" };
function src(p) { return encodeURI(p); }
const isVid = (p) => /\.(mp4|webm|mov|m4v)$/i.test(p || "");
function imgTag(p, alt, extra = "", full = false, shape = "") {
  // In the grid, hold a space the rough shape of the piece until it loads, so nothing jumps about
  const box = shape && RATIO[shape] ? ` style="aspect-ratio:auto ${RATIO[shape]}"` : "";
  if (isVid(p)) { // videos: silent loop in the grid, sound and controls in the viewer
    const fb = RAW.base ? ` data-raw="${esc(RAW.base + src(p))}" onerror="if(this.dataset.raw&&this.src!==this.dataset.raw)this.src=this.dataset.raw"` : "";
    return `<video src="${esc(src(p))}" aria-label="${esc(alt)}" playsinline loop ${full ? "controls autoplay" : 'muted autoplay preload="metadata"'}${box}${fb}></video>`;
  }
  return `<img src="${esc(src(p))}" alt="${esc(alt)}" decoding="async"${extra}${box}${RAW.base ? ` data-raw="${esc(RAW.base + src(p))}" onerror="if(this.dataset.raw&&this.src!==this.dataset.raw)this.src=this.dataset.raw"` : ""}>`;
}
// Grid videos only play while they're on screen, which keeps scrolling smooth
const vidIO = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target;
  if (e.isIntersecting) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
}), { rootMargin: "200px 0px" }) : null;
function watchVids(root) { if (vidIO && root) root.querySelectorAll("video").forEach((v) => vidIO.observe(v)); }
// Titles show with each word capitalised: "Best sellers" -> "Best Sellers"
const titleCase = (t) => String(t || "").replace(/(^|[\s(\/-])([a-z])/g, (m, p, c) => p + c.toUpperCase());
function firstImg(w) { return w.img || (w.steps || []).map((s) => s.img).find(Boolean) || ""; }
// A piece counts as real work if it has an image, or is a case study
const real = (w) => firstImg(w) || w.case;
function brandNames(w) { return [].concat(w.brand || []).map((b) => BRANDS[b] || "").filter(Boolean).join(" + "); }
function metaLine(w) { return [w.C.label, w.sub && w.sub !== w.title ? w.sub : "", brandNames(w), w.year].filter(Boolean).join(" · "); }

// Placeholders show only while a category has no real work, and never when a brand is picked.
function pieces(catId, brandId, subName) {
  const list = WORK.filter((w) => (catId === "all" || w.cat === catId) && (!subName || subName === "All" || w.sub === subName));
  // Case studies show under any brand while the Emails type is picked
  if (brandId !== "all") return list.filter((w) => real(w) && (brandsOf(w).includes(brandId) || (w.case && catId === "emails")));
  const hasReal = new Set(WORK.filter(real).map((w) => w.cat));
  const out = list.filter((w) => real(w) || !hasReal.has(w.cat));
  return [...out.filter((w) => w.case), ...out.filter((w) => real(w) && !w.case), ...out.filter((w) => !real(w))]; // case studies, then real work, then placeholders
}

/* ---------- Home: one card per category, linking to the work page ---------- */
function renderCards() {
  $("#catCards").innerHTML = CATEGORIES.map((c, i) => {
    const list = pieces(c.id, "all");
    const cover = list.map(firstImg).find(Boolean);
    return `<a class="card" href="work.html#${c.id}" style="--t:${TINTS[i % TINTS.length]}"><div class="cv${cover ? " has" : ""}">${cover ? imgTag(cover, c.label, ' loading="lazy"') : "Coming soon"}</div><b>${esc(c.label)}</b><span>${esc(c.blurb)}</span></a>`;
  }).join("");
  watchVids($("#catCards"));
}

/* ---------- Work page: filters, grid and viewer ---------- */
function opt(v, label, n, sel) { return `<option value="${esc(v)}"${sel ? " selected" : ""}>${esc(label)}${n == null ? "" : ` (${n})`}</option>`; }
function renderNav() {
  $("#brandSel").innerHTML = opt("all", "All brands", null, brand === "all") + BRAND_GROUPS.map((g) => opt(g.id, g.label, pieces("all", g.id).length, brand === g.id)).join("");
  $("#brandWrap").style.setProperty("--c", group(brand) ? group(brand).color : "var(--ink)");
  $("#catSel").innerHTML = opt("all", "Everything", pieces("all", brand).length, cat === "all") + CATEGORIES.map((c) => opt(c.id, c.label, pieces(c.id, brand).length, c.id === cat)).join("");
  const C = CATEGORIES.find((c) => c.id === cat);
  $("#subWrap").hidden = !(C && C.subs.length);
  $("#subSel").innerHTML = C && C.subs.length ? ["All", ...C.subs].map((x) => opt(x, x === "All" ? "All " + C.label.toLowerCase() : x, null, x === sub)).join("") : "";
}
function render() {
  renderNav();
  const C = CATEGORIES.find((c) => c.id === cat);
  $("#blurb").textContent = C ? C.blurb : "A mix of everything. Pick a brand or a type above to narrow it down.";
  shown = pieces(cat, brand, sub);
  // Emails are long, so every email tile is the same size and shows the top; click to see it all
  $("#grid").classList.toggle("fixed", cat === "emails");
  // Stories are tall and thin, so they sit in one row you scroll sideways
  const side = cat === "stories" && shown.length > 0;
  $("#grid").classList.toggle("hscroll", side);
  if ($("#hnav")) $("#hnav").hidden = !side;
  $("#grid").scrollLeft = 0;
  $("#shownCount").textContent = `${shown.length} piece${shown.length === 1 ? "" : "s"}`;
  if (!shown.length) {
    const g = group(brand);
    $("#grid").innerHTML = `<div class="empty">No ${esc(C ? C.label.toLowerCase() : "work")}${g ? " for " + esc(g.label) : ""} here yet. Try another brand or type.</div>`;
    $("#moreBtn").hidden = true;
    return;
  }
  // "Everything" shows a page at a time; picking a type shows all of that type
  limit = cat === "all" ? PAGE : shown.length;
  layout();
  moreBtn();
}
// Normal grid: tiles go into whichever column is shortest, so there are no gaps.
// Emails (fixed grid) and stories (sideways row) just list their tiles.
const flat = () => $("#grid").classList.contains("fixed") || $("#grid").classList.contains("hscroll");
const colCount = () => (innerWidth <= 600 ? 2 : Math.max(2, Math.min(3, Math.floor($("#grid").clientWidth / 320))));
let heights = [], nCols = 0;
function estimate(w) { const r = RATIO[w.C.shape].split("/"); return +r[1] / +r[0] + 0.24; }
function layout() {
  const grid = $("#grid");
  if (flat()) { grid.innerHTML = `<div class="chunk">${shown.slice(0, limit).map((w, i) => tileHTML(w, i)).join("")}</div>`; nCols = 0; watchVids(grid); return; }
  nCols = colCount(); heights = Array(nCols).fill(0);
  grid.innerHTML = Array.from({ length: nCols }, () => '<div class="col"></div>').join("");
  place(0, limit, false);
}
function place(from, to, pop) {
  const cols = [...$("#grid").querySelectorAll(":scope > .col")], added = [];
  for (let i = from; i < to; i++) {
    let m = 0; heights.forEach((h, j) => { if (h < heights[m]) m = j; });
    cols[m].insertAdjacentHTML("beforeend", tileHTML(shown[i], i));
    added.push(cols[m].lastElementChild);
    heights[m] += estimate(shown[i]);
  }
  watchVids($("#grid"));
  if (pop) added.forEach((t, k) => { t.style.animationDelay = Math.min(k, 8) * 50 + "ms"; t.classList.add("pop"); });
  return added;
}
function caseTile(w, i) {
  const c = w.case;
  return `<button class="tile cstile" data-i="${i}"><div class="img cs"><span class="ck">${esc(c.kick)}</span><div class="cm"><b class="cbig">${esc(c.big)}</b><span class="clab">${esc(c.bigLabel)}</span></div><h3>${esc(titleCase(w.title))}</h3><i class="cgo">Read the case study <span aria-hidden="true">→</span></i></div><div class="cap"><div class="meta">${esc(metaLine(w))}</div></div></button>`;
}
function caseHTML(w) {
  const c = w.case, n = (c.stats || []).length;
  const bars = c.chart ? (() => { const mx = Math.max(...c.chart.bars.map((b) => b[1])); return `<div class="chart"><h3>${esc(c.chart.title)}</h3><p>${esc(c.chart.sub)}</p><div class="cb-row" style="--n:${c.chart.bars.length}">${c.chart.bars.map((b) => `<div class="cb"><span class="cv">${esc(b[2])}</span><div class="cbar"><i class="${b[3] ? "hi" : ""}" style="--h:${Math.max(3, Math.round(b[1] / mx * 100))}%"></i></div><small>${esc(b[0])}</small></div>`).join("")}</div></div>`; })() : "";
  return `<div class="case csv"><div class="inner"><span class="kick">${esc(c.kick)}${w.year ? " · " + esc(w.year) : ""}</span><h2 class="sec-title">${esc(c.head)}</h2><p class="lede">${esc(c.lede)}</p>${n ? `<div class="case-stats" style="--n:${n}">${c.stats.map((s) => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("")}</div>` : ""}${bars}<div class="how">${c.points.map((p) => `<div><h4>${esc(p[0])}</h4><p>${esc(p[1])}</p></div>`).join("")}</div>${c.fine ? `<p class="fine">${esc(c.fine)}</p>` : ""}</div></div>`;
}
function tileHTML(w, i) {
  if (w.case) return caseTile(w, i);
  const img = firstImg(w), bs = brandsOf(w), g = group(bs[0]);
  const tint = g ? g.tint : TINTS[w.n % TINTS.length];
  const media = img ? imgTag(img, w.title, ' loading="lazy"', false, cat === "emails" ? "" : w.C.shape) : `<div class="ph" style="aspect-ratio:${RATIO[w.C.shape]}">Coming soon</div>`;
  const count = w.steps ? `<span class="count">${w.steps.length} email${w.steps.length === 1 ? "" : "s"}</span>` : "";
  return `<button class="tile" data-i="${i}"><div class="img" style="--t:${tint}">${media}${count}</div><div class="cap">${graphicOnly(w) ? "" : `<h3>${esc(titleCase(w.title))}</h3>`}<div class="meta">${esc(metaLine(w))}</div></div></button>`;
}
function moreBtn() {
  const left = shown.length - limit, b = $("#moreBtn");
  b.hidden = left <= 0;
  b.innerHTML = `View more <span>${left} more to see</span>`;
}
function showMore() {
  const from = limit;
  limit = Math.min(shown.length, limit + PAGE);
  const added = place(from, limit, document.documentElement.classList.contains("motion"));
  if (added[0]) added[0].focus({ preventScroll: true });
  moreBtn();
}
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (typeof isWork !== "undefined" && isWork && shown.length && !flat() && colCount() !== nCols) layout(); }, 200); });
function setCat(id, keepHash) {
  if (id !== "all" && !CATEGORIES.some((c) => c.id === id)) id = "all";
  cat = id; sub = "All"; render();
  if (!keepHash) history.replaceState(null, "", id === "all" ? location.pathname : "#" + id);
}
// Emails are graphics with their own hero, so their tiles show no title
function graphicOnly(w) { return w.cat === "emails" && !w.case; }
function phBox(shape) { return `<div class="ph" style="aspect-ratio:${RATIO[shape]};width:min(${shape === "story" ? "340px" : shape === "email" || shape === "popup" || shape === "product" ? "460px" : "900px"},calc(100vw - 2 * var(--pad)))">Coming soon</div>`; }
function view(i) {
  open = (i + shown.length) % shown.length;
  while (isWork && open >= limit && limit < shown.length) showMore();
  const w = shown[open];
  $("#lbTitle").textContent = graphicOnly(w) ? (w.sub ? `${w.sub} email` : "Email") : titleCase(w.title);
  $("#lbMeta").textContent = metaLine(w);
  const body = $("#lbBody");
  body.className = "lbbody" + (w.case ? " casebody" : w.steps && w.steps.length > 1 ? " steps" : "");
  let h = "";
  if (w.case) h = caseHTML(w);
  else if (w.steps) h = w.steps.map((s, k) => `<figure><figcaption>Email ${k + 1}: ${esc(s.label)}</figcaption>${s.img ? imgTag(s.img, `${w.title}, email ${k + 1}`) : phBox("email")}</figure>`).join("");
  else h = `<figure>${w.img ? imgTag(w.img, w.title, "", true) : phBox(w.C.shape)}</figure>`;
  body.innerHTML = h;
  const old = document.querySelector(".lbnote"); if (old) old.remove();
  if (w.note) body.insertAdjacentHTML("afterend", `<p class="lbnote">${esc(w.note)}</p>`);
  body.scrollTop = 0; body.scrollLeft = 0;
  zoom(false); $("#lbZoom").hidden = !body.querySelector("img");
  const wasOpen = !$("#lb").hidden;
  $("#lb").hidden = false; document.body.style.overflow = "hidden";
  if (!wasOpen) $("#lbClose").focus();
}
function zoom(on) {
  const body = $("#lbBody"), z = on === undefined ? !body.classList.contains("zoom") : on;
  body.classList.toggle("zoom", z);
  $("#lbZoom").innerHTML = z ? '<span class="zt">Fit </span>−' : '<span class="zt">Zoom </span>+';
  $("#lbZoom").setAttribute("aria-label", z ? "Fit to screen" : "Zoom in");
  $("#lbZoom").setAttribute("aria-pressed", z);
  if (on === undefined) body.scrollTop = 0;
}
function closeView() {
  $("#lbBody").querySelectorAll("video").forEach((v) => v.pause());
  $("#lb").hidden = true; document.body.style.overflow = "";
  const t = document.querySelector(`.tile[data-i="${open}"]`); if (t) t.focus({ preventScroll: true });
  open = -1;
}

const isWork = !!$("#grid"), isHome = !!$("#catCards");
if (isWork) {
  $("#brandSel").addEventListener("change", (e) => { brand = e.target.value; render(); });
  $("#catSel").addEventListener("change", (e) => setCat(e.target.value));
  $("#subSel").addEventListener("change", (e) => { sub = e.target.value; render(); });
  $("#grid").addEventListener("click", (e) => { const t = e.target.closest(".tile"); if (t) view(+t.dataset.i); });
  // "View more" under the grid
  $("#grid").insertAdjacentHTML("afterend", `<div class="morewrap"><button type="button" class="morebtn" id="moreBtn" hidden></button></div>`);
  $("#moreBtn").addEventListener("click", showMore);
  // Arrow buttons for the sideways stories row
  $("#grid").insertAdjacentHTML("beforebegin", `<div class="hnav" id="hnav" hidden><button type="button" class="hbtn" data-dir="-1" aria-label="Scroll left">←</button><button type="button" class="hbtn" data-dir="1" aria-label="Scroll right">→</button></div>`);
  $("#hnav").addEventListener("click", (e) => {
    const b = e.target.closest("[data-dir]"); if (!b) return;
    const g = $("#grid"), t = g.querySelector(".tile"), step = t ? t.offsetWidth + 20 : 300;
    g.scrollBy({ left: +b.dataset.dir * step * Math.max(1, Math.floor(g.clientWidth / step)), behavior: "smooth" });
  });
  $("#lbPrev").onclick = () => view(open - 1);
  $("#lbNext").onclick = () => view(open + 1);
  $("#lbClose").onclick = closeView;
  // Zoom: the button or a click on the picture switches between fit-to-screen and full size
  $("#lbZoom").onclick = () => zoom();
  $("#lbBody").addEventListener("click", (e) => { if (e.target.tagName === "IMG") zoom(); });
  document.addEventListener("keydown", (e) => {
    if ($("#lb").hidden) return;
    if (e.key === "Escape") closeView();
    else if (e.key === "Tab") { // keep Tab inside the viewer
      const f = [...$("#lb").querySelectorAll("button:not([hidden]), video[controls]")].filter((x) => x.offsetParent);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!$("#lb").contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
    else if (e.key === "ArrowRight") view(open + 1);
    else if (e.key === "ArrowLeft") view(open - 1);
  });
  const fromHash = () => { const h = location.hash.slice(1); setCat(CATEGORIES.some((c) => c.id === h) ? h : "all", true); };
  window.addEventListener("hashchange", fromHash);
  fromHash();
}
if (isHome) {
  // Old links like index.html#gifs now live on the work page
  if (CATEGORIES.some((c) => c.id === location.hash.slice(1))) location.replace("work.html" + location.hash);
  renderCards();
}

if ($("#toolList")) $("#toolList").innerHTML = TOOLS.map((t) => `<a class="tl" href="${esc(t.link)}" target="_blank" rel="noopener"><div class="top"><b>${esc(t.title)}</b><em aria-hidden="true">↗</em></div><span>${esc(t.note)}</span><small>${esc(t.tech)}</small></a>`).join("");
if ($("#apps")) $("#apps").innerHTML = APPS.map(([n, d]) => `<span><img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(d)}&sz=64" alt="" width="20" height="20" loading="lazy" onerror="this.remove()">${esc(n)}</span>`).join("");
if ($("#skills")) $("#skills").innerHTML = SKILLS.map((s) => `<span>${esc(s)}</span>`).join("");
if ($("#quotes") && typeof TESTIMONIALS !== "undefined") {
  const QC = [["#E8D6D4", "var(--smm)"], ["#DCDEEA", "var(--fds)"], ["#D6DFE8", "var(--whit)"]];
  $("#quotes").innerHTML = TESTIMONIALS.map((t, i) => {
    const [lead, ...rest] = t.quote, [tint, col] = QC[i % QC.length];
    const ini = t.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
    return `<figure class="q" style="--t:${tint};--c:${col}"><blockquote><p class="lead">${esc(lead)}</p>${rest.map((p) => `<p class="rest">${esc(p)}</p>`).join("")}</blockquote>${rest.length || lead.length > 200 ? `<button class="qmore" aria-expanded="false">Read full recommendation</button>` : ""}<figcaption>${t.photo ? `<img class="av" src="${esc(t.photo)}" alt="" width="56" height="56" loading="lazy">` : `<i aria-hidden="true">${esc(ini)}</i>`}<span><b>${esc(t.name)}</b><small>${esc(t.role)}</small><small>${esc(t.note || "")}</small></span></figcaption></figure>`;
  }).join("");
  $("#quotes").addEventListener("click", (e) => {
    const b = e.target.closest(".qmore"); if (!b) return;
    const open = b.closest(".q").classList.toggle("open");
    b.setAttribute("aria-expanded", open); b.textContent = open ? "Show less" : "Read full recommendation";
  });
  if (typeof LINKEDIN_RECS !== "undefined" && $("#recsLink")) $("#recsLink").href = LINKEDIN_RECS;
}
if ($("#mailLink")) { $("#mailLink").href = "mailto:" + EMAIL; $("#mailLink").textContent = EMAIL; }

// Auto-add images from the repo (only on the live github.io site)
(async function autoAdd() {
  const host = location.hostname;
  if (!host.endsWith(".github.io") || (!isWork && !isHome)) return;
  const owner = host.split(".")[0];
  const first = location.pathname.split("/")[1];
  const repo = first && !first.includes(".") ? first : host;
  // Get the repo's file list. GitHub's API allows 60 calls an hour per visitor, so:
  // 1) reuse a list cached in this browser for 5 minutes (new uploads show up quickly),
  // 2) ask GitHub, 3) fall back to jsDelivr, 4) as a last resort use an older cached list.
  const KEY = `tree:${owner}/${repo}`, HOUR = 5 * 6e4;
  const readCache = () => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } };
  const getTree = async () => {
    const c = readCache();
    if (c && Date.now() - c.t < HOUR) return c.tree;
    try {
      const r = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/trees/HEAD?recursive=1`);
      if (r.ok) { const tree = (await r.json()).tree; try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), tree })); } catch (e) {} return tree; }
    } catch (e) {}
    try {
      const r = await fetch(`https://data.jsdelivr.com/v1/packages/gh/${owner}/${repo}@main?structure=flat`);
      if (r.ok) return (await r.json()).files.map((f) => ({ path: f.name.replace(/^\//, ""), type: "blob" }));
    } catch (e) {}
    return c ? c.tree : null;
  };
  try {
    const tree = await getTree();
    if (!tree) return;
    RAW.base = `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/`;
    const used = new Set(WORK.flatMap((w) => [w.img, ...(w.steps || []).map((s) => s.img)]).filter(Boolean));
    const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const files = tree.filter((f) => f.type === "blob" && (/^images\/.+\.(png|jpe?g|gif|webp|svg|mp4|webm|mov|m4v)$/i.test(f.path) || /\.gif$/i.test(f.path)) && !used.has(f.path))
      .sort((a, b) => a.path.replace(/\.[^.]+$/, "").localeCompare(b.path.replace(/\.[^.]+$/, ""), undefined, { numeric: true }));
    let added = 0;
    for (const f of files) {
      const parts = f.path.split("/");
      while (parts[0] === "images" && parts[1] === "images") parts.shift(); // tolerate images/images/... uploads
      const name = parts.pop().replace(/\.[^.]+$/, "");
      const folder = parts[0] === "images" && parts[1] && CATEGORIES.find((c) => c.id === parts[1].toLowerCase());
      const C = folder || (/\.gif$/i.test(f.path) ? CATEGORIES.find((c) => c.id === "gifs") : null);
      if (!C) continue;
      // Old email folders black-friday/ and cyber-monday/ now count as BFCM 2026
      const ALIAS = C.id === "emails" ? { "black-friday": "bfcm-2026", "cyber-monday": "bfcm-2026" } : {};
      const subName = folder ? C.subs.find((s) => parts.slice(2).some((p) => (ALIAS[slug(p)] || slug(p)) === slug(s))) || "" : "";
      const p = f.path.toLowerCase();
      // A brand folder (smm, fds, whitchurch, smm-fds) wins; otherwise guess from the path.
      const FOLDER_BRANDS = { smm: ["SMM"], fds: ["FDS"], whitchurch: ["Whitchurch"], "smm-fds": ["SMM", "FDS"] };
      const fromFolder = parts.map((x) => FOLDER_BRANDS[slug(x)]).find(Boolean);
      const brands = fromFolder ? [...fromFolder] : [];
      if (!fromFolder && /smm|sweet[-_ ]?mouthful/.test(p)) brands.push("SMM");
      if (!fromFolder && /fds|freeze[-_ ]?dried/.test(p)) brands.push("FDS");
      if (!fromFolder && /whitchurch/.test(p)) brands.push("Whitchurch");
      let title = name.replace(/[-_ ]?ezgif\.com|[-_ ]?resize[-_ ]to[-_ ]kb[-_ ]converter|(?:[-_ ](?:crop|optimi[sz]e|resize|gif[-_ ]maker|speed|cut|compressed|final|copy))+$/gi, " ").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim().replace(/^./, (c) => c.toUpperCase());
      title = title.replace(/^(?:(?:smm|fds|whitchurch|sweet mouthful mixes|freeze dried sweets)\s+)+/i, "").replace(/^./, (c) => c.toUpperCase());
      if (!title) title = C.label.replace(/s$/, "");
      const at = WORK.map((w) => w.cat).lastIndexOf(C.id);
      WORK.splice(at + 1, 0, { cat: C.id, sub: subName, title, img: f.path, brand: brands.length > 1 ? brands : brands[0] || "", year: "", note: "" });
      added++;
    }
    if (added) { prep(); if (isWork) render(); if (isHome) renderCards(); }
  } catch (e) { /* offline or rate-limited: keep the manual list */ }
})();
