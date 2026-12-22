(function () {
  "use strict";

  // =========================================================================
  // CẤU HÌNH BẬT/TẮT KHÓA TỪNG TAB (Giai đoạn thử nghiệm: tất cả = false -> FREE 100%)
  // Sau này muốn khóa tab nào, chỉ cần đổi false -> true là tab đó tự hiện khóa!
  // =========================================================================
  window.HH_TAB_LOCKS = {
    "sec-calc": false,
    "sec-sample": false,
    "sec-today": false,
    "sec-han": false,
    "sec-ency": false,
    "sec-tables": false,
    "sec-private": false
  };

  const TAB_IDS = ["sec-calc", "sec-sample", "sec-today", "sec-han", "sec-ency", "sec-tables", "sec-private"];

  function initTabs() {
    const navLinks = Array.from(document.querySelectorAll(".jump-nav a[href^='#sec-']"));
    if (!navLinks.length) return;

    function activateTab(targetId, updateHash) {
      if (TAB_IDS.indexOf(targetId) < 0) targetId = "sec-calc";

      TAB_IDS.forEach(function (id) {
        const sec = document.getElementById(id);
        if (!sec) return;
        if (id === targetId) {
          sec.classList.add("hh-tab-active");
          sec.classList.remove("hh-tab-hidden");
        } else {
          sec.classList.remove("hh-tab-active");
          sec.classList.add("hh-tab-hidden");
        }
      });

      navLinks.forEach(function (a) {
        const hrefId = (a.getAttribute("href") || "").replace(/^#/, "");
        if (hrefId === targetId) {
          a.classList.add("is-active-tab");
          a.setAttribute("aria-current", "page");
        } else {
          a.classList.remove("is-active-tab");
          a.removeAttribute("aria-current");
        }
      });

      if (updateHash && history && typeof history.replaceState === "function") {
        history.replaceState(null, "", "#" + targetId);
      }

      // Giúp Chart.js ở tab 02 vẽ lại đúng kích thước khi chuyển sang tab 02
      if (targetId === "sec-sample") {
        requestAnimationFrame(function () {
          window.dispatchEvent(new Event("resize"));
        });
      }
    }

    navLinks.forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        const id = (a.getAttribute("href") || "").replace(/^#/, "");
        activateTab(id, true);
        const mainEl = document.querySelector("main.page-grid");
        if (mainEl) {
          mainEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    window.addEventListener("hashchange", function () {
      const h = (window.location.hash || "").replace(/^#/, "");
      if (TAB_IDS.indexOf(h) >= 0) activateTab(h, false);
    });

    const initialHash = (window.location.hash || "").replace(/^#/, "");
    activateTab(TAB_IDS.indexOf(initialHash) >= 0 ? initialHash : "sec-calc", false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTabs);
  } else {
    initTabs();
  }
})();
