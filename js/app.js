/* ============================================================
   MBM Core Studio — comportamiento del sitio
   DEC-042: animaciones propias, sin librerías. 0 dependencias.
   Todo degrada bien: sin JS, el contenido se ve (clase .sin-js).
   ============================================================ */
(function () {
  "use strict";

  var reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ============================================================
     1. REVEAL POR SCROLL
     Un solo observador para todos los nodos. Se desobserva al entrar:
     no vuelve a animarse al subir (evita parpadeo al hacer scroll arriba).
     ============================================================ */
  function initReveal() {
    var nodos = document.querySelectorAll(".reveal, .panel__ficha, .escalera");
    if (!nodos.length) return;

    if (reducido || !("IntersectionObserver" in window)) {
      nodos.forEach(function (n) { n.classList.add("visible"); });
      return;
    }

    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    }, {
      /* 🔴 threshold 0.15 con rootMargin -8% falla con elementos MÁS ALTOS que el
         viewport: nunca se ve el 15% del elemento a la vez, así que jamás entra.
         Medido: 13 de 13 .reveal quedaban en opacity:0 → página entera en negro.
         Fix: threshold 0 (basta que asome 1px) y rootMargin positivo abajo para
         que se dispare un poco antes de llegar. */
      threshold: 0,
      rootMargin: "0px 0px 10% 0px"
    });

    nodos.forEach(function (n) { obs.observe(n); });
  }

  /* ============================================================
     2. TRAZO DE LOS SVG
     Calcula el largo real de cada path (getTotalLength) y lo usa como
     dasharray. Así funciona con cualquier dibujo, sin números a mano.
     ============================================================ */
  function initTrazos() {
    document.querySelectorAll(".panel__ficha path, .panel__ficha ellipse, .panel__ficha rect, .panel__ficha circle")
      .forEach(function (forma) {
        if (typeof forma.getTotalLength !== "function") return;
        try {
          var len = Math.ceil(forma.getTotalLength()) + 4;
          forma.style.setProperty("--largo", len);
          forma.classList.add("trazo");
        } catch (err) {
          /* rect/ellipse no siempre soportan getTotalLength: se dejan visibles */
        }
      });
  }

  /* ============================================================
     3. CONTADORES
     Sube de 0 al valor del atributo data-n. Se dispara una sola vez.
     ============================================================ */
  function initContadores() {
    var nodos = document.querySelectorAll("[data-n]");
    if (!nodos.length) return;

    function animar(el) {
      var destino = parseInt(el.getAttribute("data-n"), 10) || 0;
      var prefijo = el.getAttribute("data-prefijo") || "";
      if (reducido) { el.textContent = prefijo + destino; return; }

      var inicio = null, dur = 1500;
      function paso(t) {
        if (inicio === null) inicio = t;
        var p = Math.min((t - inicio) / dur, 1);
        // easeOutCubic: arranca rápido y frena, se siente más natural que lineal
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = prefijo + Math.round(destino * e);
        if (p < 1) requestAnimationFrame(paso);
        else el.textContent = prefijo + destino;
      }
      requestAnimationFrame(paso);
    }

    if (!("IntersectionObserver" in window)) {
      nodos.forEach(animar);
      return;
    }

    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          animar(e.target);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.6 });

    nodos.forEach(function (n) { obs.observe(n); });
  }

  /* ============================================================
     4. CURSOR SOBRE LA RETÍCULA
     Mueve el halo siguiendo el puntero con transform (compositable).
     Se limita a 60fps con requestAnimationFrame y sólo en desktop.
     ============================================================ */
  function initCursor() {
    var hero = document.querySelector(".hero");
    var halo = document.querySelector(".hero__cursor");
    if (!hero || !halo || reducido) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    var pendiente = false, x = 0, y = 0;

    hero.addEventListener("pointermove", function (ev) {
      var r = hero.getBoundingClientRect();
      x = ev.clientX - r.left;
      y = ev.clientY - r.top;
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(function () {
        halo.style.setProperty("--mx", x + "px");
        halo.style.setProperty("--my", y + "px");
        pendiente = false;
      });
    }, { passive: true });
  }

  /* ============================================================
     5. NAVEGACIÓN SUAVE CON OFFSET
     Evita que el encabezado tape el título de la sección destino.
     ============================================================ */
  function initAnclas() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (ev) {
        var id = a.getAttribute("href");
        if (!id || id === "#") return;
        var destino = document.querySelector(id);
        if (!destino) return;
        ev.preventDefault();
        var y = destino.getBoundingClientRect().top + window.pageYOffset - 12;
        window.scrollTo({ top: y, behavior: reducido ? "auto" : "smooth" });
      });
    });
  }

  /* ============================================================
     ARRANQUE
     ============================================================ */
  function init() {
    /* Marca que app.js arrancó. css/base.css usa `html:not(.reveal-listo) .reveal`
       como red de seguridad: si esta clase NO está (el script no cargó), el CSS
       fuerza opacity:1 a los 4 s para que la página nunca quede en negro. */
    document.documentElement.classList.add("reveal-listo");

    initTrazos();
    initReveal();
    initContadores();
    initCursor();
    initAnclas();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
