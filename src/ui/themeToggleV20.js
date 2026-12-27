/* V20.0 Universal High-Contrast Light / Dark Mode Toggle */
(function () {
  "use strict";

  const STORAGE_KEY = "vttl_mode_v20";

  function applyMode(mode) {
    const isLight = mode === "light";
    document.documentElement.classList.toggle("v20-light", isLight);
    try {
      localStorage.setItem(STORAGE_KEY, isLight ? "light" : "dark");
    } catch (_e) {}
    const btn = document.getElementById("v20-theme-toggle-btn");
    if (btn) {
      btn.textContent = isLight ? "🌙 Tối" : "☀️ Sáng";
      btn.setAttribute("aria-pressed", String(isLight));
      btn.title = isLight ? "Chuyển sang giao diện Đêm Tĩnh Lặng" : "Chuyển sang giao diện Ban Ngày Sáng Rõ";
    }
  }

  // Apply immediately to prevent flash
  let saved = "dark";
  try {
    saved = localStorage.getItem(STORAGE_KEY) || "dark";
  } catch (_e) {}
  if (saved === "light") {
    document.documentElement.classList.add("v20-light");
  }

  function mountToggle() {
    const bar = document.querySelector(".vttl-pillar-bar");
    if (!bar || document.getElementById("v20-theme-toggle-btn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "v20-theme-toggle-btn";
    btn.className = "vttl-support-pill v20-mode-btn";
    btn.addEventListener("click", function () {
      const next = document.documentElement.classList.contains("v20-light") ? "dark" : "light";
      applyMode(next);
    });

    const supportBtn = bar.querySelector(".vttl-support-pill");
    if (supportBtn && supportBtn.parentNode === bar) {
      bar.insertBefore(btn, supportBtn);
    } else {
      bar.appendChild(btn);
    }
    applyMode(document.documentElement.classList.contains("v20-light") ? "light" : "dark");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountToggle);
  } else {
    mountToggle();
  }
})();
