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
const NEW_WEB_APP_URL = "https://tranminghius29072003-sudo.github.io/chua_lanh/";
const ROOT_FOLDER_NAME = "Vũ Trụ Trả Lời V7 - Lưu Trữ & Nhật Ký";
const ARCHIVE_FOLDER_NAME = "Nhật Ký & Bản Lưu Người Dùng";

function getOrCreateFolder(name, parentFolder) {
  const iter = parentFolder ? parentFolder.getFoldersByName(name) : DriveApp.getFoldersByName(name);
  if (iter.hasNext()) return iter.next();
  return parentFolder ? parentFolder.createFolder(name) : DriveApp.createFolder(name);
}

/**
 * CHẠY HÀM NÀY 1 LẦN TRONG APPS SCRIPT (Chọn hàm setupWorkspaceResources -> Run):
 * Tự động tạo thư mục gốc + thư mục bản lưu trên Google Drive mới (tranminghius29072003@gmail.com)
 * và cập nhật toàn bộ bảng liên kết mới trong tab "TongQuan" của Google Sheet!
 */
function setupWorkspaceResources() {
  const rootFolder = getOrCreateFolder(ROOT_FOLDER_NAME, null);
  const archiveFolder = getOrCreateFolder(ARCHIVE_FOLDER_NAME, rootFolder);
  const ss = getSS();

  // Lưu ID thư mục vào Script Properties để tái sử dụng nhanh
  const props = PropertiesService.getScriptProperties();
  props.setProperty("ROOT_FOLDER_ID", rootFolder.getId());
  props.setProperty("ARCHIVE_FOLDER_ID", archiveFolder.getId());

  const links = {
    rootFolderUrl: rootFolder.getUrl(),
    archiveFolderUrl: archiveFolder.getUrl(),
    webAppUrl: NEW_WEB_APP_URL,
    huyenHocUrl: NEW_WEB_APP_URL + "huyen-hoc/",
    blogUrl: NEW_WEB_APP_URL + "blog/",
    forumUrl: NEW_WEB_APP_URL + "forum/",
    sheetUrl: ss.getUrl()
  };

  const sh = ensureSheet("TongQuan", ["Loại Tài Nguyên", "Phân Hệ", "Liên Kết Truy Cập Trực Tiếp", "Mô Tả & Ghi Chú Phân Quyền"]);
  // Xóa sạch cả nội dung, định dạng cũ, đường viền và toàn bộ ô gộp (merged cells) an toàn
  const allSheetRange = sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns());
  allSheetRange.getMergedRanges().forEach(function (mr) {
    mr.breakApart();
  });
  allSheetRange.clear();
  sh.clearConditionalFormatRules();

  // Bật font & kích thước gọn gàng
  const fullRange = sh.getRange(1, 1, 12, 4);
  fullRange.setFontFamily("Roboto").setFontSize(10).setVerticalAlignment("middle").setWrap(true);

  // Tiêu đề chính (Row 1)
  sh.getRange(1, 1, 1, 4).merge()
    .setValue("✦ VŨ TRỤ TRẢ LỜI & CHỮA LÀNH V7 — TÀI NGUYÊN KHÔNG GIAN LÀM VIỆC")
    .setBackground("#141b2d")
    .setFontColor("#f5dcb0")
    .setFontSize(14)
    .setFontWeight("bold")
    .setHorizontalAlignment("center");
  sh.setRowHeight(1, 44);

  // Phụ đề (Row 2)
  sh.getRange(2, 1, 1, 4).merge()
    .setValue("Chủ quản: " + ADMIN_EMAIL + "  •  Cập nhật lúc: " + new Date().toLocaleString("vi-VN"))
    .setBackground("#1e2942")
    .setFontColor("#cbd5e8")
    .setFontSize(9.5)
    .setFontStyle("italic")
    .setHorizontalAlignment("center");
  sh.setRowHeight(2, 28);

  // Khoảng cách nhẹ (Row 3)
  sh.setRowHeight(3, 12);

  // Header bảng (Row 4)
  sh.getRange(4, 1, 1, 4).setValues([[
    "LOẠI TÀI NGUYÊN", "NỀN TẢNG", "LIÊN KẾT TRUY CẬP TRỰC TIẾP", "MÔ TẢ & GHI CHÚ PHÂN QUYỀN"
  ]])
    .setBackground("#2e3b5c")
    .setFontColor("#f5dcb0")
    .setFontWeight("bold")
    .setFontSize(10)
    .setHorizontalAlignment("center");
  sh.setRowHeight(4, 34);

  // Dữ liệu các hàng (Row 5..11) với Hyperlink bấm mở trực tiếp
  const rows = [
    ["Thư mục gốc Google Drive", "Google Drive", '=HYPERLINK("' + links.rootFolderUrl + '","📁 Mở Thư Mục Gốc")', ROOT_FOLDER_NAME],
    ["Thư mục bản lưu nhật ký", "Drive Subfolder", '=HYPERLINK("' + links.archiveFolderUrl + '","📂 Mở Thư Mục Bản Lưu")', ARCHIVE_FOLDER_NAME + " (Snapshot HTML, PDF, trải bài)"],
    ["Web App Chữa Lành (Free)", "GitHub Pages", '=HYPERLINK("' + links.webAppUrl + '","🌿 Mở Không Gian Chữa Lành")', "22 lá Tarot, Phòng thiền, Lọ sao, Đèn trời, Hộp thư Riêng tư"],
    ["Đài Huyền Học Đông – Tây (Free)", "GitHub Pages", '=HYPERLINK("' + links.huyenHocUrl + '","🧭 Mở Đài Huyền Học Miễn Phí")', "Tử Vi 12 cung, Bát Tự, Thần Số, Bách Khoa 24 mục, 4 Bảng tra cứu (100% Miễn phí)"],
    ["Blog Hằng Ngày", "GitHub Pages", '=HYPERLINK("' + links.blogUrl + '","📰 Mở Blog Hằng Ngày")', "Tự tạo từ Prompt & JSON NotebookLM"],
    ["Forum Cộng Đồng", "GitHub Pages", '=HYPERLINK("' + links.forumUrl + '","💬 Mở Forum Chữa Lành")', "Trao đổi, chia sẻ & thả tim năng lượng"],
    ["Cơ sở dữ liệu hệ thống", "Google Sheets", '=HYPERLINK("' + links.sheetUrl + '","📊 Mở Bảng Dữ Liệu")', "Users, Readings, PrivateReadings, VipPayments, BlogPosts, ForumThreads"]
  ];

  sh.getRange(5, 1, rows.length, 4).setValues(rows);
  for (let i = 0; i < rows.length; i++) {
    const r = 5 + i;
    const bg = i % 2 === 0 ? "#ffffff" : "#f5f7fb";
    sh.getRange(r, 1, 1, 4).setBackground(bg).setFontColor("#1a2238");
    sh.getRange(r, 1).setFontWeight("bold");
    sh.getRange(r, 2).setHorizontalAlignment("center").setFontColor("#3b4f7a").setFontWeight("bold");
    sh.getRange(r, 3).setHorizontalAlignment("center").setFontColor("#1d4ed8").setFontWeight("bold");
    sh.setRowHeight(r, 34);
  }

  // Viền bảng gọn gàng
  sh.getRange(4, 1, rows.length + 1, 4).setBorder(true, true, true, true, true, true, "#cbd5e1", SpreadsheetApp.BorderStyle.SOLID);

  // Độ rộng từng cột chuẩn đẹp, không bao giờ bị cắt chữ
  sh.setColumnWidth(1, 250);
  sh.setColumnWidth(2, 145);
  sh.setColumnWidth(3, 240);
  sh.setColumnWidth(4, 420);

  // Ẩn lưới thừa để nhìn như Dashboard chuyên nghiệp
  sh.setHiddenGridlines(true);
  sh.setFrozenRows(4);

  Logger.log("SETUP DONE: " + JSON.stringify(links));
  return links;
}

function getWorkspaceLinks_() {
  const props = PropertiesService.getScriptProperties();
  const rootId = props.getProperty("ROOT_FOLDER_ID");
  const archId = props.getProperty("ARCHIVE_FOLDER_ID");
  return {
    rootFolderUrl: rootId ? ("https://drive.google.com/drive/folders/" + rootId) : "",
    archiveFolderUrl: archId ? ("https://drive.google.com/drive/folders/" + archId) : "",
    webAppUrl: NEW_WEB_APP_URL,
    sheetUrl: getSS().getUrl()
  };
}

/**
 * CHẠY HÀM NÀY NẾU BẠN QUÊN MÃ PIN ADMIN:
 * Tự động đặt lại mã PIN Admin thành "290720" (bạn có thể đổi ngay sau khi đăng nhập)
 * và gửi email xác nhận về tranminghius29072003@gmail.com.
 */
function resetAdminPin() {
  const newPin = "290720"; // <-- Có thể đổi số khác trước khi bấm Run
  const cleanId = ADMIN_EMAIL.trim().toLowerCase();
  const digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    "vttl-v3::" + cleanId + "::" + newPin,
    Utilities.Charset.UTF_8
  );
  const newHash = digest.map(function (b) {
    return ("0" + ((b + 256) % 256).toString(16)).slice(-2);
  }).join("");

  const found = findUserRow(cleanId);
  if (found.rowIndex > 0) {
    found.sheet.getRange(found.rowIndex, 3).setValue(newHash);
    found.sheet.getRange(found.rowIndex, 4).setValue("admin");
  } else {
    const nowIso = new Date().toISOString();
    found.sheet.appendRow(["u-admin", cleanId, newHash, "admin", "admin", "Admin", "night", "gentle", "{}", nowIso, nowIso]);
  }
  try {
    MailApp.sendEmail({
      to: cleanId,
      subject: "🔑 Đã đặt lại mã PIN Admin — Vũ Trụ Trả Lời",
      body: "Mã PIN Admin mới của bạn là: " + newPin + "\n\nHãy đăng nhập tại: " + NEW_WEB_APP_URL
    });
  } catch (_e) {}
  Logger.log("ADMIN PIN RESET OK: " + newPin);
  return { ok: true, email: cleanId };
}

/**
 * Hàm tính SHA-256 hex phía server (dùng cho Quên mã PIN)
 */
function sha256PinHash_(identifier, rawPin) {
  const cleanId = String(identifier || "").trim().toLowerCase();
  const digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    "vttl-v3::" + cleanId + "::" + String(rawPin || "").trim(),
    Utilities.Charset.UTF_8
  );
  return digest.map(function (b) {
    return ("0" + ((b + 256) % 256).toString(16)).slice(-2);
  }).join("");
}

/**
 * CHẠY HÀM NÀY KHI MUỐN RESET TẤT CẢ TÀI KHOẢN, CHỈ GIỮ LẠI ADMIN (tranminghius29072003@gmail.com):
 * - KHÔNG xóa bất kỳ tab nào trong Google Sheet.
 * - Chỉ xóa các dòng tài khoản thường trong tab "Users".
 */
function resetNonAdminAccounts() {
  const sh = ensureSheet("Users", ["userId", "identifier", "pinHash", "role", "authMethod", "displayName", "preferredTheme", "preferredTone", "unlockedCardsJson", "createdAt", "lastSyncAt"]);
  const values = sh.getDataRange().getValues();
  let deleted = 0;
  let keptAdmin = 0;
  // Xóa từ dưới lên để không lệch chỉ số dòng
  for (let i = values.length - 1; i >= 1; i--) {
    const email = String(values[i][1] || "").trim().toLowerCase();
    const role = String(values[i][3] || "").trim().toLowerCase();
    if (email === ADMIN_EMAIL.toLowerCase() || role === "admin") {
      sh.getRange(i + 1, 4).setValue("admin");
      keptAdmin++;
    } else {
      sh.deleteRow(i + 1);
      deleted++;
    }
  }
  Logger.log("RESET DONE — Kept Admin: " + keptAdmin + ", Deleted non-admin users: " + deleted);
  return { ok: true, keptAdmin: keptAdmin, deleted: deleted };
}

/**
 * CHẠY HÀM NÀY KHI MUỐN XÓA TOÀN BỘ DỮ LIỆU TEST (giữ nguyên Admin & tất cả các tab):
 * - Xóa dữ liệu test (từ dòng 2 trở đi) ở: VipPayments, VipCodes, PrivateReadings.
 * - Gọi resetNonAdminAccounts() để chỉ giữ lại tài khoản Admin trong Users.
 */
function resetAllTestData() {
  const ss = getSS();
  ["VipPayments", "VipCodes", "PrivateReadings"].forEach(function (name) {
    const sh = ss.getSheetByName(name);
    if (sh && sh.getLastRow() > 1) {
      sh.deleteRows(2, sh.getLastRow() - 1);
    }
  });
  const res = resetNonAdminAccounts();
  Logger.log("ALL TEST DATA RESET DONE!");
  return res;
}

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
        return jsonResponse({ ok: false, messageVi: "Tài khoản hoặc Mã PIN chưa chính xác. Bạn có thể bấm 'Quên mã PIN?' để nhận mã mới qua Email." });
      }
      return jsonResponse({ ok: true, role: user.role, user: user, bundle: {} });
    }

    if (action === "resetPin") {
      const cleanId = String(payload.identifier || "").trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanId)) {
        return jsonResponse({ ok: false, messageVi: "Chức năng gửi lại mã PIN qua email chỉ áp dụng cho tài khoản đăng ký bằng Email hợp lệ." });
      }
      const found = findUserRow(cleanId);
      if (!found.row) {
        return jsonResponse({ ok: false, messageVi: "Không tìm thấy tài khoản nào với Email này." });
      }
      const tempPin = String(Math.floor(100000 + Math.random() * 900000));
      const newHash = sha256PinHash_(cleanId, tempPin);
      found.sheet.getRange(found.rowIndex, 3).setValue(newHash);
      try {
        MailApp.sendEmail({
          to: cleanId,
          subject: "🔑 Mã PIN mới cho tài khoản Vũ Trụ Trả Lời của bạn",
          body: [
            "Chào " + (found.row[5] || "bạn") + ",",
            "",
            "Bạn vừa yêu cầu lấy lại mã PIN đăng nhập tại Vũ Trụ Trả Lời & Chữa Lành.",
            "👉 Mã PIN tạm thời mới của bạn là: " + tempPin,
            "",
            "Đăng nhập lại tại: " + NEW_WEB_APP_URL,
            "(Vì lý do bảo mật, hệ thống không lưu mật khẩu gốc dạng chữ thường trên bảng tính.)"
          ].join("\n")
        });
      } catch (_e) {
        return jsonResponse({ ok: false, messageVi: "Chưa gửi được email lúc này. Vui lòng thử lại sau." });
      }
      return jsonResponse({ ok: true, messageVi: "✨ Đã tạo mã PIN mới và gửi thẳng về Email " + cleanId + "! Bạn hãy kiểm tra hộp thư (kể cả mục Spam/Quảng cáo) nhé." });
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

          // Tự động gửi email thông báo kết quả lại cho người yêu cầu
          const rowIdentifier = String(values[i][2] || "").trim();
          const rowFullName = String(values[i][4] || values[i][3] || "bạn").trim();
          const rowDiscipline = String(values[i][9] || "Huyền Học").trim();
          const rowContext = String(values[i][11] || "");
          const emailMatch = rowContext.match(/\[Email nhận KQ:\s*([^\s\]]+@[^\s\]]+\.[^\s\]]+)\]/i);
          const candidateEmail = (emailMatch && emailMatch[1]) ? emailMatch[1].trim() : rowIdentifier;
          const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candidateEmail);
          let notifiedEmail = "";

          if (isEmail) {
            try {
              MailApp.sendEmail({
                to: candidateEmail,
                subject: "✨ [Vũ Trụ Trả Lời] Bài luận giải riêng tư của bạn đã có kết quả!",
                body: [
                  "Chào " + rowFullName + ",",
                  "",
                  "Bài luận giải riêng tư (" + rowDiscipline + ") bạn gửi trên Vũ Trụ Trả Lời đã được hoàn thành và lưu hoàn toàn bảo mật trong tài khoản của bạn.",
                  "",
                  "👉 Cách xem kết quả:",
                  "1. Truy cập: " + NEW_WEB_APP_URL + "huyen-hoc/#sec-private",
                  "2. Đăng nhập bằng tài khoản bạn đã dùng gửi yêu cầu (" + rowIdentifier + ").",
                  "3. Bấm '🌙 Mở Không Gian Luận Giải Riêng Tư' -> chọn tab '🔒 Hộp Thư Của Tôi' để đọc trọn vẹn bài luận giải nhé!",
                  "",
                  "🌿 Lưu ý nhỏ: Web hoạt động 100% miễn phí. Nếu bài luận mang lại cho bạn sự an tâm và sáng rõ, bạn có thể mời tác giả một ly trà/cà phê để có thêm kinh phí duy trì & cập nhật tính năng mới:",
                  "- Ngân hàng: HDBank",
                  "- Số tài khoản: 04070407001381",
                  "- Chủ tài khoản: Trần Minh Hiếu",
                  "",
                  "Chúc bạn thật nhiều bình an và năng lượng lành ✨"
                ].join("\n")
              });
              notifiedEmail = candidateEmail;
            } catch (_mailErr) {}
          }

          return jsonResponse({ ok: true, notifiedEmail: notifiedEmail });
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
          workspaceLinks: getWorkspaceLinks_(),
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
      let valid = false;
      let tier = "none";
      let tierLabel = "";
      const sh = ensureSheet("VipCodes", ["code", "active", "note"]);
      const vals = sh.getDataRange().getValues();
      for (let i = 1; i < vals.length; i++) {
        if (String(vals[i][0] || "").trim().toUpperCase() === code && String(vals[i][1] || "").toLowerCase() !== "false") {
          valid = true;
          const s = (String(vals[i][0] || "") + " " + String(vals[i][2] || "")).toUpperCase();
          if (s.indexOf("HH159") >= 0 || s.indexOf("159.000") >= 0 || s.indexOf("159000") >= 0 || s.indexOf("HỎI SÂU") >= 0) {
            tier = "full_deep"; tierLabel = "Full + Hỏi Sâu Riêng (159k)";
          } else if (s.indexOf("HH139") >= 0 || s.indexOf("139.000") >= 0 || s.indexOf("139000") >= 0 || s.indexOf("FULL HỆ THỐNG") >= 0) {
            tier = "full_sys"; tierLabel = "Full Hệ Thống (139k)";
          } else if (s.indexOf("HH99") >= 0 || s.indexOf("99.000") >= 0 || s.indexOf("99000") >= 0 || s.indexOf("COMBO 2") >= 0) {
            tier = "combo_2"; tierLabel = "Combo 2 Môn (99k)";
          } else if (s.indexOf("HH80") >= 0 || s.indexOf("80.000") >= 0 || s.indexOf("80000") >= 0 || s.indexOf("LUẬN GIẢI RIÊNG") >= 0) {
            tier = "private_only"; tierLabel = "Luận Giải Riêng (80k)";
          } else if (s.indexOf("HH59") >= 0 || s.indexOf("59.000") >= 0 || s.indexOf("59000") >= 0 || s.indexOf("CƠ BẢN") >= 0) {
            tier = "basic_1"; tierLabel = "Cơ Bản 1 Môn (59k)";
          } else {
            tier = "full_sys"; tierLabel = "Full Hệ Thống";
          }
          break;
        }
      }
      if (!valid && (code === "VIPHUYENHOC2026" || code === "MINHHIEUVIP")) {
        valid = true;
        tier = "full_sys";
        tierLabel = "Full Hệ Thống";
      }
      return jsonResponse({ ok: true, valid: valid, tier: tier, tierLabel: tierLabel });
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

    if (action === "adminApproveVipPayment") {
      const user = verifyAuth(payload.identifier, payload.pinHash);
      if (!user || user.role !== "admin") return jsonResponse({ ok: false, messageVi: "Không có quyền." });
      const paymentId = String(payload.paymentId || "");
      const shP = ensureSheet("VipPayments", ["id", "name", "contact", "memo", "amount", "note", "status", "createdAtIso"]);
      const pVals = shP.getDataRange().getValues();
      let rowIdx = -1, pRow = null;
      for (let i = 1; i < pVals.length; i++) {
        if (String(pVals[i][0]) === paymentId) { rowIdx = i + 1; pRow = pVals[i]; break; }
      }
      if (!pRow) return jsonResponse({ ok: false, messageVi: "Không tìm thấy đơn chuyển khoản này." });

      const randPart = Math.random().toString(36).slice(2, 6).toUpperCase();
      const code = "VIP-" + randPart + "-" + String(pRow[3] || "HH").replace(/\s+/g, "").slice(-4).toUpperCase();
      const shC = ensureSheet("VipCodes", ["code", "active", "note"]);
      shC.appendRow([code, "true", "Khách: " + pRow[1] + " | " + pRow[2] + " | " + pRow[5]]);
      shP.getRange(rowIdx, 7).setValue("approved (" + code + ")");

      let mailed = false;
      const contact = String(pRow[2] || "").trim();
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
        try {
          MailApp.sendEmail({
            to: contact,
            subject: "✦ Mã Mở Khóa Đài Huyền Học VIP — Vũ Trụ Trả Lời",
            body: [
              "Chào " + (pRow[1] || "bạn") + ",",
              "",
              "Cảm ơn bạn đã ủng hộ! Yêu cầu mở khóa của bạn đã được xác nhận.",
              "👉 Mã mở khóa VIP của bạn là: " + code,
              "",
              "Cách dùng:",
              "1. Mở trang: " + NEW_WEB_APP_URL + "huyen-hoc/",
              "2. Chọn tab '2. Đã có Mã mở khóa' -> dán mã " + code + " -> bấm Mở khóa!",
              "",
              "Chúc bạn có những chiêm nghiệm thật sâu sắc và bình an 🌿"
            ].join("\n")
          });
          mailed = true;
        } catch (_e) {}
      }
      return jsonResponse({ ok: true, code: code, mailed: mailed });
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
      try {
        MailApp.sendEmail({
          to: ADMIN_EMAIL,
          subject: "💬 [Forum Mới] " + (t.title || "Bài chia sẻ mới") + " — " + (t.author || "Ẩn danh"),
          body: [
            "Có bài viết mới trên Forum Chữa Lành & Huyền Học:",
            "- Chuyên mục: " + (t.category || "Chữa lành"),
            "- Người đăng: " + (t.author || "Ẩn danh"),
            "- Tiêu đề: " + (t.title || ""),
            "- Nội dung: " + (t.content || ""),
            "",
            "Xem & quản lý tại: " + NEW_WEB_APP_URL + "forum/"
          ].join("\n")
        });
      } catch (_e) {}
      return jsonResponse({ ok: true });
    }

    if (action === "adminDeleteForumThread") {
      const user = verifyAuth(payload.identifier, payload.pinHash);
      if (!user || user.role !== "admin") return jsonResponse({ ok: false, messageVi: "Chỉ Admin mới có quyền xóa bài." });
      const tid = String(payload.threadId || "");
      const shT = ensureSheet("ForumThreads", ["id", "category", "author", "title", "content", "createdAtIso", "likes"]);
      const vals = shT.getDataRange().getValues();
      for (let i = vals.length - 1; i >= 1; i--) {
        if (String(vals[i][0]) === tid) {
          shT.deleteRow(i + 1);
          break;
        }
      }
      return jsonResponse({ ok: true });
    }

    if (action === "addForumReply") {
      const r = payload.reply || {};
      const shR = ensureSheet("ForumReplies", ["threadId", "author", "text", "createdAtIso"]);
      shR.appendRow([payload.threadId || "", r.author || "Ẩn danh", r.text || "", r.createdAtIso || new Date().toISOString()]);
      return jsonResponse({ ok: true });
    }

    if (action === "exportDriveSnapshot") {
      const user = verifyAuth(payload.identifier, payload.pinHash);
      if (!user) return jsonResponse({ ok: false, messageVi: "Phiên đăng nhập không hợp lệ." });
      const props = PropertiesService.getScriptProperties();
      let archId = props.getProperty("ARCHIVE_FOLDER_ID");
      let folder;
      try {
        folder = archId ? DriveApp.getFolderById(archId) : getOrCreateFolder(ARCHIVE_FOLDER_NAME, getOrCreateFolder(ROOT_FOLDER_NAME, null));
      } catch (_e) {
        folder = getOrCreateFolder(ARCHIVE_FOLDER_NAME, getOrCreateFolder(ROOT_FOLDER_NAME, null));
      }
      const fileName = String(payload.fileName || ("VuTruTraLoi_SoTay_" + Date.now() + ".html"));
      const blob = Utilities.newBlob(String(payload.htmlContent || ""), "text/html", fileName);
      const file = folder.createFile(blob);
      return jsonResponse({ ok: true, fileId: file.getId(), fileUrl: file.getUrl() });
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
