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
