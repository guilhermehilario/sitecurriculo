/* ============================================
   SCROLL REVEAL — animação de entrada por viewport
   ============================================ */
(function () {
  "use strict";

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    revealElements.forEach(function (el) {
      if (!el.classList.contains("visible")) {
        observer.observe(el);
      }
    });
  } else {
    // Fallback: mostra tudo sem animação
    revealElements.forEach(function (el) {
      el.classList.add("visible");
    });
  }
})();
