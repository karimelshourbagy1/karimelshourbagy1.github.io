/* Shared accent-theme bootstrap: runs in <head> to avoid a color flash. */
(function () {
  try {
    var a = localStorage.getItem("kos.accent") || "";
    if (a && a !== "gold") document.documentElement.setAttribute("data-accent", a);
  } catch (e) {}

  window.cycleAccent = function () {
    var order = ["gold", "teal", "rose"];
    var labels = { gold: "ذهبي", teal: "تركواز", rose: "وردي" };
    var cur = "gold";
    try { cur = localStorage.getItem("kos.accent") || "gold"; } catch (e) {}
    var next = order[(order.indexOf(cur) + 1) % order.length];
    try { localStorage.setItem("kos.accent", next); } catch (e) {}
    if (next === "gold") document.documentElement.removeAttribute("data-accent");
    else document.documentElement.setAttribute("data-accent", next);
    var btn = document.getElementById("acc");
    if (btn) { btn.title = "اللون: " + labels[next]; btn.setAttribute("aria-label", "تغيير لون الموقع — الحالي " + labels[next]); }
    return next;
  };
  function paintHeader() {
    var thm = document.getElementById("thm");
    var acc = document.getElementById("acc");
    if (thm) {
      var attr = document.documentElement.getAttribute("data-theme");
      var dark = attr ? attr === "dark" : (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
      thm.textContent = dark ? "☀" : "☾";
      thm.title = dark ? "الوضع الفاتح" : "الوضع الداكن";
      thm.setAttribute("aria-label", thm.title);
      if (!thm.__wired) {
        thm.__wired = 1;
        thm.addEventListener("click", function () { setTimeout(paintHeader, 30); });
      }
    }
    if (acc) {
      acc.innerHTML = '<i style="display:block;width:12px;height:12px;border-radius:50%;background:var(--gold,#9A742B);margin:auto"></i>';
      acc.title = "تغيير لون الموقع";
      acc.setAttribute("aria-label", "تغيير لون الموقع");
      if (!acc.__wired) {
        acc.__wired = 1;
        acc.addEventListener("click", function () { setTimeout(paintHeader, 30); });
      }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", paintHeader);
  else paintHeader();
  window.cycleAccent = (function (orig) {
    return function () {
      var r = orig.apply(this, arguments);
      setTimeout(paintHeader, 30);
      return r;
    };
  })(window.cycleAccent);
})();
