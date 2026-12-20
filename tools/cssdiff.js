/* CSS merge check: paste into a page's console (or run via a browser tool) and await it.
   Captures computed styles of every element, swaps the page's stylesheets for styles.css + the page's own
   extras, captures again, puts the old sheets back and returns the differences. [] means the merge changed nothing. */
(async () => {
  const OWN = ["home.css", "offclock.css", "oc-extras.css"]; // page-specific files that stay separate
  const PROPS = ["display", "position", "color", "background-color", "background-image", "font-family", "font-size", "font-weight",
    "line-height", "margin", "padding", "width", "height", "grid-template-columns", "border-radius", "border", "opacity", "transform", "gap", "box-shadow"];
  const snap = () => new Map([...document.querySelectorAll("body *")].map((el) => { const s = getComputedStyle(el); return [el, PROPS.map((p) => s.getPropertyValue(p)).join("|")]; }));
  const links = [...document.querySelectorAll('link[rel="stylesheet"]')].filter((l) => !/fonts\.googleapis/.test(l.href));
  const load = (href) => new Promise((ok, no) => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; l.onload = () => ok(l); l.onerror = () => no(new Error("missing " + href)); document.head.append(l); });
  const before = snap();
  const added = [];
  added.push(await load("styles.css?t=" + Date.now()));
  for (const l of links) { const f = l.href.split("/").pop().split("?")[0]; if (OWN.includes(f)) added.push(await load(f + "?t=" + Date.now())); }
  links.forEach((l) => (l.disabled = true));
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const after = snap();
  added.forEach((l) => l.remove()); links.forEach((l) => (l.disabled = false));
  const diffs = [];
  before.forEach((b, el) => { const now = after.get(el); if (now === undefined || now === b) return; const a = now.split("|"), o = b.split("|");
    PROPS.forEach((p, j) => { if (a[j] !== o[j]) diffs.push(`${el.tagName.toLowerCase()}.${[...el.classList].join(".")} ${p}: ${o[j]} -> ${a[j]}`); }); });
  return diffs.slice(0, 40).concat(diffs.length > 40 ? [`...and ${diffs.length - 40} more`] : []);
})();
