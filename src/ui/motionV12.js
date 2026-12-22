(function () {
  "use strict";
  if (window.__v12MotionInit) return;
  window.__v12MotionInit = true;

  function initMotionV12() {
    // 1. Reading Progress Hairline
    const bar = document.createElement("div");
    bar.id = "v12-scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    // 2. Back-to-Top Micro Button
    const topBtn = document.createElement("button");
    topBtn.id = "v12-back-top";
    topBtn.type = "button";
    topBtn.setAttribute("aria-label", "Cuộn lên đầu trang");
    topBtn.textContent = "↑";
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.appendChild(topBtn);

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        const doc = document.documentElement;
        const scrollTop = window.scrollY || doc.scrollTop || 0;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
        bar.style.width = pct.toFixed(1) + "%";
        if (scrollTop > 420) topBtn.classList.add("visible");
        else topBtn.classList.remove("visible");
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 3. Remember Guide Banner Collapse State
    const guideToggle = document.querySelector(".vttl-guide-toggle");
    const guideSteps = document.querySelector(".vttl-guide-steps");
    const guideKey = "v12_guide_collapsed_" + window.location.pathname;
    if (guideToggle && guideSteps) {
      try {
        if (localStorage.getItem(guideKey) === "1") {
          guideSteps.style.display = "none";
        }
      } catch (_e) {}
      guideToggle.onclick = function () {
        const hidden = guideSteps.style.display === "none";
        guideSteps.style.display = hidden ? "grid" : "none";
        try { localStorage.setItem(guideKey, hidden ? "0" : "1"); } catch (_e) {}
      };
    }

    // 4. Smooth Scroll-Reveal via IntersectionObserver (respects reduced motion)
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && typeof IntersectionObserver === "function") {
      const targets = document.querySelectorAll(".bl-card, .fm-card, .fm-composer, .vttl-guide-banner");
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

      targets.forEach(function (el) {
        el.classList.add("v12-reveal");
        io.observe(el);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMotionV12);
  } else {
    initMotionV12();
  }
})();
