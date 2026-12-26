(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.privateReadingService = factory();
  }
})(typeof globalThis === "object" ? globalThis : window, function () {
  "use strict";

  const LOCAL_STORAGE_KEY = "vttl_private_readings_v6";

  const DISCIPLINES = [
    { id: "tu_vi", icon: "📜", label: "Tử Vi Đẩu Số", desc: "Luận giải lá số theo ngày giờ sinh, cung Mệnh – Tài – Quan – Phu Thê và vận hạn." },
    { id: "chiem_tinh", icon: "🪐", label: "Chiêm Tinh Học (Astrology)", desc: "Phân tích bản đồ sao (Natal Chart), Cung Mặt Trời, Mặt Trăng, Điểm Mọc và Transit." },
    { id: "kinh_dich", icon: "☯️", label: "Kinh Dịch (Lục Hào / Mai Hoa)", desc: "Chiêm nghiệm quẻ dịch, biến hào và lời khuyên thuận theo thời thế." },
    { id: "tarot", icon: "🃏", label: "Bói Bài Tarot Chuyên Sâu", desc: "Trải bài sâu sắc soi chiếu tâm lý, mối quan hệ và hướng đi sắp tới." },
    { id: "gieo_que", icon: "🎋", label: "Gieo Quẻ / Xin Xâm Chữa Lành", desc: "Thông điệp tinh gọn, ấm áp giúp định hướng tâm trí khi đang phân vân." },
    { id: "than_so_hoc", icon: "🔢", label: "Thần Số Học (Numerology)", desc: "Giải mã Con Số Chủ Đạo, năm cá nhân và chu kỳ phát triển bản thân." },
    { id: "tong_hop", icon: "✨", label: "Tổng Hợp Đa Bộ Môn", desc: "Kết hợp Tử Vi, Chiêm Tinh và Tarot để nhìn đa chiều & toàn diện nhất." }
  ];

  const BIRTH_TIME_OPTIONS = [
    "Không nhớ rõ giờ sinh",
    "Giờ Tý (23:00 - 01:00)",
    "Giờ Sửu (01:00 - 03:00)",
    "Giờ Dần (03:00 - 05:00)",
    "Giờ Mão (05:00 - 07:00)",
    "Giờ Thìn (07:00 - 09:00)",
    "Giờ Tỵ (09:00 - 11:00)",
    "Giờ Ngọ (11:00 - 13:00)",
    "Giờ Mùi (13:00 - 15:00)",
    "Giờ Thân (15:00 - 17:00)",
    "Giờ Dậu (17:00 - 19:00)",
    "Giờ Tuất (19:00 - 21:00)",
    "Giờ Hợi (21:00 - 23:00)"
  ];

  const HEALING_RITUALS = [
    {
      id: "tired",
      icon: "🌙",
      label: "Mệt mỏi & kiệt sức",
      affirmation: "Mình được phép nghỉ ngơi ngay cả khi mọi việc chưa hoàn hảo. Sự bình an của mình quan trọng hơn tốc độ.",
      breath: "Hít vào 4 giây • Giữ 4 giây • Thở ra êm 6 giây",
      microAction: "Thả lỏng hai vai, uống một ngụm nước ấm và rời mắt khỏi màn hình trong 60 giây."
    },
    {
      id: "anxious",
      icon: "🌊",
      label: "Lo âu & suy nghĩ nhiều",
      affirmation: "Mình không cần phải giải quyết cả tương lai trong hôm nay. Ngay lúc này, mình đang an toàn và đủ vững vàng.",
      breath: "Hít sâu bằng mũi 4 giây • Thở ra chậm bằng miệng 7 giây",
      microAction: "Đặt bàn tay lên ngực trái, cảm nhận nhịp tim chậm dần và gọi tên 3 thứ bạn đang nhìn thấy quanh mình."
    },
    {
      id: "lost",
      icon: "🧭",
      label: "Chênh vênh & phân vân",
      affirmation: "Không sao cả nếu mình chưa thấy toàn bộ con đường. Chỉ cần bước một bước nhỏ tử tế nhất ngay trước mắt.",
      breath: "Hít vào 5 giây • Thở ra 5 giây đều đặn",
      microAction: "Viết ra duy nhất 1 điều nhỏ bạn có thể làm trong 15 phút tới để lòng nhẹ hơn."
    },
    {
      id: "motivated",
      icon: "✨",
      label: "Cần thêm bản lĩnh",
      affirmation: "Bên trong mình luôn có đủ trí tuệ và sự kiên cường để đi qua giai đoạn này theo cách riêng của mình.",
      breath: "Hít vào mạnh mẽ 4 giây • Giữ 2 giây • Thở ra dứt khoát 4 giây",
      microAction: "Nhắc bản thân về 1 khó khăn bạn từng vượt qua trong quá khứ — bạn đã từng làm được, và lần này cũng vậy."
    },
    {
      id: "grateful",
      icon: "🌸",
      label: "Bình yên & biết ơn",
      affirmation: "Mình trân trọng những điều giản dị đang nuôi dưỡng mình hôm nay và mở lòng đón nhận năng lượng lành.",
      breath: "Hít vào 4 giây • Mỉm cười nhẹ • Thở ra 6 giây",
      microAction: "Lưu lại 1 điều khiến bạn mỉm cười hôm nay vào Lọ Sao Biết Ơn nhé."
    }
  ];

  function getEndpoint() {
    const url = (typeof globalThis === "object" && globalThis && globalThis.VTTL_CLOUD_ENDPOINT) || "";
    return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/.test(String(url).trim())
      ? String(url).trim()
      : "";
  }

  function readLocalAll() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function writeLocalAll(list) {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(Array.isArray(list) ? list : []));
    } catch (_err) {
      // ignore quota errors
    }
  }

  function upsertLocal(item) {
    const all = readLocalAll();
    const idx = all.findIndex(function (x) { return x.id === item.id; });
    if (idx >= 0) {
      all[idx] = item;
    } else {
      all.unshift(item);
    }
    writeLocalAll(all);
    return item;
  }

  async function postCloud(payload) {
    const url = getEndpoint();
    if (!url || typeof fetch !== "function") {
      return { ok: false, offline: true };
    }
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      if (!resp || !resp.ok) return { ok: false, offline: true };
      const data = await resp.json();
      return data && typeof data === "object" ? data : { ok: false };
    } catch (_err) {
      return { ok: false, offline: true };
    }
  }

  function getDisciplineLabel(id) {
    const found = DISCIPLINES.find(function (d) { return d.id === id; });
    return found ? (found.icon + " " + found.label) : String(id || "Tử Vi Đẩu Số");
  }

  function buildNotebookLmPrompt(req) {
    const disciplineName = getDisciplineLabel(req.discipline);
    const q1 = (req.questions && req.questions[0]) || "(Không có câu hỏi 1)";
    const q2 = (req.questions && req.questions[1]) || "(Không có câu hỏi 2)";
    const q3 = (req.questions && req.questions[2]) || "(Không có câu hỏi 3)";
    const context = req.contextNote ? ("\n- Bối cảnh thêm: " + req.contextNote) : "";

    return [
      "Bạn là một bậc thầy huyền học kết hợp chuyên gia tâm lý chữa lành sâu sắc, ấm áp, tinh tế và thấu cảm.",
      "Dựa trên kho tài liệu trong NotebookLM này, hãy lập bài luận giải CHUYÊN SÂU, RIÊNG TƯ và mang năng lượng CHỮA LÀNH cho người hỏi sau đây:",
      "",
      "=== THÔNG TIN NGƯỜI HỎI ===",
      "- Họ tên / Biệt danh: " + (req.fullName || "Ẩn danh"),
      "- Tuổi / Ngày tháng năm sinh: " + (req.ageOrDob || "Chưa cung cấp"),
      "- Giới tính: " + (req.gender || "Chưa cung cấp"),
      "- Giờ sinh: " + (req.birthTime || "Không nhớ rõ"),
      "- Nơi sinh: " + (req.birthPlace || "Chưa cung cấp"),
      "- Bộ môn yêu cầu: " + disciplineName + context,
      "",
      "=== 3 CÂU HỎI CỤ THỂ MUỐN XEM ===",
      "1. " + q1,
      "2. " + q2,
      "3. " + q3,
      "",
      "=== YÊU CẦU ĐỊNH DẠNG ĐẦU RA (BẮT BUỘC TRẢ VỀ DUY NHẤT 1 KHỐI JSON HỢP LỆ) ===",
      "Không viết lời mở đầu hay kết thúc ngoài JSON. Trả về đúng cấu trúc JSON sau để hệ thống web tự động định dạng đẹp (bạn có thể dùng **in đậm** và *in nghiêng* bên trong chuỗi văn bản):",
      "",
      "{",
      '  "title": "TIÊU ĐỀ BÀI LUẬN GIẢI VIẾT HOA SANG TRỌNG",',
      '  "energyTag": "Từ khóa năng lượng chủ đạo (VD: Chuyển Hóa • Tĩnh Tâm • Khai Mở)",',
      '  "summary": "Đoạn tóm tắt ngắn 2-3 câu mang tính chữa lành và ôm ấp tâm hồn.",',
      '  "overview": "Phân tích tổng quan lá số / bản đồ sao / quẻ năng lượng dựa trên thông tin sinh. Dùng **in đậm** cho điểm sáng và *in nghiêng* cho lời nhắn nhủ.",',
      '  "sections": [',
      "    {",
      '      "heading": "TIÊU ĐỀ PHẦN 1 (VD: BẢN CHẤT NỘI TÂM & ĐIỂM MẠNH)",',
      '      "content": "Nội dung phân tích sâu sắc, rõ ràng..."',
      "    },",
      "    {",
      '      "heading": "TIÊU ĐỀ PHẦN 2 (VD: VẬN TRÌNH & THÔNG ĐIỆP GIAI ĐOẠN NÀY)",',
      '      "content": "Nội dung phân tích sâu sắc, rõ ràng..."',
      "    }",
      "  ],",
      '  "answers": [',
      "    {",
      '      "question": "' + q1.replace(/"/g, '\\"') + '",',
      '      "answer": "Luận giải chi tiết, thực tế và chữa lành cho câu hỏi 1..."',
      "    },",
      "    {",
      '      "question": "' + q2.replace(/"/g, '\\"') + '",',
      '      "answer": "Luận giải chi tiết, thực tế và chữa lành cho câu hỏi 2..."',
      "    },",
      "    {",
      '      "question": "' + q3.replace(/"/g, '\\"') + '",',
      '      "answer": "Luận giải chi tiết, thực tế và chữa lành cho câu hỏi 3..."',
      "    }",
      "  ],",
      '  "healingMessage": "Lời nhắn chữa lành sâu sắc nhất gửi riêng cho người hỏi.",',
      '  "actionSteps": [',
      '    "Bước hành động nhỏ 1 có thể làm ngay trong tuần này",',
      '    "Bước hành động nhỏ 2 giúp cân bằng năng lượng",',
      '    "Bước hành động nhỏ 3 để thu hút điều lành"',
      "  ],",
      '  "affirmation": "Một câu khẳng định (Affirmation) ngắn gọn, ấm áp để đọc mỗi ngày."',
      "}"
    ].join("\n");
  }

  function parseNotebookLmJson(rawText) {
    if (!rawText || typeof rawText !== "string") {
      return { ok: false, error: "Vui lòng dán nội dung JSON từ NotebookLM." };
    }
    let cleaned = rawText.trim();
    // Strip markdown code fences if present
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    // Extract first {...} block if NotebookLM added intro/outro text
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      cleaned = cleaned.slice(firstBrace, lastBrace + 1);
    }
    try {
      const data = JSON.parse(cleaned);
      if (!data || typeof data !== "object") {
        return { ok: false, error: "JSON không phải là một đối tượng hợp lệ." };
      }
      return { ok: true, data: data };
    } catch (err) {
      return { ok: false, error: "JSON chưa đúng cú pháp (" + err.message + "). Hãy kiểm tra lại dấu ngoặc hoặc copy lại từ NotebookLM." };
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineMarkdown(text) {
    let safe = escapeHtml(text);
    // Bold **text**
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong class='pr-bold'>$1</strong>");
    // Italic *text*
    safe = safe.replace(/\*([^*]+)\*/g, "<em class='pr-italic'>$1</em>");
    // Line breaks
    safe = safe.replace(/\n/g, "<br>");
    return safe;
  }

  function renderFormattedReadingHtml(data) {
    if (!data || typeof data !== "object") {
      return "<p class='pr-muted'>Chưa có nội dung luận giải.</p>";
    }
    const parts = [];
    parts.push("<div class='pr-formatted-doc'>");
    if (data.energyTag) {
      parts.push("<div class='pr-energy-pill'>✦ " + escapeHtml(data.energyTag) + " ✦</div>");
    }
    if (data.title) {
      parts.push("<h2 class='pr-doc-title'>" + escapeHtml(String(data.title).toUpperCase()) + "</h2>");
    }
    if (data.summary) {
      parts.push("<div class='pr-summary-box'>" + formatInlineMarkdown(data.summary) + "</div>");
    }
    if (data.overview) {
      parts.push("<div class='pr-section'><h3 class='pr-sec-heading'>TỔNG QUAN NĂNG LƯỢNG</h3><div class='pr-sec-body'>" + formatInlineMarkdown(data.overview) + "</div></div>");
    }
    if (Array.isArray(data.sections)) {
      data.sections.forEach(function (sec) {
        if (!sec) return;
        parts.push(
          "<div class='pr-section'>" +
          (sec.heading ? "<h3 class='pr-sec-heading'>" + escapeHtml(String(sec.heading).toUpperCase()) + "</h3>" : "") +
          "<div class='pr-sec-body'>" + formatInlineMarkdown(sec.content || "") + "</div>" +
          "</div>"
        );
      });
    }
    if (Array.isArray(data.answers) && data.answers.length) {
      parts.push("<div class='pr-section'><h3 class='pr-sec-heading'>GIẢI ĐÁP 3 CÂU HỎI RIÊNG CỦA BẠN</h3>");
      data.answers.forEach(function (item, idx) {
        if (!item) return;
        parts.push(
          "<div class='pr-answer-card'>" +
          "<div class='pr-answer-q'><span class='pr-q-num'>Câu " + (idx + 1) + "</span> " + escapeHtml(item.question || "") + "</div>" +
          "<div class='pr-answer-a'>" + formatInlineMarkdown(item.answer || "") + "</div>" +
          "</div>"
        );
      });
      parts.push("</div>");
    }
    if (data.healingMessage) {
      parts.push(
        "<div class='pr-healing-box'>" +
        "<div class='pr-box-label'>🌿 THÔNG ĐIỆP CHỮA LÀNH RIÊNG DÀNH CHO BẠN</div>" +
        "<div class='pr-sec-body'>" + formatInlineMarkdown(data.healingMessage) + "</div>" +
        "</div>"
      );
    }
    if (Array.isArray(data.actionSteps) && data.actionSteps.length) {
      parts.push("<div class='pr-section'><h3 class='pr-sec-heading'>BƯỚC NHỎ DỊU DÀNG TIẾP THEO</h3><ul class='pr-action-list'>");
      data.actionSteps.forEach(function (step) {
        parts.push("<li>" + formatInlineMarkdown(step) + "</li>");
      });
      parts.push("</ul></div>");
    }
    if (data.affirmation) {
      parts.push(
        "<blockquote class='pr-affirmation'>“" + formatInlineMarkdown(data.affirmation) + "”</blockquote>"
      );
    }
    parts.push("</div>");
    return parts.join("");
  }

  async function createRequest(user, form) {
    if (!user || !user.userId) {
      return { ok: false, messageVi: "Bạn cần đăng nhập tài khoản trước khi gửi yêu cầu riêng tư." };
    }
    const nowIso = new Date().toISOString();
    const id = "pr-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
    const record = {
      id: id,
      userId: user.userId,
      userIdentifier: user.identifierKey || "",
      userDisplayName: user.displayName || "Thành viên",
      fullName: String(form.fullName || "").trim(),
      ageOrDob: String(form.ageOrDob || "").trim(),
      gender: String(form.gender || "Khác").trim(),
      birthPlace: String(form.birthPlace || "").trim(),
      birthTime: String(form.birthTime || "Không nhớ rõ giờ sinh").trim(),
      discipline: String(form.discipline || "tu_vi").trim(),
      requestType: String(form.requestType || "huu_duyen_free").trim(),
      questions: [
        String(form.q1 || "").trim(),
        String(form.q2 || "").trim(),
        String(form.q3 || "").trim()
      ],
      contextNote: String(form.contextNote || "").trim(),
      status: "pending",
      createdAtIso: nowIso,
      responseJson: null,
      answeredAtIso: null
    };

    if (!record.fullName || !record.ageOrDob || !record.questions[0]) {
      return { ok: false, messageVi: "Vui lòng điền ít nhất Họ tên, Tuổi/Ngày sinh và Câu hỏi số 1 nhé." };
    }

    upsertLocal(record);

    const cloudRes = await postCloud({
      action: "createPrivateReading",
      identifier: user.identifierKey,
      pinHash: user.pinHash,
      request: record
    });

    return {
      ok: true,
      cloudSynced: Boolean(cloudRes && cloudRes.ok),
      request: record,
      messageVi: (cloudRes && cloudRes.ok)
        ? "✨ Đã gửi yêu cầu luận giải riêng tư lên hệ thống! Kết quả sẽ chỉ hiển thị duy nhất trong tài khoản của bạn."
        : "✨ Đã lưu yêu cầu riêng tư trên thiết bị này (sẽ đồng bộ lên Google Sheet ngay khi gắn URL Apps Script mới)."
    };
  }

  async function listMyRequests(user) {
    if (!user || !user.userId) return [];
    const cloudRes = await postCloud({
      action: "listMyPrivateReadings",
      identifier: user.identifierKey,
      pinHash: user.pinHash,
      userId: user.userId
    });
    if (cloudRes && cloudRes.ok && Array.isArray(cloudRes.requests)) {
      // Merge into local cache
      cloudRes.requests.forEach(function (r) { upsertLocal(r); });
      return cloudRes.requests.filter(function (r) { return r.userId === user.userId; });
    }
    return readLocalAll().filter(function (r) { return r.userId === user.userId; });
  }

  async function listAllRequestsForAdmin(user) {
    if (!user || user.role !== "admin") return [];
    const cloudRes = await postCloud({
      action: "adminListPrivateReadings",
      identifier: user.identifierKey,
      pinHash: user.pinHash
    });
    if (cloudRes && cloudRes.ok && Array.isArray(cloudRes.requests)) {
      cloudRes.requests.forEach(function (r) { upsertLocal(r); });
      return cloudRes.requests;
    }
    return readLocalAll();
  }

  async function submitAdminResponse(user, requestId, rawJsonText) {
    if (!user || user.role !== "admin") {
      return { ok: false, messageVi: "Chỉ Quản trị viên mới có quyền gửi câu trả lời luận giải." };
    }
    const parsed = parseNotebookLmJson(rawJsonText);
    if (!parsed.ok) {
      return { ok: false, messageVi: parsed.error };
    }
    const nowIso = new Date().toISOString();
    const all = readLocalAll();
    const idx = all.findIndex(function (r) { return r.id === requestId; });
    if (idx >= 0) {
      all[idx].status = "answered";
      all[idx].responseJson = parsed.data;
      all[idx].answeredAtIso = nowIso;
      writeLocalAll(all);
    }

    const cloudRes = await postCloud({
      action: "adminAnswerPrivateReading",
      identifier: user.identifierKey,
      pinHash: user.pinHash,
      requestId: requestId,
      responseJson: parsed.data,
      answeredAtIso: nowIso
    });

    const notified = cloudRes && cloudRes.notifiedEmail ? String(cloudRes.notifiedEmail) : "";
    return {
      ok: true,
      cloudSynced: Boolean(cloudRes && cloudRes.ok),
      notifiedEmail: notified,
      data: parsed.data,
      messageVi: (cloudRes && cloudRes.ok)
        ? (notified
          ? "✨ Đã lưu bài luận giải & gửi Email thông báo kết quả tới " + notified + "!"
          : "✨ Đã lưu bài luận giải riêng tư lên Google Sheet thành công! (Người dùng không để lại Email nên chưa gửi mail tự động.)")
        : "✨ Đã lưu bài luận giải (chế độ cục bộ). Người dùng sẽ thấy ngay trong Hộp Thư Riêng Tư!"
    };
  }

  return {
    DISCIPLINES: DISCIPLINES,
    BIRTH_TIME_OPTIONS: BIRTH_TIME_OPTIONS,
    HEALING_RITUALS: HEALING_RITUALS,
    getDisciplineLabel: getDisciplineLabel,
    buildNotebookLmPrompt: buildNotebookLmPrompt,
    parseNotebookLmJson: parseNotebookLmJson,
    renderFormattedReadingHtml: renderFormattedReadingHtml,
    createRequest: createRequest,
    listMyRequests: listMyRequests,
    listAllRequestsForAdmin: listAllRequestsForAdmin,
    submitAdminResponse: submitAdminResponse
  };
});
