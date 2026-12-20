(function () {
  "use strict";

  // =========================================================================
  // CẤU HÌNH CHUYỂN KHOẢN (CHỈ CẦN SỬA 5 DÒNG NÀY THEO STK CỦA BẠN)
  // =========================================================================
  const BANK_CONFIG = {
    bankName: "Ngân hàng (Cập nhật trong paywall.js)",
    bankBin: "", // VD: "970422" (MBBank), "970436" (Vietcombank), "970407" (Techcombank)
    accountNumber: "040704070016381",
    accountHolder: "TRAN MINH HIEU",
    priceLabel: "99.000đ / trọn gói mở khóa + luận giải chi tiết",
    priceAmount: 99000
  };

  const UNLOCK_STORAGE_KEY = "vttl_hh_vip_unlocked_v7";
  const DEFAULT_VIP_CODES = ["VIPHUYENHOC2026", "MINHHIEUVIP"]; // Mã dự phòng khi chưa cấu hình trên Sheet

  function getEndpoint() {
    const url = (typeof window !== "undefined" && window.VTTL_CLOUD_ENDPOINT) || "";
    return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/.test(String(url).trim())
      ? String(url).trim()
      : "";
  }

  function getAuthUser() {
    try {
      const raw = localStorage.getItem("vttl_auth_user_v3");
      return raw ? JSON.parse(raw) : null;
    } catch (_e) {
      return null;
    }
  }

  function isAdminUser(u) {
    return Boolean(u && u.role === "admin");
  }

  function isUnlocked() {
    if (isAdminUser(getAuthUser())) return true;
    try {
      return localStorage.getItem(UNLOCK_STORAGE_KEY) === "1";
    } catch (_e) {
      return false;
    }
  }

  function setUnlockedLocal(val) {
    try {
      if (val) localStorage.setItem(UNLOCK_STORAGE_KEY, "1");
      else localStorage.removeItem(UNLOCK_STORAGE_KEY);
    } catch (_e) { }
  }

  function buildTransferMemo() {
    const user = getAuthUser();
    const tag = user && user.userId ? user.userId.slice(-6).toUpperCase() : Math.random().toString(36).slice(2, 7).toUpperCase();
    return "HUYENHOC " + tag;
  }

  function getVietQrUrl(memo) {
    if (!BANK_CONFIG.bankBin || !BANK_CONFIG.accountNumber || BANK_CONFIG.accountNumber === "CHUA_CAP_NHAT_STK") {
      return "";
    }
    return "https://img.vietqr.io/image/" + encodeURIComponent(BANK_CONFIG.bankBin) + "-" +
      encodeURIComponent(BANK_CONFIG.accountNumber) + "-compact2.png?amount=" +
      encodeURIComponent(BANK_CONFIG.priceAmount) + "&addInfo=" +
      encodeURIComponent(memo) + "&accountName=" +
      encodeURIComponent(BANK_CONFIG.accountHolder);
  }

  function copyText(txt, btn) {
    const done = function () {
      if (!btn) return;
      const prev = btn.textContent;
      btn.textContent = "Đã copy!";
      setTimeout(function () { btn.textContent = prev; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done).catch(done);
    } else {
      const ta = document.createElement("textarea");
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    }
  }

  function applyLockState() {
    const unlocked = isUnlocked();
    const navTag = document.getElementById("hh-nav-status");
    if (navTag) {
      if (isAdminUser(getAuthUser())) {
        navTag.textContent = "👑 Admin • Toàn quyền";
        navTag.classList.add("is-unlocked");
      } else if (unlocked) {
        navTag.textContent = "✦ Đã mở khóa VIP";
        navTag.classList.add("is-unlocked");
      } else {
        navTag.textContent = "🔒 Mở khóa bằng CK";
        navTag.classList.remove("is-unlocked");
      }
    }

    const targets = ["sec-sample", "sec-ency", "sec-tables"];
    targets.forEach(function (id) {
      const sec = document.getElementById(id);
      if (!sec) return;
      if (unlocked) {
        sec.classList.remove("hh-locked-section");
        const wrapped = sec.querySelector(".hh-lock-blur");
        if (wrapped) {
          wrapped.classList.remove("hh-lock-blur");
        }
      } else {
        sec.classList.add("hh-locked-section");
        let wrapper = sec.querySelector(":scope > .hh-lock-blur");
        if (!wrapper) {
          wrapper = document.createElement("div");
          wrapper.className = "hh-lock-blur";
          while (sec.firstChild) {
            wrapper.appendChild(sec.firstChild);
          }
          sec.appendChild(wrapper);
        }
      }
    });

    const existingGate = document.getElementById("hh-paywall-gate");
    if (unlocked) {
      if (existingGate) existingGate.remove();
      renderAdminToolbar();
      return;
    }

    if (!existingGate) {
      const secSample = document.getElementById("sec-sample");
      if (!secSample) return;
      const gate = document.createElement("div");
      gate.id = "hh-paywall-gate";
      gate.className = "hh-lock-overlay-card";
      const memo = buildTransferMemo();
      const qrUrl = getVietQrUrl(memo);
      const user = getAuthUser();

      gate.innerHTML = [
        '<div class="hh-lock-badge">🔒 Khu vực Huyền Học Chuyên Sâu • Cần Mở Khóa</div>',
        '<h2 class="hh-lock-title">Chuyển Khoản Để Xem Full &amp; Nhận Luận Giải Chi Tiết</h2>',
        '<p class="hh-lock-desc">Bạn vẫn có thể xem trước công cụ quy đổi cơ bản phía trên. Để mở khóa <strong>toàn bộ Bàn Tử Vi 12 cung, Biểu đồ Ngũ Hành, Bách Khoa 24 mục, 4 Bảng tra cứu chuẩn</strong> và nhận <strong>bài luận giải chi tiết riêng tư</strong>, vui lòng chuyển khoản và gửi xác nhận.</p>',
        '<div class="hh-lock-perks">',
        '  <div>✦ Mở khóa trọn bộ 12 cung &amp; Ngũ Hành</div>',
        '  <div>✦ Bách khoa 24 mục / 10 chuyên mục</div>',
        '  <div>✦ 4 Bảng tra cứu cổ thư chuẩn hóa</div>',
        '  <div>✦ 1 Bài luận giải chi tiết gửi riêng tư</div>',
        '</div>',
        '<div class="hh-bank-box">',
        '  <div class="hh-bank-rows">',
        '    <div class="hh-bank-row"><span class="hh-bank-label">Ngân hàng</span><span class="hh-bank-val">' + BANK_CONFIG.bankName + '</span></div>',
        '    <div class="hh-bank-row"><span class="hh-bank-label">Số tài khoản</span><span class="hh-bank-val">' + BANK_CONFIG.accountNumber + ' <button type="button" class="hh-copy-mini" id="hh-copy-stk">Copy</button></span></div>',
        '    <div class="hh-bank-row"><span class="hh-bank-label">Chủ tài khoản</span><span class="hh-bank-val">' + BANK_CONFIG.accountHolder + '</span></div>',
        '    <div class="hh-bank-row"><span class="hh-bank-label">Chi phí</span><span class="hh-bank-val">' + BANK_CONFIG.priceLabel + '</span></div>',
        '    <div class="hh-bank-row"><span class="hh-bank-label">Nội dung CK</span><span class="hh-bank-val">' + memo + ' <button type="button" class="hh-copy-mini" id="hh-copy-memo">Copy</button></span></div>',
        '  </div>',
        '  <div class="hh-qr-wrap">',
        qrUrl
          ? ('<img src="' + qrUrl + '" alt="Mã QR chuyển khoản VietQR"><span style="font-size:0.7rem;color:#384d73;font-weight:600;">Quét bằng app ngân hàng</span>')
          : '<div class="hh-qr-placeholder">Chủ web cập nhật<br><code>bankBin</code> &amp; <code>accountNumber</code><br>trong <code>huyen-hoc/paywall.js</code><br>để tự hiện QR VietQR</div>',
        '  </div>',
        '</div>',
        '<div class="hh-pay-tabs">',
        '  <button type="button" class="hh-pay-tab active" data-pane="confirm">1. Đã CK — Gửi xác nhận</button>',
        '  <button type="button" class="hh-pay-tab" data-pane="code">2. Đã có Mã mở khóa</button>',
        '</div>',
        '<div id="hh-pane-confirm">',
        '  <div class="hh-form-row">',
        '    <input class="hh-input" id="hh-pay-name" placeholder="Họ tên của bạn *" value="' + ((user && user.displayName) || "").replace(/"/g, "&quot;") + '">',
        '    <input class="hh-input" id="hh-pay-contact" placeholder="Email hoặc Zalo/SĐT *" value="' + ((user && user.identifierKey) || "").replace(/"/g, "&quot;") + '">',
        '  </div>',
        '  <div style="margin-bottom:10px;"><input class="hh-input" id="hh-pay-note" placeholder="Ngày giờ sinh + Câu hỏi muốn luận giải chi tiết (tuỳ chọn)"></div>',
        '  <button type="button" class="hh-btn-gold" id="hh-submit-ck">✓ Tôi Đã Chuyển Khoản — Gửi Xác Nhận Cho Admin</button>',
        '</div>',
        '<div id="hh-pane-code" style="display:none;">',
        '  <div style="margin-bottom:10px;"><input class="hh-input" id="hh-vip-code-input" placeholder="Nhập mã mở khóa Admin gửi cho bạn..."></div>',
        '  <button type="button" class="hh-btn-gold" id="hh-verify-code">✦ Mở Khóa Toàn Bộ Huyền Học</button>',
        '</div>',
        '<div class="hh-pay-msg" id="hh-pay-msg"></div>'
      ].join("");

      secSample.parentNode.insertBefore(gate, secSample);

      gate.querySelector("#hh-copy-stk").addEventListener("click", function (e) {
        copyText(BANK_CONFIG.accountNumber, e.target);
      });
      gate.querySelector("#hh-copy-memo").addEventListener("click", function (e) {
        copyText(memo, e.target);
      });

      const msgEl = gate.querySelector("#hh-pay-msg");
      const tabs = gate.querySelectorAll(".hh-pay-tab");
      tabs.forEach(function (t) {
        t.addEventListener("click", function () {
          tabs.forEach(function (x) { x.classList.remove("active"); });
          t.classList.add("active");
          const pane = t.getAttribute("data-pane");
          gate.querySelector("#hh-pane-confirm").style.display = pane === "confirm" ? "block" : "none";
          gate.querySelector("#hh-pane-code").style.display = pane === "code" ? "block" : "none";
          msgEl.textContent = "";
          msgEl.className = "hh-pay-msg";
        });
      });

      gate.querySelector("#hh-submit-ck").addEventListener("click", async function () {
        const name = gate.querySelector("#hh-pay-name").value.trim();
        const contact = gate.querySelector("#hh-pay-contact").value.trim();
        const note = gate.querySelector("#hh-pay-note").value.trim();
        if (!name || !contact) {
          msgEl.className = "hh-pay-msg err";
          msgEl.textContent = "Vui lòng nhập Họ tên và Email/Zalo để Admin đối chiếu và gửi mã mở khóa cho bạn nhé.";
          return;
        }
        msgEl.className = "hh-pay-msg";
        msgEl.textContent = "Đang gửi thông báo xác nhận chuyển khoản tới Admin...";
        const url = getEndpoint();
        if (url) {
          try {
            const resp = await fetch(url, {
              method: "POST",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify({
                action: "submitVipPayment",
                payment: {
                  name: name,
                  contact: contact,
                  memo: memo,
                  amount: BANK_CONFIG.priceAmount,
                  note: note,
                  createdAtIso: new Date().toISOString()
                }
              })
            });
            const data = await resp.json();
            if (data && data.ok) {
              msgEl.textContent = "✨ Đã gửi xác nhận thành công! Admin đã nhận thông báo qua Gmail & Google Sheet và sẽ gửi Mã Mở Khóa kèm bài luận giải cho bạn sớm nhất.";
              return;
            }
          } catch (_err) { }
        }
        msgEl.textContent = "Đã ghi nhận thông tin tạm trên thiết bị. Vui lòng chụp màn hình biên lai và liên hệ Admin để nhận Mã Mở Khóa ngay nhé!";
      });

      gate.querySelector("#hh-verify-code").addEventListener("click", async function () {
        const code = gate.querySelector("#hh-vip-code-input").value.trim().toUpperCase();
        if (!code) {
          msgEl.className = "hh-pay-msg err";
          msgEl.textContent = "Vui lòng nhập Mã Mở Khóa.";
          return;
        }
        msgEl.className = "hh-pay-msg";
        msgEl.textContent = "Đang kiểm tra mã...";
        let valid = DEFAULT_VIP_CODES.indexOf(code) >= 0;
        const url = getEndpoint();
        if (!valid && url) {
          try {
            const resp = await fetch(url, {
              method: "POST",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify({ action: "verifyVipCode", code: code })
            });
            const data = await resp.json();
            if (data && data.ok && data.valid) valid = true;
          } catch (_err) { }
        }
        if (valid) {
          setUnlockedLocal(true);
          applyLockState();
          // Re-render chart size safely after unblurring
          window.dispatchEvent(new Event("resize"));
        } else {
          msgEl.className = "hh-pay-msg err";
          msgEl.textContent = "Mã mở khóa chưa chính xác. Bạn vui lòng kiểm tra lại hoặc liên hệ Admin sau khi CK nhé.";
        }
      });
    }
  }

  function renderAdminToolbar() {
    const user = getAuthUser();
    if (!isAdminUser(user) || document.getElementById("hh-admin-vip-bar")) return;
    const header = document.querySelector("header.hero-header");
    if (!header) return;
    const bar = document.createElement("div");
    bar.id = "hh-admin-vip-bar";
    bar.className = "hh-admin-vip-bar";
    bar.innerHTML = [
      '<span>👑 <strong>Chế độ Quản trị viên:</strong> Bạn đang xem toàn bộ nội dung Huyền Học không giới hạn.</span>',
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">',
      '  <button type="button" class="hh-admin-vip-btn" id="hh-btn-manage-ck">📋 Danh sách chờ duyệt CK</button>',
      '  <button type="button" class="hh-admin-vip-btn" id="hh-btn-preview-lock">👁️ Xem thử màn hình khóa</button>',
      '</div>'
    ].join("");
    header.insertAdjacentElement("afterend", bar);

    bar.querySelector("#hh-btn-preview-lock").addEventListener("click", function () {
      alert("Để xem thử giao diện khóa giống khách hàng, hãy mở trang này bằng Tab ẩn danh (Ctrl+Shift+N) hoặc đăng xuất tài khoản Admin ở trang Chữa Lành nhé!");
    });

    bar.querySelector("#hh-btn-manage-ck").addEventListener("click", async function () {
      let modal = document.getElementById("hh-admin-modal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "hh-admin-modal";
        modal.className = "hh-admin-modal";
        modal.innerHTML = '<div class="hh-admin-panel"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><h3 style="margin:0;color:#f5dcb0;">Danh Sách Xác Nhận Chuyển Khoản (VIP)</h3><button type="button" class="hh-copy-mini" id="hh-admin-close">Đóng ✕</button></div><div id="hh-admin-list">Đang tải...</div></div>';
        document.body.appendChild(modal);
        modal.querySelector("#hh-admin-close").addEventListener("click", function () { modal.classList.remove("open"); });
        modal.addEventListener("click", function (e) { if (e.target === modal) modal.classList.remove("open"); });
      }
      modal.classList.add("open");
      const listEl = modal.querySelector("#hh-admin-list");
      const url = getEndpoint();
      if (!url) {
        listEl.innerHTML = "<p>Chưa kết nối Google Apps Script.</p>";
        return;
      }
      try {
        const resp = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: "adminListVipPayments", identifier: user.identifierKey, pinHash: user.pinHash })
        });
        const data = await resp.json();
        if (!data || !data.ok || !Array.isArray(data.payments) || !data.payments.length) {
          listEl.innerHTML = "<p style='color:#9ba8bf;'>Chưa có yêu cầu xác nhận CK nào. Mã mở khóa mặc định để gửi khách: <strong style='color:#f5dcb0;'>VIPHUYENHOC2026</strong></p>";
          return;
        }
        listEl.innerHTML = data.payments.map(function (p) {
          return '<div style="padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);margin-bottom:10px;background:rgba(255,255,255,0.03);">' +
            '<strong>' + (p.name || "—") + '</strong> · <span style="color:#7cc4e8;">' + (p.contact || "—") + '</span><br>' +
            '<span style="font-size:0.84rem;color:#9ba8bf;">Nội dung CK: <strong style="color:#f5dcb0;">' + (p.memo || "—") + '</strong> · ' + (p.amount || "") + 'đ</span><br>' +
            '<span style="font-size:0.84rem;color:#cbd5e8;">Ghi chú: ' + (p.note || "—") + '</span>' +
            '</div>';
        }).join("") + "<p style='font-size:0.84rem;color:#8ee5b8;margin-top:8px;'>Mã mở khóa mặc định gửi cho khách sau khi đối chiếu sao kê: <strong>VIPHUYENHOC2026</strong></p>";
      } catch (_err) {
        listEl.innerHTML = "<p style='color:#f27474;'>Không tải được danh sách lúc này.</p>";
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyLockState);
  } else {
    applyLockState();
  }
})();
