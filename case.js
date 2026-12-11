/* Case study slideshow */
(function () {
  var root = document.getElementById("case-study"); if (!root) return;
  var track = root.querySelector(".track"), slides = root.querySelectorAll(".slide"),
      tabs = root.querySelectorAll(".tab"), dots = root.querySelectorAll(".dots i"), cur = 0;
  function go(n) {
    cur = (n + slides.length) % slides.length;
    track.style.transform = "translateX(" + (-100 * cur) + "%)";
    slides.forEach(function (s, i) { var on = i === cur; s.classList.toggle("on", on); s.setAttribute("aria-hidden", on ? "false" : "true"); });
    tabs.forEach(function (t, i) { var on = i === cur; t.classList.toggle("on", on); t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
    dots.forEach(function (d, i) { d.classList.toggle("on", i === cur); });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { go(i); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { go(cur + (e.key === "ArrowRight" ? 1 : -1)); tabs[cur].focus(); }
    });
  });
  root.querySelector(".prev").addEventListener("click", function () { go(cur - 1); });
  root.querySelector(".next").addEventListener("click", function () { go(cur + 1); });
  var x0 = null, y0 = null;
  track.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  track.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
