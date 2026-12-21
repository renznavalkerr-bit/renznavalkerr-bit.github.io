/* Homepage checks: run in index.html (browser console or tool), returns a list of failures ([] = pass). */
(() => {
  const fails = [], ok = (c, m) => c || fails.push(m);
  const rules = [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules]; } catch { return []; } });
  const text = rules.map((r) => r.cssText).join("\n");
  ok(/@view-transition/.test(text), "no @view-transition rule");
  ok(getComputedStyle(document.querySelector(".bar")).viewTransitionName === "bar", "header has no view-transition-name");
  ok(document.querySelector("#csTeaser a").getAttribute("href") === "case-studies.html#cs9", "Black Friday result does not open its case study");
  ok(document.querySelector(".olist a").getAttribute("href") === "work.html#emails", "Email row does not open the emails");
  ok(document.querySelector("#kind-words a[href='#contact']"), "no way to get in touch after the recommendations");
  ok(document.querySelector(".hero-txt p").textContent.length < 170, "hero copy still long");
  ok(document.querySelector(".bar .peek-logo") && !document.querySelector(".bar .deck"), "homepage logo is not the shared one");
  ok(document.querySelector("#deckTpl").content.querySelector(".deck") && document.querySelectorAll(".peek-ic > g").length === 4, "the skate-off to Off the Clock is missing its parts");
  const sda = CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
  const rv = document.querySelector(".olist a.rv");
  if (matchMedia("(prefers-reduced-motion: no-preference)").matches && sda) {
    ok(rv && getComputedStyle(rv).animationTimeline.includes("view"), "reveals not driven by scroll timeline");
  }
  return fails;
})();
