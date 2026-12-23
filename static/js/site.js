(function () {
  "use strict";

  /* Theme toggle. The page starts light (see head.html); a visitor's pick is
     remembered for their next visit. */

  var root = document.documentElement;

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* private mode — the toggle still works for this page view */
      }
    });
  });
})();
