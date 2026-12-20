/* Homepage checks: run in index.html (browser console or tool), returns a list of failures ([] = pass). */
(() => {
  const fails = [], ok = (c, m) => c || fails.push(m);
  const rules = [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules]; } catch { return []; } });
  const text = rules.map((r) => r.cssText).join("\n");
  ok(/@view-transition/.test(text), "no @view-transition rule");
  ok(getComputedStyle(document.querySelector(".bar")).viewTransitionName === "bar", "header has no view-transition-name");
  ok(document.querySelector(".feat.bf").getAttribute("href") === "case-studies.html#cs9", "Black Friday card does not open its case study");
  ok(document.querySelector(".feat.wf").getAttribute("href") === "case-studies.html#cs3", "Welcome card does not open its case study");
  ok(document.querySelector(".hero-txt p").textContent.length < 170, "hero copy still long");
  const sda = CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
  const rv = document.querySelector(".feat.rv");
  if (matchMedia("(prefers-reduced-motion: no-preference)").matches && sda) {
    ok(rv && getComputedStyle(rv).animationTimeline.includes("view"), "reveals not driven by scroll timeline");
  }
  return fails;
})();
