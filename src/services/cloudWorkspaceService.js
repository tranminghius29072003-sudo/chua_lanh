(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("../contracts"));
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.cloudWorkspaceService = factory(root.VTTL.contracts);
  }
})(typeof globalThis === "object" ? globalThis : window, function (contracts) {
  "use strict";

  function pureSha256Hex(asciiInput) {
    const str = unescape(encodeURIComponent(String(asciiInput || "")));
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    const H = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ];
    function rotr(n, x) {
      return (x >>> n) | (x << (32 - n));
    }
    const bytes = [];
    for (let i = 0; i < str.length; i += 1) {
      bytes.push(str.charCodeAt(i));
    }
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) {
      bytes.push(0);
    }
    bytes.push(0, 0, 0, 0);
    bytes.push((bitLen >>> 24) & 0xff, (bitLen >>> 16) & 0xff, (bitLen >>> 8) & 0xff, bitLen & 0xff);

    const W = new Array(64);
    for (let offset = 0; offset < bytes.length; offset += 64) {
      for (let t = 0; t < 16; t += 1) {
        const j = offset + t * 4;
        W[t] = ((bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3]) >>> 0;
      }
      for (let t2 = 16; t2 < 64; t2 += 1) {
        const s0 = rotr(7, W[t2 - 15]) ^ rotr(18, W[t2 - 15]) ^ (W[t2 - 15] >>> 3);
        const s1 = rotr(17, W[t2 - 2]) ^ rotr(19, W[t2 - 2]) ^ (W[t2 - 2] >>> 10);
        W[t2] = (W[t2 - 16] + s0 + W[t2 - 7] + s1) >>> 0;
      }
      let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (let r = 0; r < 64; r += 1) {
        const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
        const ch = (e & f) ^ ((~e) & g);
        const temp1 = (h + S1 + ch + K[r] + W[r]) >>> 0;
        const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }

    return H.map(function (v) {
      return ("00000000" + v.toString(16)).slice(-8);
    }).join("");
  }

  function normalizeIdentifier(raw) {
    return String(raw || "").trim().toLowerCase().replace(/\s+/g, "");
  }

  function isAdminIdentifier(rawIdentifier) {
    const clean = normalizeIdentifier(rawIdentifier);
    if (!clean) return false;
    const digest = pureSha256Hex("vttl-admin-id::" + clean);
    const list = (contracts && contracts.ADMIN_IDENTIFIER_HASHES) || [];
    return list.indexOf(digest) >= 0;
  }

  function hashPinWithIdentifier(identifierKey, rawPin) {
    return pureSha256Hex("vttl-v3::" + identifierKey + "::" + String(rawPin || "").trim());
  }

  function isValidAppsScriptUrl(url) {
    const clean = String(url || "").trim();
    return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/.test(clean);
  }

  function createCloudWorkspaceService(storage, customFetch, injectedEndpoint) {
    const fetchImpl = customFetch || (typeof fetch === "function" ? fetch.bind(globalThis) : null);
    let cachedAdminOverview = null;

    function getActiveWebAppUrl() {
      if (injectedEndpoint && isValidAppsScriptUrl(injectedEndpoint)) {
        return String(injectedEndpoint).trim();
      }
      const globalUrl = (typeof globalThis === "object" && globalThis && globalThis.VTTL_CLOUD_ENDPOINT) || "";
      if (isValidAppsScriptUrl(globalUrl)) {
        return String(globalUrl).trim();
      }
      return "";
    }

    function isCloudBridgeConfigured() {
      return Boolean(getActiveWebAppUrl());
    }

    function getAdminOverviewSnapshot() {
      if (cachedAdminOverview) return cachedAdminOverview;
      const localAccs = storage.getLocalAccounts();
      return {
        totalUsers: localAccs.length,
        totalReadings: storage.getSavedReadings().length,
        totalMoodLogs: storage.getMoodLogs().length,
        totalStars: storage.getGratitudeStars().length,
        totalDriveArchives: 0,
        recentUsers: localAccs.slice(0, 6).map(function (a) {
          return {
            displayName: a.displayName,
            identifier: a.identifierKey,
            role: a.role === "admin" ? "Admin" : "Thành viên",
            theme: a.preferredTheme || "night",
            lastSyncAt: a.createdAtIso || ""
          };
        }),
        recentReadings: storage.getSavedReadings().slice(0, 6).map(function (r) {
          return {
            displayName: (storage.getAuthUser() && storage.getAuthUser().displayName) || "Cá nhân",
            createdAt: r.savedAtIso || "",
            spreadMode: (r.cards && r.cards.length === 1) ? "1-Card" : "3-Card",
            topic: r.topic || "general",
            cardsSummary: (r.cards || []).map(function (c) { return c.nameVi; }).join(" • "),
            driveUrl: ""
          };
        }),
        workspaceLinks: null,
        isOfflinePreview: !isCloudBridgeConfigured()
      };
    }

    async function postToAppsScript(payload) {
      const url = getActiveWebAppUrl();
      if (!url || !fetchImpl) {
        return { ok: false, offline: true };
      }
      try {
        const resp = await fetchImpl(url, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
        if (!resp || !resp.ok) {
          return { ok: false, offline: true };
        }
        const data = await resp.json();
        return data && typeof data === "object" ? data : { ok: false };
      } catch (_err) {
        return { ok: false, offline: true };
      }
    }

    function hydrateRemoteDataIntoLocal(remoteBundle) {
      if (!remoteBundle || typeof remoteBundle !== "object") return;
      if (Array.isArray(remoteBundle.readings)) {
        storage.mergeRemoteReadings(remoteBundle.readings);
      }
      if (Array.isArray(remoteBundle.moodLogs)) {
        storage.mergeRemoteMoodLogs(remoteBundle.moodLogs);
      }
      if (Array.isArray(remoteBundle.gratitudeStars)) {
        storage.mergeRemoteGratitudeStars(remoteBundle.gratitudeStars);
      }
      if (remoteBundle.unlockedCards && typeof remoteBundle.unlockedCards === "object") {
        storage.mergeUnlockedCardsMap(remoteBundle.unlockedCards);
      }
    }

    async function registerAccount(params) {
      const identifierKey = normalizeIdentifier(params && params.identifier);
      const rawPin = String((params && params.pin) || "").trim();
      const adminKey = String((params && params.adminKey) || "").trim();
      const displayName = String((params && params.displayName) || "").trim().slice(0, 60) || identifierKey.split("@")[0] || "Bạn đồng hành";
      const adminCandidate = isAdminIdentifier(identifierKey);

      if (identifierKey.length < 4) {
        return { ok: false, messageVi: "Vui lòng nhập Email hoặc Số điện thoại (tối thiểu 4 ký tự)." };
      }
      if (rawPin.length < 4 || rawPin.length > 16) {
        return { ok: false, messageVi: "Mã PIN bảo mật cần từ 4 đến 16 ký tự." };
      }
      if (adminCandidate && !adminKey) {
        return { ok: false, messageVi: "Đây là email Quản trị viên. Vui lòng nhập Mã khóa Admin để xác minh quyền chủ web." };
      }

      const pinHash = hashPinWithIdentifier(identifierKey, rawPin);
      const nowIso = new Date().toISOString();
      const userId = "u-" + pureSha256Hex(identifierKey).slice(0, 12);

      const accountRecord = {
        userId: userId,
        identifierKey: identifierKey,
        pinHash: pinHash,
        role: adminCandidate ? "admin" : "user",
        authMethod: adminCandidate ? "admin" : "pin",
        displayName: displayName,
        preferredTheme: storage.getTheme(),
        preferredTone: (params && params.tone) || "gentle",
        createdAtIso: nowIso,
        cloudConnected: false
      };

      if (isCloudBridgeConfigured()) {
        const res = await postToAppsScript({
          action: "register",
          adminKey: adminKey,
          user: {
            userId: userId,
            identifier: identifierKey,
            pinHash: pinHash,
            authMethod: accountRecord.authMethod,
            displayName: displayName,
            preferredTheme: accountRecord.preferredTheme,
            preferredTone: accountRecord.preferredTone,
            unlockedCards: storage.getUnlockedCardsMap(),
            createdAt: nowIso
          }
        });
        if (res && res.ok) {
          accountRecord.cloudConnected = true;
          accountRecord.role = res.role === "admin" ? "admin" : "user";
          if (res.adminOverview) cachedAdminOverview = res.adminOverview;
          storage.upsertLocalAccount(accountRecord);
          storage.setAuthUser(accountRecord);
          hydrateRemoteDataIntoLocal(res.bundle);
          storage.setWorkspaceConfig({ lastSyncedAtIso: new Date().toISOString() });
          storage.recordLocalEvent("cloud_synced");
          return {
            ok: true,
            cloudSynced: true,
            user: accountRecord,
            messageVi: accountRecord.role === "admin"
              ? ("👑 Chào mừng Quản trị viên " + displayName + "! Đã mở khóa Bảng điều khiển hệ thống.")
              : ("Chào mừng " + displayName + "! Tài khoản của bạn đã sẵn sàng đồng bộ.")
          };
        }
        if (res && !res.offline && res.messageVi) {
          return { ok: false, messageVi: res.messageVi };
        }
      }

      const existing = storage.getLocalAccounts().find(function (a) {
        return a.identifierKey === identifierKey;
      });
      if (existing) {
        return { ok: false, messageVi: "Email/SĐT này đã được đăng ký. Bạn hãy chuyển sang mục Đăng nhập nhé." };
      }

      storage.upsertLocalAccount(accountRecord);
      storage.setAuthUser(accountRecord);
      storage.enqueueSyncItem({ type: "register_user", user: accountRecord });
      return {
        ok: true,
        cloudSynced: false,
        user: accountRecord,
        messageVi: accountRecord.role === "admin"
          ? ("👑 Đã kích hoạt chế độ Quản trị viên cho " + displayName + "!")
          : ("Chào mừng " + displayName + "! Đã khởi tạo không gian hành trình cá nhân của bạn.")
      };
    }

    async function loginWithPin(params) {
      const identifierKey = normalizeIdentifier(params && params.identifier);
      const rawPin = String((params && params.pin) || "").trim();
      if (identifierKey.length < 4 || rawPin.length < 4) {
        return { ok: false, messageVi: "Vui lòng nhập Email/SĐT và Mã PIN (từ 4 ký tự)." };
      }
      const pinHash = hashPinWithIdentifier(identifierKey, rawPin);

      if (isCloudBridgeConfigured()) {
        const res = await postToAppsScript({
          action: "login",
          identifier: identifierKey,
          pinHash: pinHash
        });
        if (res && res.ok && res.user) {
          const syncedUser = {
            userId: res.user.userId,
            identifierKey: identifierKey,
            pinHash: pinHash,
            role: res.role === "admin" || res.user.role === "admin" ? "admin" : "user",
            authMethod: res.user.authMethod || "pin",
            displayName: res.user.displayName || identifierKey,
            preferredTheme: res.user.preferredTheme || storage.getTheme(),
            preferredTone: res.user.preferredTone || "gentle",
            createdAtIso: res.user.createdAt || new Date().toISOString(),
            cloudConnected: true
          };
          if (res.adminOverview) cachedAdminOverview = res.adminOverview;
          storage.upsertLocalAccount(syncedUser);
          storage.setAuthUser(syncedUser);
          if (syncedUser.preferredTheme) storage.setTheme(syncedUser.preferredTheme);
          hydrateRemoteDataIntoLocal(res.bundle);
          storage.setWorkspaceConfig({ lastSyncedAtIso: new Date().toISOString() });
          storage.recordLocalEvent("cloud_synced");
          return {
            ok: true,
            cloudSynced: true,
            user: syncedUser,
            messageVi: syncedUser.role === "admin"
              ? ("👑 Chào mừng Quản trị viên " + syncedUser.displayName + " trở lại!")
              : ("Chào mừng " + syncedUser.displayName + " trở lại!")
          };
        }
        if (res && !res.offline && res.messageVi) {
          return { ok: false, messageVi: res.messageVi };
        }
      }

      const matched = storage.getLocalAccounts().find(function (a) {
        return a.identifierKey === identifierKey && a.pinHash === pinHash;
      });
      if (!matched) {
        return { ok: false, messageVi: "Tài khoản hoặc Mã PIN chưa chính xác." };
      }
      if (isAdminIdentifier(identifierKey)) {
        matched.role = "admin";
      }
      storage.setAuthUser(matched);
      if (matched.preferredTheme) storage.setTheme(matched.preferredTheme);
      return {
        ok: true,
        cloudSynced: false,
        user: matched,
        messageVi: matched.role === "admin"
          ? ("👑 Chào mừng Quản trị viên " + matched.displayName + " trở lại!")
          : ("Chào mừng " + matched.displayName + " trở lại!")
      };
    }

    async function refreshAdminOverview() {
      const user = storage.getAuthUser();
      if (!user || user.role !== "admin") {
        return { ok: false, messageVi: "Tài khoản hiện tại không có quyền quản trị." };
      }
      if (!isCloudBridgeConfigured()) {
        return { ok: true, overview: getAdminOverviewSnapshot(), messageVi: "Đang hiển thị số liệu xem trước trên thiết bị (sẽ tự lấy từ Google Sheets khi gắn URL /exec)." };
      }
      const res = await postToAppsScript({
        action: "adminOverview",
        identifier: user.identifierKey,
        pinHash: user.pinHash
      });
      if (res && res.ok && res.adminOverview) {
        cachedAdminOverview = res.adminOverview;
        return { ok: true, overview: cachedAdminOverview, messageVi: "Đã cập nhật số liệu quản trị mới nhất từ Google Sheets!" };
      }
      return { ok: false, messageVi: (res && res.messageVi) || "Chưa thể tải thống kê quản trị lúc này." };
    }

    async function syncWorkspaceNow(currentTone) {
      const user = storage.getAuthUser();
      if (!user) {
        return { ok: false, messageVi: "Bạn hãy đăng nhập tài khoản để đồng bộ hành trình nhé." };
      }
      if (!isCloudBridgeConfigured()) {
        const nowLocal = new Date().toISOString();
        storage.setWorkspaceConfig({ lastSyncedAtIso: nowLocal });
        return {
          ok: true,
          localOnly: true,
          syncedAtIso: nowLocal,
          messageVi: "Đã lưu an toàn toàn bộ hành trình vào tài khoản trên thiết bị này."
        };
      }

      const payload = {
        action: "syncBundle",
        user: {
          userId: user.userId,
          identifier: user.identifierKey,
          pinHash: user.pinHash,
          authMethod: user.authMethod || "pin",
          displayName: user.displayName,
          preferredTheme: storage.getTheme(),
          preferredTone: currentTone || user.preferredTone || "gentle",
          unlockedCards: storage.getUnlockedCardsMap()
        },
        readings: storage.getSavedReadings(),
        moodLogs: storage.getMoodLogs(),
        gratitudeStars: storage.getGratitudeStars()
      };

      const res = await postToAppsScript(payload);
      if (res && res.ok) {
        user.cloudConnected = true;
        if (res.role === "admin") user.role = "admin";
        if (res.adminOverview) cachedAdminOverview = res.adminOverview;
        storage.setAuthUser(user);
        hydrateRemoteDataIntoLocal(res.bundle);
        storage.clearSyncQueue();
        const nowIso = new Date().toISOString();
        storage.setWorkspaceConfig({ lastSyncedAtIso: nowIso });
        storage.recordLocalEvent("cloud_synced");
        return {
          ok: true,
          syncedAtIso: nowIso,
          messageVi: "Đã đồng bộ hành trình của bạn lên đám mây thành công!"
        };
      }
      return { ok: false, messageVi: (res && res.messageVi) || "Đã giữ bản lưu trên thiết bị, sẽ tự đồng bộ lại khi mạng ổn định." };
    }

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function buildStandaloneSnapshotHtml(user, readingEntry, extraNote) {
      const displayName = (user && user.displayName) || "Người dùng ẩn danh";
      const title = (readingEntry && readingEntry.title) || "Bản Lưu Hành Trình Tự Phản Tư";
      const cardsHtml = ((readingEntry && readingEntry.cards) || []).map(function (c) {
        return "<li><strong>" + escapeHtml(c.positionLabelVi || "") + ":</strong> " +
          escapeHtml(contracts.toRoman(c.number) + " · " + c.nameVi + " (" + c.nameEn + ")") + "</li>";
      }).join("");

      return [
        "<!DOCTYPE html>",
        "<html lang='vi'><head><meta charset='UTF-8'><title>" + escapeHtml(title) + "</title>",
        "<style>body{font-family:'Segoe UI',Roboto,sans-serif;max-width:740px;margin:32px auto;padding:28px;background:#fdfaf3;color:#1f2333;line-height:1.7;border:1px solid #d7c7a6;border-radius:14px;}",
        "h1,h2{color:#4c3d75;}blockquote{background:#f3ecfb;border-left:4px solid #65558f;padding:12px 16px;margin:16px 0;font-style:italic;}",
        ".meta{color:#5a6075;font-size:0.92rem;border-bottom:1px solid #e4dac6;padding-bottom:12px;margin-bottom:18px;}</style></head><body>",
        "<p style='letter-spacing:0.12em;text-transform:uppercase;color:#7b571e;font-size:0.82rem;font-weight:700;'>VŨ TRỤ TRẢ LỜI &amp; TAROT • SỔ TAY CÁ NHÂN</p>",
        "<h1>" + escapeHtml(title) + "</h1>",
        "<div class='meta'>Dành cho: <strong>" + escapeHtml(displayName) + "</strong> • Lưu lúc: " + escapeHtml(new Date().toLocaleString("vi-VN")) + "</div>",
        cardsHtml ? "<h2>Ba biểu tượng soi chiếu</h2><ul>" + cardsHtml + "</ul>" : "",
        readingEntry && readingEntry.combinedReflection ? "<h2>Tổng hợp phản tư</h2><p>" + escapeHtml(readingEntry.combinedReflection) + "</p>" : "",
        readingEntry && readingEntry.universeMessageText ? "<h2>Thông điệp suy ngẫm</h2><blockquote>“" + escapeHtml(readingEntry.universeMessageText) + "”</blockquote>" : "",
        readingEntry && readingEntry.affirmation ? "<h2>Câu nhắc nhẹ</h2><blockquote>“" + escapeHtml(readingEntry.affirmation) + "”</blockquote>" : "",
        (extraNote || (readingEntry && readingEntry.journalNote)) ? "<h2>Ghi chú sổ tay riêng</h2><p>" + escapeHtml(extraNote || readingEntry.journalNote) + "</p>" : "",
        "<hr style='border:none;border-top:1px solid #e4dac6;margin:24px 0;'>",
        "<p style='font-size:0.84rem;color:#5a6075;'>" + escapeHtml(contracts.SHORT_DISCLAIMER) + "</p>",
        "</body></html>"
      ].join("\n");
    }

    async function exportReadingSnapshotToDrive(readingEntry, journalNote) {
      const user = storage.getAuthUser();
      const htmlContent = buildStandaloneSnapshotHtml(user, readingEntry, journalNote);
      const fileSlug = "VuTruTraLoi_SoTay_" + new Date().toISOString().slice(0, 10) + ".html";

      if (user && isCloudBridgeConfigured()) {
        const res = await postToAppsScript({
          action: "exportDriveSnapshot",
          identifier: user.identifierKey,
          pinHash: user.pinHash,
          userId: user.userId,
          displayName: user.displayName,
          readingId: readingEntry ? readingEntry.id : "",
          fileName: fileSlug,
          htmlContent: htmlContent
        });
        if (res && res.ok) {
          storage.recordLocalEvent("drive_exported");
          return {
            ok: true,
            cloudSaved: true,
            htmlContent: htmlContent,
            fileName: fileSlug,
            messageVi: "Đã sao lưu sổ tay lên đám mây và tải bản lưu cá nhân về máy của bạn!"
          };
        }
      }

      return {
        ok: true,
        cloudSaved: false,
        htmlContent: htmlContent,
        fileName: fileSlug,
        messageVi: "Đã xuất tệp sổ tay cá nhân về thiết bị của bạn!"
      };
    }

    return {
      pureSha256Hex: pureSha256Hex,
      normalizeIdentifier: normalizeIdentifier,
      isAdminIdentifier: isAdminIdentifier,
      hashPinWithIdentifier: hashPinWithIdentifier,
      isValidAppsScriptUrl: isValidAppsScriptUrl,
      isCloudBridgeConfigured: isCloudBridgeConfigured,
      getActiveWebAppUrl: getActiveWebAppUrl,
      getAdminOverviewSnapshot: getAdminOverviewSnapshot,
      refreshAdminOverview: refreshAdminOverview,
      registerAccount: registerAccount,
      loginWithPin: loginWithPin,
      syncWorkspaceNow: syncWorkspaceNow,
      exportReadingSnapshotToDrive: exportReadingSnapshotToDrive
    };
  }

  return {
    createCloudWorkspaceService: createCloudWorkspaceService,
    pureSha256Hex: pureSha256Hex,
    isAdminIdentifier: isAdminIdentifier,
    isValidAppsScriptUrl: isValidAppsScriptUrl
  };
});
