/* ============================================
   NAVBAR — efeito de scroll + menu mobile
   ============================================ */
(function () {
  "use strict";

  // ----- Navbar scroll -----
  const navbar = document.getElementById("navbar");
  window.addEventListener(
    "scroll",
    function () {
      const y = window.scrollY;
      if (y > 20) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    },
    { passive: true },
  );

  // ----- Mobile toggle -----
  const toggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  if (toggle && navLinks) {
    toggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen);
    });
    document.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
      });
    });
  }
})();
