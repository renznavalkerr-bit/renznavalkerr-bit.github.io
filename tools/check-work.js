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
  // Emails and flows open wide enough to read; other pictures fit the screen
  for (const [id, wide] of [["emails", true], ["flows", true], ["banners", false]]) {
    setCat(id, true); view(0);
    if (document.querySelector("#lbBody").classList.contains("zoom") !== wide) fails.push(`${id}: opens at the wrong size`);
    closeView();
  }
  setCat("all", true);
  if (!document.querySelector("#deckTpl") || document.querySelectorAll(".peek-ic > g").length !== 4) fails.push("the skate-off to Off the Clock is missing its parts");
  return fails;
})();
