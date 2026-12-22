(function () {
  "use strict";

  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const CHI_TIME = [
    "23:00–00:59", "01:00–02:59", "03:00–04:59", "05:00–06:59",
    "07:00–08:59", "09:00–10:59", "11:00–12:59", "13:00–14:59",
    "15:00–16:59", "17:00–18:59", "19:00–20:59", "21:00–22:59"
  ];

  const THAP_NHI_TRUC = [
    { name: "Kiến", rating: "Trung bình", good: "Khởi sự nhỏ, xuất hành, gặp gỡ, trồng cây", bad: "Động thổ lớn, khai trương vội vàng" },
    { name: "Trừ", rating: "Cát", good: "Dọn dẹp, chữa bệnh, giải trừ vướng mắc, kết thúc thói quen xấu", bad: "Ký kết đầu tư mạo hiểm" },
    { name: "Mãn", rating: "Cát", good: "Khai trương, ký hợp đồng, cưới hỏi, cầu tài, tiệc mừng", bad: "Kiện tụng, tranh chấp" },
    { name: "Bình", rating: "Đại Cát", good: "Mọi việc đều thuận hòa, đàm phán, sửa chữa, gặp gỡ đối tác", bad: "Ít kiêng kỵ; giữ tâm bình ổn" },
    { name: "Định", rating: "Cát", good: "Giao dịch, ký kết dài hạn, cầu hôn, lập kế hoạch, nhập học", bad: "Kiện cáo, đi xa vội vã" },
    { name: "Chấp", rating: "Trung bình", good: "Xây dựng, tuyển dụng, khởi công, giữ vững nền tảng", bad: "Xuất tiền lớn, chuyển nhà" },
    { name: "Phá", rating: "Hung", good: "Phá bỏ cái cũ, dọn kho, thanh lý, chữa bệnh dứt điểm", bad: "Khai trương, cưới hỏi, ký hợp đồng mới" },
    { name: "Nguy", rating: "Hung", good: "Tĩnh tâm, cầu an, nghỉ ngơi, rà soát rủi ro", bad: "Mạo hiểm tài chính, leo cao, đi xa đường thủy" },
    { name: "Thành", rating: "Đại Cát", good: "Khai trương, cưới hỏi, ký kết, nhập trạch, cầu tài, thi cử", bad: "Tranh cãi, kiện tụng" },
    { name: "Thu", rating: "Cát", good: "Thu hoạch, đòi nợ, cất giữ tài sản, học tập, tổng kết", bad: "Khởi công lớn, xuất hành xa" },
    { name: "Khai", rating: "Đại Cát", good: "Mở dự án mới, khai trương, xuất hành, gặp quý nhân, cầu học", bad: "Động thổ âm phần" },
    { name: "Bế", rating: "Hung", good: "Đắp đê, thu liễm, dưỡng sức, viết nhật ký nội tâm", bad: "Khai trương, ký kết, cưới hỏi" }
  ];

  const HOANG_DAO_BY_DAY_CHI = {
    0: [0, 1, 3, 6, 8, 9], 6: [0, 1, 3, 6, 8, 9],
    1: [2, 3, 5, 8, 10, 11], 7: [2, 3, 5, 8, 10, 11],
    2: [0, 1, 4, 5, 7, 10], 8: [0, 1, 4, 5, 7, 10],
    3: [0, 2, 3, 6, 7, 9], 9: [0, 2, 3, 6, 7, 9],
    4: [2, 4, 5, 8, 9, 11], 10: [2, 4, 5, 8, 9, 11],
    5: [1, 4, 6, 7, 10, 11], 11: [1, 4, 6, 7, 10, 11]
  };

  const TRIGRAMS = [
    { name: "Càn", sym: "☰", nature: "Trời", lines: [1, 1, 1] },
    { name: "Đoài", sym: "☱", nature: "Đầm", lines: [1, 1, 0] },
    { name: "Ly", sym: "☲", nature: "Lửa", lines: [1, 0, 1] },
    { name: "Chấn", sym: "☳", nature: "Sấm", lines: [1, 0, 0] },
    { name: "Tốn", sym: "☴", nature: "Gió", lines: [0, 1, 1] },
    { name: "Khảm", sym: "☵", nature: "Nước", lines: [0, 1, 0] },
    { name: "Cấn", sym: "☶", nature: "Núi", lines: [0, 0, 1] },
    { name: "Khôn", sym: "☷", nature: "Đất", lines: [0, 0, 0] }
  ];

  const HEX_NOTES = {
    "Càn-Càn": ["Thuần Càn", "Khí dương cương mạnh mẽ, tự cường bất tức — thời điểm đẹp để chủ động dẫn dắt và giữ chính đạo."],
    "Khôn-Khôn": ["Thuần Khôn", "Đức dày nâng đỡ vạn vật — lấy nhu thắng cương, kiên nhẫn lắng nghe và vun bồi nền tảng."],
    "Khôn-Càn": ["Địa Thiên Thái", "Trời đất giao hòa, hanh thông cát lợi — mọi kế hoạch thiện lành đều có quý nhân nâng bước."],
    "Càn-Khôn": ["Thiên Địa Bĩ", "Tạm thời bế tắc bên ngoài — nên thu liễm nội lực, rèn chuyên môn, chờ thời cơ chín muồi."],
    "Chấn-Khôn": ["Lôi Địa Dự", "Vui thuận mà động — tinh thần phấn chấn, thích hợp hợp tác và lan tỏa năng lượng tích cực."],
    "Khảm-Ly": ["Thủy Hỏa Ký Tế", "Mọi việc đã vào guồng hoàn tất — cần giữ sự cẩn trọng để duy trì thành quả bền lâu."],
    "Ly-Khảm": ["Hỏa Thủy Vị Tế", "Đang ở ngưỡng cửa chuyển giao — đi từng bước vững chắc, không nóng vội ở chặng cuối."]
  };

  const CUU_DIEU_DESC = {
    "Thái Dương": { cls: "badge-mint", type: "Cát Tinh", note: "Công danh sáng tỏ, quý nhân phù trợ, tài lộc hanh thông — đặc biệt tốt vào tháng 6 và tháng 10 âm lịch." },
    "Thái Âm": { cls: "badge-mint", type: "Cát Tinh", note: "Hòa khí dịu dàng, thuận lợi tình cảm, bất động sản và học vấn — chú ý giữ sức khỏe tháng 11 âm lịch." },
    "Mộc Đức": { cls: "badge-mint", type: "Cát Tinh", note: "Bình an, hỷ sự, thuận lợi gia đạo và kết nối bạn hữu — chú ý nhẹ về mắt và giấc ngủ." },
    "Thủy Diệu": { cls: "badge", type: "Trung Tinh", note: "Chủ tài lộc khi đi xa hoặc kinh doanh, nhưng cần giữ lời ăn tiếng nói để tránh thị phi (tháng 4, 8 âm lịch)." },
    "Vân Hớn": { cls: "badge", type: "Trung Tinh", note: "Mọi việc ở mức trung bình; giữ tính ôn hòa, tránh tranh cãi pháp lý và chăm sóc sức khỏe mùa nóng." },
    "Thổ Tú": { cls: "badge", type: "Trung Tinh", note: "Dễ có chút lo âu nội tâm hoặc trở ngại nhỏ khi đi xa; giữ tâm vững và làm việc minh bạch là vượt qua êm đẹp." },
    "Thái Bạch": { cls: "badge-coral", type: "Hung Tinh", note: "Cần quản trị tài chính chặt chẽ, tránh đầu tư rủi ro hay cho vay thiếu giấy tờ; giữ tâm sáng làm việc thiện để hóa giải." },
    "La Hầu": { cls: "badge-coral", type: "Hung Tinh", note: "Chú ý lời nói, giấy tờ hành chính và sức khỏe (mắt, huyết áp); hạn chế tranh luận không cần thiết." },
    "Kế Đô": { cls: "badge-coral", type: "Hung Tinh", note: "Dễ có cảm giác buồn nhẹ hoặc bất an nội tâm; nên tập trung chăm sóc bản thân, thiền định và tránh thị phi." }
  };

  const BAT_HAN_DESC = {
    "Huỳnh Tuyền": "Ưu tiên dưỡng sinh, kiểm tra sức khỏe định kỳ, tránh làm việc quá sức và thận trọng khi đi đường thủy.",
    "Tam Kheo": "Lưu ý xương khớp, tay chân, thị lực khi di chuyển; tránh nơi đông người chen lấn.",
    "Ngũ Mộ": "Giữ kỷ luật tài chính, mua bán có hóa đơn rõ ràng, tránh đầu cơ theo đám đông.",
    "Thiên Tinh": "Cẩn trọng ăn uống vệ sinh tiêu hóa và đọc kỹ điều khoản trước khi ký kết giấy tờ.",
    "Toán Tận": "Không mang nhiều tiền mặt, tránh hùn hạp rủi ro cao và giữ tập trung khi tham gia giao thông.",
    "Thiên La": "Chăm sóc sức khỏe tinh thần, ngủ đủ giấc, tránh suy nghĩ tiêu cực hay ghen tuông vô cớ.",
    "Địa Võng": "Giữ minh bạch trong giao tiếp và hợp đồng, tránh thị phi và hạn chế đi khuya đường vắng.",
    "Diêm Vương": "Chú ý sức khỏe tim mạch/huyết áp; công việc làm ăn chân chính vẫn có cơ hội hanh thông."
  };

  function jdFromDateLocal(dd, mm, yy) {
    const a = Math.floor((14 - mm) / 12);
    const y = yy + 4800 - a;
    const m = mm + 12 * a - 3;
    let jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    if (jd < 2299161) jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
    return jd;
  }

  function renderTodayTab() {
    const inp = document.getElementById("v14-today-date");
    if (!inp || !inp.value) return;
    const [yy, mm, dd] = inp.value.split("-").map(Number);
    const jdn = jdFromDateLocal(dd, mm, yy);
    const dayCan = ((jdn + 9) % 10 + 10) % 10;
    const dayChi = ((jdn + 1) % 12 + 12) % 12;
    const yCan = ((yy - 4) % 10 + 10) % 10;
    const yChi = ((yy - 4) % 12 + 12) % 12;

    // Ước lượng chi tháng Tiết Khí theo tháng Dương (xấp xỉ chuẩn cho 12 Trực)
    const monthChiApprox = (mm + 1) % 12;
    const trucIdx = ((dayChi - monthChiApprox) % 12 + 12) % 12;
    const truc = THAP_NHI_TRUC[trucIdx];

    const kpiEl = document.getElementById("v14-today-kpis");
    if (kpiEl) {
      kpiEl.innerHTML = [
        '<div class="metric-card"><span class="coord-label">Ngày Dương Lịch</span><div class="metric-val">' + String(dd).padStart(2, "0") + "/" + String(mm).padStart(2, "0") + "/" + yy + '</div><div class="metric-sub">Năm ' + CAN[yCan] + " " + CHI[yChi] + '</div></div>',
        '<div class="metric-card"><span class="coord-label">Can Chi Ngày</span><div class="metric-val">' + CAN[dayCan] + " " + CHI[dayChi] + '</div><div class="metric-sub">Chuỗi Julius: ' + jdn + '</div></div>',
        '<div class="metric-card"><span class="coord-label">Thập Nhị Kiến Trừ</span><div class="metric-val">Trực ' + truc.name + '</div><div class="metric-sub">Đánh giá: <strong style="color:#f6e0b5;">' + truc.rating + '</strong></div></div>'
      ].join("");
    }

    const trucEl = document.getElementById("v14-today-truc");
    if (trucEl) {
      const easyTip = (truc.rating === "Đại Cát" || truc.rating === "Cát")
        ? "Hôm nay năng lượng khá thuận lợi — rất hợp để xử lý việc quan trọng trong các khung giờ Hoàng Đạo có viền vàng bên dưới."
        : (truc.rating === "Hung"
          ? "Hôm nay nên đi chậm lại, ưu tiên dọn dẹp, nghỉ ngơi và hạn chế ký kết hay quyết định nóng vội."
          : "Hôm nay năng lượng ở mức bình hòa — cứ tiến hành các việc thường ngày nhẹ nhàng, tránh mạo hiểm lớn.");
      trucEl.innerHTML =
        '<div style="display:grid;gap:8px;">' +
        '<span class="coord-label">💡 NÓI DỄ HIỂU HÔM NAY · TRỰC ' + truc.name.toUpperCase() + ' (' + truc.rating + ')</span>' +
        '<p style="margin:0;color:#f6e0b5;font-weight:500;">' + easyTip + '</p>' +
        '<p style="margin:0;"><strong style="color:#6ee7b7;">✓ Việc nên làm:</strong> ' + truc.good + '.</p>' +
        '<p style="margin:0;"><strong style="color:#fda4af;">✕ Việc nên tránh:</strong> ' + truc.bad + '.</p>' +
        '</div>';
    }

    const hoursEl = document.getElementById("v14-today-hours");
    if (hoursEl) {
      const hd = HOANG_DAO_BY_DAY_CHI[dayChi] || [];
      const hourStartCan = ((dayCan % 5) * 2) % 10;
      hoursEl.innerHTML = CHI.map(function (cName, hIdx) {
        const isHD = hd.indexOf(hIdx) >= 0;
        const hCan = CAN[(hourStartCan + hIdx) % 10];
        return '<div class="v14-hour-chip' + (isHD ? " is-hd" : "") + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">' +
          '  <strong style="color:' + (isHD ? "#f6e0b5" : "#cbd5e8") + ';">' + hCan + " " + cName + '</strong>' +
          '  <span style="font-size:0.68rem;font-weight:700;color:' + (isHD ? "#6ee7b7" : "#64748b") + ';">' + (isHD ? "Hoàng Đạo" : "Hắc Đạo") + '</span>' +
          '</div>' +
          '<div style="font-size:0.74rem;color:#9ba8bf;margin-top:2px;">' + CHI_TIME[hIdx] + '</div>' +
          '</div>';
      }).join("");
    }
  }

  function castIChingV14() {
    const raw = Array.from({ length: 6 }, function () {
      return (Math.random() < 0.5 ? 2 : 3) + (Math.random() < 0.5 ? 2 : 3) + (Math.random() < 0.5 ? 2 : 3);
    });
    const lowerBits = raw.slice(0, 3).map(function (v) { return (v === 7 || v === 9) ? 1 : 0; });
    const upperBits = raw.slice(3, 6).map(function (v) { return (v === 7 || v === 9) ? 1 : 0; });
    const findTri = function (bits) {
      return TRIGRAMS.find(function (t) { return t.lines[0] === bits[0] && t.lines[1] === bits[1] && t.lines[2] === bits[2]; }) || TRIGRAMS[0];
    };
    const lower = findTri(lowerBits);
    const upper = findTri(upperBits);
    const moving = raw.map(function (v, i) { return (v === 6 || v === 9) ? (i + 1) : null; }).filter(Boolean);
    const key = upper.name + "-" + lower.name;
    const note = HEX_NOTES[key];
    const title = note ? note[0] : (upper.nature + " trên · " + lower.nature + " dưới (" + upper.name + " – " + lower.name + ")");
    const body = note ? note[1] : ("Ngoại quái " + upper.name + " (" + upper.nature + ") kết hợp Nội quái " + lower.name + " (" + lower.nature + "): điều phối nhịp hành động bên ngoài hài hòa với nền tảng nội tâm bên trong.");

    const linesHtml = raw.slice().reverse().map(function (v) {
      const isYang = (v === 7 || v === 9);
      const isMov = (v === 6 || v === 9);
      return isYang
        ? '<div class="v14-hex-row' + (isMov ? " is-mov" : "") + '"><span class="v14-yang"></span></div>'
        : '<div class="v14-hex-row' + (isMov ? " is-mov" : "") + '"><span class="v14-yin"></span><span class="v14-yin"></span></div>';
    }).join("");

    const out = document.getElementById("v14-iching-out");
    if (out) {
      out.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
        '  <strong style="font-family:var(--font-headline);font-size:1.35rem;color:#f6e0b5;">' + upper.sym + lower.sym + ' Quẻ ' + title + '</strong>' +
        '  <span class="badge">' + (moving.length ? ("Động hào " + moving.join(", ")) : "Quẻ Tĩnh") + '</span>' +
        '</div>' +
        '<div class="v14-hex-wrap">' + linesHtml + '</div>' +
        '<p style="margin:10px 0 4px;">' + body + '</p>' +
        '<p style="margin:0;font-size:0.84rem;color:#9ba8bf;"><em>Lời khuyên chiêm nghiệm:</em> ' + (moving.length ? "Hào động báo hiệu sự chuyển hóa đang bắt đầu từ bên trong — giữ tâm bình tĩnh và thuận theo lẽ tự nhiên." : "Quẻ tĩnh khuyên bạn giữ sự ổn định, kiên định với những giá trị cốt lõi đang theo đuổi.") + '</p>';
    }
  }

  function renderSaoHanTab() {
    const yBirth = Number(document.getElementById("v14-han-birth").value) || 2000;
    const gender = document.getElementById("v14-han-gender").value || "Nam";
    const yTarget = Number(document.getElementById("v14-han-target").value) || new Date().getFullYear();

    const age = Math.max(1, yTarget - yBirth + 1);
    const bCan = ((yBirth - 4) % 10 + 10) % 10;
    const bChi = ((yBirth - 4) % 12 + 12) % 12;
    const tCan = ((yTarget - 4) % 10 + 10) % 10;
    const tChi = ((yTarget - 4) % 12 + 12) % 12;

    const namOrder = ["Mộc Đức", "La Hầu", "Thổ Tú", "Thủy Diệu", "Thái Bạch", "Thái Dương", "Vân Hớn", "Kế Đô", "Thái Âm"];
    const nuOrder = ["Thủy Diệu", "Kế Đô", "Vân Hớn", "Mộc Đức", "Thái Âm", "Thổ Tú", "La Hầu", "Thái Dương", "Thái Bạch"];
    const sao = gender === "Nam" ? namOrder[age % 9] : nuOrder[age % 9];
    const saoInfo = CUU_DIEU_DESC[sao] || { cls: "badge", type: "Trung Tinh", note: "" };

    const namHan = ["Huỳnh Tuyền", "Tam Kheo", "Ngũ Mộ", "Thiên Tinh", "Toán Tận", "Thiên La", "Địa Võng", "Diêm Vương"];
    const nuHan = ["Toán Tận", "Thiên Tinh", "Ngũ Mộ", "Tam Kheo", "Huỳnh Tuyền", "Diêm Vương", "Địa Võng", "Thiên La"];
    const idx8 = age >= 10 ? ((age - 10) % 8) : (((age - 2) % 8 + 8) % 8);
    const han = gender === "Nam" ? namHan[idx8] : nuHan[idx8];

    let ttList = [11, 0, 1];
    if ([8, 0, 4].indexOf(bChi) >= 0) ttList = [2, 3, 4];
    else if ([2, 6, 10].indexOf(bChi) >= 0) ttList = [8, 9, 10];
    else if ([11, 3, 7].indexOf(bChi) >= 0) ttList = [5, 6, 7];
    const isTT = ttList.indexOf(tChi) >= 0;

    const kMap = { 1: "Kim Lâu Thân", 3: "Kim Lâu Thê", 6: "Kim Lâu Tử", 8: "Kim Lâu Lục Súc" };
    const kimLau = kMap[age % 9] || null;

    const hoNames = ["Nhất Kiết (Cát)", "Nhì Nghi (Cát)", "Tam Địa Sát (Hung)", "Tứ Tấn Tài (Cát)", "Ngũ Thọ Tử (Hung)", "Lục Hoang Ốc (Hung)"];
    const hoIdx = ((Math.floor(Math.max(age, 10) / 10) - 1) + (Math.max(age, 10) % 10)) % 6;
    const hoangOc = hoNames[hoIdx];
    const isHoBad = [2, 4, 5].indexOf(hoIdx) >= 0;

    const tamHopGroups = [[8, 0, 4], [2, 6, 10], [11, 3, 7], [5, 9, 1]];
    const thGroup = tamHopGroups.find(function (g) { return g.indexOf(bChi) >= 0; }) || [0, 4, 8];
    const lucXung = CHI[(bChi + 6) % 12];

    const grid = document.getElementById("v14-han-grid");
    if (grid) {
      grid.innerHTML = [
        '<div class="metric-card"><span class="coord-label">Tuổi Mụ Năm ' + yTarget + '</span><div class="metric-val">' + age + ' tuổi</div><div class="metric-sub">Tuổi ' + CAN[bCan] + " " + CHI[bChi] + ' (' + gender + ') · Năm ' + CAN[tCan] + " " + CHI[tChi] + '</div></div>',
        '<div class="metric-card"><span class="coord-label">Sao Chiếu Mệnh (Cửu Diệu)</span><div class="metric-val">' + sao + '</div><div class="metric-sub"><span class="badge ' + saoInfo.cls + '">' + saoInfo.type + '</span></div></div>',
        '<div class="metric-card"><span class="coord-label">Bát Hạn Trong Năm</span><div class="metric-val">' + han + '</div><div class="metric-sub">Chu kỳ 8 hạn Nam/Nữ</div></div>',
        '<div class="metric-card"><span class="coord-label">Tam Tai</span><div class="metric-val" style="color:' + (isTT ? "#fda4af" : "#6ee7b7") + ';">' + (isTT ? "Phạm Tam Tai" : "Không Phạm") + '</div><div class="metric-sub">3 năm Tam Tai: ' + ttList.map(function (c) { return CHI[c]; }).join(" – ") + '</div></div>',
        '<div class="metric-card"><span class="coord-label">Kim Lâu</span><div class="metric-val" style="color:' + (kimLau ? "#fda4af" : "#6ee7b7") + ';">' + (kimLau || "Không Phạm") + '</div><div class="metric-sub">Cân nhắc khi cưới hỏi / xây nhà</div></div>',
        '<div class="metric-card"><span class="coord-label">Hoang Ốc</span><div class="metric-val" style="color:' + (isHoBad ? "#fda4af" : "#6ee7b7") + ';">' + hoangOc + '</div><div class="metric-sub">Tam hợp: ' + thGroup.map(function (c) { return CHI[c]; }).join("–") + ' · Lục xung: ' + lucXung + '</div></div>'
      ].join("");
    }

    const detail = document.getElementById("v14-han-detail");
    if (detail) {
      const warnCount = (saoInfo.type === "Hung Tinh" ? 1 : 0) + (isTT ? 1 : 0) + (kimLau ? 1 : 0) + (isHoBad ? 1 : 0);
      const plainSummary = warnCount === 0
        ? "Tin vui: Năm " + yTarget + " của bạn khá êm đẹp và thông thoáng! Rất thuận để học hỏi, mở rộng công việc hoặc thực hiện dự định lớn."
        : (warnCount <= 2
          ? "Năm " + yTarget + " ở mức cân bằng — có vài điểm nhỏ cần để ý (" + (isTT ? "Tam Tai, " : "") + "Sao " + sao + "), chỉ cần làm việc chắc chắn, giữ sức khỏe và không đầu tư nóng vội là mọi thứ đều ổn."
          : "Năm " + yTarget + " là năm nên đi chậm và giữ an toàn (chú ý Sao " + sao + ", Hạn " + han + "). Tránh vay mượn rủi ro hoặc làm việc quá sức, ưu tiên tích lũy nội lực nhé!");
      detail.innerHTML =
        '<div class="essay-grid">' +
        '  <article class="essay-card" style="grid-column:1/-1; border-color:rgba(228,185,108,0.48); background:linear-gradient(135deg, rgba(228,185,108,0.12), rgba(17,27,46,0.92));"><h3>💡 Tóm Tắt Dễ Hiểu Năm ' + yTarget + '</h3><p style="margin:0;color:#f6e0b5;">' + plainSummary + '</p></article>' +
        '  <article class="essay-card"><h3>1. Luận Giải Sao ' + sao + ' (' + saoInfo.type + ')</h3><p>' + saoInfo.note + '</p></article>' +
        '  <article class="essay-card"><h3>2. Ứng Xử Với Hạn ' + han + ' &amp; Cải Vận</h3><p>' + (BAT_HAN_DESC[han] || "") + '</p><p><strong>Gợi ý thực tế:</strong> Biết sao hạn không phải để lo sợ, mà để chủ động quản trị sức khỏe, tài chính và giữ tâm thế tỉnh thức suốt năm ' + yTarget + '.</p></article>' +
        '</div>';
    }
  }

  function syncHanFromCalc() {
    const dEl = document.getElementById("inp-date");
    const gEl = document.getElementById("inp-gender");
    const bEl = document.getElementById("v14-han-birth");
    const hgEl = document.getElementById("v14-han-gender");
    if (dEl && dEl.value && bEl) {
      const y = Number(dEl.value.split("-")[0]);
      if (y >= 1920 && y <= 2050) bEl.value = String(y);
    }
    if (gEl && gEl.value && hgEl) hgEl.value = gEl.value;
    renderSaoHanTab();
  }

  function initV14() {
    const todayInp = document.getElementById("v14-today-date");
    if (todayInp) {
      todayInp.value = new Date().toISOString().slice(0, 10);
      todayInp.addEventListener("change", renderTodayTab);
      renderTodayTab();
    }
    const castBtn = document.getElementById("v14-cast-iching");
    if (castBtn) {
      castBtn.addEventListener("click", castIChingV14);
      castIChingV14();
    }
    const hb = document.getElementById("v14-han-birth");
    const hg = document.getElementById("v14-han-gender");
    const ht = document.getElementById("v14-han-target");
    const syncBtn = document.getElementById("v14-han-sync");
    if (ht) ht.value = String(new Date().getFullYear());
    [hb, hg, ht].forEach(function (el) {
      if (el) el.addEventListener("change", renderSaoHanTab);
    });
    if (syncBtn) syncBtn.addEventListener("click", syncHanFromCalc);
    syncHanFromCalc();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initV14);
  } else {
    initV14();
  }
})();
