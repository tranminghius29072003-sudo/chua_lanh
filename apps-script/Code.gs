/**
 * VŨ TRỤ TRẢ LỜI & CHỮA LÀNH V6.0 — GOOGLE APPS SCRIPT BACKEND
 * Spreadsheet ID mới (tranminghius29072003@gmail.com):
 * 1mnR3f7SKlMNfajxZI3jDROsdTwkb6bAOnOt8yL5-YB0
 *
 * HƯỚNG DẪN DEPLOY (1 PHÚT):
 * 1. Mở Google Sheet mới -> Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Xóa code cũ, dán toàn bộ file Code.gs này vào -> Lưu (Ctrl+S).
 * 3. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment) -> Ứng dụng web (Web app):
 *    - Thực thi dưới dạng: Tôi (Me - tranminghius29072003@gmail.com)
 *    - Ai có quyền truy cập: Bất kỳ ai (Anyone)
 * 4. Copy URL dạng https://script.google.com/macros/s/.../exec dán vào src/cloudConfig.js
 */

const SPREADSHEET_ID = "1mnR3f7SKlMNfajxZI3jDROsdTwkb6bAOnOt8yL5-YB0";
const ADMIN_EMAIL = "tranminghius29072003@gmail.com";
const ADMIN_SECRET_KEY = "CHUALANH2026"; // Đổi mã khóa admin nếu muốn khi đăng ký lần đầu

function getSS() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

function ensureSheet(name, headers) {
  const ss = getSS();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (headers && headers.length) {
      sh.appendRow(headers);
    }
  } else if (sh.getLastRow() === 0 && headers && headers.length) {
    sh.appendRow(headers);
  }
  return sh;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonResponse({ ok: true, service: "VuTruTraLoi-ChuaLanh-V6", status: "online" });
}

function findUserRow(identifier) {
  const sh = ensureSheet("Users", ["userId", "identifier", "pinHash", "role", "authMethod", "displayName", "preferredTheme", "preferredTone", "unlockedCardsJson", "createdAt", "lastSyncAt"]);
  const values = sh.getDataRange().getValues();
  const clean = String(identifier || "").trim().toLowerCase();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][1] || "").trim().toLowerCase() === clean) {
      return { sheet: sh, rowIndex: i + 1, row: values[i] };
    }
  }
  return { sheet: sh, rowIndex: -1, row: null };
}

function verifyAuth(identifier, pinHash) {
  const found = findUserRow(identifier);
  if (!found.row) return null;
  if (String(found.row[2] || "") !== String(pinHash || "")) return null;
  return {
    userId: found.row[0],
    identifier: found.row[1],
    role: found.row[3] === "admin" || String(found.row[1]).toLowerCase() === ADMIN_EMAIL ? "admin" : "user",
    authMethod: found.row[4],
    displayName: found.row[5],
    preferredTheme: found.row[6],
    preferredTone: found.row[7],
    createdAt: found.row[9]
  };
}

function ensurePrivateReadingsSheet() {
  return ensureSheet("PrivateReadings", [
    "id", "userId", "userIdentifier", "userDisplayName", "fullName",
    "ageOrDob", "gender", "birthPlace", "birthTime", "discipline",
    "questionsJson", "contextNote", "status", "createdAtIso",
    "responseJson", "answeredAtIso"
  ]);
}

function rowToPrivateReading(r) {
  let questions = [];
  let responseJson = null;
  try { questions = JSON.parse(r[10] || "[]"); } catch (_e) {}
  try { responseJson = r[14] ? JSON.parse(r[14]) : null; } catch (_e) {}
  return {
    id: r[0],
    userId: r[1],
    userIdentifier: r[2],
    userDisplayName: r[3],
    fullName: r[4],
    ageOrDob: r[5],
    gender: r[6],
    birthPlace: r[7],
    birthTime: r[8],
    discipline: r[9],
    questions: questions,
    contextNote: r[11],
    status: r[12] || "pending",
    createdAtIso: r[13],
    responseJson: responseJson,
    answeredAtIso: r[15] || null
  };
}

function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const action = String(payload.action || "");

    if (action === "register") {
      const u = payload.user || {};
      const cleanId = String(u.identifier || "").trim().toLowerCase();
      const found = findUserRow(cleanId);
      if (found.row) {
        return jsonResponse({ ok: false, messageVi: "Email/SĐT này đã được đăng ký. Hãy chuyển sang Đăng nhập nhé." });
      }
      const isAdmin = cleanId === ADMIN_EMAIL;
      if (isAdmin && String(payload.adminKey || "").trim() !== ADMIN_SECRET_KEY) {
        return jsonResponse({ ok: false, messageVi: "Mã khóa Admin chưa chính xác." });
      }
      const nowIso = new Date().toISOString();
      found.sheet.appendRow([
        u.userId, cleanId, u.pinHash, isAdmin ? "admin" : "user",
        u.authMethod || "pin", u.displayName || cleanId,
        u.preferredTheme || "night", u.preferredTone || "gentle",
        JSON.stringify(u.unlockedCards || {}), u.createdAt || nowIso, nowIso
      ]);
      return jsonResponse({ ok: true, role: isAdmin ? "admin" : "user", bundle: {} });
    }

    if (action === "login") {
      const user = verifyAuth(payload.identifier, payload.pinHash);
      if (!user) {
        return jsonResponse({ ok: false, messageVi: "Tài khoản hoặc Mã PIN chưa chính xác." });
      }
      return jsonResponse({ ok: true, role: user.role, user: user, bundle: {} });
    }

    if (action === "createPrivateReading") {
      const user = verifyAuth(payload.identifier, payload.pinHash);
      if (!user) return jsonResponse({ ok: false, messageVi: "Phiên đăng nhập không hợp lệ." });
      const req = payload.request || {};
      const sh = ensurePrivateReadingsSheet();
      sh.appendRow([
        req.id, user.userId, user.identifier, user.displayName,
        req.fullName, req.ageOrDob, req.gender, req.birthPlace,
        req.birthTime, req.discipline, JSON.stringify(req.questions || []),
        req.contextNote || "", "pending", req.createdAtIso || new Date().toISOString(),
        "", ""
      ]);
      try {
        const qs = Array.isArray(req.questions) ? req.questions : [];
        MailApp.sendEmail({
          to: ADMIN_EMAIL,
          subject: "🌙 [Hữu Duyên Mới] Yêu cầu luận giải từ " + (req.fullName || user.displayName),
          body: [
            "Bạn vừa nhận được một yêu cầu luận giải riêng tư mới trên Vũ Trụ Trả Lời:",
            "",
            "- Người gửi: " + (req.fullName || user.displayName) + " (" + user.identifier + ")",
            "- Tuổi / Ngày sinh: " + (req.ageOrDob || "—"),
            "- Giới tính: " + (req.gender || "—"),
            "- Giờ sinh: " + (req.birthTime || "—"),
            "- Nơi sinh: " + (req.birthPlace || "—"),
            "- Bộ môn: " + (req.discipline || "—"),
            "- Câu hỏi 1: " + (qs[0] || "—"),
            "- Câu hỏi 2: " + (qs[1] || "—"),
            "- Câu hỏi 3: " + (qs[2] || "—"),
            "- Bối cảnh: " + (req.contextNote || "—"),
            "",
            "Hãy vào web -> 🌙 Luận Giải Riêng Tư -> 👑 Admin NotebookLM để Copy Prompt và trả lời riêng tư nhé!"
          ].join("\n")
        });
      } catch (_mailErr) {}
      return jsonResponse({ ok: true, id: req.id });
    }

    if (action === "sendHuuDuyen") {
      const req = payload.request || {};
      const id = "hd-" + Date.now().toString(36);
      const nowIso = new Date().toISOString();
      const sh = ensurePrivateReadingsSheet();
      sh.appendRow([
        id, "guest-huuduyen", req.contact || "Khách Đài Huyền Học", req.fullName || "Khách",
        req.fullName || "Khách", req.dobStr || "", req.gender || "", req.cucName || "",
        req.hourLabel || "", "huu_duyen_huyen_hoc", JSON.stringify([req.summary || "Hữu duyên xem lá số từ Đài Huyền Học"]),
        req.note || "", "pending", nowIso, "", ""
      ]);
      try {
        MailApp.sendEmail({
          to: ADMIN_EMAIL,
          subject: "✨ [Đài Huyền Học] Hồ sơ Hữu Duyên mới: " + (req.fullName || "Khách"),
          body: [
            "Có người vừa gửi hồ sơ Hữu Duyên từ trang Đài Huyền Học Đông – Tây:",
            "",
            "- Họ tên: " + (req.fullName || "—"),
            "- Dương lịch: " + (req.dobStr || "—") + " | Âm lịch: " + (req.lunarStr || "—"),
            "- Giờ sinh: " + (req.hourLabel || "—") + " | Giới tính: " + (req.gender || "—"),
            "- Ngũ Hành Cục: " + (req.cucName || "—") + " | Nạp âm: " + (req.napAm || "—"),
            "- Tứ Trụ: " + (req.pillarsStr || "—"),
            "- Thần Số Học & Mặt Trời: " + (req.numerologyStr || "—"),
            "- Lời nhắn / Câu hỏi: " + (req.note || "Hữu duyên nhờ xem tổng quan"),
            "",
            "Hồ sơ đã được lưu vào tab PrivateReadings trên Google Sheet của bạn!"
          ].join("\n")
        });
      } catch (_mailErr) {}
      return jsonResponse({ ok: true, id: id, messageVi: "✨ Đã gửi hồ sơ Hữu Duyên tới Admin thành công!" });
    }

    if (action === "listMyPrivateReadings") {
      const user = verifyAuth(payload.identifier, payload.pinHash);
      if (!user) return jsonResponse({ ok: false, messageVi: "Phiên đăng nhập không hợp lệ." });
      const sh = ensurePrivateReadingsSheet();
      const values = sh.getDataRange().getValues();
      const list = [];
      for (let i = values.length - 1; i >= 1; i--) {
        if (String(values[i][1]) === String(user.userId)) {
          list.push(rowToPrivateReading(values[i]));
        }
      }
      return jsonResponse({ ok: true, requests: list });
    }

    if (action === "adminListPrivateReadings") {
      const user = verifyAuth(payload.identifier, payload.pinHash);
      if (!user || user.role !== "admin") {
        return jsonResponse({ ok: false, messageVi: "Chỉ Quản trị viên mới có quyền truy cập." });
      }
      const sh = ensurePrivateReadingsSheet();
      const values = sh.getDataRange().getValues();
      const list = [];
      for (let i = values.length - 1; i >= 1; i--) {
        list.push(rowToPrivateReading(values[i]));
      }
      return jsonResponse({ ok: true, requests: list });
    }

    if (action === "adminAnswerPrivateReading") {
      const user = verifyAuth(payload.identifier, payload.pinHash);
      if (!user || user.role !== "admin") {
        return jsonResponse({ ok: false, messageVi: "Chỉ Quản trị viên mới có quyền trả lời." });
      }
      const sh = ensurePrivateReadingsSheet();
      const values = sh.getDataRange().getValues();
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]) === String(payload.requestId)) {
          sh.getRange(i + 1, 13).setValue("answered");
          sh.getRange(i + 1, 15).setValue(JSON.stringify(payload.responseJson || {}));
          sh.getRange(i + 1, 16).setValue(payload.answeredAtIso || new Date().toISOString());
          return jsonResponse({ ok: true });
        }
      }
      return jsonResponse({ ok: false, messageVi: "Không tìm thấy yêu cầu tương ứng." });
    }

    if (action === "adminOverview") {
      const user = verifyAuth(payload.identifier, payload.pinHash);
      if (!user || user.role !== "admin") {
        return jsonResponse({ ok: false, messageVi: "Chỉ Quản trị viên mới có quyền xem thống kê." });
      }
      const ss = getSS();
      const countRows = function (name) {
        const sh = ss.getSheetByName(name);
        return sh ? Math.max(0, sh.getLastRow() - 1) : 0;
      };
      return jsonResponse({
        ok: true,
        adminOverview: {
          totalUsers: countRows("Users"),
          totalReadings: countRows("Readings") + countRows("PrivateReadings"),
          totalMoodLogs: countRows("MoodLogs"),
          totalStars: countRows("GratitudeJar"),
          totalDriveArchives: 0,
          recentUsers: [],
          recentReadings: [],
          isOfflinePreview: false
        }
      });
    }

    if (action === "submitVipPayment") {
      const p = payload.payment || {};
      const sh = ensureSheet("VipPayments", ["id", "name", "contact", "memo", "amount", "note", "status", "createdAtIso"]);
      const id = "vip-" + Date.now().toString(36);
      sh.appendRow([id, p.name || "", p.contact || "", p.memo || "", p.amount || 0, p.note || "", "pending", p.createdAtIso || new Date().toISOString()]);
      try {
        MailApp.sendEmail({
          to: ADMIN_EMAIL,
          subject: "💰 [Chờ Duyệt CK VIP] " + (p.name || "Khách hàng") + " - " + (p.memo || ""),
          body: [
            "Có khách hàng vừa gửi xác nhận chuyển khoản mở khóa mục Huyền Học VIP:",
            "",
            "- Họ tên: " + (p.name || "—"),
            "- Liên hệ (Email/Zalo): " + (p.contact || "—"),
            "- Nội dung CK: " + (p.memo || "—"),
            "- Số tiền: " + (p.amount || 0) + "đ",
            "- Ghi chú / Câu hỏi luận giải: " + (p.note || "—"),
            "",
            "Sau khi kiểm tra sao kê, hãy gửi Mã Mở Khóa: VIPHUYENHOC2026 (hoặc mã riêng trong tab VipCodes) cho khách hàng nhé!"
          ].join("\n")
        });
      } catch (_e) {}
      return jsonResponse({ ok: true, id: id });
    }

    if (action === "verifyVipCode") {
      const code = String(payload.code || "").trim().toUpperCase();
      const builtIn = ["VIPHUYENHOC2026", "MINHHIEUVIP"];
      let valid = builtIn.indexOf(code) >= 0;
      if (!valid) {
        const sh = ensureSheet("VipCodes", ["code", "active", "note"]);
        const vals = sh.getDataRange().getValues();
        for (let i = 1; i < vals.length; i++) {
          if (String(vals[i][0] || "").trim().toUpperCase() === code && String(vals[i][1] || "").toLowerCase() !== "false") {
            valid = true;
            break;
          }
        }
      }
      return jsonResponse({ ok: true, valid: valid });
    }

    if (action === "adminListVipPayments") {
      const user = verifyAuth(payload.identifier, payload.pinHash);
      if (!user || user.role !== "admin") return jsonResponse({ ok: false, messageVi: "Không có quyền." });
      const sh = ensureSheet("VipPayments", ["id", "name", "contact", "memo", "amount", "note", "status", "createdAtIso"]);
      const vals = sh.getDataRange().getValues();
      const payments = [];
      for (let i = vals.length - 1; i >= 1; i--) {
        payments.push({ id: vals[i][0], name: vals[i][1], contact: vals[i][2], memo: vals[i][3], amount: vals[i][4], note: vals[i][5], status: vals[i][6], createdAtIso: vals[i][7] });
      }
      return jsonResponse({ ok: true, payments: payments });
    }

    if (action === "listBlogPosts") {
      const sh = ensureSheet("BlogPosts", ["id", "date", "category", "title", "jsonData"]);
      const vals = sh.getDataRange().getValues();
      const posts = [];
      for (let i = vals.length - 1; i >= 1; i--) {
        try { posts.push(JSON.parse(vals[i][4])); } catch (_e) {}
      }
      return jsonResponse({ ok: true, posts: posts });
    }

    if (action === "createBlogPost") {
      const user = verifyAuth(payload.identifier, payload.pinHash);
      if (!user || user.role !== "admin") return jsonResponse({ ok: false, messageVi: "Chỉ Admin mới được đăng blog." });
      const post = payload.post || {};
      const sh = ensureSheet("BlogPosts", ["id", "date", "category", "title", "jsonData"]);
      sh.appendRow([post.id || ("blog-" + Date.now()), post.date || "", post.category || "", post.title || "", JSON.stringify(post)]);
      return jsonResponse({ ok: true });
    }

    if (action === "listForumThreads") {
      const shT = ensureSheet("ForumThreads", ["id", "category", "author", "title", "content", "createdAtIso", "likes"]);
      const shR = ensureSheet("ForumReplies", ["threadId", "author", "text", "createdAtIso"]);
      const tVals = shT.getDataRange().getValues();
      const rVals = shR.getDataRange().getValues();
      const repMap = {};
      for (let j = 1; j < rVals.length; j++) {
        const tid = String(rVals[j][0] || "");
        if (!repMap[tid]) repMap[tid] = [];
        repMap[tid].push({ author: rVals[j][1], text: rVals[j][2], createdAtIso: rVals[j][3] });
      }
      const threads = [];
      for (let i = tVals.length - 1; i >= 1; i--) {
        const id = String(tVals[i][0]);
        threads.push({ id: id, category: tVals[i][1], author: tVals[i][2], title: tVals[i][3], content: tVals[i][4], createdAtIso: tVals[i][5], likes: Number(tVals[i][6]) || 0, replies: repMap[id] || [] });
      }
      return jsonResponse({ ok: true, threads: threads });
    }

    if (action === "createForumThread") {
      const t = payload.thread || {};
      const shT = ensureSheet("ForumThreads", ["id", "category", "author", "title", "content", "createdAtIso", "likes"]);
      shT.appendRow([t.id || ("th-" + Date.now()), t.category || "Chữa lành", t.author || "Ẩn danh", t.title || "", t.content || "", t.createdAtIso || new Date().toISOString(), 1]);
      return jsonResponse({ ok: true });
    }

    if (action === "addForumReply") {
      const r = payload.reply || {};
      const shR = ensureSheet("ForumReplies", ["threadId", "author", "text", "createdAtIso"]);
      shR.appendRow([payload.threadId || "", r.author || "Ẩn danh", r.text || "", r.createdAtIso || new Date().toISOString()]);
      return jsonResponse({ ok: true });
    }

    if (action === "syncBundle") {
      const u = payload.user || {};
      const user = verifyAuth(u.identifier, u.pinHash);
      if (!user) return jsonResponse({ ok: false, messageVi: "Phiên đăng nhập không hợp lệ." });
      return jsonResponse({ ok: true, role: user.role, bundle: {} });
    }

    return jsonResponse({ ok: false, messageVi: "Hành động không được hỗ trợ: " + action });
  } catch (err) {
    return jsonResponse({ ok: false, messageVi: "Lỗi máy chủ Apps Script: " + String(err) });
  }
}
