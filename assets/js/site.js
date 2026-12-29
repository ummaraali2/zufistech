/* Zufis Technologies - progressive enhancement only.
   Every page works with this file absent. */

(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Masthead: mark when the page has scrolled off the top ---- */
  var masthead = document.querySelector(".masthead");
  if (masthead) {
    var lift = function () {
      masthead.setAttribute("data-lifted", window.scrollY > 8 ? "true" : "false");
    };
    lift();
    window.addEventListener("scroll", lift, { passive: true });
  }

  /* ---- Mobile navigation ---- */
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") === "true";
      nav.setAttribute("data-open", open ? "false" : "true");
      burger.setAttribute("aria-expanded", open ? "false" : "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.getAttribute("data-open") === "true") {
        nav.setAttribute("data-open", "false");
        burger.setAttribute("aria-expanded", "false");
        burger.focus();
      }
    });
  }

  /* ---- Hero glass: panes track the pointer, nothing moves on its own ---- */
  var stack = document.querySelector(".stack");
  if (stack && !reduced && window.matchMedia("(pointer: fine)").matches) {
    var panes = Array.prototype.slice.call(stack.querySelectorAll(".pane"));
    var depths = [16, 26, 10, 20];
    var frame = null;

    var move = function (e) {
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = null;
        var box = stack.getBoundingClientRect();
        var x = (e.clientX - box.left) / box.width - 0.5;
        var y = (e.clientY - box.top) / box.height - 0.5;
        panes.forEach(function (pane, i) {
          var d = depths[i] || 14;
          pane.style.transform =
            "translate3d(" + (-x * d).toFixed(2) + "px," +
            (-y * d).toFixed(2) + "px,0)";
        });
      });
    };

    var rest = function () {
      panes.forEach(function (pane) { pane.style.transform = ""; });
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseleave", rest);
  }

  /* ---- Footer year ---- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
