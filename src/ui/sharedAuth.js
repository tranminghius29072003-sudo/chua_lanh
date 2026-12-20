(function () {
  "use strict";

  const AUTH_KEY = "vttl_auth_user_v3";
  const LOCAL_ACCS_KEY = "vttl_local_accounts_v3";
  const ADMIN_HASHES = [
    "4679b24d9e71ecb86bd7f6975539f299ba949d7c9b148343833bd296b0bda3a3",
    "c83457eba881771333c667240be0559df9751256b8fcc4a67d8cb4032f255155",
    "6dc16164a0fcceff20fa91f49ed1a4ffe33de047aa40bc4f903ec91ea0b48cfc"
  ];

  function sha256Hex(asciiInput) {
    const str = unescape(encodeURIComponent(String(asciiInput || "")));
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const rotr = function (n, x) { return (x >>> n) | (x << (32 - n)); };
    const bytes = [];
    for (let i = 0; i < str.length; i++) bytes.push(str.charCodeAt(i));
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    bytes.push(0,0,0,0,(bitLen>>>24)&0xff,(bitLen>>>16)&0xff,(bitLen>>>8)&0xff,bitLen&0xff);
    const W = new Array(64);
    for (let off = 0; off < bytes.length; off += 64) {
      for (let t = 0; t < 16; t++) {
        const j = off + t * 4;
        W[t] = ((bytes[j]<<24)|(bytes[j+1]<<16)|(bytes[j+2]<<8)|bytes[j+3])>>>0;
      }
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(7,W[t-15])^rotr(18,W[t-15])^(W[t-15]>>>3);
        const s1 = rotr(17,W[t-2])^rotr(19,W[t-2])^(W[t-2]>>>10);
        W[t] = (W[t-16]+s0+W[t-7]+s1)>>>0;
      }
      let a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
      for (let r = 0; r < 64; r++) {
        const S1 = rotr(6,e)^rotr(11,e)^rotr(25,e);
        const ch = (e&f)^((~e)&g);
        const t1 = (h+S1+ch+K[r]+W[r])>>>0;
        const S0 = rotr(2,a)^rotr(13,a)^rotr(22,a);
        const maj = (a&b)^(a&c)^(b&c);
        const t2 = (S0+maj)>>>0;
        h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
      }
      H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
      H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
    }
    return H.map(function (v) { return ("00000000"+v.toString(16)).slice(-8); }).join("");
  }

  function normId(raw) { return String(raw || "").trim().toLowerCase().replace(/\s+/g, ""); }
  function isAdminId(id) { return ADMIN_HASHES.indexOf(sha256Hex("vttl-admin-id::" + normId(id))) >= 0; }
  function hashPin(id, pin) { return sha256Hex("vttl-v3::" + normId(id) + "::" + String(pin || "").trim()); }

  function getEndpoint() {
    const url = (typeof window !== "undefined" && window.VTTL_CLOUD_ENDPOINT) || "";
    return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/.test(String(url).trim())
      ? String(url).trim()
      : "";
  }

  function getUser() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY) || "null"); } catch (_e) { return null; }
  }

  function setUser(u) {
    try {
      if (u) localStorage.setItem(AUTH_KEY, JSON.stringify(u));
      else localStorage.removeItem(AUTH_KEY);
    } catch (_e) {}
  }

  function getLocalAccs() {
    try {
      const parsed = JSON.parse(localStorage.getItem(LOCAL_ACCS_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_e) { return []; }
  }

  function upsertLocalAcc(acc) {
    const all = getLocalAccs();
    const idx = all.findIndex(function (x) { return x.identifierKey === acc.identifierKey; });
    if (idx >= 0) all[idx] = acc; else all.push(acc);
    try { localStorage.setItem(LOCAL_ACCS_KEY, JSON.stringify(all)); } catch (_e) {}
  }

  function injectStyles() {
    if (document.getElementById("vttl-shared-auth-css")) return;
    const st = document.createElement("style");
    st.id = "vttl-shared-auth-css";
    st.textContent = [
      ".vttl-auth-btn{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:999px;border:1px solid rgba(223,170,91,0.45);background:rgba(223,170,91,0.12);color:#f5dcb0;font-size:0.78rem;font-weight:700;cursor:pointer;white-space:nowrap;transition:all 0.16s ease;}",
      ".vttl-auth-btn:hover{background:rgba(223,170,91,0.24);border-color:#dfaa5b;}",
      ".vttl-auth-overlay{position:fixed;inset:0;z-index:1400;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(6,10,20,0.82);backdrop-filter:blur(10px);font-family:'Plus Jakarta Sans','Be Vietnam Pro',system-ui,sans-serif;}",
      ".vttl-auth-overlay.open{display:flex;}",
      ".vttl-auth-card{width:100%;max-width:420px;padding:24px;border-radius:20px;background:linear-gradient(165deg,#131d33,#0c1322);border:1px solid rgba(223,170,91,0.4);color:#f2ece1;box-shadow:0 24px 64px rgba(0,0,0,0.65);}",
      ".vttl-auth-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;}",
      ".vttl-auth-tabs{display:flex;gap:8px;margin-bottom:14px;}",
      ".vttl-auth-tab{flex:1;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.04);color:#cbd5e8;font-weight:600;font-size:0.84rem;cursor:pointer;}",
      ".vttl-auth-tab.active{background:#dfaa5b;color:#14182a;border-color:#dfaa5b;}",
      ".vttl-auth-inp{width:100%;box-sizing:border-box;padding:10px 12px;margin-bottom:10px;border-radius:10px;border:1px solid #2c3f63;background:#0a101d;color:#f2ece1;font-size:0.9rem;}",
      ".vttl-auth-inp:focus{outline:none;border-color:#dfaa5b;}",
      ".vttl-auth-submit{width:100%;padding:11px;border:none;border-radius:10px;background:linear-gradient(135deg,#f3d28f,#d4a959);color:#14182a;font-weight:700;font-size:0.92rem;cursor:pointer;}",
      ".vttl-auth-msg{margin-top:10px;font-size:0.84rem;line-height:1.45;color:#8ee5b8;}",
      ".vttl-auth-msg.err{color:#f27474;}"
    ].join("");
    document.head.appendChild(st);
  }

  function init() {
    const bar = document.querySelector(".vttl-pillar-bar");
    if (!bar) return;
    injectStyles();

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vttl-auth-btn";
    bar.appendChild(btn);

    const overlay = document.createElement("div");
    overlay.className = "vttl-auth-overlay";
    overlay.innerHTML = [
      '<div class="vttl-auth-card" role="dialog" aria-modal="true" aria-label="Tài khoản">',
      '  <div class="vttl-auth-head">',
      '    <h3 style="margin:0;color:#f5dcb0;font-family:\'EB Garamond\',serif;font-size:1.45rem;">✦ Tài Khoản &amp; Lưu Hành Trình</h3>',
      '    <button type="button" id="va-close" style="background:none;border:none;color:#cbd5e8;font-size:1.1rem;cursor:pointer;">✕</button>',
      '  </div>',
      '  <div id="va-body"></div>',
      '</div>'
    ].join("");
    document.body.appendChild(overlay);

    const bodyEl = overlay.querySelector("#va-body");
    let mode = "login";

    function updateNavBtn() {
      const u = getUser();
      if (u) {
        btn.textContent = (u.role === "admin" ? "👑 " : "👤 ") + (u.displayName || u.identifierKey || "Tài khoản");
      } else {
        btn.textContent = "🔑 Đăng nhập";
      }
    }

    function renderModal() {
      const u = getUser();
      if (u) {
        bodyEl.innerHTML = [
          '<p style="margin:0 0 10px;color:#cbd5e8;font-size:0.9rem;">Đang đăng nhập với:</p>',
          '<div style="padding:12px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);margin-bottom:14px;">',
          '  <strong style="color:#f5dcb0;">' + (u.role === "admin" ? "👑 " : "✦ ") + (u.displayName || "") + '</strong><br>',
          '  <span style="font-size:0.82rem;color:#9ba8bf;">' + (u.identifierKey || "") + ' · ' + (u.role === "admin" ? "Quản trị viên" : "Thành viên") + '</span>',
          '</div>',
          '<p style="font-size:0.82rem;color:#8ee5b8;margin:0 0 14px;">✓ Thông tin &amp; bài viết của bạn được đồng bộ chung giữa Chữa Lành, Huyền Học, Blog và Forum.</p>',
          '<button type="button" class="vttl-auth-submit" id="va-logout" style="background:rgba(242,116,116,0.16);color:#ffb3b3;border:1px solid rgba(242,116,116,0.4);">Đăng xuất</button>'
        ].join("");
        bodyEl.querySelector("#va-logout").addEventListener("click", function () {
          setUser(null);
          updateNavBtn();
          overlay.classList.remove("open");
          window.location.reload();
        });
        return;
      }

      bodyEl.innerHTML = [
        '<div class="vttl-auth-tabs">',
        '  <button type="button" class="vttl-auth-tab' + (mode === "login" ? " active" : "") + '" data-m="login">Đăng nhập</button>',
        '  <button type="button" class="vttl-auth-tab' + (mode === "register" ? " active" : "") + '" data-m="register">Đăng ký mới</button>',
        '  <button type="button" class="vttl-auth-tab' + (mode === "forgot" ? " active" : "") + '" data-m="forgot">Quên PIN?</button>',
        '</div>',
        mode === "forgot" ? (
          '<form id="va-forgot-form">' +
          '  <p style="font-size:0.84rem;color:#cbd5e8;margin:0 0 10px;">Nhập Email đã đăng ký để hệ thống tạo mã PIN mới và gửi thẳng về hộp thư của bạn.</p>' +
          '  <input class="vttl-auth-inp" id="va-forgot-id" type="email" required placeholder="Email đã đăng ký *">' +
          '  <button type="submit" class="vttl-auth-submit">🔑 Gửi Mã PIN Mới Về Email</button>' +
          '</form>'
        ) : (
          '<form id="va-form">' +
          (mode === "register" ? '<input class="vttl-auth-inp" id="va-name" placeholder="Tên hiển thị (VD: Minh Anh)">' : '') +
          '  <input class="vttl-auth-inp" id="va-id" required placeholder="Email hoặc Số điện thoại *">' +
          '  <input class="vttl-auth-inp" id="va-pin" type="password" required placeholder="Mã PIN bảo mật (4–16 ký tự) *">' +
          (mode === "register" ? '<input class="vttl-auth-inp" id="va-admin" type="password" placeholder="Mã khóa Admin (chỉ dành cho chủ web)">' : '') +
          '  <button type="submit" class="vttl-auth-submit">' + (mode === "login" ? "Đăng Nhập & Đồng Bộ" : "Tạo Tài Khoản & Lưu Thông Tin") + '</button>' +
          '</form>'
        ),
        '<div class="vttl-auth-msg" id="va-msg"></div>'
      ].join("");

      bodyEl.querySelectorAll(".vttl-auth-tab").forEach(function (t) {
        t.addEventListener("click", function () {
          mode = t.getAttribute("data-m");
          renderModal();
        });
      });

      const forgotForm = bodyEl.querySelector("#va-forgot-form");
      if (forgotForm) {
        forgotForm.addEventListener("submit", async function (e) {
          e.preventDefault();
          const email = normId(bodyEl.querySelector("#va-forgot-id").value);
          const msgEl = bodyEl.querySelector("#va-msg");
          const url = getEndpoint();
          if (!url) {
            msgEl.className = "vttl-auth-msg err";
            msgEl.textContent = "Chưa kết nối máy chủ email.";
            return;
          }
          msgEl.className = "vttl-auth-msg";
          msgEl.textContent = "Đang tạo mã PIN mới & gửi email...";
          try {
            const r = await fetch(url, {
              method: "POST",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify({ action: "resetPin", identifier: email })
            });
            const d = await r.json();
            msgEl.className = d && d.ok ? "vttl-auth-msg" : "vttl-auth-msg err";
            msgEl.textContent = (d && d.messageVi) || "Đã gửi yêu cầu khôi phục mã PIN.";
          } catch (_e) {
            msgEl.className = "vttl-auth-msg err";
            msgEl.textContent = "Mạng đang chập chờn, thử lại sau nhé.";
          }
        });
        return;
      }

      bodyEl.querySelector("#va-form").addEventListener("submit", async function (e) {
        e.preventDefault();
        const id = normId(bodyEl.querySelector("#va-id").value);
        const pin = bodyEl.querySelector("#va-pin").value.trim();
        const msgEl = bodyEl.querySelector("#va-msg");
        if (id.length < 4 || pin.length < 4) {
          msgEl.className = "vttl-auth-msg err";
          msgEl.textContent = "Email/SĐT và Mã PIN cần tối thiểu 4 ký tự.";
          return;
        }
        const ph = hashPin(id, pin);
        const url = getEndpoint();
        msgEl.className = "vttl-auth-msg";
        msgEl.textContent = "Đang kết nối...";

        if (mode === "login") {
          if (url) {
            try {
              const r = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify({ action: "login", identifier: id, pinHash: ph })
              });
              const d = await r.json();
              if (d && d.ok && d.user) {
                const u = {
                  userId: d.user.userId,
                  identifierKey: id,
                  pinHash: ph,
                  role: d.role === "admin" || d.user.role === "admin" ? "admin" : "user",
                  displayName: d.user.displayName || id.split("@")[0],
                  cloudConnected: true
                };
                upsertLocalAcc(u);
                setUser(u);
                window.location.reload();
                return;
              }
              if (d && d.messageVi) {
                msgEl.className = "vttl-auth-msg err";
                msgEl.textContent = d.messageVi;
                return;
              }
            } catch (_e) {}
          }
          const matched = getLocalAccs().find(function (a) { return a.identifierKey === id && a.pinHash === ph; });
          if (!matched) {
            msgEl.className = "vttl-auth-msg err";
            msgEl.textContent = "Tài khoản hoặc Mã PIN chưa chính xác.";
            return;
          }
          setUser(matched);
          window.location.reload();
        } else {
          const displayName = (bodyEl.querySelector("#va-name").value || "").trim() || id.split("@")[0];
          const adminKey = (bodyEl.querySelector("#va-admin").value || "").trim();
          const adminCand = isAdminId(id);
          const userId = "u-" + sha256Hex(id).slice(0, 12);
          const u = {
            userId: userId,
            identifierKey: id,
            pinHash: ph,
            role: adminCand ? "admin" : "user",
            authMethod: adminCand ? "admin" : "pin",
            displayName: displayName,
            createdAtIso: new Date().toISOString(),
            cloudConnected: false
          };
          if (url) {
            try {
              const r = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify({ action: "register", adminKey: adminKey, user: { userId: userId, identifier: id, pinHash: ph, authMethod: u.authMethod, displayName: displayName, createdAt: u.createdAtIso } })
              });
              const d = await r.json();
              if (d && d.ok) {
                u.role = d.role === "admin" ? "admin" : "user";
                u.cloudConnected = true;
                upsertLocalAcc(u);
                setUser(u);
                window.location.reload();
                return;
              }
              if (d && d.messageVi) {
                msgEl.className = "vttl-auth-msg err";
                msgEl.textContent = d.messageVi;
                return;
              }
            } catch (_e) {}
          }
          upsertLocalAcc(u);
          setUser(u);
          window.location.reload();
        }
      });
    }

    btn.addEventListener("click", function () {
      renderModal();
      overlay.classList.add("open");
    });
    overlay.querySelector("#va-close").addEventListener("click", function () {
      overlay.classList.remove("open");
    });
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) overlay.classList.remove("open");
    });

    updateNavBtn();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
