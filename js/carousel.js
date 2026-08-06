/* ============================================
   CARROSSEL — galeria de capturas dos projetos
   ============================================ */
(function () {
  "use strict";

  const carousel = document.querySelector(".pc-carousel");
  if (!carousel) return;

  const viewport = carousel.querySelector(".pc-gallery");
  const slides = Array.from(carousel.querySelectorAll(".pc-thumb"));
  const dotsWrap = carousel.querySelector(".pc-carousel-dots");
  const prevBtn = carousel.querySelector(".pc-carousel-prev");
  const nextBtn = carousel.querySelector(".pc-carousel-next");
  const playBtn = carousel.querySelector(".pc-carousel-play");
  const lightbox = document.getElementById("lightbox");

  if (!viewport || !prevBtn || !nextBtn || slides.length < 2) return;

  const AUTOPLAY_MS = 5000;
  const reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let current = 0;
  let timer = null;
  let isVisible = false;
  let userPaused = false;

  // Indicadores (dots)
  const dots = slides.map(function (_, i) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", "Ir para a captura " + (i + 1));
    dot.addEventListener("click", function () {
      stop();
      goTo(i);
    });
    if (dotsWrap) dotsWrap.appendChild(dot);
    return dot;
  });

  function goTo(i) {
    current = (i + slides.length) % slides.length;
    viewport.scrollTo({
      left: current * viewport.clientWidth,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    updateDots();
  }

  function updateDots() {
    dots.forEach(function (dot, i) {
      dot.classList.toggle("active", i === current);
      dot.setAttribute("aria-current", i === current ? "true" : "false");
    });
  }

  // Sincroniza os dots com o scroll manual (arraste, roda do mouse)
  let scrollRaf = null;
  viewport.addEventListener("scroll", function () {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(function () {
      scrollRaf = null;
      const idx = Math.round(viewport.scrollLeft / viewport.clientWidth);
      if (idx !== current) {
        current = idx;
        updateDots();
      }
    });
  });

  // Setas do teclado — ignora enquanto o lightbox estiver aberto
  document.addEventListener("keydown", function (e) {
    if (lightbox && lightbox.classList.contains("open")) return;
    if (
      !carousel.contains(document.activeElement) &&
      !carousel.matches(":hover")
    ) {
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stop();
      goTo(current - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stop();
      goTo(current + 1);
    }
  });

  prevBtn.addEventListener("click", function () {
    stop();
    goTo(current - 1);
  });
  nextBtn.addEventListener("click", function () {
    stop();
    goTo(current + 1);
  });

  // Autoplay — só roda com o carrossel visível, pausa ao interagir
  // e pode ser controlado pelo botão play/pause
  function play() {
    if (timer) clearInterval(timer);
    if (userPaused || reduceMotion || !isVisible || document.hidden) {
      syncPlayUI(false);
      return;
    }
    syncPlayUI(true);
    timer = setInterval(function () {
      goTo(current + 1);
    }, AUTOPLAY_MS);
  }
  function stop() {
    syncPlayUI(false);
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }
  function syncPlayUI(playing) {
    if (!playBtn) return;
    carousel.classList.toggle("is-paused", !playing);
    playBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    playBtn.setAttribute(
      "aria-label",
      playing ? "Pausar apresentação" : "Reproduzir apresentação",
    );
  }

  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", function () {
    // Não retoma por cima do foco de teclado dentro do carrossel
    if (!carousel.contains(document.activeElement)) play();
  });
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("touchstart", stop, { passive: true });
  carousel.addEventListener("click", function (e) {
    // O botão play/pause tem o próprio controle do autoplay
    if (e.target.closest(".pc-carousel-play")) return;
    stop();
  });

  // Botão play/pause
  if (playBtn) {
    playBtn.addEventListener("click", function () {
      userPaused = !userPaused;
      if (userPaused) {
        stop();
      } else {
        play();
      }
    });
  }

  // Pausa enquanto o lightbox estiver aberto
  if (lightbox) {
    const observer = new MutationObserver(function () {
      if (lightbox.classList.contains("open")) {
        stop();
      } else {
        play();
      }
    });
    observer.observe(lightbox, { attributes: true, attributeFilter: ["class"] });
  }

  // Autoplay apenas quando o carrossel está na tela
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        isVisible = entries.some(function (e) {
          return e.isIntersecting;
        });
        if (isVisible) {
          play();
        } else {
          stop();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(carousel);
  } else {
    isVisible = true;
    play();
  }

  // Pausa quando a aba fica oculta
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stop();
    } else if (isVisible) {
      play();
    }
  });

  // Recalcula o slide atual ao redimensionar a janela
  let resizeRaf = null;
  window.addEventListener("resize", function () {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(function () {
      resizeRaf = null;
      current = Math.round(viewport.scrollLeft / viewport.clientWidth);
      updateDots();
    });
  });

  updateDots();
})();
