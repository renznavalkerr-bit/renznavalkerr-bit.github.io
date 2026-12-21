/* Work page checks: run in work.html (browser console or tool), returns a list of failures ([] = pass). */
(() => {
  const fails = [], b = document.querySelector("#brandSel"), more = document.querySelector("#moreBtn");
  for (const v of [...b.options].map((o) => o.value)) {
    b.value = v; b.dispatchEvent(new Event("change"));
    const tiles = document.querySelectorAll("#grid .tile").length;
    if (tiles !== Math.min(PAGE, shown.length)) fails.push(`${v}: ${tiles} tiles for ${shown.length} pieces`);
    if (more.hidden !== shown.length <= PAGE) fails.push(`${v}: View more button is wrong for ${shown.length} pieces`);
  }
  b.value = "all"; b.dispatchEvent(new Event("change"));
  return fails;
})();
