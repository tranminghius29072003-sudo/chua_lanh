(function () {
  "use strict";

  const BANK_NAME = "HDBank";
  const BANK_CODE = "HDB";
  const ACCOUNT_NO = "04070407001381";
  const ACCOUNT_NAME = "Trần Minh Hiếu";
  const QR_URL =
    "https://img.vietqr.io/image/" +
    BANK_CODE +
    "-" +
    ACCOUNT_NO +
    "-compact2.png?accountName=" +
    encodeURIComponent("TRAN MINH HIEU") +
    "&addInfo=" +
    encodeURIComponent("Ung ho Vu Tru Tra Loi");

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    return Promise.resolve();
  }

  function injectStyles() {
    if (document.getElementById("vttl-support-style")) return;
    const style = document.createElement("style");
    style.id = "vttl-support-style";
    style.textContent = [
      ".vttl-support-pill{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:999px;border:1px solid rgba(228,185,108,0.42);background:rgba(228,185,108,0.12);color:#f6e0b5;font-size:0.78rem;font-weight:600;cursor:pointer;white-space:nowrap;font-family:inherit;transition:transform .18s ease,background-color .18s ease,border-color .18s ease;}",
      ".vttl-support-pill:hover{transform:translateY(-1px);background:rgba(228,185,108,0.22);border-color:#e4b96c;}",
      ".vttl-sup-overlay{position:fixed;inset:0;z-index:2200;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(6,10,20,0.78);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);}",
      ".vttl-sup-overlay.open{display:flex;}",
      ".vttl-sup-modal{width:100%;max-width:440px;border-radius:18px;background:linear-gradient(180deg,#121c31,#0c1324);border:1px solid rgba(228,185,108,0.38);box-shadow:0 24px 60px rgba(0,0,0,0.55);color:#f2ece1;padding:20px;font-family:'Be Vietnam Pro','Plus Jakarta Sans',system-ui,sans-serif;position:relative;}",
      ".vttl-sup-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;}",
      ".vttl-sup-title{margin:0;font-size:1.1rem;font-weight:700;color:#f6e0b5;}",
      ".vttl-sup-close{width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.06);color:#e6ebf8;cursor:pointer;font-size:0.95rem;}",
      ".vttl-sup-desc{margin:0 0 14px;font-size:0.86rem;line-height:1.58;color:#cbd5e8;}",
      ".vttl-sup-qr-wrap{display:flex;justify-content:center;margin:0 0 14px;}",
      ".vttl-sup-qr{width:210px;max-width:100%;border-radius:12px;background:#fff;padding:6px;box-shadow:0 8px 24px rgba(0,0,0,0.35);}",
      ".vttl-sup-info{display:grid;gap:8px;padding:12px 14px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.09);font-size:0.86rem;}",
      ".vttl-sup-row{display:flex;justify-content:space-between;align-items:center;gap:8px;}",
      ".vttl-sup-label{color:#9ba8bf;font-size:0.8rem;}",
      ".vttl-sup-val{font-weight:700;color:#f2ece1;}",
      ".vttl-sup-val.mono{font-family:'JetBrains Mono',monospace;color:#f6e0b5;letter-spacing:0.03em;}",
      ".vttl-sup-copy{margin-top:12px;width:100%;padding:10px 14px;border-radius:12px;border:none;background:linear-gradient(135deg,#f3d28f,#d4a959);color:#101626;font-weight:700;font-size:0.88rem;cursor:pointer;}",
      ".vttl-sup-toast{margin-top:8px;text-align:center;font-size:0.8rem;color:#6ee7b7;min-height:1.2em;}"
    ].join("");
    document.head.appendChild(style);
  }

  function buildModal() {
    let overlay = document.getElementById("vttl-support-overlay");
    if (overlay) return overlay;

    overlay = document.createElement("div");
    overlay.id = "vttl-support-overlay";
    overlay.className = "vttl-sup-overlay";
    overlay.innerHTML = [
      "<div class='vttl-sup-modal' role='dialog' aria-modal='true' aria-label='Ủng hộ tác giả'>",
      "  <div class='vttl-sup-head'>",
      "    <h3 class='vttl-sup-title'>☕ Ủng Hộ Tác Giả Duy Trì Web</h3>",
      "    <button type='button' class='vttl-sup-close' aria-label='Đóng'>✕</button>",
      "  </div>",
      "  <p class='vttl-sup-desc'>Web hoạt động <strong>100% miễn phí</strong> cho cộng đồng. Nếu không gian này mang lại cho bạn chút bình an hay góc nhìn sáng rõ, bạn có thể mời tác giả một ly trà/cà phê để có thêm kinh phí duy trì và cập nhật thêm nhiều nội dung hay nhé 🌿</p>",
      "  <div class='vttl-sup-qr-wrap'><img class='vttl-sup-qr' src='" + QR_URL + "' alt='Mã QR HDBank ủng hộ tác giả' loading='lazy'></div>",
      "  <div class='vttl-sup-info'>",
      "    <div class='vttl-sup-row'><span class='vttl-sup-label'>Ngân hàng</span><span class='vttl-sup-val'>" + BANK_NAME + "</span></div>",
      "    <div class='vttl-sup-row'><span class='vttl-sup-label'>Số tài khoản</span><span class='vttl-sup-val mono'>" + ACCOUNT_NO + "</span></div>",
      "    <div class='vttl-sup-row'><span class='vttl-sup-label'>Chủ tài khoản</span><span class='vttl-sup-val'>" + ACCOUNT_NAME + "</span></div>",
      "  </div>",
      "  <button type='button' class='vttl-sup-copy' id='vttl-sup-copy-btn'>📋 Sao chép số tài khoản (" + ACCOUNT_NO + ")</button>",
      "  <div class='vttl-sup-toast' id='vttl-sup-toast'></div>",
      "</div>"
    ].join("");
    document.body.appendChild(overlay);

    const closeBtn = overlay.querySelector(".vttl-sup-close");
    const copyBtn = overlay.querySelector("#vttl-sup-copy-btn");
    const toast = overlay.querySelector("#vttl-sup-toast");

    function close() {
      overlay.classList.remove("open");
    }

    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    copyBtn.addEventListener("click", function () {
      copyText(ACCOUNT_NO).then(function () {
        toast.textContent = "✓ Đã sao chép STK " + ACCOUNT_NO + " (HDBank - Trần Minh Hiếu)! Cảm ơn bạn thật nhiều 💛";
      });
    });

    return overlay;
  }

  function openSupportModal() {
    injectStyles();
    const overlay = buildModal();
    overlay.classList.add("open");
  }

  function initSupportAuthor() {
    injectStyles();
    window.VTTL_OPEN_SUPPORT = openSupportModal;

    const bar = document.querySelector(".vttl-pillar-bar");
    if (bar && !bar.querySelector(".vttl-support-pill")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vttl-support-pill";
      btn.innerHTML = "☕ Ủng hộ";
      btn.title = "Ủng hộ tác giả duy trì & cập nhật web miễn phí";
      btn.addEventListener("click", openSupportModal);
      bar.appendChild(btn);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSupportAuthor);
  } else {
    initSupportAuthor();
  }
})();
