/* Results page checks: run in case-studies.html (browser console or tool), returns a list of failures ([] = pass). */
(() => {
  const ids = [...document.querySelectorAll("#csList .csv")].map((a) => a.id), fails = [];
  if (ids.slice(0, 3).join() !== "cs1,cs3,cs9") fails.push("top three are " + ids.slice(0, 3));
  if (ids.length !== CASES.length || new Set(ids).size !== ids.length) fails.push("a result is missing or repeated: " + ids);
  CASES.forEach((w, i) => { if (!document.querySelector(`#cs${i + 1} .sec-title`).textContent.includes(titleCase(w.title))) fails.push("cs" + (i + 1) + " is the wrong result"); });
  return fails;
})();
