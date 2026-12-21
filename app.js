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
let cat = "best", sub = "All", brand = "all", shown = [], open = -1;
// "Everything" on the work page shows this many pieces at first, then a "View more" button adds the next lot
const PAGE = 15;
let limit = PAGE;

function brandsOf(w) { return [...new Set([].concat(w.brand || []).map((b) => (b === "FDS Wholesale" ? "FDS" : b)).filter((b) => BRAND_GROUPS.some((g) => g.id === b)))]; }
const group = (id) => BRAND_GROUPS.find((g) => g.id === id);
const RAW = { base: "" };
function src(p) { return encodeURI(p); }
// thumbs.js (made by make-thumbs.sh) lists the pictures that have light copies: "s" for the grid, "l" for the viewer.
// Anything without one, or replaced since, loads the original.
const FILES = typeof THUMBS === "undefined" ? {} : THUMBS, CHANGED = new Set();
function small(p, size) {
  if (!FILES[p] || CHANGED.has(p) || /\.svg$/i.test(p)) return p;
  if (isVid(p) || /\.gif$/i.test(p)) return size === "s" ? `thumbs/s/${p.slice(7)}.mp4` : p;
  return `thumbs/${size}/${p.slice(7)}.webp`;
}
const isVid = (p) => /\.(mp4|webm|mov|m4v)$/i.test(p || "");
function imgTag(p, alt, extra = "", full = false, shape = "") {
  // In the grid, hold a space the rough shape of the piece until it loads, so nothing jumps about
  const box = shape && RATIO[shape] ? ` style="aspect-ratio:auto ${RATIO[shape]}"` : "";
  if (isVid(small(p, full ? "l" : "s"))) { // videos (and GIFs in the grid): silent loop in the grid, sound and controls in the viewer
    const fb = RAW.base && isVid(p) ? ` data-raw="${esc(RAW.base + src(p))}" onerror="if(this.dataset.raw&&this.src!==this.dataset.raw)this.src=this.dataset.raw"` : "";
    return `<video src="${esc(src(small(p, full ? "l" : "s")))}" aria-label="${esc(alt)}" playsinline loop ${full ? "controls autoplay" : 'muted autoplay preload="metadata"'}${box}${fb}></video>`;
  }
  return `<img src="${esc(src(small(p, full ? "l" : "s")))}" alt="${esc(alt)}" decoding="async"${extra}${box}${RAW.base ? ` data-raw="${esc(RAW.base + src(p))}" onerror="if(this.dataset.raw&&this.src!==this.dataset.raw)this.src=this.dataset.raw"` : ""}>`;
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
const real = (w) => firstImg(w);
function brandNames(w) { return [].concat(w.brand || []).map((b) => BRANDS[b] || "").filter(Boolean).join(" + "); }
function metaLine(w) { return [w.C.label, w.sub && w.sub !== w.title ? w.sub : "", brandNames(w), w.year].filter(Boolean).join(" · "); }

// Placeholders show only while a category has no real work, and never when a brand is picked.
function pieces(catId, brandId, subName) {
  // Case studies live on their own page (case-studies.html), not in the grid
  const list = WORK.filter((w) => !w.case && (catId === "all" || w.cat === catId) && (!subName || subName === "All" || w.sub === subName));
  if (brandId !== "all") return list.filter((w) => real(w) && brandsOf(w).includes(brandId));
  const hasReal = new Set(WORK.filter((w) => !w.case && real(w)).map((w) => w.cat));
  const out = list.filter((w) => real(w) || !hasReal.has(w.cat));
  return [...out.filter(real), ...out.filter((w) => !real(w))]; // real work first
}

/* ---------- Home: one card per category, linking to the work page ---------- */
// Emails, website and flows have their own big features in index.html; the rest are links. A type with no work yet (GIFs, for now) stays off until something is uploaded
const FEATURED = ["emails", "web", "flows"];
function renderCards() {
  $("#catCards").innerHTML = CATEGORIES.filter((c) => !FEATURED.includes(c.id) && pieces(c.id, "all").some(real)).map((c) => `<a href="work.html#${c.id}">${esc(c.label)} <span aria-hidden="true">→</span></a>`).join("");
}

/* ---------- Work page: filters, grid and viewer ---------- */
// "Everything" takes one piece from each type in turn, so the first screen shows the full range
function mix(list) {
  const ready = list.filter(real), rows = CATEGORIES.map((c) => ready.filter((w) => w.cat === c.id)), out = [];
  for (let i = 0; out.length < ready.length; i++) rows.forEach((r) => { if (r[i]) out.push(r[i]); });
  return [...out, ...list.filter((w) => !real(w))];
}
// Emails and flows are very tall, so the mixed grid shows just the top of them
const isLong = (w) => w.cat === "emails" || w.cat === "flows";
// The work page opens on the best pieces (PICKS in data.js), in the order they're listed
const picked = () => Object.keys(PICKS).map((p) => WORK.find((w) => firstImg(w) === p)).filter(Boolean);
function opt(v, label, n, sel) { return `<option value="${esc(v)}"${sel ? " selected" : ""}>${esc(label)}${n == null ? "" : ` (${n})`}</option>`; }
function renderNav() {
  $("#brandSel").innerHTML = opt("all", "All brands", null, brand === "all") + BRAND_GROUPS.map((g) => opt(g.id, g.label, pieces("all", g.id).length, brand === g.id)).join("");
  $("#brandWrap").style.setProperty("--c", group(brand) ? group(brand).color : "var(--ink)");
  $("#catSel").innerHTML = opt("best", "Best work", picked().length, cat === "best") + opt("all", "Everything", pieces("all", brand).length, cat === "all") + CATEGORIES.map((c) => opt(c.id, c.label, pieces(c.id, brand).length, c.id === cat)).join("");
  const C = CATEGORIES.find((c) => c.id === cat);
  $("#subWrap").hidden = !(C && C.subs.length);
  $("#subSel").innerHTML = C && C.subs.length ? ["All", ...C.subs].map((x) => opt(x, x === "All" ? "All " + C.label.toLowerCase() : x, null, x === sub)).join("") : "";
}
function render() {
  renderNav();
  const C = CATEGORIES.find((c) => c.id === cat);
  $("#blurb").textContent = C ? C.blurb : cat === "best" ? "A few favourites to start with. Pick a brand or a type above to see more." : "A mix of everything. Pick a brand or a type above to narrow it down.";
  shown = cat === "best" ? picked() : pieces(cat, brand, sub);
  if (cat === "all") shown = mix(shown);
  // Emails and flows are long, so every tile is the same size and shows the top; click to see it all
  $("#grid").classList.toggle("fixed", cat === "emails" || cat === "flows");
  // Results strip: Emails get the general one, the welcome series gets its own numbers
  const cs = $("#csLink"), wf = cat === "flows" && (sub === "All" || sub === "Welcome series");
  cs.hidden = !(cat === "emails" || wf);
  if (!cs.hidden) {
    cs.href = wf ? "case-studies.html#cs3" : "case-studies.html";
    cs.innerHTML = wf ? `<span><b>Welcome flow results</b>What the welcome series earned, in numbers</span><i>See the numbers <em aria-hidden="true">→</em></i>` : `<span><b>Results &amp; Insights</b>Real numbers and graphs behind the emails</span><i>More results <em aria-hidden="true">→</em></i>`;
  }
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
function estimate(w) { if (isLong(w)) return 5 / 3 + 0.24; if (w.cat === "popups" || w.cat === "web") return 0.5 + 0.24; const r = RATIO[w.C.shape].split("/"); return +r[1] / +r[0] + 0.24; }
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
function tileHTML(w, i) {
  const img = firstImg(w), bs = brandsOf(w), g = group(bs[0]);
  const tint = g ? g.tint : TINTS[w.n % TINTS.length];
  const media = img ? imgTag(img, w.title, ' loading="lazy"', false, cat === "emails" || cat === "flows" ? "" : w.C.shape) : `<div class="ph" style="aspect-ratio:${RATIO[w.C.shape]}">Coming soon</div>`;
  const count = w.steps ? `<span class="count">${w.steps.length} ${isLong(w) ? "email" : "picture"}${w.steps.length === 1 ? "" : "s"}</span>` : "";
  return `<button class="tile${isLong(w) ? " long" : ""}" data-i="${i}"><div class="img" style="--t:${tint}">${media}${count}</div><div class="cap">${graphicOnly(w) ? "" : `<h2>${esc(titleCase(w.title))}</h2>`}<div class="meta">${esc(metaLine(w))}</div>${cat === "best" ? `<p class="why">${esc(PICKS[firstImg(w)])}</p>` : ""}</div></button>`;
}
function moreBtn() {
  const left = shown.length - limit, b = $("#moreBtn");
  if (cat === "best") { b.hidden = false; b.textContent = `See all ${pieces("all", "all").length} pieces`; return; }
  b.hidden = left <= 0;
  b.innerHTML = `View more <span>${left} more to see</span>`;
}
function showMore() {
  if (cat === "best") { setCat("all"); $("#work").scrollIntoView(); $("#catSel").focus({ preventScroll: true }); return; }
  const from = limit;
  limit = Math.min(shown.length, limit + PAGE);
  const added = place(from, limit, document.documentElement.classList.contains("motion"));
  if (added[0]) added[0].focus({ preventScroll: true });
  moreBtn();
}
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (typeof isWork !== "undefined" && isWork && shown.length && !flat() && colCount() !== nCols) layout(); }, 200); });
function setCat(id, keepHash) {
  if (id !== "all" && !CATEGORIES.some((c) => c.id === id)) id = "best";
  cat = id; sub = "All"; render();
  if (!keepHash) history.replaceState(null, "", id === "best" ? location.pathname : "#" + id);
}
// Emails are graphics with their own hero, so their tiles show no title
function graphicOnly(w) { return w.cat === "emails"; }
function phBox(shape) { return `<div class="ph" style="aspect-ratio:${RATIO[shape]};width:min(${shape === "story" ? "340px" : shape === "email" || shape === "popup" || shape === "product" ? "460px" : "900px"},calc(100vw - 2 * var(--pad)))">Coming soon</div>`; }
function view(i) {
  open = (i + shown.length) % shown.length;
  while (isWork && open >= limit && limit < shown.length) showMore();
  const w = shown[open];
  $("#lbTitle").textContent = graphicOnly(w) ? (w.sub ? `${w.sub} email` : "Email") : titleCase(w.title);
  $("#lbMeta").textContent = metaLine(w);
  const body = $("#lbBody");
  body.className = "lbbody" + (w.steps && w.steps.length > 1 ? " steps" : "");
  let h = "";
  if (w.steps) h = w.steps.map((s, k) => `<figure><figcaption>${isLong(w) ? `Email ${k + 1}: ` : ""}${esc(s.label)}</figcaption>${s.img ? imgTag(s.img, `${w.title}, ${isLong(w) ? `email ${k + 1}` : s.label}`, "", true) : phBox(w.C.shape)}</figure>`).join("");
  else h = `<figure>${w.img ? imgTag(w.img, w.title, "", true) : phBox(w.C.shape)}</figure>`;
  body.innerHTML = h;
  const old = document.querySelector(".lbnote"); if (old) old.remove();
  if (w.note) body.insertAdjacentHTML("afterend", `<p class="lbnote">${esc(w.note)}${w.link ? ` <a href="${esc(w.link)}" target="_blank" rel="noopener">Visit the website ↗</a>` : ""}</p>`);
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
  $("#brandSel").addEventListener("change", (e) => { brand = e.target.value; if (cat === "best") setCat("all"); else render(); });
  $("#catSel").addEventListener("change", (e) => setCat(e.target.value));
  $("#subSel").addEventListener("change", (e) => { sub = e.target.value; render(); });
  $("#grid").addEventListener("click", (e) => { const t = e.target.closest(".tile"); if (t) view(+t.dataset.i); });
  // Results strip above the grid (its text is set in render(), for Emails and the welcome series)
  $("#grid").insertAdjacentHTML("beforebegin", `<a class="cslink" id="csLink" href="case-studies.html" hidden><span><b>Results &amp; Insights</b>Real numbers and graphs behind the emails</span><i>More results <em aria-hidden="true">→</em></i></a>`);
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
      const f = [...$("#lb").querySelectorAll("button:not([hidden]), a[href], video[controls]")].filter((x) => x.offsetParent);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!$("#lb").contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
    else if (e.key === "ArrowRight") view(open + 1);
    else if (e.key === "ArrowLeft") view(open - 1);
  });
  const fromHash = () => { let raw = location.hash.slice(1); try { raw = decodeURIComponent(raw); } catch (e) {} const [h, s] = raw.split("~"); setCat(h, true); const C = CATEGORIES.find((c) => c.id === h); if (s && C && C.subs.includes(s)) { sub = s; render(); } };
  window.addEventListener("hashchange", fromHash);
  fromHash();
}
if (isHome) {
  // Old links like index.html#gifs now live on the work page
  if (CATEGORIES.some((c) => c.id === location.hash.slice(1))) location.replace("work.html" + location.hash);
  renderCards();
}

if ($("#toolList")) $("#toolList").innerHTML = TOOLS.map((t) => `<a class="tl" href="${esc(t.link)}"${/^https?:/.test(t.link) ? ' target="_blank" rel="noopener"' : ""}><div class="top"><b>${esc(t.title)}</b><em aria-hidden="true">↗</em></div><span>${esc(t.note)}</span><small>${esc(t.tech)}</small></a>`).join("");
if ($("#apps")) $("#apps").innerHTML = APPS.map(([n, d]) => `<span><img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(d)}&sz=64" alt="" width="20" height="20" loading="lazy" onerror="this.remove()">${esc(n)}</span>`).join("");
if ($("#apps")) {
  const box = $("#apps"); box.classList.add("closed");
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "apps-more";
  btn.setAttribute("aria-expanded", "false"); btn.textContent = "Show all " + APPS.length + " apps";
  btn.addEventListener("click", () => { const open = box.classList.toggle("closed") === false; btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? "Show fewer apps" : "Show all " + APPS.length + " apps"; });
  box.after(btn);
}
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
if ($("#csTeaser")) {
  // Homepage: a few case-study tiles that open the full cards on the case-studies page
  $("#csTeaser").innerHTML = WORK.filter((w) => w.case).map((w, i) => ({ w, i })).filter(({ i }) => [0, 1, 2, 4].includes(i)).map(({ w, i }) => {
    // The first tile leads, with its real monthly chart
    const ch = i === 0 && w.case.chart, max = ch && Math.max(...ch.bars.map((b) => b[1]));
    return `<a href="case-studies.html#cs${i + 1}"><b>${esc(w.case.big)}</b><span>${esc(titleCase(w.title))}</span><em>${esc(w.case.head)}</em>${ch ? `<div class="mini-bars" aria-hidden="true">${ch.bars.map((b) => `<i${b[3] ? ' class="hot"' : ""} style="height:${Math.round(b[1] / max * 100)}%"></i>`).join("")}</div><small>${esc(ch.title)}. ${esc(ch.sub)}</small>` : ""}</a>`;
  }).join("");
}
if ($("#mailLink")) { $("#mailLink").href = "mailto:" + EMAIL; $("#mailLink").textContent = EMAIL; }

// Auto-add images from the repo (GitHub Pages + Vercel)
(async function autoAdd() {
  if (!isWork && !isHome) return;

  const owner = "renznavalkerr-bit";
  const repo = "renznavalkerr-bit.github.io";
  // Get the repo's file list. GitHub's API allows 60 calls an hour per visitor, so:
  // 1) reuse a list cached in this browser for 5 minutes (new uploads show up quickly),
  // 2) ask GitHub, 3) use an older cached list, 4) as a last resort use the list in thumbs.js.
  const KEY = `tree:${owner}/${repo}`, HOUR = 5 * 6e4;
  const readCache = () => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } };
  const getTree = async () => {
    const c = readCache();
    if (c && Date.now() - c.t < HOUR) return c.tree;
    try {
      const r = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/trees/HEAD?recursive=1`);
      if (r.ok) { const tree = (await r.json()).tree; try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), tree })); } catch (e) {} return tree; }
    } catch (e) {}
    return c ? c.tree : Object.keys(FILES).map((path) => ({ path, type: "blob" }));
  };
  try {
    const tree = await getTree();
    if (!tree) return;
    RAW.base = `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/`;
    tree.forEach((f) => { if (FILES[f.path] && f.size && f.size !== FILES[f.path]) CHANGED.add(f.path); });
    const used = new Set(WORK.flatMap((w) => [w.img, ...(w.steps || []).map((s) => s.img)]).filter(Boolean));
    const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const files = tree.filter((f) => f.type === "blob" && (/^images\/.+\.(png|jpe?g|gif|webp|svg|mp4|webm|mov|m4v)$/i.test(f.path) || /\.gif$/i.test(f.path)) && !used.has(f.path))
      .sort((a, b) => {
        // Emails: newest upload first. One with no date yet is newer than the last make-thumbs.sh run, so it goes first.
        const em = /^images\/emails\//, when = (f) => (typeof UPLOADED === "undefined" ? {} : UPLOADED)[f.path] || Infinity;
        return (em.test(a.path) && em.test(b.path) && when(b) - when(a)) || a.path.replace(/\.[^.]+$/, "").localeCompare(b.path.replace(/\.[^.]+$/, ""), undefined, { numeric: true });
      });
    let added = 0;
    const seen = {}; // same name twice in one type: the second becomes "… 2"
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
      // "1-abandoned-cart-flow" and "1pop-up" use the number for order only
      title = title.replace(/^\d{1,2}\s?(?=[a-z])(?!k?g\b)/i, "").replace(/\bpop up\b/gi, "pop-up").replace(/\b(bfcm|vip|fds)\b/gi, (m) => m.toUpperCase()).replace(/^./, (c) => c.toUpperCase());
      if (!title) title = C.label.replace(/s$/, "");
      title = TITLES[[...parts.slice(1), f.path.split("/").pop()].join("/")] || title;
      const key = `${C.id} ${title}`; seen[key] = (seen[key] || 0) + 1;
      if (seen[key] > 1) title += ` ${seen[key]}`;
      const at = WORK.map((w) => w.cat).lastIndexOf(C.id);
      WORK.splice(at + 1, 0, { cat: C.id, sub: subName, title, img: f.path, brand: brands.length > 1 ? brands : brands[0] || "", year: "", note: "" });
      added++;
    }
    if (added) { prep(); if (isWork) render(); if (isHome) renderCards(); }
  } catch (e) { /* offline or rate-limited: keep the manual list */ }
})();
