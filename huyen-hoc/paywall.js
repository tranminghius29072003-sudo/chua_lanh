(function () {
  "use strict";

  // =========================================================================
  // CẤU HÌNH CHUYỂN KHOẢN (CHỈ CẦN SỬA 5 DÒNG NÀY THEO STK CỦA BẠN)
  // =========================================================================
  const BANK_CONFIG = {
    bankName: "HDBank",
    bankBin: "970437", // Mã BIN NAPAS chính thức của HDBank (VietQR)
    accountNumber: "040704070016381",
    accountHolder: "TRAN MINH HIEU"
  };

  const PACKAGES = [
    {
      id: "basic_1",
      code: "HH59",
      name: "Cơ Bản (1 người)",
      price: 59000,
      priceLabel: "59.000đ",
      desc: "Mở 4 bài luận giải chi tiết cho lá số bạn vừa nhập (Tứ Trụ, Nạp Âm, Tứ Hóa, Thần Số)."
    },
    {
      id: "private_only",
      code: "HH80",
      name: "Luận Giải Riêng 1-1 (Ưu tiên)",
      price: 80000,
      priceLabel: "80.000đ",
      desc: "Gửi 3 câu hỏi riêng → Admin luận giải chuyên sâu 1-1 gửi Hộp thư (Hữu duyên free chờ theo duyên)."
    },
    {
      id: "combo_2",
      code: "HH99",
      name: "Combo Tự Tra Cứu (1 người)",
      price: 99000,
      priceLabel: "99.000đ",
      desc: "Mở 4 bài luận lá số + Hồ sơ Phân Tích Mẫu 12 Cung & Biểu đồ Ngũ Hành để đối chiếu."
    },
    {
      id: "full_sys",
      code: "HH139",
      name: "Full Kho Huyền Học (1 người)",
      price: 139000,
      priceLabel: "139.000đ",
      desc: "Mở 100% trên web: 4 bài luận + Mẫu 12 cung + Bách khoa 24 mục + 4 Bảng tra cứu cổ thư."
    },
    {
      id: "full_deep",
      code: "HH159",
      name: "Full Web + Luận Riêng 1-1",
      price: 159000,
      priceLabel: "159.000đ",
      hot: "TIẾT KIỆM 60K",
      desc: "Trọn gói Full Kho Huyền Học (139k) + 01 bài Luận Giải Riêng 1-1 Ưu Tiên (80k)."
    }
  ];

  let selectedPkg = PACKAGES[4]; // Mặc định gói Full + Hỏi Sâu 159k

  const PURCHASED_LIST_KEY = "vttl_hh_purchased_list_v8";
  const UNLOCK_TIER_KEY = "vttl_hh_vip_tier_v8";
  const BOUND_PERSON_KEY = "vttl_hh_bound_person_v8";
  try { localStorage.removeItem("vttl_hh_vip_unlocked_v7"); } catch (_e) {}

  function normPersonName(s) {
    return String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function makePersonKey(p) {
    return [normPersonName(p.name), String(p.date || "").trim(), String(p.gender || "").trim().toLowerCase()].join("|");
  }

  function getPurchasedList() {
    try {
      const raw = localStorage.getItem(PURCHASED_LIST_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_e) { return []; }
  }

  function savePurchasedEntry(entry) {
    const list = getPurchasedList();
    const key = makePersonKey(entry);
    const idx = list.findIndex(function (x) { return makePersonKey(x) === key; });
    if (idx >= 0) list[idx] = entry;
    else list.unshift(entry);
    try { localStorage.setItem(PURCHASED_LIST_KEY, JSON.stringify(list)); } catch (_e) {}
  }

  function getCurrentFormPerson() {
    const nEl = document.getElementById("inp-name");
    const dEl = document.getElementById("inp-date");
    const gEl = document.getElementById("inp-gender");
    const hEl = document.getElementById("inp-hour");
    return {
      name: (nEl && nEl.value.trim()) || "",
      date: (dEl && dEl.value) || "",
      gender: (gEl && gEl.value) || "Nam",
      hour: (hEl && hEl.value) || "4"
    };
  }

  function findMatchedPurchase(person) {
    if (!person || !person.date) return null;
    const key = makePersonKey(person);
    return getPurchasedList().find(function (x) { return makePersonKey(x) === key; }) || null;
  }

  // Giữ tương thích cho dữ liệu cũ
  function getBoundPerson() {
    try {
      const raw = localStorage.getItem(BOUND_PERSON_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_e) { return null; }
  }

  function setBoundPerson(p) {
    try {
      if (p) localStorage.setItem(BOUND_PERSON_KEY, JSON.stringify(p));
      else localStorage.removeItem(BOUND_PERSON_KEY);
    } catch (_e) {}
  }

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

  const TIER_PERMISSIONS = {
    none: { label: "Chưa mở khóa", unlocked: [] },
    basic_1: { label: "Cơ Bản (59k)", unlocked: ["calc-essays"] },
    private_only: { label: "Luận Giải Riêng 1-1 (80k)", unlocked: [] },
    combo_2: { label: "Combo Tự Tra Cứu (99k)", unlocked: ["calc-essays", "sec-sample"] },
    full_sys: { label: "Full Kho Huyền Học (139k)", unlocked: ["calc-essays", "sec-sample", "sec-ency", "sec-tables"] },
    full_deep: { label: "Full + Luận Riêng 1-1 (159k)", unlocked: ["calc-essays", "sec-sample", "sec-ency", "sec-tables"] },
    admin: { label: "Admin • Toàn quyền", unlocked: ["calc-essays", "sec-sample", "sec-ency", "sec-tables"] }
  };

  function getActiveTier() {
    if (isAdminUser(getAuthUser())) return "admin";
    const matched = findMatchedPurchase(getCurrentFormPerson());
    if (matched && TIER_PERMISSIONS[matched.tier]) {
      return matched.tier;
    }
    return "none";
  }

  function setActiveTier(tier) {
    try {
      if (!tier || tier === "none") localStorage.removeItem(UNLOCK_TIER_KEY);
      else localStorage.setItem(UNLOCK_TIER_KEY, tier);
    } catch (_e) {}
  }

  function isUnlocked() {
    return getActiveTier() !== "none";
  }

  function buildTransferMemo() {
    const user = getAuthUser();
    const tag = user && user.userId ? user.userId.slice(-6).toUpperCase() : Math.random().toString(36).slice(2, 7).toUpperCase();
    return (selectedPkg.code || "HUYENHOC") + " " + tag;
  }

  function getVietQrUrl(memo) {
    if (!BANK_CONFIG.bankBin || !BANK_CONFIG.accountNumber || BANK_CONFIG.accountNumber === "CHUA_CAP_NHAT_STK") {
      return "";
    }
    return "https://img.vietqr.io/image/" + encodeURIComponent(BANK_CONFIG.bankBin) + "-" +
      encodeURIComponent(BANK_CONFIG.accountNumber) + "-compact2.png?amount=" +
      encodeURIComponent(selectedPkg.price) + "&addInfo=" +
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
    const activeTier = getActiveTier();
    const tierInfo = TIER_PERMISSIONS[activeTier] || TIER_PERMISSIONS.none;
    const isFull = tierInfo.unlocked.length === 4;
    const navTag = document.getElementById("hh-nav-status");
    if (navTag) {
      if (activeTier === "admin") {
        navTag.textContent = "👑 Admin • Toàn quyền";
        navTag.classList.add("is-unlocked");
      } else if (activeTier !== "none") {
        navTag.textContent = "✦ " + tierInfo.label;
        navTag.classList.add("is-unlocked");
      } else {
        navTag.textContent = "🔒 Mở khóa bằng CK";
        navTag.classList.remove("is-unlocked");
      }
    }

    const targets = ["calc-essays", "sec-sample", "sec-ency", "sec-tables"];
    targets.forEach(function (id) {
      const sec = document.getElementById(id);
      if (!sec) return;
      if (tierInfo.unlocked.indexOf(id) >= 0) {
        sec.classList.remove("hh-locked-section");
        sec.classList.remove("hh-lock-blur");
        const wrapped = sec.querySelector(":scope > .hh-lock-blur");
        if (wrapped) {
          while (wrapped.firstChild) {
            sec.insertBefore(wrapped.firstChild, wrapped);
          }
          wrapped.remove();
        }
      } else {
        if (id === "calc-essays") {
          sec.classList.add("hh-locked-section", "hh-lock-blur");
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
      }
    });

    const existingGate = document.getElementById("hh-paywall-gate");
    applySinglePersonLock(activeTier);
    if (isFull) {
      if (existingGate) existingGate.remove();
      renderAdminToolbar();
      return;
    }

    if (!existingGate) {
      let anchorSecId = "sec-sample";
      if (tierInfo.unlocked.indexOf("calc-essays") < 0) anchorSecId = "calc-essays";
      else if (tierInfo.unlocked.indexOf("sec-sample") >= 0) anchorSecId = "sec-ency";
      const secSample = document.getElementById(anchorSecId);
      if (!secSample) return;
      const gate = document.createElement("div");
      gate.id = "hh-paywall-gate";
      gate.className = "hh-lock-overlay-card";
      let memo = buildTransferMemo();
      const qrUrl = getVietQrUrl(memo);
      const user = getAuthUser();
      const pkgsHtml = PACKAGES.map(function (pkg) {
        return '<button type="button" class="hh-pkg-card' + (pkg.id === selectedPkg.id ? " active" : "") + '" data-pkg-id="' + pkg.id + '">' +
          (pkg.hot ? '<span class="hh-pkg-hot">' + pkg.hot + '</span>' : '') +
          '<span class="hh-pkg-name">' + pkg.name + '</span>' +
          '<span class="hh-pkg-price">' + pkg.priceLabel + '</span>' +
          '<span class="hh-pkg-desc">' + pkg.desc + '</span>' +
          '</button>';
      }).join("");

      const curP = getCurrentFormPerson();
      const hourSelectEl = document.getElementById("inp-hour");
      const curHourText = (hourSelectEl && hourSelectEl.options[hourSelectEl.selectedIndex]) ? hourSelectEl.options[hourSelectEl.selectedIndex].text : "";
      const curPersonSummary = (curP.name || "Chưa nhập tên") + " • " + (curP.date || "—") + " • " + curP.gender + (curHourText ? (" • Giờ " + curHourText) : "");

      gate.innerHTML = [
        '<div class="hh-lock-badge">🔒 Khu vực Huyền Học Chuyên Sâu • Chọn Gói Mở Khóa</div>',
        '<h2 class="hh-lock-title">Chọn Gói Xem &amp; Nhận Luận Giải Chi Tiết</h2>',
        '<p class="hh-lock-desc">Chọn gói phù hợp bên dưới — mã <strong>QR VietQR HDBank</strong>, số tiền và nội dung chuyển khoản sẽ tự động cập nhật ngay lập tức.<br><span style="color:#f5dcb0;font-weight:600;">✦ Lưu ý hữu duyên: Mỗi gói áp dụng cho <u>01 người / 01 lá số duy nhất</u>. Nếu muốn xem thêm cho người khác (người thứ 2, 3...), vui lòng mở thêm gói tương ứng nhé.</span></p>',
        '<div style="padding:11px 14px;border-radius:12px;background:rgba(82,209,156,0.1);border:1px solid rgba(82,209,156,0.35);margin-bottom:14px;font-size:0.86rem;color:#c9f7df;">',
        '  <label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;">',
        '    <input type="checkbox" id="hh-confirm-person-cb" checked style="margin-top:3px;accent-color:#52d19c;">',
        '    <span>Xác nhận xem cho đúng <strong>01 người đã nhập &amp; lưu lá số</strong> ở mục <em>Công cụ Quy đổi Lịch Âm Dương &amp; Lập Lá Số Nhanh</em>:<br><strong style="color:#f5dcb0;" id="hh-confirm-person-text">' + curPersonSummary + '</strong></span>',
        '  </label>',
        '</div>',
        '<div class="hh-pkg-grid" id="hh-pkg-grid">' + pkgsHtml + '</div>',
        '<div class="hh-bank-box">',
        '  <div class="hh-bank-rows">',
        '    <div class="hh-bank-row"><span class="hh-bank-label">Gói đã chọn</span><span class="hh-bank-val" id="hh-sel-pkg-name">' + selectedPkg.name + '</span></div>',
        '    <div class="hh-bank-row"><span class="hh-bank-label">Ngân hàng</span><span class="hh-bank-val">' + BANK_CONFIG.bankName + '</span></div>',
        '    <div class="hh-bank-row"><span class="hh-bank-label">Số tài khoản</span><span class="hh-bank-val">' + BANK_CONFIG.accountNumber + ' <button type="button" class="hh-copy-mini" id="hh-copy-stk">Copy</button></span></div>',
        '    <div class="hh-bank-row"><span class="hh-bank-label">Chủ tài khoản</span><span class="hh-bank-val">' + BANK_CONFIG.accountHolder + '</span></div>',
        '    <div class="hh-bank-row"><span class="hh-bank-label">Số tiền CK</span><span class="hh-bank-val" id="hh-sel-pkg-price">' + selectedPkg.priceLabel + '</span></div>',
        '    <div class="hh-bank-row"><span class="hh-bank-label">Nội dung CK</span><span class="hh-bank-val"><span id="hh-sel-memo">' + memo + '</span> <button type="button" class="hh-copy-mini" id="hh-copy-memo">Copy</button></span></div>',
        '  </div>',
        '  <div class="hh-qr-wrap">',
        qrUrl
          ? ('<img id="hh-qr-img" src="' + qrUrl + '" alt="Mã QR chuyển khoản VietQR"><span style="font-size:0.7rem;color:#384d73;font-weight:600;">Quét QR HDBank</span>')
          : '<div class="hh-qr-placeholder">Cập nhật STK để hiện QR</div>',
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
        '  <div style="margin-bottom:10px;"><input class="hh-input" id="hh-pay-note" placeholder="Họ tên + Ngày giờ sinh của 01 người cần xem &amp; câu hỏi (mỗi gói áp dụng 1 người) *"></div>',
        '  <button type="button" class="hh-btn-gold" id="hh-submit-ck">✓ Tôi Đã Chuyển Khoản — Gửi Xác Nhận Cho Admin</button>',
        '</div>',
        '<div id="hh-pane-code" style="display:none;">',
        '  <div style="margin-bottom:10px;"><input class="hh-input" id="hh-vip-code-input" placeholder="Nhập mã mở khóa Admin gửi cho bạn..."></div>',
        '  <button type="button" class="hh-btn-gold" id="hh-verify-code">✦ Mở Khóa Toàn Bộ Huyền Học</button>',
        '</div>',
        '<div class="hh-pay-msg" id="hh-pay-msg"></div>'
      ].join("");

      secSample.parentNode.insertBefore(gate, secSample);

      gate.querySelectorAll(".hh-pkg-card").forEach(function (card) {
        card.addEventListener("click", function () {
          const id = card.getAttribute("data-pkg-id");
          const found = PACKAGES.find(function (p) { return p.id === id; });
          if (!found) return;
          selectedPkg = found;
          memo = buildTransferMemo();
          gate.querySelectorAll(".hh-pkg-card").forEach(function (c) { c.classList.remove("active"); });
          card.classList.add("active");
          gate.querySelector("#hh-sel-pkg-name").textContent = selectedPkg.name;
          gate.querySelector("#hh-sel-pkg-price").textContent = selectedPkg.priceLabel;
          gate.querySelector("#hh-sel-memo").textContent = memo;
          const qrImg = gate.querySelector("#hh-qr-img");
          if (qrImg) qrImg.src = getVietQrUrl(memo);
        });
      });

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
        const cb = gate.querySelector("#hh-confirm-person-cb");
        if (cb && !cb.checked) {
          msgEl.className = "hh-pay-msg err";
          msgEl.textContent = "Vui lòng tick xác nhận đúng 01 người đã nhập & lưu lá số ở phía trên trước khi gửi xác nhận nhé.";
          return;
        }
        const curInfo = getCurrentFormPerson();
        const combinedNote = "[Người xem: " + (curInfo.name || "—") + " | " + (curInfo.date || "—") + " | " + curInfo.gender + "] " + note;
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
                  amount: selectedPkg.price,
                  note: "[Gói: " + selectedPkg.name + " - " + selectedPkg.priceLabel + "] " + combinedNote,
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
        let valid = false;
        let matchedTier = "none";
        let matchedLabel = "";
        const url = getEndpoint();
        if (url) {
          try {
            const resp = await fetch(url, {
              method: "POST",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify({ action: "verifyVipCode", code: code })
            });
            const data = await resp.json();
            if (data && data.ok && data.valid) {
              valid = true;
              matchedTier = data.tier || "full_sys";
              matchedLabel = data.tierLabel || "";
            }
          } catch (_err) { }
        }
        if (valid) {
          const currentPerson = getCurrentFormPerson();
          savePurchasedEntry({
            name: currentPerson.name || "Đương số",
            date: currentPerson.date,
            gender: currentPerson.gender,
            hour: currentPerson.hour,
            code: code,
            tier: matchedTier,
            tierLabel: matchedLabel || (TIER_PERMISSIONS[matchedTier] && TIER_PERMISSIONS[matchedTier].label) || ""
          });
          setActiveTier(matchedTier);
          const oldGate = document.getElementById("hh-paywall-gate");
          if (oldGate) oldGate.remove();
          applyLockState();
          window.dispatchEvent(new Event("resize"));
          const info = TIER_PERMISSIONS[matchedTier] || TIER_PERMISSIONS.full_sys;
          if (matchedTier === "private_only") {
            const nextMsg = document.getElementById("hh-pay-msg");
            if (nextMsg) {
              nextMsg.className = "hh-pay-msg";
              nextMsg.innerHTML = '✓ Đã xác nhận gói <strong>Luận Giải Riêng 1-1 (80k)</strong>! Hãy sang trang <a href="../index.html" style="color:#f5dcb0;text-decoration:underline;">🌿 Chữa Lành → bấm 🌙 Luận Giải Riêng Tư</a> để gửi 3 câu hỏi ưu tiên của bạn nhé.';
            }
          } else if (info.unlocked.length < 4) {
            const nextMsg = document.getElementById("hh-pay-msg");
            if (nextMsg) {
              nextMsg.className = "hh-pay-msg";
              nextMsg.textContent = "✓ Đã mở khóa ngay " + (matchedLabel || info.label) + "! Hãy cuộn lên trên xem phần vừa mở (các mục cấp cao hơn vẫn được khóa đúng gói).";
            }
          }
        } else {
          msgEl.className = "hh-pay-msg err";
          msgEl.textContent = "Mã mở khóa chưa chính xác hoặc đã bị tắt. Bạn vui lòng kiểm tra lại nhé.";
        }
      });
    }
  }

  function applySinglePersonLock(activeTier) {
    const oldBar = document.getElementById("hh-bound-person-bar");
    if (oldBar) oldBar.remove();

    const nEl = document.getElementById("inp-name");
    const dEl = document.getElementById("inp-date");
    const gEl = document.getElementById("inp-gender");
    const hEl = document.getElementById("inp-hour");
    const formEls = [nEl, dEl, gEl, hEl].filter(Boolean);

    // Luôn mở 4 ô nhập để khách tự do đổi tên: khớp người đã mua thì TỰ MỞ, khác tên thì TỰ HIỆN BẢNG MUA GÓI
    formEls.forEach(function (el) {
      el.disabled = false;
      el.title = "";
    });

    if (activeTier === "admin") return;

    const current = getCurrentFormPerson();
    const matched = findMatchedPurchase(current);
    const secCalc = document.getElementById("sec-calc");
    if (!secCalc) return;

    const bar = document.createElement("div");
    bar.id = "hh-bound-person-bar";
    bar.className = "hh-admin-vip-bar";
    bar.style.margin = "0 0 16px 0";

    if (matched) {
      bar.style.borderColor = "rgba(82, 209, 156, 0.45)";
      bar.style.background = "rgba(82, 209, 156, 0.12)";
      bar.style.color = "#bdf7d9";
      bar.innerHTML = '<span>✓ <strong>Đã mở khóa cho:</strong> ' + matched.name + ' (' + matched.date + ' • ' + matched.gender + ') — Gói <strong>' + (matched.tierLabel || matched.tier) + '</strong> • Mã: <code>' + (matched.code || "VIP") + '</code></span>' +
        '<span style="font-size:0.78rem;opacity:0.9;">Nhập tên/ngày sinh khác sẽ hiện bảng mua gói mới.</span>';
    } else if (getPurchasedList().length > 0) {
      bar.style.borderColor = "rgba(223, 170, 91, 0.5)";
      bar.style.background = "rgba(223, 170, 91, 0.12)";
      bar.style.color = "#f5dcb0";
      bar.innerHTML = '<span>🔒 <strong>Thông tin này chưa có gói VIP.</strong> Vui lòng kéo xuống chọn gói mở khóa cho người này, hoặc nhập lại tên đã mua để xem lại miễn phí.</span>';
    } else {
      return;
    }

    const head = secCalc.querySelector(".section-head");
    if (head) head.insertAdjacentElement("afterend", bar);
    else secCalc.prepend(bar);
  }

  function wirePersonMatchListeners() {
    if (window.__hhMatchWired) return;
    window.__hhMatchWired = true;
    const ids = ["inp-name", "inp-date", "inp-gender", "inp-hour"];
    let lastTierState = getActiveTier();
    const onChange = function () {
      const nextTier = getActiveTier();
      const confirmTextEl = document.getElementById("hh-confirm-person-text");
      if (nextTier === lastTierState && confirmTextEl) {
        // Cập nhật mượt dòng xác nhận người xem tại chỗ — không gây nháy mã QR
        const curP = getCurrentFormPerson();
        const hourSelectEl = document.getElementById("inp-hour");
        const curHourText = (hourSelectEl && hourSelectEl.options[hourSelectEl.selectedIndex]) ? hourSelectEl.options[hourSelectEl.selectedIndex].text : "";
        confirmTextEl.textContent = (curP.name || "Chưa nhập tên") + " • " + (curP.date || "—") + " • " + curP.gender + (curHourText ? (" • Giờ " + curHourText) : "");
        applySinglePersonLock(nextTier);
        return;
      }
      lastTierState = nextTier;
      const oldGate = document.getElementById("hh-paywall-gate");
      if (oldGate) oldGate.remove();
      applyLockState();
    };
    ids.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", onChange);
        el.addEventListener("change", onChange);
      }
    });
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
          const isApproved = String(p.status || "").indexOf("approved") === 0;
          return '<div style="padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);margin-bottom:10px;background:rgba(255,255,255,0.03);">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '  <strong>' + (p.name || "—") + '</strong>' +
            '  <span style="font-size:0.76rem;color:' + (isApproved ? '#8ee5b8' : '#f7cf7c') + ';font-weight:700;">' + (isApproved ? '✓ ' + p.status : '⏳ Chờ duyệt') + '</span>' +
            '</div>' +
            '<span style="color:#7cc4e8;font-size:0.86rem;">' + (p.contact || "—") + '</span><br>' +
            '<span style="font-size:0.84rem;color:#9ba8bf;">Nội dung CK: <strong style="color:#f5dcb0;">' + (p.memo || "—") + '</strong> · ' + (p.amount || "") + 'đ</span><br>' +
            '<span style="font-size:0.84rem;color:#cbd5e8;">Ghi chú: ' + (p.note || "—") + '</span>' +
            (!isApproved
              ? '<div style="margin-top:8px;"><button type="button" class="hh-admin-vip-btn hh-approve-btn" data-id="' + p.id + '">🔑 Duyệt CK, Tạo Mã Riêng &amp; Gửi Mail Khách</button></div>'
              : '') +
            '<div class="hh-approve-msg" data-id="' + p.id + '" style="margin-top:6px;font-size:0.82rem;color:#8ee5b8;"></div>' +
            '</div>';
        }).join("") + "<p style='font-size:0.82rem;color:#9ba8bf;margin-top:8px;'>Mẹo: Mã dự phòng dùng chung hiện có là <strong style='color:#f5dcb0;'>VIPHUYENHOC2026</strong>, hoặc bấm nút <strong>🔑 Duyệt CK</strong> ở trên để tự tạo mã riêng &amp; gửi email tự động cho khách.</p>";

        listEl.querySelectorAll(".hh-approve-btn").forEach(function (abtn) {
          abtn.addEventListener("click", async function () {
            const pid = abtn.getAttribute("data-id");
            const msgBox = listEl.querySelector('.hh-approve-msg[data-id="' + pid + '"]');
            abtn.disabled = true;
            abtn.textContent = "Đang tạo mã & gửi mail...";
            try {
              const r = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify({ action: "adminApproveVipPayment", identifier: user.identifierKey, pinHash: user.pinHash, paymentId: pid })
              });
              const res = await r.json();
              if (res && res.ok) {
                abtn.remove();
                const confirmText = [
                  "Chào " + (p.name || "bạn") + " ✨",
                  "Mình xác nhận đã nhận được thanh toán của bạn (" + (p.amount || "") + "đ — Nội dung: " + (p.memo || "") + ").",
                  "🔑 Mã mở khóa VIP riêng của bạn là: " + res.code + " (áp dụng cho 01 người / 01 lá số)",
                  "👉 Truy cập: https://tranminghius29072003-sudo.github.io/chua_lanh/huyen-hoc/ → chọn tab '2. Đã có Mã mở khóa' → nhập mã để xem toàn bộ nhé!",
                  "Cảm ơn bạn đã tin tưởng và chúc bạn luôn bình an 🌿"
                ].join("\n");
                msgBox.innerHTML = '✓ Đã cấp mã riêng từ Sheet: <strong style="color:#f5dcb0;">' + res.code + '</strong>' +
                  (res.mailed ? ' (Đã tự gửi email cho khách!)' : '') +
                  ' <button type="button" class="hh-copy-mini" id="hh-copy-tpl-' + pid + '" style="margin-left:6px;">📋 Copy tin nhắn xác nhận</button>';
                const cBtn = msgBox.querySelector('#hh-copy-tpl-' + pid);
                if (cBtn) cBtn.addEventListener("click", function () { copyText(confirmText, cBtn); });
              } else {
                abtn.disabled = false;
                abtn.textContent = "🔑 Thử lại";
                msgBox.style.color = "#f27474";
                msgBox.textContent = (res && res.messageVi) || "Chưa duyệt được (hãy cập nhật Code.gs mới nhất).";
              }
            } catch (_e) {
              abtn.disabled = false;
              abtn.textContent = "🔑 Thử lại";
            }
          });
        });
      } catch (_err) {
        listEl.innerHTML = "<p style='color:#f27474;'>Không tải được danh sách lúc này.</p>";
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      wirePersonMatchListeners();
      applyLockState();
    });
  } else {
    wirePersonMatchListeners();
    applyLockState();
  }
})();
