/* ============================================
   LIGHTBOX — galeria de capturas (prints)
   ============================================ */
(function () {
  "use strict";

  const thumbs = document.querySelectorAll(".pc-gallery .pc-thumb");
  const lightbox = document.getElementById("lightbox");

  if (!thumbs.length || !lightbox) return;

  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxCloseBtn = lightbox.querySelector(".lightbox-close");
  const sources = Array.from(thumbs).map(function (t) {
    const img = t.querySelector("img");
    return {
      // Usa a versão otimizada (WebP) quando disponível, com fallback para PNG
      src:
        img.getAttribute("data-full") ||
        img.getAttribute("src"),
      alt: img.getAttribute("alt") || "Captura",
    };
  });

  let current = 0;
  let lastTrigger = null;

  function lightboxShow(i) {
    current = (i + sources.length) % sources.length;
    lightboxImg.src = sources[current].src;
    lightboxImg.alt = sources[current].alt;
    lightboxCaption.textContent = sources[current].alt;
    lightboxCounter.textContent = current + 1 + " / " + sources.length;
  }

  function lightboxOpen(i) {
    lightboxShow(i);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxCloseBtn.focus();
  }

  function lightboxClose() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  }

  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener("click", function () {
      lastTrigger = thumb;
      lightboxOpen(i);
    });
  });

  lightbox
    .querySelectorAll("[data-lightbox-close]")
    .forEach(function (el) {
      el.addEventListener("click", lightboxClose);
    });

  lightbox.querySelector(".lightbox-prev").addEventListener("click", function () {
    lightboxShow(current - 1);
  });

  lightbox.querySelector(".lightbox-next").addEventListener("click", function () {
    lightboxShow(current + 1);
  });

  // Foco preso dentro do lightbox (a11y)
  lightbox.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    const focusables = lightbox.querySelectorAll(
      'button, [href], [tabindex]:not([tabindex="-1"])',
    );
    const list = Array.from(focusables);
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") lightboxClose();
    if (e.key === "ArrowLeft") lightboxShow(current - 1);
    if (e.key === "ArrowRight") lightboxShow(current + 1);
  });
})();
