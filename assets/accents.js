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
})();
