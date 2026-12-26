/* ==========================================================================
   V19.0 MOTION ENGINE — Lenis Smooth Scroll + GSAP 3 + ScrollTrigger + React-Bits
   GPU-composited transforms only (per gsap-performance), reduced-motion safe.
   ========================================================================== */
(function () {
  "use strict";

  const reducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  let lenisInstance = null;

  /* 1. Lenis Inertial Smooth Scroll synced to GSAP Ticker */
  function initLenis() {
    if (reducedMotion || !finePointer || typeof window.Lenis !== "function") return;
    try {
      lenisInstance = new window.Lenis({
        duration: 1.05,
        easing: function (t) {
          return Math.min(1, 1.001 - Math.pow(2, -10 * t));
        },
        smoothWheel: true,
        touchMultiplier: 1.5
      });

      window.VTTL_LENIS = lenisInstance;

      if (window.gsap) {
        if (window.ScrollTrigger) {
          window.gsap.registerPlugin(window.ScrollTrigger);
          lenisInstance.on("scroll", window.ScrollTrigger.update);
        }
        window.gsap.ticker.add(function (time) {
          lenisInstance.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        (function raf(time) {
          lenisInstance.raf(time);
          requestAnimationFrame(raf);
        })(0);
      }

      // Prevent Lenis from hijacking inner scroll inside modals/drawers
      markScrollPrevent();
    } catch (_e) {
      // Fallback gracefully to native scroll
    }
  }

  function markScrollPrevent() {
    const selectors = ".pr-overlay, .pr-modal, .vttl-sup-overlay, .modal-overlay, .modal-card, .bl-modal-overlay";
    document.querySelectorAll(selectors).forEach(function (el) {
      el.setAttribute("data-lenis-prevent", "true");
    });
  }

  /* 2. React-Bits SpotlightCard (Delegated rAF-batched pointer tracking) */
  const SPOTLIGHT_SELECTOR =
    ".bento-feature-tile, .panel, .essay-card, .metric-card, .bl-card, .fm-card, .palace-cell, .ency-card";

  function tagSpotlightCards() {
    document.querySelectorAll(SPOTLIGHT_SELECTOR).forEach(function (el) {
      el.classList.add("v19-spotlight");
    });
  }

  function initSpotlightTracker() {
    if (reducedMotion || !finePointer) return;
    tagSpotlightCards();

    let pending = false;
    let lastEvent = null;

    document.addEventListener(
      "pointermove",
      function (e) {
        lastEvent = e;
        if (pending) return;
        pending = true;
        requestAnimationFrame(function () {
          pending = false;
          if (!lastEvent || !lastEvent.target || typeof lastEvent.target.closest !== "function") return;
          const card = lastEvent.target.closest(".v19-spotlight");
          if (!card) return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", (lastEvent.clientX - rect.left).toFixed(1) + "px");
          card.style.setProperty("--my", (lastEvent.clientY - rect.top).toFixed(1) + "px");
        });
      },
      { passive: true }
    );
  }

  /* 3. React-Bits Magnetic Pull on Primary Gold CTAs (using gsap.quickTo per gsap-performance) */
  function initMagneticButtons() {
    if (reducedMotion || !finePointer || !window.gsap) return;
    const btns = document.querySelectorAll("#btn-start-ritual, .btn-primary, .bl-btn-gold");
    btns.forEach(function (btn) {
      if (btn.dataset.v19Mag === "1") return;
      btn.dataset.v19Mag = "1";
      const xTo = window.gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
      const yTo = window.gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

      btn.addEventListener("pointermove", function (e) {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
        xTo(dx);
        yTo(dy);
      });

      btn.addEventListener("pointerleave", function () {
        xTo(0);
        yTo(0);
      });
    });
  }

  /* 4. GSAP Editorial Blur-Reveal on Hero & Staggered ScrollTrigger Batch */
  function initGsapReveals() {
    if (reducedMotion || !window.gsap) return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    // Hero opening entrance (fast, refined, never blocks reading)
    const heroTargets = document.querySelectorAll(
      "#intro-hero-heading, .hero-support-line, .hero-header .title, .hero-header .hero-lede, .bl-title, .fm-title"
    );
    if (heroTargets.length) {
      gsap.fromTo(
        heroTargets,
        { opacity: 0, y: 16, filter: "blur(5px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,filter,opacity"
        }
      );
    }

    // ScrollTrigger batch for cards
    if (window.ScrollTrigger) {
      const cards = document.querySelectorAll(
        ".bento-feature-tile, .bl-card, .fm-card, .ency-card"
      );
      if (cards.length) {
        gsap.set(cards, { opacity: 0, y: 18 });
        window.ScrollTrigger.batch(cards, {
          start: "top 92%",
          once: true,
          onEnter: function (batch) {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity"
            });
          }
        });
      }
    }
  }

  /* 5. Fluid GSAP Tab-Switch Choreography */
  function initTabTransitions() {
    if (reducedMotion || !window.gsap) return;
    document.addEventListener("click", function (e) {
      if (!e.target || typeof e.target.closest !== "function") return;
      const tabLink = e.target.closest(".jump-nav a, .dock-tab-btn");
      if (!tabLink) return;
      requestAnimationFrame(function () {
        tagSpotlightCards();
        initMagneticButtons();
        const activePanel =
          document.querySelector(".hh-tab-active") ||
          document.querySelector("#app-root main");
        if (activePanel) {
          window.gsap.fromTo(
            activePanel,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.36,
              ease: "power3.out",
              clearProps: "transform,opacity"
            }
          );
        }
        if (window.ScrollTrigger) {
          setTimeout(function () {
            window.ScrollTrigger.refresh();
          }, 120);
        }
      });
    });
  }

  /* 6. Observe dynamic DOM re-renders in #app-root (Chữa Lành SPA) */
  function observeDynamicDom() {
    const root = document.getElementById("app-root");
    if (!root || typeof MutationObserver !== "function") return;
    let timer = null;
    const obs = new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        tagSpotlightCards();
        initMagneticButtons();
        markScrollPrevent();
      }, 80);
    });
    obs.observe(root, { childList: true, subtree: true });
  }

  function bootV19() {
    initLenis();
    initSpotlightTracker();
    initMagneticButtons();
    initGsapReveals();
    initTabTransitions();
    observeDynamicDom();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootV19);
  } else {
    bootV19();
  }
})();
