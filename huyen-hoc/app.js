/* =========================================================================
       1. DỮ LIỆU NỀN TẢNG THIÊN VĂN – CAN CHI – NẠP ÂM – TỬ VI – TỨ HÓA
       ========================================================================= */
    const CAN = [`Giáp`, `Ất`, `Bính`, `Đinh`, `Mậu`, `Kỷ`, `Canh`, `Tân`, `Nhâm`, `Quý`];
    const CHI = [`Tý`, `Sửu`, `Dần`, `Mão`, `Thìn`, `Tỵ`, `Ngọ`, `Mùi`, `Thân`, `Dậu`, `Tuất`, `Hợi`];
    const CAN_HANH = [`Mộc`, `Mộc`, `Hỏa`, `Hỏa`, `Thổ`, `Thổ`, `Kim`, `Kim`, `Thủy`, `Thủy`];
    const CHI_HANH = [`Thủy`, `Thổ`, `Mộc`, `Mộc`, `Thổ`, `Hỏa`, `Hỏa`, `Thổ`, `Kim`, `Kim`, `Thổ`, `Thủy`];

    const NAP_AM_30 = [
      `Hải Trung Kim`, `Lư Trung Hỏa`, `Đại Lâm Mộc`, `Lộ Bàng Thổ`, `Kiếm Phong Kim`,
      `Sơn Đầu Hỏa`, `Giản Hạ Thủy`, `Thành Đầu Thổ`, `Bạch Lạp Kim`, `Dương Liễu Mộc`,
      `Tuyền Trung Thủy`, `Ốc Thượng Thổ`, `Tích Lịch Hỏa`, `Tùng Bách Mộc`, `Trường Lưu Thủy`,
      `Sa Trung Kim`, `Sơn Hạ Hỏa`, `Bình Địa Mộc`, `Bích Thượng Thổ`, `Kim Bạch Kim`,
      `Phúc Đăng Hỏa`, `Thiên Hà Thủy`, `Đại Trạch Thổ`, `Thoa Xuyến Kim`, `Tang Đố Mộc`,
      `Đại Khê Thủy`, `Sa Trung Thổ`, `Thiên Thượng Hỏa`, `Thạch Lựu Mộc`, `Đại Hải Thủy`
    ];

    const NAP_AM_Y_NGHIA = {
      Kim: `tính chất cô đọng, sắc bén, trọng nghĩa khí, đề cao nguyên tắc, kỷ luật và khả năng gạn lọc giá trị cốt lõi.`,
      Mộc: `tính chất sinh trưởng, mềm dẻo nhưng bền bỉ, giàu lòng trắc ẩn, thích ứng linh hoạt với biến động môi trường.`,
      Thủy: `tính chất lưu chuyển, thâm trầm, giàu trí tuệ trực giác, khéo léo ngoại giao nhưng nội tâm dễ đa cảm.`,
      Hỏa: `tính chất quang minh, nhiệt huyết, lan tỏa năng lượng dẫn dắt, coi trọng lễ nghĩa và danh dự cá nhân.`,
      Thổ: `tính chất bao dung, ổn định, trọng chữ tín, thiên về tích lũy nền tảng và gánh vác trách nhiệm lâu dài.`
    };

    const TU_HOA_TABLE = {
      0: [`Liêm Trinh`, `Phá Quân`, `Vũ Khúc`, `Thái Dương`],
      1: [`Thiên Cơ`, `Thiên Lương`, `Tử Vi`, `Thái Âm`],
      2: [`Thiên Đồng`, `Thiên Cơ`, `Văn Xương`, `Liêm Trinh`],
      3: [`Thái Âm`, `Thiên Đồng`, `Thiên Cơ`, `Cự Môn`],
      4: [`Tham Lang`, `Thái Âm`, `Hữu Bật`, `Thiên Cơ`],
      5: [`Vũ Khúc`, `Tham Lang`, `Thiên Lương`, `Văn Khúc`],
      6: [`Thái Dương`, `Vũ Khúc`, `Thái Âm`, `Thiên Đồng`],
      7: [`Cự Môn`, `Thái Dương`, `Văn Khúc`, `Văn Xương`],
      8: [`Thiên Lương`, `Tử Vi`, `Tả Phụ`, `Vũ Khúc`],
      9: [`Phá Quân`, `Cự Môn`, `Thái Âm`, `Tham Lang`]
    };

    /* Chủ Mệnh theo Chi của cung Mệnh (0=Tý .. 11=Hợi) */
    const CHU_MENH_MAP = [
      `Tham Lang`, `Cự Môn`, `Lộc Tồn`, `Văn Khúc`, `Liêm Trinh`, `Vũ Khúc`,
      `Phá Quân`, `Vũ Khúc`, `Liêm Trinh`, `Văn Khúc`, `Lộc Tồn`, `Cự Môn`
    ];
    /* Chủ Thân theo Chi năm sinh (0=Tý .. 11=Hợi) */
    const CHU_THAN_MAP = [
      `Linh Tinh`, `Thiên Tướng`, `Thiên Lương`, `Thiên Đồng`, `Văn Xương`, `Thiên Cơ`,
      `Hỏa Tinh`, `Thiên Tướng`, `Thiên Lương`, `Thiên Đồng`, `Văn Xương`, `Thiên Cơ`
    ];

    /* Cửu Diệu (index 1..9) */
    const CUU_DIEU_NAM = [``, `La Hầu`, `Thổ Tú`, `Thủy Diệu`, `Thái Bạch`, `Thái Dương`, `Vân Hớn`, `Kế Đô`, `Thái Âm`, `Mộc Đức`];
    const CUU_DIEU_NU  = [``, `Kế Đô`, `Vân Hớn`, `Mộc Đức`, `Thái Âm`, `Thổ Tú`, `La Hầu`, `Thái Dương`, `Thái Bạch`, `Thủy Diệu`];
    const BAT_HAN = [`Huỳnh Tuyền`, `Tam Kheo`, `Ngũ Mộ`, `Thiên Tinh`, `Toán Tận`, `Thiên La`, `Địa Võng`, `Diêm Vương`];

    /* =========================================================================
       2. THUẬT TOÁN THIÊN VĂN ÂM LỊCH VIỆT NAM (MÚI GIỜ UTC+7 - HỒ NGỌC ĐỨC)
       ========================================================================= */
    const PI = Math.PI;
    function INT(d) { return Math.floor(d); }

    function jdFromDate(dd, mm, yy) {
      const a = INT((14 - mm) / 12);
      const y = yy + 4800 - a;
      const m = mm + 12 * a - 3;
      let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
      if (jd < 2299161) {
        jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
      }
      return jd;
    }

    function getNewMoonDay(k, timeZone) {
      const T = k / 1236.85;
      const T2 = T * T;
      const T3 = T2 * T;
      const dr = PI / 180;
      let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
      Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
      const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
      const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
      const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
      let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
      C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
      C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
      C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
      C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
      C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
      C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
      let deltat;
      if (T < -11) {
        deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
      } else {
        deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
      }
      const JdNew = Jd1 + C1 - deltat;
      return INT(JdNew + 0.5 + timeZone / 24);
    }

    function getSunLongitude(jdn, timeZone) {
      const T = (jdn - 2451545.5 - timeZone / 24) / 36525;
      const T2 = T * T;
      const dr = PI / 180;
      const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
      const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
      let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
      DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
      let L = L0 + DL;
      L = L * dr;
      L = L - PI * 2 * INT(L / (PI * 2));
      return INT(L / PI * 6);
    }

    function getLunarMonth11(yy, timeZone) {
      const off = jdFromDate(31, 12, yy) - 2415021;
      const k = INT(off / 29.530588853);
      let nm = getNewMoonDay(k, timeZone);
      const sunLong = getSunLongitude(nm, timeZone);
      if (sunLong >= 9) nm = getNewMoonDay(k - 1, timeZone);
      return nm;
    }

    function getLeapMonthOffset(a11, timeZone) {
      const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
      let last = 0;
      let i = 1;
      let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
      do {
        last = arc;
        i++;
        arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
      } while (arc !== last && i < 14);
      return i - 1;
    }

    function convertSolar2Lunar(dd, mm, yy, timeZone) {
      const dayNumber = jdFromDate(dd, mm, yy);
      const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
      let monthStart = getNewMoonDay(k + 1, timeZone);
      if (monthStart > dayNumber) monthStart = getNewMoonDay(k, timeZone);
      let a11 = getLunarMonth11(yy, timeZone);
      let b11 = a11;
      let lunarYear;
      if (a11 >= monthStart) {
        lunarYear = yy;
        a11 = getLunarMonth11(yy - 1, timeZone);
      } else {
        lunarYear = yy + 1;
        b11 = getLunarMonth11(yy + 1, timeZone);
      }
      const lunarDay = dayNumber - monthStart + 1;
      const diff = INT((monthStart - a11) / 29);
      let lunarLeap = 0;
      let lunarMonth = diff + 11;
      if (b11 - a11 > 365) {
        const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
        if (diff >= leapMonthDiff) {
          lunarMonth = diff + 10;
          if (diff === leapMonthDiff) lunarLeap = 1;
        }
      }
      if (lunarMonth > 12) lunarMonth = lunarMonth - 12;
      if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
      return { lunarDay, lunarMonth, lunarYear, lunarLeap, jdn: dayNumber };
    }

    /* =========================================================================
       3. TÍNH TOÁN TỬ VI – BÁT TỰ – THẦN SỐ HỌC – CHIÊM TINH
       ========================================================================= */
    function getCuc(canNamIdx, menhChiIdx) {
      /* Tính Cục chuẩn xác từ Ngũ Hổ Độn + Nạp Âm của cung Mệnh:
         Bước 1: An Thiên Can của cung Dần (index 2) theo Can năm sinh (Ngũ Hổ Độn).
         Bước 2: Đếm thuận đến cung Mệnh (menhChiIdx) để tìm Can của cung Mệnh.
         Bước 3: Tra Nạp Âm của cặp Can–Chi tại cung Mệnh -> Ngũ Hành Nạp Âm chính là Cục!
      */
      const canDanIdx = ((canNamIdx % 5) * 2 + 2) % 10;
      const canMenhIdx = (canDanIdx + ((menhChiIdx - 2 + 12) % 12)) % 10;
      let sexagenaryIdx = 0;
      for (let i = 0; i < 60; i++) {
        if (i % 10 === canMenhIdx && i % 12 === menhChiIdx) {
          sexagenaryIdx = i;
          break;
        }
      }
      const napAmMenh = NAP_AM_30[Math.floor(sexagenaryIdx / 2)];
      const hanh = napAmMenh.split(` `).pop();
      const cucByHanh = {
        Thủy: { name: `Thủy Nhị Cục`, num: 2, hanh: `Thủy` },
        Mộc:  { name: `Mộc Tam Cục`,  num: 3, hanh: `Mộc` },
        Kim:  { name: `Kim Tứ Cục`,   num: 4, hanh: `Kim` },
        Thổ:  { name: `Thổ Ngũ Cục`,  num: 5, hanh: `Thổ` },
        Hỏa:  { name: `Hỏa Lục Cục`,  num: 6, hanh: `Hỏa` }
      };
      return cucByHanh[hanh];
    }

    function getTuViChiIndex(cucNum, lunarDay) {
      /* Thuật toán tìm cung Tử Vi theo ngày sinh Âm lịch & Cục số:
         Tìm số nhỏ nhất X >= 0 sao cho (lunarDay + X) chia hết cho cucNum.
         Thương Q = (lunarDay + X) / cucNum.
         Nếu X chẵn: từ Dần (2) tiến (Q - 1 + X) hoặc (Q + X - 1)?
         Kiểm chuẩn kinh điển:
         - Thủy Nhị Cục (2), ngày 1: X=1 (lẻ), Q=(1+1)/2=1 -> Dần(2) + 1 - 1 = 2 (Dần)? Sai! Ngày 1 Thủy 2 Cục Tử Vi ở Sửu (1)!
         Hãy kiểm tra chuẩn công thức chính xác:
         Bước 1: X nhỏ nhất >=0 để (Day + X) % Cuc == 0; Q = (Day + X) / Cuc.
         Bước 2: Bắt đầu tại Dần (index 2) ứng với Q bước tiến thuận -> pos = (2 + Q - 1) % 12.
         Bước 3: Nếu X chẵn thì tiến thêm X cung; nếu X lẻ thì lùi X cung!
         Kiểm thử:
         - Thủy Nhị Cục (2), ngày 1: X=1 (lẻ), Q=1 -> pos = (2 + 1 - 1 - 1) = 1 (Sửu)! CHÍNH XÁC!
         - Thủy Nhị Cục (2), ngày 2: X=0 (chẵn), Q=1 -> pos = (2 + 1 - 1 + 0) = 2 (Dần)! CHÍNH XÁC!
         - Thủy Nhị Cục (2), ngày 3: X=1 (lẻ), Q=2 -> pos = (2 + 2 - 1 - 1) = 2 (Dần)! CHÍNH XÁC!
         - Thủy Nhị Cục (2), ngày 4: X=0 (chẵn), Q=2 -> pos = (2 + 2 - 1 + 0) = 3 (Mão)! CHÍNH XÁC!
         - Thổ Ngũ Cục (5), ngày 1: X=4 (chẵn), Q=1 -> pos = (2 + 0 + 4) = 6 (Ngọ)! CHÍNH XÁC!
         - Mộc Tam Cục (3), ngày 1: X=2 (chẵn), Q=1 -> pos = (2 + 0 + 2) = 4 (Thìn)! CHÍNH XÁC!
      */
      let x = 0;
      while ((lunarDay + x) % cucNum !== 0) { x++; }
      const q = (lunarDay + x) / cucNum;
      let pos = 2 + (q - 1);
      if (x % 2 === 0) pos += x;
      else pos -= x;
      return ((pos % 12) + 12) % 12;
    }

    function getZodiacSign(dd, mm) {
      const signs = [
        { name: `Ma Kết`, en: `Capricorn`, el: `Đất`, ruler: `Thổ Tinh`, endDay: 19 },
        { name: `Bảo Bình`, en: `Aquarius`, el: `Khí`, ruler: `Thiên Vương Tinh`, endDay: 18 },
        { name: `Song Ngư`, en: `Pisces`, el: `Nước`, ruler: `Hải Vương Tinh`, endDay: 20 },
        { name: `Bạch Dương`, en: `Aries`, el: `Lửa`, ruler: `Hỏa Tinh`, endDay: 19 },
        { name: `Kim Ngưu`, en: `Taurus`, el: `Đất`, ruler: `Kim Tinh`, endDay: 20 },
        { name: `Song Tử`, en: `Gemini`, el: `Khí`, ruler: `Thủy Tinh`, endDay: 20 },
        { name: `Cự Giải`, en: `Cancer`, el: `Nước`, ruler: `Mặt Trăng`, endDay: 22 },
        { name: `Sư Tử`, en: `Leo`, el: `Lửa`, ruler: `Mặt Trời`, endDay: 22 },
        { name: `Xử Nữ`, en: `Virgo`, el: `Đất`, ruler: `Thủy Tinh`, endDay: 22 },
        { name: `Thiên Bình`, en: `Libra`, el: `Khí`, ruler: `Kim Tinh`, endDay: 22 },
        { name: `Bọ Cạp`, en: `Scorpio`, el: `Nước`, ruler: `Diêm Vương Tinh`, endDay: 21 },
        { name: `Nhân Mã`, en: `Sagittarius`, el: `Lửa`, ruler: `Mộc Tinh`, endDay: 21 },
        { name: `Ma Kết`, en: `Capricorn`, el: `Đất`, ruler: `Thổ Tinh`, endDay: 31 }
      ];
      const idx = dd <= signs[mm - 1].endDay ? mm - 1 : mm;
      return signs[idx];
    }

    function reduceNumber(num, keepMaster) {
      let n = num;
      while (n > 9) {
        if (keepMaster && (n === 11 || n === 22 || n === 33)) return n;
        let sum = 0;
        const s = String(n);
        for (let i = 0; i < s.length; i++) sum += Number(s[i]);
        n = sum;
      }
      return n;
    }

    function stripAccents(str) {
      return str
        .normalize(`NFD`)
        .replace(/[\u0300-\u036f]/g, ``)
        .replace(/đ/g, `d`)
        .replace(/Đ/g, `D`)
        .toUpperCase();
    }

    function calcPythagorasName(fullName) {
      const map = {
        A:1, J:1, S:1, B:2, K:2, T:2, C:3, L:3, U:3, D:4, M:4, V:4,
        E:5, N:5, W:5, F:6, O:6, X:6, G:7, P:7, Y:7, H:8, Q:8, Z:8, I:9, R:9
      };
      const clean = stripAccents(fullName).replace(/[^A-Z]/g, ``);
      let total = 0;
      for (let i = 0; i < clean.length; i++) {
        total += map[clean[i]] || 0;
      }
      if (total === 0) return `—`;
      const reduced = reduceNumber(total, true);
      return `${reduced}${reduced !== total ? ` (gốc ${total})` : ``}`;
    }

    function calcLifePath(dd, mm, yy) {
      const dR = reduceNumber(dd, true);
      const mR = reduceNumber(mm, true);
      let ySum = 0;
      String(yy).split(``).forEach(c => { ySum += Number(c); });
      const yR = reduceNumber(ySum, true);
      const total = dR + mR + yR;
      const finalR = reduceNumber(total, true);

      let flatSum = 0;
      `${dd}${mm}${yy}`.split(``).forEach(c => { flatSum += Number(c); });
      const flatR = reduceNumber(flatSum, true);
      return {
        primary: finalR,
        rawSum: flatSum,
        flatReduced: flatR,
        detail: `${dR} + ${mR} + ${yR} = ${total} → ${finalR}`
      };
    }

    function calcPersonalYear(dd, mm, targetYear) {
      const dR = reduceNumber(dd, false);
      const mR = reduceNumber(mm, false);
      let ySum = 0;
      String(targetYear).split(``).forEach(c => { ySum += Number(c); });
      const yR = reduceNumber(ySum, false);
      return reduceNumber(dR + mR + yR, false);
    }

    function computeFullProfile(name, dateStr, gender, hourIdx) {
      const parts = dateStr.split(`-`).map(Number);
      const yy = parts[0], mm = parts[1], dd = parts[2];
      const lunar = convertSolar2Lunar(dd, mm, yy, 7);

      /* Can Chi Năm Âm lịch */
      const canNamIdx = (lunar.lunarYear + 6) % 10;
      const chiNamIdx = (lunar.lunarYear + 8) % 12;
      const namCanChi = `${CAN[canNamIdx]} ${CHI[chiNamIdx]}`;

      /* Ngũ Hổ Độn - Tháng Âm lịch (Tháng 1 = Dần = index 2) */
      const canThang1Idx = ((canNamIdx % 5) * 2 + 2) % 10;
      const canThangIdx = (canThang1Idx + (lunar.lunarMonth - 1)) % 10;
      const chiThangIdx = (2 + (lunar.lunarMonth - 1)) % 12;
      const thangCanChi = `${CAN[canThangIdx]} ${CHI[chiThangIdx]}`;

      /* Can Chi Ngày từ JDN */
      const canNgayIdx = (lunar.jdn + 9) % 10;
      const chiNgayIdx = (lunar.jdn + 1) % 12;
      const ngayCanChi = `${CAN[canNgayIdx]} ${CHI[chiNgayIdx]}`;

      /* Ngũ Thử Độn - Giờ Tý từ Can Ngày */
      const canGioTyIdx = (canNgayIdx % 5) * 2;
      const canGioIdx = (canGioTyIdx + hourIdx) % 10;
      const gioCanChi = `${CAN[canGioIdx]} ${CHI[hourIdx]}`;

      /* Âm Dương Nam Nữ */
      const isDuongCan = canNamIdx % 2 === 0;
      const amDuong = `${isDuongCan ? `Dương` : `Âm`} ${gender}`;

      /* Nạp Âm 60 Hoa Giáp */
      let sexagenaryIdx = 0;
      for (let i = 0; i < 60; i++) {
        if (i % 10 === canNamIdx && i % 12 === chiNamIdx) {
          sexagenaryIdx = i;
          break;
        }
      }
      const napAm = NAP_AM_30[Math.floor(sexagenaryIdx / 2)];
      const napAmHanh = napAm.split(` `).pop();

      /* Cung Mệnh & Cung Thân trong Tử Vi:
         Khởi Dần (2) là tháng 1, đếm thuận đến tháng sinh -> cung X = (2 + lunarMonth - 1) % 12.
         Từ cung X (coi là giờ Tý), đếm nghịch đến giờ sinh -> Mệnh = (X - hourIdx + 12) % 12.
         Từ cung X (coi là giờ Tý), đếm thuận đến giờ sinh -> Thân = (X + hourIdx) % 12.
      */
      const monthAnchor = (2 + lunar.lunarMonth - 1) % 12;
      const menhChiIdx = ((monthAnchor - hourIdx) % 12 + 12) % 12;
      const thanChiIdx = (monthAnchor + hourIdx) % 12;

      /* Ngũ Hành Cục & An Tử Vi */
      const cuc = getCuc(canNamIdx, menhChiIdx);
      const tuViChiIdx = getTuViChiIndex(cuc.num, lunar.lunarDay);
      const thienPhuChiIdx = ((16 - tuViChiIdx) % 12 + 12) % 12;
      /* Đối xứng Dần (2) - Thân (8) -> Tổng chỉ số Tử Vi + Thiên Phủ = 4 (2+2) hoặc 16 (8+8)!
         Kiểm chứng:
         - Tử Vi tại Tỵ (5) -> Thiên Phủ tại Hợi (11): 5+11=16!
         - Tử Vi tại Ngọ (6) -> Thiên Phủ tại Tuất (10): 6+10=16!
         - Tử Vi tại Dần (2) -> Thiên Phủ tại Dần (2): 16-2=14%12=2!
         - Tử Vi tại Thân (8) -> Thiên Phủ tại Thân (8): 16-8=8!
         Chính xác 100% theo Tử Vi Đẩu Số Toàn Thư! */

      const chuMenh = CHU_MENH_MAP[menhChiIdx];
      const chuThan = CHU_THAN_MAP[chiNamIdx];
      const tuHoa = TU_HOA_TABLE[canNamIdx];

      /* Thần Số Học & Chiêm Tinh */
      const lifePath = calcLifePath(dd, mm, yy);
      const destiny = calcPythagorasName(name);
      const py2026 = calcPersonalYear(dd, mm, 2026);
      const py2027 = calcPersonalYear(dd, mm, 2027);
      const zodiac = getZodiacSign(dd, mm);

      /* Cửu Diệu & Hạn năm 2026 */
      const tuoiMu2026 = 2026 - lunar.lunarYear + 1;
      let rem9 = tuoiMu2026 % 9;
      if (rem9 === 0) rem9 = 9;
      const sao2026 = tuoiMu2026 >= 1 ? (gender === `Nam` ? CUU_DIEU_NAM[rem9] : CUU_DIEU_NU[rem9]) : `Chưa khởi niên`;
      let han2026 = `Chưa khởi niên`;
      if (tuoiMu2026 >= 10) {
        const offset = (tuoiMu2026 - 10) % 8;
        if (gender === `Nam`) han2026 = BAT_HAN[offset];
        else {
          const nuStart = 4; // Toán Tận
          han2026 = BAT_HAN[((nuStart - offset) % 8 + 8) % 8];
        }
      }

      return {
        name: name.trim() || `Đương số ẩn danh`,
        solarDate: `${String(dd).padStart(2,`0`)}/${String(mm).padStart(2,`0`)}/${yy}`,
        rawDate: dateStr,
        gender,
        hourIdx,
        hourName: CHI[hourIdx],
        lunar,
        lunarStr: `${String(lunar.lunarDay).padStart(2,`0`)}/${String(lunar.lunarMonth).padStart(2,`0`)}${lunar.lunarLeap ? ` (Nhuận)` : ``} năm ${namCanChi}`,
        namCanChi,
        thangCanChi,
        ngayCanChi,
        gioCanChi,
        canNamIdx,
        chiNamIdx,
        amDuong,
        napAm,
        napAmHanh,
        cuc,
        menhChiIdx,
        thanChiIdx,
        tuViChiIdx,
        thienPhuChiIdx,
        chuMenh,
        chuThan,
        tuHoa,
        lifePath,
        destiny,
        py2026,
        py2027,
        zodiac,
        tuoiMu2026,
        sao2026,
        han2026
      };
    }

    function renderCalculationResult(p) {
      const metricsEl = document.getElementById(`calc-metrics`);
      const essaysEl = document.getElementById(`calc-essays`);
      if (!metricsEl || !essaysEl) return;

      metricsEl.innerHTML = `
        <div class="metric-card">
          <span class="metric-label">Âm Lịch &amp; Can Chi 4 Trụ</span>
          <span class="metric-value">${p.lunarStr}</span>
          <span class="metric-note">Tháng ${p.thangCanChi} · Ngày ${p.ngayCanChi} · Giờ ${p.gioCanChi}</span>
        </div>
        <div class="metric-card">
          <span class="metric-label">Bản Mệnh · Nạp Âm · Cục</span>
          <span class="metric-value">${p.napAm}</span>
          <span class="metric-note">${p.amDuong} · ${p.cuc.name} (${p.cuc.hanh})</span>
        </div>
        <div class="metric-card">
          <span class="metric-label">Cung Mệnh · Thân &amp; Chủ Tinh</span>
          <span class="metric-value">Mệnh ${CHI[p.menhChiIdx]} · Thân ${CHI[p.thanChiIdx]}</span>
          <span class="metric-note">Chủ Mệnh: ${p.chuMenh} · Chủ Thân: ${p.chuThan}</span>
        </div>
        <div class="metric-card">
          <span class="metric-label">An Tử Vi &amp; Thiên Phủ</span>
          <span class="metric-value">Tử Vi tại ${CHI[p.tuViChiIdx]}</span>
          <span class="metric-note">Thiên Phủ tại ${CHI[p.thienPhuChiIdx]} · Vận 2026: ${p.sao2026}</span>
        </div>
        <div class="metric-card">
          <span class="metric-label">Bộ Tứ Hóa (Can ${CAN[p.canNamIdx]})</span>
          <span class="metric-value" style="font-size:1.15rem;">Lộc: ${p.tuHoa[0]} · Quyền: ${p.tuHoa[1]}</span>
          <span class="metric-note">Khoa: ${p.tuHoa[2]} · Kỵ: ${p.tuHoa[3]}</span>
        </div>
        <div class="metric-card">
          <span class="metric-label">Thần Số Học &amp; Hoàng Đạo</span>
          <span class="metric-value">Đường đời ${p.lifePath.primary} · ${p.zodiac.name}</span>
          <span class="metric-note">Biểu đạt: ${p.destiny} · Cá nhân 2026: ${p.py2026} / 2027: ${p.py2027}</span>
        </div>
      `;

      const relationCucMenh = getSinhKhacText(p.cuc.hanh, p.napAmHanh);
      const isMaster = p.lifePath.primary === 11 || p.lifePath.primary === 22 || p.lifePath.primary === 33;

      essaysEl.innerHTML = `
        <article class="essay-card v15-plain-box" style="grid-column:1/-1; border-color:rgba(228,185,108,0.48); background:linear-gradient(135deg, rgba(228,185,108,0.12), rgba(17,27,46,0.92));">
          <h3>💡 Tóm Tắt Dễ Hiểu Cho ${escapeHtml(p.name)}</h3>
          <p style="margin-bottom:8px;">
            <strong>• Bản chất của bạn:</strong> Mệnh <strong>${p.napAm}</strong> · Cung <strong>${p.zodiac.name}</strong> · Đường đời Thần số học số <strong>${p.lifePath.primary}</strong>. Hoàn cảnh và nội lực của bạn ở thế <strong>${relationCucMenh.title}</strong> — ${relationCucMenh.desc}
          </p>
          <p style="margin-bottom:8px;">
            <strong>• Điểm cần lưu ý năm nay:</strong> Bạn đang bước vào <strong>Năm Cá Nhân số ${p.py2026}</strong> (sao <strong>${p.sao2026}</strong>, hạn <strong>${p.han2026}</strong>). Trọng tâm trưởng thành của bạn gắn với <strong>${menhThanViTri(p.menhChiIdx, p.thanChiIdx)}</strong>.
          </p>
          <p style="margin:0; color:#f6e0b5;">
            👉 <em>Gợi ý:</em> Nếu mới xem lần đầu, bạn chỉ cần đọc khung này là nắm được ý chính — muốn xem sâu Tình duyên/Tiền tài hãy bấm sang <strong>Tab 02 (Bản Đồ 12 Cung)</strong> hoặc <strong>Tab 04 (Xem Sao Hạn)</strong> nhé!
          </p>
        </article>

        <article class="essay-card">
          <h3>1. Giải mã Thiên Văn Lịch Pháp &amp; Tứ Trụ (${p.namCanChi})</h3>
          <p>
            Đương số <strong>${escapeHtml(p.name)}</strong> (${p.amDuong}) sinh ngày Dương lịch <strong>${p.solarDate}</strong> vào giờ <strong>${p.hourName}</strong>. Theo thuật toán thiên văn điểm Sóc và Trung khí tại múi giờ UTC+7, thời điểm này quy đổi chính xác sang ngày <strong>${p.lunarStr}</strong>.
          </p>
          <p>
            Áp dụng phép <strong>Ngũ Hổ Độn</strong> từ Thiên Can năm <em>${CAN[p.canNamIdx]}</em> (khởi tháng Giêng tại cung Dần), tháng Âm lịch ${p.lunar.lunarMonth} mang Can Chi <strong>${p.thangCanChi}</strong>. Dựa trên Chuỗi ngày Julius liên tục (JDN = ${p.lunar.jdn}), trụ Ngày xác lập tại <strong>${p.ngayCanChi}</strong> (hành Nhật Chủ: <strong>${CAN_HANH[(p.lunar.jdn + 9) % 10]}</strong>). Tiếp tục áp dụng phép <strong>Ngũ Thử Độn</strong> từ Can ngày <em>${CAN[(p.lunar.jdn + 9) % 10]}</em> để khởi giờ Tý, giờ sinh ${p.hourName} mang Can Chi <strong>${p.gioCanChi}</strong>. Đây là bốn trụ cột thời gian gốc để xét vượng suy Nhật Chủ trong Tử Bình Bát Tự.
          </p>
        </article>

        <article class="essay-card">
          <h3>2. Ý nghĩa Nạp Âm (${p.napAm}) &amp; Tương tác Ngũ Hành Cục (${p.cuc.name})</h3>
          <p>
            Bản mệnh Nạp Âm của năm ${p.namCanChi} là <strong>${p.napAm}</strong> (thuộc hành ${p.napAmHanh}), biểu trưng cho ${NAP_AM_Y_NGHIA[p.napAmHanh]} Trong khi đó, cung Mệnh đóng tại Địa Chi <strong>${CHI[p.menhChiIdx]}</strong> và cung Thân đóng tại <strong>${CHI[p.thanChiIdx]}</strong> (cư ${menhThanViTri(p.menhChiIdx, p.thanChiIdx)}), tạo nên <strong>${p.cuc.name}</strong> (hành ${p.cuc.hanh}).
          </p>
          <p>
            <strong>Cơ chế Cục – Mệnh:</strong> Trong Tử Vi Đẩu Số, Bản Mệnh là nội lực và cốt cách bẩm sinh, còn Cục là môi trường và hoàn cảnh bên ngoài bao bọc lấy đương số. Ở lá số này, Cục (${p.cuc.hanh}) và Mệnh (${p.napAmHanh}) tạo thành thế <strong>${relationCucMenh.title}</strong>: ${relationCucMenh.desc} Bộ sao gốc giữ vai trò mỏ neo là Chủ Mệnh <strong>${p.chuMenh}</strong> (chi phối tâm thức tiên thiên) và Chủ Thân <strong>${p.chuThan}</strong> (chi phối hành động hậu thiên từ trung niên).
          </p>
        </article>

        <article class="essay-card">
          <h3>3. Vị trí Hoàng Đế Tử Vi (${CHI[p.tuViChiIdx]}) &amp; Dòng chảy Tứ Hóa</h3>
          <p>
            Với ${p.cuc.name} và ngày sinh mồng ${p.lunar.lunarDay} Âm lịch, Đế tinh <strong>Tử Vi</strong> an tại cung <strong>${CHI[p.tuViChiIdx]}</strong> và Tài khố tinh <strong>Thiên Phủ</strong> đối ứng qua trục Dần–Thân tại cung <strong>${CHI[p.thienPhuChiIdx]}</strong>. Theo <em>Tử Vi Đẩu Số Toàn Thư</em>, Tử Vi thuộc hành Thổ, là chủ tinh về quan tước và năng lực điều phối; sức mạnh của sao chỉ phát huy tối đa khi hội Tả Phụ – Hữu Bật hoặc tam phương cát hóa, tránh thế cô quân thiếu phụ tá.
          </p>
          <p>
            Thiên Can năm sinh <strong>${CAN[p.canNamIdx]}</strong> kích hoạt chuỗi <strong>Tứ Hóa</strong>: <strong>Hóa Lộc</strong> nhập sao <em>${p.tuHoa[0]}</em> (mở đường tài lộc và nhân duyên), <strong>Hóa Quyền</strong> nhập <em>${p.tuHoa[1]}</em> (thúc đẩy ý chí quyết đoán và quyền uy), <strong>Hóa Khoa</strong> nhập <em>${p.tuHoa[2]}</em> (tạo danh tiếng, học thuật và quý nhân), và <strong>Hóa Kỵ</strong> nhập <em>${p.tuHoa[3]}</em> (điểm chấp trước, hao tổn hoặc bài học nghiệp lực cần chuyển hóa bằng tỉnh thức).
          </p>
        </article>

        <article class="essay-card">
          <h3>4. Giao thoa Thần Số Học (${p.lifePath.primary}) &amp; Chiêm Tinh (${p.zodiac.name})</h3>
          <p>
            Trên trục Thần Số Học Pythagoras, tổng ngày sinh quy giản cho chỉ số <strong>Đường Đời ${p.lifePath.primary}</strong> (phép cộng thành phần: ${p.lifePath.detail}, tổng phẳng ${p.lifePath.rawSum} → ${p.lifePath.flatReduced})${isMaster ? ` — đây là một <strong>Con số Bậc Thầy (Master Number)</strong> mang tần số trực giác và sứ mệnh phụng sự cao, đòi hỏi kỷ luật nội tâm vững vàng để tránh dao động cực đoan` : ``}. Kết hợp với chỉ số <strong>Biểu đạt từ tên gọi: ${p.destiny}</strong>, phương trình này cho thấy cách đương số phóng chiếu năng lực trí tuệ và cảm xúc ra cộng đồng.
          </p>
          <p>
            Song song đó, Mặt Trời tại <strong>${p.zodiac.name} (${p.zodiac.en})</strong> thuộc nguyên tố <strong>${p.zodiac.el}</strong> dưới sự chủ quản của <strong>${p.zodiac.ruler}</strong> định hình động lực ý thức cốt lõi. Trong chu kỳ hiện tại, Năm Cá Nhân 2026 là số <strong>${p.py2026}</strong> (đối chiếu Tử Vi tuổi ${p.tuoiMu2026} gặp sao <strong>${p.sao2026}</strong>, hạn <strong>${p.han2026}</strong>) và năm 2027 chuyển sang số <strong>${p.py2027}</strong> — đánh dấu hai nhịp chuyển pha quan trọng giữa nội tỉnh và hành động thực tiễn.
          </p>
        </article>
      `;
    }

    function menhThanViTri(menhIdx, thanIdx) {
      const diff = ((thanIdx - menhIdx) % 12 + 12) % 12;
      const map = {
        0: `Mệnh Thân Đồng Cung (nhất quán ý chí và hành động)`,
        2: `Thân cư Phúc Đức (trọng dòng họ, tinh thần và phúc phần)`,
        4: `Thân cư Quan Lộc (lấy sự nghiệp làm trục sống)`,
        6: `Thân cư Thiên Di (lập nghiệp phương xa, năng động xã hội)`,
        8: `Thân cư Tài Bạch (thực tế, lấy tự chủ tài chính làm thước đo)`,
        10: `Thân cư Phu Thê (gắn bó sâu sắc với bạn đời và đối tác)`
      };
      return map[diff] || `cách Mệnh ${diff} cung`;
    }

    function getSinhKhacText(cucHanh, menhHanh) {
      if (cucHanh === menhHanh) {
        return { title: `Cục Mệnh Tỷ Hòa`, desc: `môi trường sống và bản chất cá nhân đồng điệu, dễ hòa nhập nhưng cần tránh tâm lý an phận thiếu bứt phá.` };
      }
      const sinh = { Kim: `Thủy`, Thủy: `Mộc`, Mộc: `Hỏa`, Hỏa: `Thổ`, Thổ: `Kim` };
      if (sinh[cucHanh] === menhHanh) {
        return { title: `Cục Sinh Mệnh (Thượng cách)`, desc: `hoàn cảnh thời cuộc nâng đỡ, dễ gặp quý nhân và thời cơ thuận lợi để phát triển bản thân.` };
      }
      if (sinh[menhHanh] === cucHanh) {
        return { title: `Mệnh Sinh Cục (Tiết khí)`, desc: `đương số thường phải chủ động cống hiến, bỏ công sức vun đắp cho tập thể trước rồi mới thu hái thành quả.` };
      }
      const khac = { Kim: `Mộc`, Mộc: `Thổ`, Thổ: `Thủy`, Thủy: `Hỏa`, Hỏa: `Kim` };
      if (khac[cucHanh] === menhHanh) {
        return { title: `Cục Khắc Mệnh (Khảo nghiệm)`, desc: `hoàn cảnh tạo nhiều áp lực và kỷ luật khắt khe, buộc đương số phải rèn bản lĩnh vượt nghịch cảnh mới thành đại khí.` };
      }
      return { title: `Mệnh Khắc Cục (Chế ngự)`, desc: `đương số có ý chí cải tạo môi trường mạnh mẽ, tự lực cánh sinh vượt qua rào cản để khẳng định vị thế.` };
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, `&amp;`)
        .replace(/</g, `&lt;`)
        .replace(/>/g, `&gt;`)
        .replace(/"/g, `&quot;`);
    }

    /* =========================================================================
       4. LƯU TRỮ TRẠNG THÁI (notebookAppApi) & XUẤT CSV (UTF-8 BOM)
       ========================================================================= */
    let appState = {
      savedProfiles: [],
      lastInput: {
        name: `Khách trải nghiệm`,
        date: `2000-06-15`,
        gender: `Nam`,
        hour: 4
      }
    };
    let lastComputed = null;

    function showStatus(msg, isErr) {
      const el = document.getElementById(`calc-status`);
      if (!el) return;
      el.textContent = msg;
      el.className = `status-banner visible ${isErr ? `err` : `ok`}`;
    }

    async function persistAppState() {
      try {
        localStorage.setItem(`vttl_huyenhoc_state_v8`, JSON.stringify(appState));
      } catch (e) {
        /* ignore quota */
      }
      try {
        if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === `function`) {
          await window.notebookAppApi.setAppState(appState);
        }
      } catch (e) {
        /* ignore outside host */
      }
    }

    function renderSavedProfiles() {
      const container = document.getElementById(`saved-profiles-list`);
      if (!container) return;
      if (!appState.savedProfiles || appState.savedProfiles.length === 0) {
        container.innerHTML = `<div class="observation-well" style="grid-column:1/-1; color:var(--on-surface-variant); font-size:0.86rem;">Chưa có hồ sơ nào được lưu. Nhấn nút <strong>"Lưu hồ sơ"</strong> phía trên để lưu cấu hình lá số hiện tại.</div>`;
        return;
      }
      container.innerHTML = appState.savedProfiles.map((item, idx) => `
        <div class="saved-item">
          <div class="saved-meta">
            <span class="saved-name">${escapeHtml(item.name)}</span>
            <span class="saved-sub">${item.solarDate} · Giờ ${item.hourName} · ${item.gender} · ${item.namCanChi}</span>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-sm btn-sky" onclick="loadSavedProfile(${idx})">Nạp</button>
            <button type="button" class="btn btn-sm btn-danger" onclick="deleteSavedProfile(${idx})">Xóa</button>
          </div>
        </div>
      `).join(``);
    }

    function runCalculation() {
      const nameEl = document.getElementById(`inp-name`);
      const dateEl = document.getElementById(`inp-date`);
      const genderEl = document.getElementById(`inp-gender`);
      const hourEl = document.getElementById(`inp-hour`);
      if (!nameEl || !dateEl || !genderEl || !hourEl) return;

      const dateVal = dateEl.value;
      if (!dateVal) {
        showStatus(`Lỗi đầu vào: Vui lòng chọn ngày sinh Dương lịch hợp lệ trước khi lập lá số.`, true);
        return;
      }
      const year = Number(dateVal.split(`-`)[0]);
      if (year < 1900 || year > 2100) {
        showStatus(`Phạm vi hỗ trợ: Vui lòng chọn năm sinh từ 1900 đến 2100 để bảo đảm độ chính xác lịch thiên văn.`, true);
        return;
      }

      const nameVal = nameEl.value.trim() || `Đương số`;
      const genderVal = genderEl.value;
      const hourVal = Number(hourEl.value);

      appState.lastInput = { name: nameVal, date: dateVal, gender: genderVal, hour: hourVal };
      lastComputed = computeFullProfile(nameVal, dateVal, genderVal, hourVal);
      renderCalculationResult(lastComputed);
      if (typeof renderTuViBoard === `function`) {
        selectedPalaceChi = lastComputed.menhChiIdx;
        renderTuViBoard();
      }
      showStatus(`Đã lập xong lá số cho ${lastComputed.name} (${lastComputed.lunarStr} · ${lastComputed.cuc.name}).`, false);
      persistAppState();
    }

    function loadSamplePreset() {
      const nameEl = document.getElementById(`inp-name`);
      const dateEl = document.getElementById(`inp-date`);
      const genderEl = document.getElementById(`inp-gender`);
      const hourEl = document.getElementById(`inp-hour`);
      if (nameEl) nameEl.value = `Hồ sơ mẫu`;
      if (dateEl) dateEl.value = `2000-06-15`;
      if (genderEl) genderEl.value = `Nam`;
      if (hourEl) hourEl.value = `4`;
      runCalculation();
      if (nameEl) nameEl.dispatchEvent(new Event(`change`));
    }

    function loadTodayPreset() {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, `0`);
      const d = String(now.getDate()).padStart(2, `0`);
      const hIdx = Math.floor(((now.getHours() + 1) % 24) / 2);

      const nameEl = document.getElementById(`inp-name`);
      const dateEl = document.getElementById(`inp-date`);
      const hourEl = document.getElementById(`inp-hour`);
      if (nameEl) nameEl.value = `Lá số Thời điểm Hiện tại`;
      if (dateEl) dateEl.value = `${y}-${m}-${d}`;
      if (hourEl) hourEl.value = String(hIdx);
      runCalculation();
      if (nameEl) nameEl.dispatchEvent(new Event(`change`));
    }

    function saveCurrentProfile() {
      // Luôn tính lại từ giá trị đang nhập trên form trước khi lưu (tránh lưu nhầm hồ sơ cũ)
      runCalculation();
      if (!lastComputed) return;
      const entry = {
        name: lastComputed.name,
        rawDate: lastComputed.rawDate,
        solarDate: lastComputed.solarDate,
        gender: lastComputed.gender,
        hourIdx: lastComputed.hourIdx,
        hourName: lastComputed.hourName,
        namCanChi: lastComputed.namCanChi
      };
      const existingIdx = appState.savedProfiles.findIndex(
        x => x.name === entry.name && x.rawDate === entry.rawDate && x.hourIdx === entry.hourIdx && x.gender === entry.gender
      );
      if (existingIdx >= 0) {
        appState.savedProfiles[existingIdx] = entry;
      } else {
        appState.savedProfiles.unshift(entry);
      }
      renderSavedProfiles();
      persistAppState();
      showStatus(`Đã lưu hồ sơ "${entry.name}" (${entry.solarDate}, giờ ${entry.hourName}) vào bộ nhớ phiên.`, false);
    }

    function loadSavedProfile(idx) {
      const item = appState.savedProfiles[idx];
      if (!item) return;
      const nameEl = document.getElementById(`inp-name`);
      const dateEl = document.getElementById(`inp-date`);
      const genderEl = document.getElementById(`inp-gender`);
      const hourEl = document.getElementById(`inp-hour`);
      if (nameEl) nameEl.value = item.name;
      if (dateEl) dateEl.value = item.rawDate;
      if (genderEl) genderEl.value = item.gender;
      if (hourEl) hourEl.value = String(item.hourIdx);
      runCalculation();
      if (nameEl) nameEl.dispatchEvent(new Event(`change`));
    }

    function deleteSavedProfile(idx) {
      const removed = appState.savedProfiles.splice(idx, 1);
      renderSavedProfiles();
      persistAppState();
      if (removed.length) {
        showStatus(`Đã xóa hồ sơ "${removed[0].name}".`, false);
      }
    }

    function clearAllProfiles(btn) {
      if (!appState.savedProfiles.length) {
        showStatus(`Danh sách hồ sơ hiện đang trống.`, false);
        return;
      }
      if (btn && btn.dataset.armed !== `true`) {
        btn.dataset.armed = `true`;
        btn.textContent = `Nhấn lần nữa để xác nhận xóa`;
        return;
      }
      if (btn) {
        btn.dataset.armed = `false`;
        btn.textContent = `Xóa toàn bộ hồ sơ`;
      }
      appState.savedProfiles = [];
      renderSavedProfiles();
      persistAppState();
      showStatus(`Đã xóa toàn bộ hồ sơ đã lưu.`, false);
    }

    function exportCurrentCSV() {
      if (!lastComputed) runCalculation();
      if (!lastComputed) return;
      const p = lastComputed;
      const rows = [
        [`Thông số`, `Giá trị`],
        [`Họ và tên`, p.name],
        [`Ngày Dương lịch`, p.solarDate],
        [`Giờ sinh`, `${p.hourName} (${p.gioCanChi})`],
        [`Giới tính`, `${p.gender} (${p.amDuong})`],
        [`Ngày Âm lịch`, p.lunarStr],
        [`Trụ Năm`, p.namCanChi],
        [`Trụ Tháng`, p.thangCanChi],
        [`Trụ Ngày`, p.ngayCanChi],
        [`Trụ Giờ`, p.gioCanChi],
        [`Nạp Âm`, p.napAm],
        [`Ngũ Hành Cục`, p.cuc.name],
        [`Cung Mệnh`, CHI[p.menhChiIdx]],
        [`Cung Thân`, CHI[p.thanChiIdx]],
        [`Chủ Mệnh`, p.chuMenh],
        [`Chủ Thân`, p.chuThan],
        [`Vị trí Tử Vi`, CHI[p.tuViChiIdx]],
        [`Vị trí Thiên Phủ`, CHI[p.thienPhuChiIdx]],
        [`Tứ Hóa`, `Lộc: ${p.tuHoa[0]} | Quyền: ${p.tuHoa[1]} | Khoa: ${p.tuHoa[2]} | Kỵ: ${p.tuHoa[3]}`],
        [`Đường Đời (Pythagoras)`, `${p.lifePath.primary} (${p.lifePath.detail})`],
        [`Biểu đạt tên`, p.destiny],
        [`Năm Cá Nhân 2026 / 2027`, `${p.py2026} / ${p.py2027}`],
        [`Cung Hoàng Đạo`, `${p.zodiac.name} (${p.zodiac.en})`],
        [`Vận niên 2026`, `Tuổi ${p.tuoiMu2026} · Sao ${p.sao2026} · Hạn ${p.han2026}`]
      ];
      const csvBody = rows.map(r => r.map(c => `"${String(c).replace(/"/g, `""`)}"`).join(`,`)).join(`\r\n`);
      const csvWithBom = `\uFEFF` + csvBody;
      const safeFile = `la_so_${stripAccents(p.name).toLowerCase().replace(/[^a-z0-9]+/g, `_`)}.csv`;

      if (window.notebookAppApi && typeof window.notebookAppApi.triggerFileDownload === `function`) {
        window.notebookAppApi.triggerFileDownload({
          content: csvWithBom,
          contentType: `text/csv`,
          encoding: `UTF-8`,
          filename: safeFile
        });
        showStatus(`Đã xuất file ${safeFile} (UTF-8 BOM) thành công.`, false);
      } else {
        const blob = new Blob([csvWithBom], { type: `text/csv;charset=utf-8;` });
        const url = URL.createObjectURL(blob);
        const a = document.createElement(`a`);
        a.href = url;
        a.download = safeFile;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showStatus(`Đã tải xuống ${safeFile} (UTF-8 BOM).`, false);
      }
    }

    /* =========================================================================
       5. PHÂN KHU 2: BÀN TỬ VI 12 CUNG TƯƠNG TÁC (HỒ SƠ MẪU ẨN DANH)
       01/07 Quý Mùi · Giờ Thìn · Âm Nam · Bính Thìn (Thổ Ngũ Cục) · Tử Vi tại Ngọ
       ========================================================================= */

    /* Grid coordinates (row 1..4, col 1..4) cho 12 Địa Chi theo chuẩn bàn Tử Vi truyền thống:
       Tỵ(5): r1 c1 | Ngọ(6): r1 c2 | Mùi(7): r1 c3 | Thân(8): r1 c4
       Thìn(4): r2 c1 |                            | Dậu(9): r2 c4
       Mão(3): r3 c1 |                             | Tuất(10): r3 c4
       Dần(2): r4 c1 | Sửu(1): r4 c2 | Tý(0): r4 c3 | Hợi(11): r4 c4
    */
    const PALACE_POS = [
      { chiIdx: 5,  row: 1, col: 1 }, // Tỵ
      { chiIdx: 6,  row: 1, col: 2 }, // Ngọ
      { chiIdx: 7,  row: 1, col: 3 }, // Mùi
      { chiIdx: 8,  row: 1, col: 4 }, // Thân
      { chiIdx: 4,  row: 2, col: 1 }, // Thìn
      { chiIdx: 9,  row: 2, col: 4 }, // Dậu
      { chiIdx: 3,  row: 3, col: 1 }, // Mão
      { chiIdx: 10, row: 3, col: 4 }, // Tuất
      { chiIdx: 2,  row: 4, col: 1 }, // Dần
      { chiIdx: 1,  row: 4, col: 2 }, // Sửu
      { chiIdx: 0,  row: 4, col: 3 }, // Tý
      { chiIdx: 11, row: 4, col: 4 }  // Hợi
    ];

    const SAMPLE_PALACES = {
      4: {
        chi: `Thìn`, name: `Mệnh`, can: `Bính`, daiVan: `5–14`,
        chinhTinh: `Thất Sát (V)`,
        phuTinh: `Hoa Cái, Thiên Khôi, Long Trì, Quan Đới, Thiên La`,
        tuanTriet: `Không Tuần/Triệt`,
        tamHop: [0, 8], xung: 10,
        essay: [
          `Cung Mệnh an tại Bính Thìn (Thổ Ngũ Cục – Thìn Thiên La) có <strong>Thất Sát</strong> vượng địa tọa thủ, hợp thành bộ <strong>Sát – Phá – Tham</strong> trong tam hợp Thân–Tý–Thìn (Thủy cục). Thất Sát là dũng tinh mang khí chất độc lập, quyết liệt, giàu bản lĩnh khai phá; khi đi cùng <strong>Hoa Cái</strong> tại bản cung (hợp với Hoa Cái tại Điền Trạch Mùi tạo thế <em>Song Hoa Cái</em>) cùng <strong>Thiên Khôi</strong> và <strong>Long Trì</strong>, cái uy của Thất Sát được tiết chế thành chiều sâu học thuật, trực giác sắc bén và phong thái đĩnh đạc khác biệt.`,
          `Cung Mệnh tại Thìn xung chiếu trực diện <strong>Thiên Phủ</strong> ở Tuất (cách <em>Sát Phủ đối chiếu</em>) giúp đương số dù nội tâm thích tự do và suy tư độc lập vẫn có điểm tựa vững chắc về trật tự và giá trị thực tế. Giai đoạn tiền vận 5–14 tuổi thuộc thế Sát tinh rèn luyện tính tự chủ sớm, đặt nền cho hành trình bứt phá mạnh mẽ khi bước vào trung vận.`
        ]
      },
      3: {
        chi: `Mão`, name: `Huynh Đệ`, can: `Ất`, daiVan: `115–124`,
        chinhTinh: `Thái Dương (V) · Thiên Lương (V)`,
        phuTinh: `Đào Hoa, Thiên Hỷ, Quốc Ấn, Mộc Dục`,
        tuanTriet: `Gặp Triệt`,
        tamHop: [7, 11], xung: 9,
        essay: [
          `Cung Huynh Đệ tại Mão có bộ <strong>Nhật Lương</strong> vượng địa (Thái Dương – Thiên Lương) hội Đào Hoa, Thiên Hỷ và Quốc Ấn, đồng thời chịu tác động của <strong>Triệt Lộ Không Vong</strong>. Thái Dương – Thiên Lương tại Mão (Nhật xuất Lôi Môn) là cách cục quang minh chính đại, cho thấy anh chị em hoặc bạn bè thân thiết ngang hàng có học thức cao, trọng danh dự và có tài năng nổi trội.`,
          `Tuy nhiên, sự án ngữ của Triệt tại Mão làm giảm độ gắn bó thường trực về mặt địa lý (anh em dễ mỗi người một phương lập nghiệp tự chủ), nhưng khi cần thiết vẫn giữ sự hỗ trợ có chừng mực và tôn trọng lẫn nhau.`
        ]
      },
      2: {
        chi: `Dần`, name: `Phu Thê`, can: `Giáp`, daiVan: `105–114`,
        chinhTinh: `Vũ Khúc (Đ) · Thiên Tướng (M)`,
        phuTinh: `Văn Xương, Thiên Mã, Cô Thần, Trường Sinh`,
        tuanTriet: `Gặp Triệt`,
        tamHop: [6, 10], xung: 8,
        essay: [
          `Cung Phu Thê đóng tại Dần có cặp sao <strong>Vũ Khúc – Thiên Tướng</strong> miếu đắc, hội cùng <strong>Văn Xương</strong> và <strong>Thiên Mã</strong> nhưng gặp <strong>Triệt</strong> án ngữ. Bộ Vũ Tướng tại Dần chủ về người bạn đời có năng lực quản trị tài chính tốt, tính cách thẳng thắn, đoan chính, trọng chữ tín và có tư duy thực tế bù đắp cho nét bay bổng nội tâm của đương số.`,
          `Do có sự hiện diện của <strong>Triệt</strong> và <strong>Cô Thần</strong>, đường hôn nhân khuyên nên kết hợp muộn (sau 28–30 tuổi) để tình cảm đủ độ chín chắn, tránh va chạm vì tính cách cứng cỏi của cả hai phía (Thất Sát gặp Vũ Tướng).`
        ]
      },
      1: {
        chi: `Sửu`, name: `Tử Tức`, can: `Quý`, daiVan: `95–104`,
        chinhTinh: `Thiên Đồng (H) · Cự Môn (H)`,
        phuTinh: `Hóa Quyền (Cự), Kình Dương, Dưỡng`,
        tuanTriet: `Không`,
        tamHop: [5, 9], xung: 7,
        essay: [
          `Cung Tử Tức tại Sửu có bộ <strong>Thiên Đồng – Cự Môn</strong> tọa thủ và đặc biệt được <strong>Cự Môn Hóa Quyền</strong> theo Thiên Can năm Quý kích hoạt. Bộ Đồng Cự ở Sửu Mùi thường ví như viên ngọc cần mài giũa qua đối thoại và kỷ luật; khi có Hóa Quyền trợ lực, con cái hoặc thế hệ học trò – cộng sự trẻ về sau là những người có khẩu tài sắc bén, cá tính độc lập và ý chí tự khẳng định cao.`,
          `Cần lưu ý sự có mặt của Kình Dương nhắc nhở việc giáo dục lớp trẻ nên dùng lý lẽ ôn hòa thay vì áp đặt mệnh lệnh cứng nhắc.`
        ]
      },
      0: {
        chi: `Tý`, name: `Tài Bạch (Thân)`, can: `Nhâm`, daiVan: `85–94`,
        chinhTinh: `Tham Lang (V)`,
        phuTinh: `Hóa Kỵ (Tham), Lộc Tồn, Bác Sĩ, Nguyệt Đức, Thai`,
        tuanTriet: `Không`,
        tamHop: [4, 8], xung: 6,
        essay: [
          `<strong>Đây là cung Cư Thân (Thân cư Tài Bạch)</strong> — trục trọng tâm từ tuổi 35 trở đi của Hồ Sơ Mẫu. <strong>Tham Lang</strong> vượng địa tại Tý (cách <em>Phiếm Thủy Đào Hoa</em>) lại gặp <strong>Tham Lang Hóa Kỵ</strong> theo Can Quý đồng cung <strong>Lộc Tồn</strong> và Bác Sĩ. Đây là cấu trúc tài chính cực kỳ sâu sắc: Tham Lang chủ về tham vọng, đa tài, giao tế và huyền học; khi Hóa Kỵ đi cùng Lộc Tồn lại chuyển hóa thành sự tập trung cao độ, giữ chặt thành quả và kiếm tiền từ chuyên môn ngách hoặc tư vấn chiều sâu.`,
          `Tuy vậy, Hóa Kỵ tại cung Tài nhắc nhở đương số suốt đời phải minh bạch sổ sách, tránh đầu cơ ngắn hạn theo cảm xúc, lấy chữ tín và tri thức thực chất làm gốc để giữ vững Lộc Tồn.`
        ]
      },
      11: {
        chi: `Hợi`, name: `Tật Ách`, can: `Quý`, daiVan: `75–84`,
        chinhTinh: `Thái Âm (M)`,
        phuTinh: `Thiên Không, Hỏa Tinh, Bạch Hổ, Tuyệt`,
        tuanTriet: `Gặp Tuần`,
        tamHop: [3, 7], xung: 5,
        essay: [
          `Cung Tật Ách tại Hợi có <strong>Thái Âm miếu địa</strong> tạo nên đại cách <em>Nguyệt Lãng Thiên Môn</em> (Trăng sáng cổng Trời), lại có <strong>Tuần</strong> điều tiết bớt sát khí của Hỏa Tinh – Bạch Hổ. Theo Tử Vi Đẩu Số, Thái Âm sáng tại cung Tật là phúc tinh hóa giải tai ách rất mạnh, giúp đương số thường gặp may mắn tìm đúng thầy đúng thuốc khi đau yếu.`,
          `Xét đối chiếu với Bát Tự Quý Thủy nhược và y lý Tạng Phủ (Zang Fu), Hỏa Tinh kết hợp Thiên Không tại cung Thủy Hợi lưu ý cần giữ nhịp sinh hoạt điều độ, bảo vệ thận thủy và tránh thức khuya gây hao âm huyết.`
        ]
      },
      10: {
        chi: `Tuất`, name: `Thiên Di`, can: `Nhâm`, daiVan: `65–74`,
        chinhTinh: `Thiên Phủ (M)`,
        phuTinh: `Hồng Loan, Đà La, Thiên Hình, Mộ`,
        tuanTriet: `Gặp Tuần`,
        tamHop: [2, 6], xung: 4,
        essay: [
          `Cung Thiên Di đóng tại Tuất có <strong>Thiên Phủ miếu địa</strong> tọa thủ đối xung với Thất Sát tại Mệnh, đồng cung <strong>Hồng Loan</strong> và <strong>Tuần</strong>. Ra ngoài xã hội, đương số dễ tạo ấn tượng chững chạc, đáng tin cậy, có duyên gặp gỡ người có thực lực tài chính hoặc môi trường tổ chức quy củ nâng đỡ.`,
          `Sự hiện diện của Đà La và Thiên Hình tại Tuất khuyên khi đi xa hoặc ký kết hợp đồng ở môi trường mới cần đọc kỹ điều khoản, giữ tác phong thận trọng trước các thủ tục pháp lý.`
        ]
      },
      9: {
        chi: `Dậu`, name: `Nô Bộc`, can: `Tân`, daiVan: `55–64`,
        chinhTinh: `Vô Chính Diệu`,
        phuTinh: `Văn Khúc, Địa Không, Quả Tú, Tử`,
        tuanTriet: `Không`,
        tamHop: [1, 5], xung: 3,
        essay: [
          `Cung Nô Bộc tại Dậu là cung <strong>Vô Chính Diệu</strong> mượn bộ sao <strong>Thái Dương – Thiên Lương</strong> từ cung Huynh Đệ (Mão) chiếu sang, hội Văn Khúc, Địa Không và Quả Tú. Mạng lưới giao tiếp tuy có nhiều người giỏi văn chương, học thuật nhưng số lượng bạn tâm giao thực sự không nhiều.`,
          `Cấu trúc Địa Không – Quả Tú khuyên đương số nên chọn lọc bạn bè theo chiều sâu tri thức và giữ ranh giới rành mạch trong chuyện tiền bạc chung.`
        ]
      },
      8: {
        chi: `Thân`, name: `Quan Lộc`, can: `Canh`, daiVan: `45–54`,
        chinhTinh: `Phá Quân (Đ)`,
        phuTinh: `Hóa Lộc (Phá), Tả Phụ, Thiên Việt, Thiên Quan, Bệnh`,
        tuanTriet: `Không`,
        tamHop: [0, 4], xung: 2,
        essay: [
          `Cung Quan Lộc đóng tại Thân có <strong>Phá Quân đắc địa</strong> được kích hoạt <strong>Hóa Lộc</strong> theo Thiên Can năm Quý, lại hội <strong>Tả Phụ</strong> và <strong>Thiên Việt</strong> (cùng Thiên Khôi ở Mệnh tạo thành cách Khôi Việt quý nhân). Phá Quân Hóa Lộc ở Quan Lộc là động lực cải cách, sáng tạo, tiên phong mở đường trong các lĩnh vực công nghệ, dữ liệu, kiến trúc hệ thống hoặc cố vấn chuyển đổi.`,
          `Phú cổ viết khi Phá Quân gặp Hóa Lộc và Tả Phụ sẽ biến tính phá tán thành năng lực tái thiết có tổ chức, càng làm việc trong môi trường đổi mới nhanh càng dễ lập công danh.`
        ]
      },
      7: {
        chi: `Mùi`, name: `Điền Trạch`, can: `Kỷ`, daiVan: `35–44`,
        chinhTinh: `Vô Chính Diệu`,
        phuTinh: `Thái Tuế, Hoa Cái (2), Hữu Bật, Suy`,
        tuanTriet: `Không`,
        tamHop: [3, 11], xung: 1,
        essay: [
          `Cung Điền Trạch tại Mùi trùng với Địa Chi năm sinh <strong>Quý Mùi</strong>, nơi <strong>Thái Tuế</strong> bản mệnh ngự trị cùng <strong>Hữu Bật</strong> và <strong>Hoa Cái</strong> (tạo thế <em>Song Hoa Cái</em> với Mệnh Thìn). Cung Điền mượn bộ <strong>Đồng Cự Hóa Quyền</strong> từ Sửu chiếu sang, cho thấy không gian sống gắn liền với sách vở, nghiên cứu, sự trang nghiêm và tính riêng tư cao.`,
          `Đại vận 35–44 tuổi đi qua cung Điền Trạch (Kỷ Mùi) là giai đoạn trọng tâm để xây dựng cơ ngơi ổn định và tích lũy bất động sản dài hạn.`
        ]
      },
      6: {
        chi: `Ngọ`, name: `Phúc Đức`, can: `Mậu`, daiVan: `25–34`,
        chinhTinh: `Tử Vi (M)`,
        phuTinh: `Tang Môn, Thiên Mã (lưu), Đế Vượng`,
        tuanTriet: `Không`,
        tamHop: [2, 10], xung: 0,
        essay: [
          `Cung Phúc Đức tại Ngọ sở hữu Đế tinh <strong>Tử Vi miếu địa</strong> (cách cục tôn quý bậc nhất trong Tử Vi Đẩu Số) hội Tam hợp Vũ Tướng (Dần) – Thiên Phủ (Tuất) tạo thành thế <strong>Tử Phủ Vũ Tướng</strong> rực rỡ chiếu về Phúc và Thân! Điều này chứng tỏ nền tảng phúc phần dòng họ, tâm linh và sức nâng đỡ vô hình của đương số cực kỳ vững vàng.`,
          `Đây chính là <strong>Đại vận 25–34 tuổi</strong> sắp tới (khởi đầu ngay từ năm 2027 Đinh Mùi). Dù có Tang Môn khiến nội tâm đôi lúc hay lo xa, nhưng chính uy lực Tử Vi cư Ngọ sẽ giúp Hồ Sơ Mẫu quy tụ được nhân lực và từng bước định hình vị thế trưởng thành.`
        ]
      },
      5: {
        chi: `Tỵ`, name: `Phụ Mẫu`, can: `Đinh`, daiVan: `15–24`,
        chinhTinh: `Thiên Cơ (B)`,
        phuTinh: `Địa Kiếp, Linh Tinh, Lâm Quan`,
        tuanTriet: `Không`,
        tamHop: [1, 9], xung: 11,
        essay: [
          `Cung Phụ Mẫu đóng tại Tỵ có <strong>Thiên Cơ</strong> (trí tuệ, sự khéo léo, tính toán) đi cùng Địa Kiếp và Linh Tinh. Cha mẹ là những người suy nghĩ nhanh nhạy, nhiều toan tính lo toan cho gia đình nhưng cuộc sống trải qua không ít biến động và áp lực.`,
          `Đây là <strong>Đại vận 15–24 tuổi</strong> (kết thúc vào năm 2026 Bính Ngọ 24 tuổi mụ): giai đoạn học tập, thử nghiệm nhiều hướng đi trí tuệ (Thiên Cơ) xen lẫn những va vấp bất ngờ (Linh Kiếp) giúp tôi luyện bản lĩnh Thất Sát tại Mệnh.`
        ]
      }
    };

    let selectedPalaceChi = 4; // Mặc định chọn Cung Mệnh (Thìn)
    let luuNienYear = new Date().getFullYear();
    if (luuNienYear < 2020 || luuNienYear > 2035) luuNienYear = 2026;
    let showLuuNien = true;

    const LN_SHORT_NAMES_12 = [
      `LN.MỆNH`, `LN.PHỤ`, `LN.PHÚC`, `LN.ĐIỀN`, `LN.QUAN`, `LN.NÔ`,
      `LN.DI`, `LN.TẬT`, `LN.TÀI`, `LN.TỬ`, `LN.PHỐI`, `LN.HUYNH`
    ];

    function setLuuNienYear(y) {
      const n = Number(y);
      if (n >= 1900 && n <= 2100) {
        luuNienYear = n;
        renderTuViBoard();
      }
    }

    function toggleLuuNienDisplay(flag) {
      showLuuNien = Boolean(flag);
      renderTuViBoard();
    }

    function computeLuuNienByChi(viewYear, starsByChi, catByChi) {
      const mod12 = n => ((n % 12) + 12) % 12;
      const lnCan = ((viewYear - 4) % 10 + 10) % 10;
      const lnChi = ((viewYear - 4) % 12 + 12) % 12;
      const lnByChi = Array.from({ length: 12 }, () => []);

      // 1. 9 Sao Lưu cốt lõi (chuẩn cổ học Tử Vi Việt Nam)
      lnByChi[lnChi].push(`L.Thái Tuế`);
      lnByChi[mod12(lnChi + 2)].push(`L.Tang Môn`);
      lnByChi[mod12(lnChi + 8)].push(`L.Bạch Hổ`);
      lnByChi[mod12(6 - lnChi)].push(`L.Thiên Khốc`);
      lnByChi[mod12(6 + lnChi)].push(`L.Thiên Hư`);

      const LOC_TON_BY_CAN = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
      const lnLoc = LOC_TON_BY_CAN[lnCan];
      lnByChi[lnLoc].push(`L.Lộc Tồn`);
      lnByChi[mod12(lnLoc + 1)].push(`L.Kình Dương`);
      lnByChi[mod12(lnLoc - 1)].push(`L.Đà La`);

      const MA_BY_CHI = { 8:2, 0:2, 4:2, 2:8, 6:8, 10:8, 5:11, 9:11, 1:11, 11:5, 3:5, 7:5 };
      lnByChi[MA_BY_CHI[lnChi]].push(`L.Thiên Mã`);

      // 2. Sao Lưu mở rộng (Khôi Việt, Đào Hồng Hỷ, Kiếp Sát)
      const KHOI_BY_CAN = [1, 0, 11, 11, 1, 0, 1, 6, 3, 3];
      const VIET_BY_CAN = [7, 8, 9, 9, 7, 8, 7, 2, 5, 5];
      lnByChi[KHOI_BY_CAN[lnCan]].push(`L.Thiên Khôi`);
      lnByChi[VIET_BY_CAN[lnCan]].push(`L.Thiên Việt`);

      const DAO_BY_CHI = { 8:9, 0:9, 4:9, 2:3, 6:3, 10:3, 5:6, 9:6, 1:6, 11:0, 3:0, 7:0 };
      lnByChi[DAO_BY_CHI[lnChi]].push(`L.Đào Hoa`);
      const lnHong = mod12(3 - lnChi);
      lnByChi[lnHong].push(`L.Hồng Loan`);
      lnByChi[mod12(lnHong + 6)].push(`L.Thiên Hỷ`);

      const KIEP_SAT_BY_CHI = { 8:5, 0:5, 4:5, 2:11, 6:11, 10:11, 5:2, 9:2, 1:2, 11:8, 3:8, 7:8 };
      lnByChi[KIEP_SAT_BY_CHI[lnChi]].push(`L.Kiếp Sát`);

      // 3. Lưu Tứ Hóa theo Thiên Can năm xem
      const lnTuHoa = TU_HOA_TABLE[lnCan];
      if (Array.isArray(lnTuHoa)) {
        const labels = [`L.Hóa Lộc`, `L.Hóa Quyền`, `L.Hóa Khoa`, `L.Hóa Kỵ`];
        for (let c = 0; c < 12; c++) {
          const allHere = [...(starsByChi[c] || []), ...(catByChi[c] || [])];
          for (let k = 0; k < 4; k++) {
            if (allHere.includes(lnTuHoa[k])) {
              lnByChi[c].push(labels[k]);
            }
          }
        }
      }

      return { lnCan, lnChi, lnByChi, lnTuHoa };
    }

    const PALACE_NAMES_12 = [
      `Mệnh`, `Phụ Mẫu`, `Phúc Đức`, `Điền Trạch`, `Quan Lộc`, `Nô Bộc`,
      `Thiên Di`, `Tật Ách`, `Tài Bạch`, `Tử Tức`, `Phu Thê`, `Huynh Đệ`
    ];
    const PALACE_MEANINGS = {
      "Mệnh": `Trụ cột tính cách bẩm sinh, cốt cách nội tâm và xu hướng lựa chọn cuộc đời.`,
      "Phụ Mẫu": `Mối tương quan với cha mẹ, trưởng bối, cấp trên và nền nếp giáo dục gia đình.`,
      "Phúc Đức": `Căn cơ tinh thần, phúc phần dòng họ, khả năng tự chữa lành và quý nhân âm thầm nâng đỡ.`,
      "Điền Trạch": `Không gian sống, nhà cửa, bất động sản và cảm giác an cư vững chãi.`,
      "Quan Lộc": `Định hướng sự nghiệp, năng lực chuyên môn, phong cách làm việc và vị thế xã hội.`,
      "Nô Bộc": `Bạn bè, đồng nghiệp, cộng sự và mạng lưới tương tác ngang hàng.`,
      "Thiên Di": `Năng lượng khi bước ra xã hội, xuất hành, giao tiếp bên ngoài và cơ hội phương xa.`,
      "Tật Ách": `Thể chất, trạng thái tinh thần, thói quen dưỡng sinh và khả năng hóa giải áp lực.`,
      "Tài Bạch": `Tư duy quản trị tài chính, nguồn thu nhập và cách tích lũy giá trị bền vững.`,
      "Tử Tức": `Con cái, hậu duệ, học trò hoặc các dự án sáng tạo tinh thần bạn nuôi dưỡng.`,
      "Phu Thê": `Tình cảm, hôn nhân, sự đồng điệu trong mối quan hệ gắn kết và đối tác dài hạn.`,
      "Huynh Đệ": `Anh chị em, bạn tri kỷ gần gũi và sự tương trợ trong những chặng đường quan trọng.`
    };

    const THAI_TUE_RING_12 = [`Thái Tuế`, `Thiếu Dương`, `Tang Môn`, `Thiếu Âm`, `Quan Phù`, `Tử Phù`, `Tuế Phá`, `Long Đức`, `Bạch Hổ`, `Phúc Đức`, `Điếu Khách`, `Trực Phù`];
    const LOC_TON_RING_12 = [`Bác Sĩ`, `Lực Sĩ`, `Thanh Long`, `Tiểu Hao`, `Tướng Quân`, `Tấu Thư`, `Phi Liêm`, `Hỷ Thần`, `Bệnh Phù`, `Đại Hao`, `Phục Binh`, `Quan Phủ`];
    const TRUONG_SINH_12 = [`Tràng Sinh`, `Mộc Dục`, `Quan Đới`, `Lâm Quan`, `Đế Vượng`, `Suy`, `Bệnh`, `Tử`, `Mộ`, `Tuyệt`, `Thai`, `Dưỡng`];
    const TRUONG_SINH_START_BY_CUC = { 2: 8, 3: 11, 4: 5, 5: 8, 6: 2 }; // Thủy/Thổ->Thân(8), Mộc->Hợi(11), Kim->Tỵ(5), Hỏa->Dần(2)

    function buildActivePalaces() {
      if (!lastComputed) return SAMPLE_PALACES;
      const p = lastComputed;
      const yearCan = p.canNamIdx;
      const yearChi = p.chiNamIdx;
      const hourChiIdx = p.hourIdx;
      const lunar = p.lunar;
      const isThuan = (p.amDuong === `Dương Nam` || p.amDuong === `Âm Nữ`);

      const starsByChi = Array.from({ length: 12 }, () => []);
      const catByChi = Array.from({ length: 12 }, () => []);
      const hungByChi = Array.from({ length: 12 }, () => []);
      const otherByChi = Array.from({ length: 12 }, () => []);
      const tsByChi = Array.from({ length: 12 }, () => ``);
      const tuanByChi = Array.from({ length: 12 }, () => false);
      const trietByChi = Array.from({ length: 12 }, () => false);

      const mod12 = n => ((n % 12) + 12) % 12;
      const putMain = (idx, s) => starsByChi[mod12(idx)].push(s);
      const putCat = (idx, s) => catByChi[mod12(idx)].push(s);
      const putHung = (idx, s) => hungByChi[mod12(idx)].push(s);
      const putOther = (idx, s) => otherByChi[mod12(idx)].push(s);

      // 1. 14 Chính Tinh
      const tv = p.tuViChiIdx;
      const tp = p.thienPhuChiIdx;
      putMain(tv, `Tử Vi`); putMain(tv - 1, `Thiên Cơ`); putMain(tv - 3, `Thái Dương`);
      putMain(tv - 4, `Vũ Khúc`); putMain(tv - 5, `Thiên Đồng`); putMain(tv - 8, `Liêm Trinh`);
      putMain(tp, `Thiên Phủ`); putMain(tp + 1, `Thái Âm`); putMain(tp + 2, `Tham Lang`);
      putMain(tp + 3, `Cự Môn`); putMain(tp + 4, `Thiên Tướng`); putMain(tp + 5, `Thiên Lương`);
      putMain(tp + 6, `Thất Sát`); putMain(tp + 10, `Phá Quân`);

      // 2. Vòng Thái Tuế (12 sao)
      THAI_TUE_RING_12.forEach((star, i) => {
        const idx = mod12(yearChi + i);
        if ([`Bạch Hổ`, `Tang Môn`, `Quan Phù`, `Điếu Khách`].includes(star)) putHung(idx, star);
        else putOther(idx, star);
      });

      // 3. Lộc Tồn, Kình Dương, Đà La & Vòng Bác Sĩ (12 sao)
      const LOC_TON_MAP = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
      const locTonChi = LOC_TON_MAP[yearCan];
      putCat(locTonChi, `Lộc Tồn`);
      putHung(locTonChi + 1, `Kình Dương`);
      putHung(locTonChi - 1, `Đà La`);
      LOC_TON_RING_12.forEach((star, i) => {
        const idx = isThuan ? mod12(locTonChi + i) : mod12(locTonChi - i);
        if ([`Thanh Long`, `Hỷ Thần`].includes(star)) putCat(idx, star);
        else if ([`Tiểu Hao`, `Đại Hao`, `Bệnh Phù`, `Phục Binh`].includes(star)) putHung(idx, star);
        else putOther(idx, star);
      });

      // 4. Vòng Tràng Sinh (12 cung)
      const tsStart = TRUONG_SINH_START_BY_CUC[p.cuc.num] ?? 8;
      TRUONG_SINH_12.forEach((stage, i) => {
        const idx = isThuan ? mod12(tsStart + i) : mod12(tsStart - i);
        tsByChi[idx] = stage;
      });

      // 5. Lục Cát: Tả Phù, Hữu Bật, Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt
      const taPhuChi = mod12(4 + lunar.lunarMonth - 1);
      const huuBatChi = mod12(10 - (lunar.lunarMonth - 1));
      const vanXuongChi = mod12(10 - hourChiIdx);
      const vanKhucChi = mod12(4 + hourChiIdx);
      putCat(taPhuChi, `Tả Phù`); putCat(huuBatChi, `Hữu Bật`);
      putCat(vanXuongChi, `Văn Xương`); putCat(vanKhucChi, `Văn Khúc`);
      const KHOI_MAP = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
      const VIET_MAP = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
      putCat(KHOI_MAP[yearCan], `Thiên Khôi`);
      putCat(VIET_MAP[yearCan], `Thiên Việt`);

      // 6. Lục Sát còn lại: Địa Không, Địa Kiếp, Hỏa Tinh, Linh Tinh
      putHung(11 + hourChiIdx, `Địa Kiếp`);
      putHung(11 - hourChiIdx, `Địa Không`);
      let hoaBase = 2, linhBase = 10;
      if ([2, 6, 10].includes(yearChi)) { hoaBase = 1; linhBase = 3; }
      else if ([8, 0, 4].includes(yearChi)) { hoaBase = 2; linhBase = 10; }
      else if ([5, 9, 1].includes(yearChi)) { hoaBase = 3; linhBase = 10; }
      else { hoaBase = 9; linhBase = 10; }
      putHung(isThuan ? hoaBase + hourChiIdx : hoaBase - hourChiIdx, `Hỏa Tinh`);
      putHung(isThuan ? linhBase - hourChiIdx : linhBase + hourChiIdx, `Linh Tinh`);

      // 7. Thiên Mã, Đào Hoa, Hồng Loan, Thiên Hỷ, Kiếp Sát, Hoa Cái, Thiên Đức, Nguyệt Đức, Thiên Hình, Thiên Riêu, Tam Thai, Bát Tọa, Ân Quang, Thiên Quý
      const MA_MAP = { 2:8, 6:8, 10:8, 8:2, 0:2, 4:2, 5:11, 9:11, 1:11, 11:5, 3:5, 7:5 };
      const DAO_MAP = { 2:3, 6:3, 10:3, 8:9, 0:9, 4:9, 5:6, 9:6, 1:6, 11:0, 3:0, 7:0 };
      const KIEP_MAP = { 5:2, 9:2, 1:2, 11:8, 3:8, 7:8, 2:11, 6:11, 10:11, 8:5, 0:5, 4:5 };
      const HC_MAP = { 5:1, 9:1, 1:1, 11:7, 3:7, 7:7, 2:10, 6:10, 10:10, 8:4, 0:4, 4:4 };
      putCat(MA_MAP[yearChi], `Thiên Mã`);
      putOther(DAO_MAP[yearChi], `Đào Hoa`);
      const hongLoanChi = mod12(3 - yearChi);
      putCat(hongLoanChi, `Hồng Loan`);
      putCat(hongLoanChi + 6, `Thiên Hỷ`);
      putHung(KIEP_MAP[yearChi], `Kiếp Sát`);
      putOther(HC_MAP[yearChi], `Hoa Cái`);
      putCat(9 + yearChi, `Thiên Đức`);
      putCat(5 + yearChi, `Nguyệt Đức`);
      putHung(yearChi + 1, `Thiên Không`);
      putHung(9 + lunar.lunarMonth - 1, `Thiên Hình`);
      putOther(1 + lunar.lunarMonth - 1, `Thiên Riêu`);
      putCat(taPhuChi + lunar.lunarDay - 1, `Tam Thai`);
      putCat(huuBatChi - (lunar.lunarDay - 1), `Bát Tọa`);
      putCat(vanXuongChi + lunar.lunarDay - 2, `Ân Quang`);
      putCat(vanKhucChi - lunar.lunarDay + 2, `Thiên Quý`);

      // 8. Tuần Không & Triệt Lộ
      const giapStart = mod12(yearChi - yearCan);
      tuanByChi[mod12(giapStart + 10)] = true;
      tuanByChi[mod12(giapStart + 11)] = true;
      const TRIET_MAP = { 0:[8,9], 5:[8,9], 1:[6,7], 6:[6,7], 2:[4,5], 7:[4,5], 3:[2,3], 8:[2,3], 4:[0,1], 9:[0,1] };
      (TRIET_MAP[yearCan] || []).forEach(c => { trietByChi[c] = true; });

      const danCan = ((yearCan % 5) * 2 + 2) % 10;
      const lnData = computeLuuNienByChi(luuNienYear, starsByChi, catByChi);
      const out = {};

      for (let chiIdx = 0; chiIdx < 12; chiIdx++) {
        const rel = mod12(chiIdx - p.menhChiIdx);
        const baseName = PALACE_NAMES_12[rel];
        const isThan = chiIdx === p.thanChiIdx;
        const fullName = isThan ? `${baseName} (THÂN)` : baseName;
        const canIdx = (danCan + mod12(chiIdx - 2)) % 10;
        const stars = starsByChi[chiIdx];
        const chinhTinh = stars.length ? stars.join(` · `) : `Vô Chính Diệu`;

        const hoaTags = [];
        if (Array.isArray(p.tuHoa)) {
          if (stars.includes(p.tuHoa[0])) hoaTags.push(`Hóa Lộc`);
          if (stars.includes(p.tuHoa[1])) hoaTags.push(`Hóa Quyền`);
          if (stars.includes(p.tuHoa[2])) hoaTags.push(`Hóa Khoa`);
          if (stars.includes(p.tuHoa[3])) hoaTags.push(`Hóa Kỵ`);
        }

        const catList = catByChi[chiIdx];
        const hungList = hungByChi[chiIdx];
        const otherList = otherByChi[chiIdx];
        const lnStars = lnData.lnByChi[chiIdx] || [];
        const lnPalaceLabel = LN_SHORT_NAMES_12[mod12(chiIdx - lnData.lnChi)];
        const ttList = [];
        if (tuanByChi[chiIdx]) ttList.push(`Tuần`);
        if (trietByChi[chiIdx]) ttList.push(`Triệt`);
        const tuanTriet = ttList.length ? ttList.join(` · `) : `Không`;

        const previewSubs = [
          ...hoaTags.map(h => `<span style="color:#f6e0b5;font-weight:600;">${h}</span>`),
          ...(showLuuNien ? lnStars.map(s => `<span style="color:#38bdf8;font-weight:600;">${s}</span>`) : []),
          ...catList.slice(0, 3).map(s => `<span style="color:#6ee7b7;">${s}</span>`),
          ...hungList.slice(0, 2).map(s => `<span style="color:#fda4af;">${s}</span>`)
        ].join(` · `);

        const dvStep = isThuan ? rel : mod12(12 - rel);
        const dvStart = p.cuc.num + dvStep * 10;
        const tamHop = [(chiIdx + 4) % 12, (chiIdx + 8) % 12];
        const xung = (chiIdx + 6) % 12;

        out[chiIdx] = {
          chi: CHI[chiIdx],
          can: CAN[canIdx],
          name: fullName,
          chinhTinh: chinhTinh,
          phuTinh: previewSubs || otherList.slice(0, 2).join(` · `) || `Bình hòa`,
          catFull: catList.length ? catList.join(`, `) : `—`,
          hungFull: hungList.length ? hungList.join(`, `) : `—`,
          otherFull: otherList.length ? otherList.join(`, `) : `—`,
          lnStarsFull: lnStars.length ? lnStars.join(`, `) : `—`,
          lnPalaceLabel: lnPalaceLabel,
          lnYearText: `${luuNienYear} (${CAN[lnData.lnCan]} ${CHI[lnData.lnChi]})`,
          truongSinh: tsByChi[chiIdx],
          daiVan: `${dvStart}–${dvStart + 9}`,
          tuanTriet: tuanTriet,
          tamHop: tamHop,
          xung: xung,
          essay: [
            `<strong>Cung ${fullName}</strong> tại địa bàn <strong>${CAN[canIdx]} ${CHI[chiIdx]}</strong> (Vòng Tràng Sinh: <strong>${tsByChi[chiIdx]}</strong> · Cung Lưu Niên ${luuNienYear}: <strong>${lnPalaceLabel}</strong>): ${PALACE_MEANINGS[baseName] || ``}`,
            stars.length
              ? `Chính tinh tọa thủ: <strong>${chinhTinh}</strong>${hoaTags.length ? ` • Kích hoạt <strong>${hoaTags.join(` · `)}</strong>` : ``}. Đại vận qua cung này rơi vào giai đoạn <strong>${dvStart}–${dvStart + 9} tuổi</strong>.`
              : `Cung thuộc thế <strong>Vô Chính Diệu</strong> — mượn lực chính tinh xung chiếu từ cung <strong>${CHI[xung]}</strong> và hai cung tam hợp để luận toàn diện.`,
            `<strong>Sao Lưu Niên ${luuNienYear} (${CAN[lnData.lnCan]} ${CHI[lnData.lnChi]}):</strong> <span style="color:#38bdf8;">${lnStars.length ? lnStars.join(`, `) : `Không có sao Lưu trọng yếu tại cung này`}</span>.`,
            `<strong>Cát tinh hội tụ:</strong> ${catList.length ? catList.join(`, `) : `Chưa có cát tinh lớn`}. <br><strong>Sát / Bại tinh cần lưu ý:</strong> ${hungList.length ? hungList.join(`, `) : `Bình hòa, ít sát tinh`}. <br><strong>Vòng Thái Tuế &amp; Trung tinh:</strong> ${otherList.length ? otherList.join(`, `) : `—`}.`
          ]
        };
      }
      return out;
    }

    function renderTuViBoard() {
      const board = document.getElementById(`tuvi-board`);
      if (!board) return;

      const activePalaces = buildActivePalaces();
      const selectedData = activePalaces[selectedPalaceChi] || activePalaces[0];
      const highlightSet = new Set(selectedData ? [...selectedData.tamHop, selectedData.xung] : []);

      // Cập nhật tiêu đề phân khu 02 theo đúng tên đương số
      const h2 = document.getElementById(`h-sample`);
      if (h2 && lastComputed) {
        h2.textContent = `Bàn Tử Vi 12 Cung: ${lastComputed.name} (${lastComputed.solarDate} · Giờ ${lastComputed.hourName})`;
      }

      let html = ``;
      for (let i = 0; i < PALACE_POS.length; i++) {
        const pos = PALACE_POS[i];
        const p = activePalaces[pos.chiIdx];
        const isSel = pos.chiIdx === selectedPalaceChi;
        const isRel = highlightSet.has(pos.chiIdx);
        const cls = `palace-cell${isSel ? ` active` : ``}${!isSel && isRel ? ` related-tamhop` : ``}`;
        html += `
          <button type="button" class="${cls}" style="grid-row:${pos.row}; grid-column:${pos.col};" onclick="selectPalace(${pos.chiIdx})" aria-pressed="${isSel}">
            <div class="palace-top">
              <span class="palace-name">${p.name}</span>
              <span class="palace-chi">${p.can} ${p.chi}</span>
            </div>
            <div class="palace-main-stars">${p.chinhTinh}</div>
            <div class="palace-sub-stars">${p.phuTinh}</div>
            <div class="palace-footer">
              <span>ĐV ${p.daiVan}${p.truongSinh ? ` · ${p.truongSinh}` : ``}</span>
              <span style="color:#38bdf8;">${showLuuNien && p.lnPalaceLabel ? p.lnPalaceLabel : ``}${p.tuanTriet === `Không` ? `` : ` · <strong style="color:#f6e0b5;">${p.tuanTriet}</strong>`}</span>
            </div>
          </button>
        `;
      }

      const lc = lastComputed;
      html += `
        <div class="tuvi-center">
          <span class="coord-label">Thiên Bàn · Lá Số Của Bạn</span>
          <h3>${lc ? escapeHtml(lc.name) : `Hồ Sơ Mẫu`}</h3>
          <div class="tuvi-center-meta">
            <div>Dương lịch: <strong>${lc ? lc.solarDate : `—`}</strong> · Giờ <strong>${lc ? lc.gioCanChi : `—`}</strong></div>
            <div>Âm lịch: <strong>${lc ? lc.lunarStr : `—`}</strong> · <strong>${lc ? lc.amDuong : `—`}</strong></div>
            <div>Bản Mệnh: <strong>${lc ? lc.napAm : `—`}</strong> · Cục: <strong>${lc ? lc.cuc.name : `—`}</strong></div>
            <div>Chủ Mệnh: <strong>${lc ? lc.chuMenh : `—`}</strong> · Chủ Thân: <strong>${lc ? lc.chuThan : `—`}</strong></div>
            <div>Tứ Hóa: <strong>${(lc && Array.isArray(lc.tuHoa)) ? `${lc.tuHoa[0]} (Lộc) · ${lc.tuHoa[1]} (Quyền) · ${lc.tuHoa[2]} (Khoa) · ${lc.tuHoa[3]} (Kỵ)` : `—`}</strong></div>
            <div>Mệnh tại <strong>${lc ? CHI[lc.menhChiIdx] : `—`}</strong> · Thân tại <strong>${lc ? CHI[lc.thanChiIdx] : `—`}</strong></div>
          </div>
        </div>
      `;

      board.innerHTML = html;
      renderPalaceDetail();
    }

    function selectPalace(chiIdx) {
      selectedPalaceChi = chiIdx;
      renderTuViBoard();
      if (window.innerWidth <= 720) {
        const detailPane = document.getElementById(`palace-detail`);
        if (detailPane) detailPane.scrollIntoView({ behavior: `smooth`, block: `nearest` });
      }
    }

    function renderPalaceDetail() {
      const pane = document.getElementById(`palace-detail`);
      if (!pane) return;
      const activePalaces = buildActivePalaces();
      const p = activePalaces[selectedPalaceChi];
      if (!p) return;
      const tamHopNames = p.tamHop.map(idx => `${activePalaces[idx].name} (${CHI[idx]})`).join(` – `);
      const xungName = `${activePalaces[p.xung].name} (${CHI[p.xung]})`;

      pane.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:start; gap:var(--space-sm); flex-wrap:wrap;">
          <div>
            <span class="coord-label">Chi tiết Cung · Địa bàn ${p.can} ${p.chi}</span>
            <h3>Cung ${p.name}</h3>
          </div>
          <span class="badge badge-brass">Đại vận ${p.daiVan} tuổi</span>
        </div>
        <div class="observation-well" style="display:grid; gap:6px; font-size:0.86rem;">
          <div><strong>Chính tinh:</strong> <span style="color:var(--primary);">${p.chinhTinh}</span></div>
          ${p.lnStarsFull ? `<div><strong>Sao Lưu Niên ${p.lnYearText || luuNienYear} (${p.lnPalaceLabel || ``}):</strong> <span style="color:#38bdf8;font-weight:600;">${p.lnStarsFull}</span></div>` : ``}
          ${p.truongSinh ? `<div><strong>Vòng Tràng Sinh:</strong> <span style="color:var(--tertiary);">${p.truongSinh}</span></div>` : ``}
          ${p.catFull ? `<div><strong>Cát tinh:</strong> <span style="color:#6ee7b7;">${p.catFull}</span></div>` : `<div><strong>Phụ tinh tiêu biểu:</strong> ${p.phuTinh}</div>`}
          ${p.hungFull ? `<div><strong>Sát / Bại tinh:</strong> <span style="color:#fda4af;">${p.hungFull}</span></div>` : ``}
          ${p.otherFull ? `<div><strong>Vòng Thái Tuế &amp; Trung tinh:</strong> ${p.otherFull}</div>` : ``}
          <div><strong>Tuần / Triệt:</strong> ${p.tuanTriet}</div>
          <div><strong>Tam hợp chiếu:</strong> <span style="color:var(--tertiary);">${tamHopNames}</span></div>
          <div><strong>Xung chiếu trực diện:</strong> <span style="color:var(--tertiary);">${xungName}</span></div>
        </div>
        <div class="palace-detail-body">
          ${p.essay.map(para => `<p>${para}</p>`).join(``)}
        </div>
      `;
    }

    function initWuXingChart() {
      const canvas = document.getElementById(`wuxingChart`);
      if (!canvas || typeof Chart === `undefined`) return;
      const ctx = canvas.getContext(`2d`);
      if (!ctx) return;

      const styles = getComputedStyle(document.documentElement);
      const c1 = styles.getPropertyValue(`--data-1`).trim() || `#dfaa5b`;
      const c2 = styles.getPropertyValue(`--data-2`).trim() || `#7cc4e8`;
      const c3 = styles.getPropertyValue(`--data-3`).trim() || `#52d19c`;
      const c4 = styles.getPropertyValue(`--data-4`).trim() || `#e07a5f`;
      const c5 = styles.getPropertyValue(`--data-5`).trim() || `#b894e6`;
      const cTick = styles.getPropertyValue(`--on-surface-variant`).trim() || `#9ba8bf`;
      const cGrid = styles.getPropertyValue(`--outline-variant`).trim() || `#21304d`;

      new Chart(ctx, {
        type: `bar`,
        data: {
          labels: [
            [`Thổ`, `(Mùi·Thìn·Kỷ)`],
            [`Thủy`, `(2 Quý)`],
            [`Mộc`, `(Mão)`],
            [`Hỏa`, `(Bính·Đinh ẩn)`],
            [`Kim`, `(Canh·Tân ẩn)`]
          ],
          datasets: [{
            label: `Tỷ trọng Khí Ngũ Hành trong Tứ Trụ (%)`,
            data: [38, 22, 16, 14, 10],
            backgroundColor: [c1, c2, c3, c4, c5],
            borderColor: [c1, c2, c3, c4, c5],
            borderWidth: 1,
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return `${context.parsed.y}% tổng lực lượng Bát Tự`;
                }
              }
            }
          },
          scales: {
            x: {
              ticks: { color: cTick, font: { family: `JetBrains Mono`, size: 11 } },
              grid: { color: cGrid }
            },
            y: {
              beginAtZero: true,
              max: 50,
              ticks: {
                color: cTick,
                font: { family: `JetBrains Mono`, size: 11 },
                callback: function(v) { return v + `%`; }
              },
              grid: { color: cGrid }
            }
          }
        }
      });
    }

    /* =========================================================================
       6. PHÂN KHU 3: BÁCH KHOA TOÀN THƯ HUYỀN HỌC ĐA MÔN (24 MỤC / 10 CHUYÊN MỤC)
       ========================================================================= */
    const ENCY_CATEGORIES = [
      `Tất cả`,
      `Ngũ Thuật & Kinh Dịch`,
      `Tử Vi Đẩu Số`,
      `Hermetic/Qabalah/Runes`,
      `Bát Tự`,
      `Thần Số Học`,
      `Tam Thức`,
      `Đạo Giáo & Mật Tông`,
      `Chiêm Tinh Học`,
      `Tarot & Clow/Lenormand`,
      `Dược Thảo & Y Học`
    ];

    const ENCY_ENTRIES = [
      {
        id: 1,
        cat: `Ngũ Thuật & Kinh Dịch`,
        title: `1. Hệ thống Ngũ Thuật Đông phương (Sơn – Y – Mệnh – Bốc – Tướng)`,
        badge: `Nền tảng Phân loại`,
        body: `Trong truyền thống học thuật Á Đông, toàn bộ tri thức huyền học và dưỡng sinh được quy hoạch vào năm nhánh gọi là Ngũ Thuật: Sơn (tu luyện nội đan, khí công, thiền định), Y (chẩn trị tạng phủ, châm cứu, dược thảo), Mệnh (Tử Vi, Bát Tự dùng thời gian sinh để dự trắc quỹ đạo đời người), Bốc (Kinh Dịch, Lục Hào, Kỳ Môn, Đại Lục Nhâm dùng thời khắc phát sinh nghi vấn để giải đáp sự việc cụ thể) và Tướng (nhân tướng, thủ tướng, phong thủy địa lý).`,
        mechanism: `Mệnh luận tính bất biến của tiên thiên (thời điểm chào đời), Bốc luận tính biến dịch tại thời điểm hiện hữu, còn Sơn và Y đóng vai trò chuyển hóa nội khí để cải thiện chất lượng vận trình.`,
        example: `Cùng gặp hạn tài chính trong Mệnh (Tử Vi), người biết dùng Bốc (gieo quẻ Kinh Dịch) xác định thời điểm cắt lỗ, đồng thời dùng Y và Sơn giữ tâm thần ổn định sẽ giảm thiểu tổn thất thực tế.`,
        source: `Hệ thống Ngũ Thuật cổ điển & Kinh Dịch Tường Giải`
      },
      {
        id: 2,
        cat: `Ngũ Thuật & Kinh Dịch`,
        title: `2. Nguyên lý Toán Nhị Phân 0–1 & Bát Quái Tiên Thiên`,
        badge: `Cấu trúc Dịch học`,
        body: `Chuỗi vạch đứt (Âm = 0) và vạch liền (Dương = 1) trong Kinh Dịch tạo nên hệ đếm nhị phân 3 bit cho Bát Quái (từ 000 = Khôn [0] đến 111 = Càn [7]) và 6 bit cho 64 Quẻ (từ 0 đến 63). Các cặp quẻ đối xứng trên vòng Tiên Thiên luôn có tổng giá trị nhị phân bằng 7: Khôn(0)–Càn(7), Cấn(1)–Đoài(6), Khảm(2)–Ly(5), Tốn(3)–Chấn(4).`,
        mechanism: `Mỗi hào tăng thêm một tầng từ Thái Cực → Lưỡng Nghi → Tứ Tượng → Bát Quái mô hình hóa 8 trạng thái vật lý tự nhiên: Trời, Đất, Nước, Lửa, Núi, Đầm, Gió, Sấm. Đây chính là tiền đề toán học từng gây kinh ngạc cho triết gia Leibniz thế kỷ 17.`,
        example: `Quẻ Tốn (011 = gió) chồng lên nhau thành quẻ Thuần Tốn (Tùy phong Tốn): Chu Hy và Trình Di giảng là trên dưới cùng thuận theo lẽ phải, người lãnh đạo nhắc lại mệnh lệnh hợp lòng dân thì chính sự tự thông.`,
        source: `Kinh Dịch và Nguyên Lí Toán Nhị Phân; Kinh Dịch Ngô Tất Tố`
      },
      {
        id: 3,
        cat: `Ngũ Thuật & Kinh Dịch`,
        title: `3. Lục Hào & Phương pháp Tượng Số trong Kinh Dịch Bốc Phệ`,
        badge: `Dự trắc Sự việc`,
        body: `Khác với lối giải nghĩa văn từ thuần túy của Nho gia, Bốc Dịch (Tăng San Bốc Dịch) gắn Địa Chi, Ngũ Hành và Lục Thân (Phụ Mẫu, Huynh Đệ, Tử Tôn, Thê Tài, Quan Quỷ) vào 6 hào của một quẻ. Hào Thế đại diện cho người hỏi, hào Ứng đại diện cho đối tượng hoặc sự việc đang xét.`,
        mechanism: `Nhật Thần (ngày gieo quẻ) và Nguyệt Kiến (tháng gieo quẻ) đóng vai trò thước đo cường độ vượng suy. Hào động (6 hoặc 9) biến sang quẻ Biến để chỉ ra kết cục tương lai thông qua quy luật sinh, khắc, hợp, xung, tuần không và nhập mộ.`,
        example: `Khi cầu tài, nếu hào Thê Tài vượng được Tử Tôn động sinh trợ thì nguồn thu bền vững; ngược lại nếu Huynh Đệ động khắc Tài thì báo hiệu cạnh tranh hoặc hao tổn vốn.`,
        source: `Kinh Dịch – Tăng San Bốc Dịch`
      },
      {
        id: 4,
        cat: `Tử Vi Đẩu Số`,
        title: `4. Cấu trúc Tử Vi Đẩu Số: Đế Tinh Tử Vi & Bộ Tử Phủ Vũ Tướng`,
        badge: `Chính tinh Bắc Đẩu`,
        body: `Theo Tử Vi Đẩu Số Toàn Thư, sao Tử Vi thuộc hành Thổ, là chủ tinh cai quản quan tước và khả năng điều phối toàn cục. Sao này không có hãm địa vì tự mang khả năng giải cứu, nhưng hữu dụng hay cô lập phụ thuộc hoàn toàn vào việc có "bách quan triều củng" (Tả Phụ, Hữu Bật, Văn Xương, Văn Khúc, Khôi Việt) hay bị Kình Dương, Đà La, Hỏa, Linh vây hãm.`,
        mechanism: `Khi Tử Vi đóng tại Tý Ngọ được Khoa Quyền Lộc tam phương chiếu gọi là cách "Ngưỡng Diện Triều Đẩu"; đồng cung Thiên Phủ tại Dần Thân gọi là "Tử Phủ đồng cung". Nếu Tử Vi đi cùng Thất Sát lại gặp Hóa Quyền thì quyền uy chế phục sát khí, công danh hiển đạt.`,
        example: `Ngược lại, phú cổ cảnh báo: Tử Vi gặp Phá Quân mà thiếu Tả Hữu cát diệu dễ trở nên cực đoan; nếu Tử Vi tọa Mão Dậu gặp Tứ Sát Không Kiếp lại hợp hướng xuất thế, nghiên cứu tâm linh hoặc nghệ thuật thoát tục.`,
        source: `Tử Vi Đẩu Số Toàn Thư & Phú Đẩu Số`
      },
      {
        id: 5,
        cat: `Tử Vi Đẩu Số`,
        title: `5. Nghệ thuật Phi Hóa Tứ Hóa: Công thức A × Sao × B`,
        badge: `Động lực Học Tử Vi`,
        body: `Nếu 12 cung và 14 chính tinh là khung xương tĩnh của lá số, thì Tứ Hóa (Lộc – Quyền – Khoa – Kỵ) là dòng điện kích hoạt các mối liên kết nhân quả. Thiên Can riêng của mỗi cung (an theo Ngũ Hổ Độn) sẽ phóng ra 4 tia Phi Hóa gắn vào 4 sao cố định trên bản đồ.`,
        mechanism: `Công thức chuẩn khi đọc cung A phi Hóa nhập cung B: Bản chất sao × Ý nghĩa cung A (nguồn phát) × Ý nghĩa cung B (nơi nhận). Lộc là ban phát, nuôi dưỡng; Quyền là chi phối, quyết đoán; Khoa là thanh danh, giải ách; Kỵ là chấp trước, món nợ hoặc điểm nghẽn phải giải quyết.`,
        example: `Nếu cung Phu Thê (A) phi Hóa Kỵ sao Văn Khúc nhập cung Tài Bạch (B), điều đó báo hiệu dễ phát sinh vướng mắc tài chính, giấy tờ vay mượn hoặc bất đồng quan điểm chi tiêu liên quan đến bạn đời.`,
        source: `Sổ Tay Tử Vi Tứ Hóa: Ý nghĩa Phi Hóa 14 Chính Tinh`
      },
      {
        id: 6,
        cat: `Tử Vi Đẩu Số`,
        title: `6. Nguyên lý Tam Hợp – Lục Xung & Tác động Tuần Triệt`,
        badge: `Hình học Cung vị`,
        body: `Không một cung Tử Vi nào đứng cô lập. Mỗi cung luôn chịu lực kéo của hai cung Tam Hợp (Thân–Tý–Thìn, Tỵ–Dậu–Sửu, Hợi–Mão–Mùi, Dần–Ngọ–Tuất) và một cung Lục Xung đối diện (Tý–Ngọ, Sửu–Mùi, Dần–Thân, Mão–Dậu, Thìn–Tuất, Tỵ–Hợi).`,
        mechanism: `Cung Mệnh ví như hạt giống, hai cung Tam Hợp (Quan Lộc, Tài Bạch) là thân cành, còn cung Thiên Di xung chiếu là ánh nắng và gió mưa bên ngoài. Tuần và Triệt đóng vai trò hai van điều tiết: Triệt chặt mạnh ở tiền vận (trước 30 tuổi), Tuần bao bọc âm ỉ suốt đời, có tác dụng đảo ngược ánh sáng cho Nhật Nguyệt hãm địa hoặc kìm hãm Sát Phá Tham quá hung hãn.`,
        example: `Mệnh Vô Chính Diệu có Tuần hoặc Triệt án ngữ ("Đắc Tam Không") lại có khả năng tiếp thu tinh hoa của cung xung chiếu rất linh hoạt, tạo nên sự sắc sảo khó lường.`,
        source: `Tử Vi Đẩu Số Toàn Thư`
      },
      {
        id: 7,
        cat: `Hermetic/Qabalah/Runes`,
        title: `7. Hội kín Tây phương & Pháp thuật Ứng dụng (Dion Fortune)`,
        badge: `Western Esotericism`,
        body: `Trong truyền thống huyền học Tây phương hiện đại, Dion Fortune (tác giả "Esoteric Orders and Their Work" và "Applied Magic") hệ thống hóa cách các hội kín vận hành nghi thức và đào tạo tâm thức. Bà nhấn mạnh huyền học thực thụ không phải sự phục tùng mù quáng mà là quá trình rèn luyện khả năng phân định lý trí song song với trực giác nội tại.`,
        mechanism: `Thực hành "Applied Magic" đưa biểu tượng Cây Sự Sống (Tree of Life – Qabalah) vào đời sống thường nhật qua thiền quán các Sephiroth, tự vệ tâm linh (psychic self-defense) và chuyển hóa tư tưởng thành hành động đạo đức tĩnh lặng.`,
        example: `Thay vì tìm kiếm phép màu tách rời thực tại, học viên sử dụng các con đường giữa Malkuth (vật chất) và Yesod (tiềm thức) để cân bằng cảm xúc trước khi bước lên tầng trí tuệ Tiphareth.`,
        source: `Dion Fortune – Esoteric Orders & Applied Magic`
      },
      {
        id: 8,
        cat: `Hermetic/Qabalah/Runes`,
        title: `8. Triết lý Odian Self-Becoming & Cổ tự Runes Bắc Âu`,
        badge: `Germanic Esotericism`,
        body: `Khác với mục tiêu hòa tan vào Nhất Thể (Godhead) ở một số truyền thống phương Đông, nhánh huyền học Odian Bắc Âu hướng đến "Self-Deification" — sự thức tỉnh toàn vẹn và duy trì ý thức cá thể độc lập. Hành trình này vận hành qua ba tầng tâm thức cổ ngữ: Óðr (cảm hứng thiêng), Hugr (tư duy khách quan) và Minni (ký ức sâu thẳm của các hình thái nội tâm).`,
        mechanism: `Thần linh trong mô hình này được hiểu như một phức hợp tư tưởng và cảm xúc mang tính nguyên mẫu (complex of ideas and feelings) mà cá nhân đối thoại để phát triển bản thể tự chủ, tương ứng với 24 ký tự Elder Futhark Runes như những mật mã năng lượng.`,
        example: `Việc chiêm nghiệm Rune Ansuz gắn liền với hơi thở trí tuệ Óðr, giúp nhà nghiên cứu biến cảm hứng mơ hồ thành cấu trúc ngôn từ khách quan (Hugr).`,
        source: `Looking For Mr Wednesday: Towards An Odian Philosophical Framework`
      },
      {
        id: 9,
        cat: `Hermetic/Qabalah/Runes`,
        title: `9. Biểu tượng học Goetia & Hiện đại hóa Giải mã Nguyên mẫu`,
        badge: `Lesser Key of Solomon`,
        body: `Danh lục 72 tinh linh trong Ars Goetia (như Purson, Asmodeus, Vine, Balam, Zagan, Belial) vốn xuất phát từ thư tịch phép thuật thời Trung cổ – Phục hưng. Dưới góc nhìn nghiên cứu học thuật tôn giáo và tâm lý học chiều sâu hiện đại, các thực thể này không được xem theo nghĩa mê tín hù dọa mà như biểu tượng hóa của các xung năng, ẩn ức và tri thức bị "từ chối" (rejected knowledge) khỏi lý tính Khai Sáng.`,
        mechanism: `Mỗi hình tượng đa diện (ví dụ Asmodeus mang ba đầu Bò – Người – Dê, hay Zagan biến nước thành rượu và biến kẻ ngu thành người khôn) mã hóa bài học về sự chế ngự bản năng động vật (Bò/Dê) bằng ý thức con người để thực hiện thuật giả kim nội tâm.`,
        example: `Học giả Wouter Hanegraaff chỉ ra trong "Globalization of Esotericism" rằng việc giải mã các thư tịch huyền bí cần tách khỏi lối tái hiện cực đoan để hiểu lịch sử tư tưởng nhân loại.`,
        source: `Ars Goetia & Wouter Hanegraaff – Globalization of Esotericism`
      },
      {
        id: 10,
        cat: `Bát Tự`,
        title: `10. Lập Biểu đồ Bát Tự theo 24 Tiết Khí & Ngũ Hổ – Ngũ Thử Độn`,
        badge: `Tứ Trụ Tử Bình`,
        body: `Điểm tối quan trọng phân biệt Bát Tự (Tứ Trụ) với Tử Vi là Trụ Tháng trong Bát Tự không lấy theo ngày mồng 1 Âm lịch mà lấy chính xác theo 12 Tiết đầu của 24 Tiết khí (Lập Xuân khởi tháng Dần, Kinh Trập khởi Mão, Thanh Minh khởi Thìn…). Chỉ cần sinh lệch thời khắc giao Tiết vài phút, toàn bộ đề cương tháng và Đại Vận 10 năm sẽ đổi khác.`,
        mechanism: `Từ Thiên Can Năm tính Can Tháng Dần bằng công thức (X × 2) + 1 (Giáp=4… Quý=3 theo bảng quy ước số cuối năm Dương lịch, hoặc phép Ngũ Hổ Độn); từ Thiên Can Ngày tính Can Giờ Tý bằng (X × 2) − 1 (Ngũ Thử Độn). Đại Vận an thuận nghịch dựa vào Âm/Dương của Can Năm kết hợp Giới tính.`,
        example: `Người sinh ••/••/•••• (trước Lập Thu 08/08) tuy Âm lịch đã bước sang mồng 1 tháng 7, nhưng Tiết khí Bát Tự vẫn nằm trong tháng Kỷ Mùi (Đại Thử), giữ nguyên khí Thổ táo của cuối Hạ.`,
        source: `Bát Tự Nhập Môn (Đào Duy Thiện Tâm) & Dự Đoán Theo Tứ Trụ (Thiệu Vỹ Hoa)`
      },
      {
        id: 11,
        cat: `Bát Tự`,
        title: `11. Nguyên lý Hỷ Kỵ, Dụng Thần & Điều hậu Hàn Noãn`,
        badge: `Trọng tâm Luận Mệnh`,
        body: `Trong 20 Phương Pháp Đọc Tượng Bát Tự và Mệnh Lý Chỉ Yếu (Đoàn Kiến Nghiệp), việc tìm Dụng Thần không chỉ dừng ở cân bằng vượng nhược (Phù Ức) mà còn phải xét Điều Hậu (Hàn – Noãn – Táo – Thấp). Một mệnh cục Ngũ Hành tưởng chừng cân bằng nhưng sinh vào mùa Đông quá lạnh (Thiên Hàn) hoặc mùa Hạ quá khô nóng (Thiên Táo) vẫn bị bế tắc sinh cơ.`,
        mechanism: `Mệnh cục hàn lạnh ưu tiên lấy các chi có hỏa ấm như Dần, Mão, Tỵ, Ngọ, Mùi, Tuất làm Dụng Thần điều hậu; ngược lại mệnh cục táo noãn cần Kim Thủy điều nhuận. Trong cách cục Chế Sát (Thương Thực chế Thất Sát), phải giữ thế cân bằng: nếu Sát yếu mà Thực Thương chế quá mạnh thì kỵ vận chế Sát thêm, trái lại cần vận Tài để sinh Sát hoặc vận Ấn phá Thực cứu Sát.`,
        example: `Ví dụ kinh điển trong Thần Phong Thông Khảo (Ất Mộc sinh tháng Dậu, Hỏa nhiều Kim ít): gặp vận Bính Ngọ chế Sát quá mức nên tài danh bất thành, đến đại vận Giáp Thìn (Thìn Thổ tiết Hỏa sinh Kim) thì nguồn tài bùng nổ.`,
        source: `20 Phương Pháp Đọc Tượng Bát Tự & Mệnh Lý Chỉ Yếu`
      },
      {
        id: 12,
        cat: `Bát Tự`,
        title: `12. Chu kỳ Xích Mã Hồng Dương (2026 Bính Ngọ – 2027 Đinh Mùi)`,
        badge: `Vận Khí Lưu Niên`,
        body: `Khái niệm "Xích Mã Hồng Dương" bắt nguồn từ thống kê lịch sử của học giả Sài Vọng thời Nam Tống, chỉ cặp hai năm liên tiếp mang hỏa khí cực thịnh: Bính Ngọ (Bính Hỏa sắc đỏ + Ngọ Mã = Ngựa Đỏ) và Đinh Mùi (Đinh Hỏa sắc hồng đỏ + Mùi Dương = Dê Hồng).`,
        mechanism: `Trong quyết Ngũ Hành cổ đại, hai năm Hỏa khí tương liên đóng vai trò như lò luyện chuyển hóa trật tự cũ sang cấu trúc mới: kinh tế, công nghệ và tâm lý xã hội biến động nhanh, đòi hỏi khả năng thích ứng linh hoạt, tránh bảo thủ hoặc đầu cơ theo đám đông.`,
        example: `Với những lá số Bát Tự có Dụng Thần là Hỏa Thổ (như các ví dụ mệnh cục hỏa địa khắc khử Canh Kim kỵ thần), chu kỳ Bính Ngọ – Đinh Mùi lại là bước đà bứt phá; ngược lại người kỵ Hỏa táo cần lấy Thủy Kim làm điểm neo tĩnh tại.`,
        source: `Hệ thống Can Chi Truyền thống & Sử liệu Sài Vọng`
      },
      {
        id: 13,
        cat: `Thần Số Học`,
        title: `13. Chỉ số Đường Đời (Birth Path), Biểu Đạt & Master Numbers 11/22/33`,
        badge: `Pythagorean Numerology`,
        body: `Thần Số Học Pythagoras quy đổi ngày sinh thành Chỉ số Đường Đời (bài học cốt lõi suốt kiếp sống) và họ tên khai sinh thành Chỉ số Vận Mệnh / Biểu Đạt (Destiny – tiềm năng công cụ thực hiện bài học đó). Ba nhóm năng lượng cơ bản gồm: Nhóm Yêu thương vị tha (2/6/9), Nhóm Trí tuệ nguyên tắc quyền lực (3/4/8) và Nhóm Mạnh mẽ khai phá tự do (1/5).`,
        mechanism: `Khi phép cộng dừng ở 11, 22 hoặc 33, ta không rút gọn tiếp vì đây là các Con số Bậc Thầy (Master Numbers): 11/2 (Trực giác tâm linh và truyền cảm hứng), 22/4 (Kiến trúc sư hiện thực hóa lý tưởng lớn) và 33/6 (Phụng sự chữa lành vô điều kiện). Ngoài ra, cộng Đường Đời + Vận Mệnh tạo nên Chỉ số Thành Tựu (Attainment) định hình kế hoạch trưởng thành.`,
        example: `Người sinh 10/11/1980 có tổng 1+0+1+1+1+9+8+0 = 21 → 3 (Nhóm Sáng trí – Biểu đạt nghệ thuật), còn người có tổng gốc 29 → 11/2 cần học cách lắng nghe trực giác mà không bị quá tải cảm xúc.`,
        source: `Sơ Lược Cơ Bản Về Thần Số Học & Sức Mạnh Của Những Con Số`
      },
      {
        id: 14,
        cat: `Thần Số Học`,
        title: `14. Biểu đồ Ngày sinh 3×3 & Chu kỳ Năm Cá Nhân 9 Năm`,
        badge: `Chu kỳ Thời gian`,
        body: `Biểu đồ 3×3 sắp xếp các chữ số từ ngày sinh lên ba trục ngang: Trục Trí Não (3–6–9), Trục Tâm Hồn / Cảm Xúc (2–5–8) và Trục Thể Chất / Thực Tiễn (1–4–7). Sự tập trung lặp lại nhiều lần một con số (như 222 hoặc 111) tạo thành vùng năng lượng trội, trong khi các ô trống tạo thành "mũi tên trống" chỉ điểm cần rèn luyện bù đắp.`,
        mechanism: `Chu kỳ Năm Cá Nhân (Personal Year = Ngày sinh + Tháng sinh + Năm hiện tại rút gọn về 1–9) chạy theo vòng xoáy 9 năm liên hoàn: từ Năm 1 (gieo hạt khởi đầu), qua Năm 4 (củng cố nền tảng), Năm 5 (thay đổi tự do), Năm 7 (chiêm nghiệm nội tâm) đến Năm 9 (tổng kết buông bỏ).`,
        example: `Khi Năm Cá Nhân rơi vào số 7 đồng thời trùng giai đoạn chuyển Đỉnh cao (Pinnacle), đương số thường ít muốn mở rộng giao tế mà tự nhiên tìm đến nghiên cứu sâu, học tập hoặc chuyển hóa nhận thức.`,
        source: `Sức Mạnh Của Những Con Số`
      },
      {
        id: 15,
        cat: `Tam Thức`,
        title: `15. Kỳ Môn Độn Giáp: Thiên Bàn – Địa Bàn & Tứ Trận Cách Cục`,
        badge: `Đế Vương Chi Học`,
        body: `Đứng đầu trong Tam Thức cổ đại, Kỳ Môn Độn Giáp chia vũ trụ thành 9 cung Lạc Thư vận hành theo 4 tầng: Địa Bàn (tĩnh, chủ phe Chủ), Thiên Bàn (động, chủ phe Khách), Nhân Bàn (Bát Môn: Khai, Hưu, Sinh, Thương, Đỗ, Cảnh, Tử, Kinh) và Thần Bàn (Trực Phù, Đằng Xà, Thái Âm, Lục Hợp, Bạch Hổ, Huyền Vũ, Cửu Địa, Cửu Thiên).`,
        mechanism: `Giáp (Thủ lĩnh tối cao) luôn ẩn mình dưới Lục Nghi (Mậu, Kỷ, Canh, Tân, Nhâm, Quý) và được trợ giúp bởi Tam Kỳ (Ất, Bính, Đinh). Khi Canh (Kim sát khí) chạm vào Trực Phù hay Tam Kỳ sẽ tạo thành các hung cách như "Thái Bạch nhập Huỳnh hoặc" (Canh trên Bính), "Phi Can cách", hay "Độn Gió / Độn Mây" khi Cát Môn (Khai, Hưu, Sinh) hợp Kỳ Ất và Sáu Tân tại cung Tốn hoặc Khôn.`,
        example: `Trong quyết Kỳ Môn: "Giáp trên Bính là Long Hồi Thủ (Rồng quay đầu)" chủ về vui mừng toại nguyện; ngược lại "Quý trên Đinh là Xà Yêu Kiều" chủ về tâm tư bối rối, kiện cáo dây dưa.`,
        source: `Kỳ Môn Độn Giáp Bí Kiếp Toàn Thư & Giải Mã KMĐG`
      },
      {
        id: 16,
        cat: `Tam Thức`,
        title: `16. Đại Lục Nhâm & Thái Ất Thần Kinh: Ba Môn Dự Báo Thời Cuộc`,
        badge: `Tam Thức Cổ Điển`,
        body: `Cùng với Kỳ Môn Độn Giáp (tối ưu không gian – thời gian hành động), Thái Ất Thần Kinh chuyên xem vận mệnh quốc gia, thiên tai và đại cục lịch sử theo chu kỳ 60–360 năm của sao Thái Ất qua 16 cung; còn Đại Lục Nhâm tập trung vào nhân sự chi tiết qua việc lập Tứ Khóa – Tam Truyền dựa trên Nguyệt Tướng gia Thời Thần.`,
        mechanism: `Đại Lục Nhâm coi Thiên – Địa tương ứng qua 12 Thiên Tướng (Quý Nhân, Đằng Xà, Chu Tước, Lục Hợp, Câu Trần, Thanh Long…) để mô tả tâm lý ẩn giấu và diễn biến từ Sơ Truyền (nguyên nhân), Trung Truyền (quá trình) đến Mạt Truyền (kết quả).`,
        example: `Trong Tam Thức truyền thống, giới học giả nhận định: thông hiểu Thái Ất biết thiên thời, thông Kỳ Môn biết địa lợi, thông Lục Nhâm biết nhân hòa.`,
        source: `Bí Tàng Đại Lục Nhâm Đại Toàn & Thái Ất Thần Kinh`
      },
      {
        id: 17,
        cat: `Đạo Giáo & Mật Tông`,
        title: `17. Đạo Giáo Nội Đan (Khí Công – Tự Tu) & Hộ Pháp Mật Tông`,
        badge: `Thực hành Tâm linh`,
        body: `Bên cạnh khía cạnh lễ nghi dân gian, nhánh Đạo Giáo huyền mật (Esoteric Taoism) tập trung vào Thiền định (Meditation), Khí Công (Qigong) và Nội Đan (Self-cultivation) nhằm luyện Tinh hóa Khí, luyện Khí hóa Thần, luyện Thần hoàn Hư. Song song đó, truyền thống Phật giáo Đại Thừa / Mật Tông sử dụng các câu niệm Hộ Pháp Chư Tôn và Già Lam Thánh Chúng để giữ giới, định tâm và bảo hộ đạo tràng tu tập.`,
        mechanism: `Cơ chế chung của hai truyền thống là điều phục hơi thở và tâm ý (tức là thu nhiếp lục căn) để giảm sự phân tán năng lượng vào vọng tưởng, qua đó khơi thông kinh mạch và củng cố nội lực trước các biến động bên ngoài.`,
        example: `Thực hành quán chiếu hơi thở đan điền 15 phút mỗi ngày kết hợp giữ tâm bình thản được xem là phương pháp "cải vận" bền vững nhất, giúp giảm bớt tính nóng nảy của các hung tinh trong lá số.`,
        source: `Ghi chú Thực hành Đạo Giáo & Nghi quỹ Hộ Pháp`
      },
      {
        id: 18,
        cat: `Đạo Giáo & Mật Tông`,
        title: `18. Tâm lý học Chiều sâu Carl Jung: Giấc mơ Tiên liệu & Trao đổi Biện chứng`,
        badge: `Analytical Psychology`,
        body: `Carl Gustav Jung là cầu nối vĩ đại giữa khoa học tâm lý hiện đại và biểu tượng học cổ đại. Trong "Carl Jung Đã Thực Sự Nói Gì" và "Thăm Dò Tiềm Thức", ông khẳng định quá trình trị liệu không phải sự áp đặt từ bác sĩ lên bệnh nhân mà là một cuộc trao đổi biện chứng bình đẳng, nơi vô thức của cả hai cùng tương tác dựa trên niềm tin.`,
        mechanism: `Đặc biệt, Jung chứng minh giấc mơ có thể mang tính chất tiên liệu (prospective/precognitive): tiềm thức tổng hợp những dữ kiện vi tế mà ý thức chưa kịp nhận ra và phát đi thông điệp biểu tượng báo trước sự việc sắp xảy đến. Đây cũng là nền tảng cho khái niệm Đồng Hiện (Synchronicity) giải thích vì sao lá số, quẻ Dịch hay lá bài lại trùng khớp với thực tại.`,
        example: `Một giấc mơ cảnh báo tai nạn hoặc bước ngoặt nghề nghiệp thường xuất hiện khi ý thức đang phớt lờ các tín hiệu rạn nứt rõ ràng trong đời sống thực.`,
        source: `Carl Jung Đã Thực Sự Nói Gì & Thăm Dò Tiềm Thức`
      },
      {
        id: 19,
        cat: `Chiêm Tinh Học`,
        title: `19. Cấu trúc 4 Vành đai Lá số Chiêm Tinh & Nóc cung Địa bàn`,
        badge: `Western Astrology`,
        body: `Một lá số Chiêm Tinh (Natal Chart) chuẩn xác đến từng phút sinh và kinh vĩ độ nơi sinh gồm 4 vòng tròn đồng tâm: vành ngoài cùng cho Sao Lưu/Sao Vận (Transits), kế tiếp là 12 Cung Hoàng Đạo đều nhau 30° tính ngược chiều kim đồng hồ, vành thứ ba hiển thị tọa độ các hành tinh thực trên bầu trời lúc chào đời, và trong cùng là 12 Cung Địa Bàn (Houses) chia bởi 6 trục đường thẳng.`,
        mechanism: `Mỗi Cung Địa Bàn quản chiếu một lĩnh vực đời sống cụ thể, bắt đầu từ AC (Ascendant – Nóc cung 1). Các nóc cung (Cusps) biểu thị phần can thiệp có ý thức của cá nhân; ngược lại, nếu một hành tinh nằm xa các nóc cung, năng lượng của nó thường vận hành một cách vô thức khiến bản thân đương số ít tự nhận ra.`,
        example: `Một người có Thủy Tinh nằm sâu giữa Nhà 12 (xa nóc cung) thường suy nghĩ rất sâu sắc nhưng lại khó diễn đạt rành mạch cho người khác nếu không chủ động rèn luyện kỹ năng viết.`,
        source: `Chiêm Tinh Học Cơ Bản`
      },
      {
        id: 20,
        cat: `Chiêm Tinh Học`,
        title: `20. Chiêm Tinh Nội Môn (Ba Thập Giá) & Kỹ thuật Tiến trình 1 Ngày = 1 Năm`,
        badge: `Esoteric & Predictive`,
        body: `Trong "Chiêm Tinh Học Nội Môn" (Alice Bailey), khi nhân loại tiến hóa từ ý thức phàm ngã sang ý thức linh hồn, trọng tâm chuyển từ 12 cung Hoàng Đạo đơn thuần sang Ba Thập Giá (Thập giá Biến đổi, Thập giá Cố định và Thập giá Thống lĩnh) cùng 12 cánh năng lượng khai mở tâm thức. Ở tầng dự đoán thực dụng, "Toàn Thư Chiêm Tinh Học" giới thiệu kỹ thuật Lá số Tiến trình (Secondary Progressions) theo quy tắc "1 ngày bằng 1 năm".`,
        mechanism: `Vì Trái Đất tự quay 1 vòng mỗi ngày tương ứng nhịp phát triển nội tâm 1 năm, muốn xem vận trình năm 35 tuổi của người sinh ngày 01/05/1975, ta lập lá số cho ngày thứ 35 sau khi sinh (tức 05/06/1975). Kết hợp với các góc chiếu Sao Lưu (Planets in Transit – Robert Hand), ta đọc được cả chuyển biến tâm lý bên trong lẫn kích hoạt sự kiện bên ngoài.`,
        example: `Khi Mặt Trăng Tiến trình đổi cung (khoảng 2,5 năm một lần) trùng với góc chiếu của Sao Thiên Vương Lưu, đương số thường trải qua sự bồn chồn cảm xúc và thôi thúc thay đổi môi trường sống mãnh liệt.`,
        source: `Chiêm Tinh Học Nội Môn · Toàn Thư Chiêm Tinh · Planets in Transit`
      },
      {
        id: 21,
        cat: `Tarot & Clow/Lenormand`,
        title: `21. Tarot 78 Lá & Bộ Bài Clow: Từ Biểu tượng đến Cảnh báo Tâm thức`,
        badge: `Cartomancy`,
        body: `Hệ thống Tarot 78 lá gồm 22 lá Ẩn Chính (Major Arcana – hành trình phát triển linh hồn từ The Fool đến The World) và 56 lá Ẩn Phụ (4 chất Gậy – Cốc – Kiếm – Tiền). Tương tự, bộ bài Clow (52 thẻ bài tương ứng bài Tây) cung cấp các nguyên mẫu trực quan như The Lock (6 Rô – cẩn trọng giao tiếp, giữ lòng tin), The Loop (7 Rô – kết nối bằng sự thấu cảm), The Mirror (8 Rô – tự soi lại ưu khuyết điểm) và The Sand (9 Rô – thích nghi với cảm xúc biến đổi).`,
        mechanism: `Giá trị của việc trải bài (như trải 7 hàng × 7 lá tương ứng 7 ngày trong tuần của bài Clow, hoặc các trải bài Tarot) không nằm ở định mệnh bất biến mà ở việc làm lộ diện góc nhìn mà tâm trí đang che giấu. Lá Ten of Swords trong Tarot cảnh báo sự sụp đổ hoặc kiệt sức quyền lực, nhắc người hỏi tạm dừng đầu tư mạo hiểm để phục hồi phong độ và tìm sự hỗ trợ từ đồng nghiệp.`,
        example: `Khi rút được The Mirror (8 Rô), thay vì phán xét đối phương, câu hỏi đúng là: hành vi nào của người khác đang phản chiếu lại điều chính mình còn khiếm khuyết.`,
        source: `Ý Nghĩa 78 Lá Bài Tarot & Hướng Dẫn Bói Bài Clow`
      },
      {
        id: 22,
        cat: `Tarot & Clow/Lenormand`,
        title: `22. Grand Jeu Lenormand Astro-Mythological & Thủ Tướng Học Cheiro`,
        badge: `Symbolic & Palmistry`,
        body: `Bộ Grand Jeu Lenormand kết hợp 5 lớp giải mã trên mỗi lá bài: lá chính, góc dưới trái/phải, chòm sao thiên văn (như chòm Aquila – Đại Bàng báo hiệu thăng tiến) và thần thoại Hy Lạp. Trong khi đó, Thủ Tướng Học kinh điển của Cheiro ("Language of the Hand") đọc cấu trúc bàn tay (cứng, mềm, đàn hồi, lòng bàn tay lõm) và tương tác giữa đường Trí Đạo (Head), Sinh Đạo (Life) và Định Mệnh (Fate).`,
        mechanism: `Cheiro chỉ ra nguyên tắc vàng: dấu hiệu đi ngược lại bản chất gốc của bàn tay mới là dấu hiệu quan trọng nhất (ví dụ đường Trí Đạo thực tế xuất hiện trên bàn tay nghệ sĩ). Nếu đường Định Mệnh vươn nhánh về gò Mộc Tinh (Jupiter) sẽ báo hiệu thành công vượt bậc nhờ năng lực lãnh đạo; nhưng nếu cắt lấn vào ngón Thổ Tinh (Saturn) lại cảnh báo sự thái quá dễ phản tác dụng.`,
        example: `Đường Trí Đạo gắn quá chặt với Sinh Đạo ở vị trí thấp cho thấy sự thiếu tự tin và nhạy cảm quá mức trước lời phê bình — một tín hiệu tâm lý rất tương đồng với Mệnh Thái Âm gặp nhiều sát tinh.`,
        source: `Grand Jeu Lenormand & Cheiro's Language of the Hand`
      },
      {
        id: 23,
        cat: `Dược Thảo & Y Học`,
        title: `23. Y Học Cổ Truyền Tạng Phủ (Zang Fu): Hội chứng Thận Dương Hư`,
        badge: `Traditional Medicine`,
        body: `Trong y lý Đông y hệ thống Tạng Phủ (Zang Fu), Thận (Shen – hành Thủy) được xem là gốc rễ của Tiên Thiên, tàng chứa Tinh và chủ quản Thủy hỏa của toàn thân. Khi dương khí của Thận suy giảm (Kidney Yang Vacuity – Thận Dương Hư) sẽ dẫn đến chứng thủy ẩm tràn lan (Water Flooding), lạnh tay chân, đau mỏi thắt lưng và suy giảm sinh lực.`,
        mechanism: `Sự mất cân bằng Thủy – Thổ – Hỏa trong Tạng Phủ tương ứng trực tiếp với Bát Tự: một lá số Quý Thủy quá nhược bị Thổ dày vây hãm (hoặc thiếu Hỏa sưởi ấm ở mệnh hàn) thường dễ bộc lộ triệu chứng tỳ vị ẩm thấp (Dampness obstructing large intestine) và thận khí hư hao khi bước vào các vận trình khắc Thủy.`,
        example: `Người thuộc mệnh Thủy nhược hoặc Hỏa suy vào mùa Đông cần chú trọng giữ ấm vùng thắt lưng, ngủ trước 23h (giờ Tý – thời điểm chuyển giao âm dương) và hạn chế đồ ăn sống lạnh.`,
        source: `Zang Fu – The Organ Systems of Traditional Chinese Medicine`
      },
      {
        id: 24,
        cat: `Dược Thảo & Y Học`,
        title: `24. Địa Liền (Kaempferia galanga – Chandramoolika) & Dược Thảo Học`,
        badge: `Herbal Pharmacology`,
        body: `Địa liền (Kaempferia galanga, thuộc họ Gừng Zingiberaceae, tiếng Phạn gọi là Chandramoolika) là cầu nối tiêu biểu giữa Dược Thảo Huyền Học (Scott Cunningham) và Dược lý hiện đại. Trong y học cổ truyền Đông Nam Á và Ayurveda, thân rễ thơm cay ấm này được dùng để ôn trung tán hàn, giảm đau nhức xương khớp và hỗ trợ tiêu hóa.`,
        mechanism: `Các nghiên cứu hiện đại đã phân lập được hoạt chất Ethyl-p-methoxycinnamate cùng Cineole trong Địa liền, chứng minh tác dụng kháng viêm (ức chế interleukin-1 và TNF-alpha), giảm đau khớp gối, hỗ trợ tiêu hóa, kháng khuẩn (ức chế H. pylori và Candida) cũng như tiềm năng bảo vệ thần kinh.`,
        example: `Từ góc nhìn Ngũ Hành Dược Tính, vị cay ấm của Địa liền giúp hành khí giải uất cho những người có thể chất Tỳ Thận dương hư do khí hậu ẩm lạnh.`,
        source: `Cunningham's Encyclopedia of Magical Herbs & Nghiên cứu Dược lý Kaempferia galanga`
      }
    ];

    let activeEncyCat = `Tất cả`;

    function renderEncyCategories() {
      const wrap = document.getElementById(`ency-cats`);
      if (!wrap) return;
      wrap.innerHTML = ENCY_CATEGORIES.map(cat => `
        <button type="button" class="cat-btn${cat === activeEncyCat ? ` active` : ``}" onclick="setEncyCategory('${cat}')">${cat}</button>
      `).join(``);
    }

    function setEncyCategory(cat) {
      activeEncyCat = cat;
      renderEncyCategories();
      filterEncyclopedia();
    }

    function filterEncyclopedia() {
      const searchEl = document.getElementById(`ency-search`);
      const gridEl = document.getElementById(`ency-grid`);
      const countEl = document.getElementById(`ency-count`);
      if (!gridEl) return;

      const q = searchEl ? searchEl.value.trim().toLowerCase() : ``;
      const filtered = ENCY_ENTRIES.filter(item => {
        const matchCat = activeEncyCat === `Tất cả` || item.cat === activeEncyCat;
        if (!matchCat) return false;
        if (!q) return true;
        const hay = `${item.title} ${item.cat} ${item.badge} ${item.body} ${item.mechanism} ${item.example} ${item.source}`.toLowerCase();
        return hay.includes(q);
      });

      if (countEl) countEl.textContent = `${filtered.length} / ${ENCY_ENTRIES.length} chuyên đề`;

      if (filtered.length === 0) {
        gridEl.innerHTML = `
          <div class="panel" style="grid-column:1/-1;">
            <p style="margin:0 0 var(--space-sm); color:var(--on-surface-variant);">Không tìm thấy chuyên đề nào khớp với từ khóa "<strong>${escapeHtml(q)}</strong>" trong mục "${activeEncyCat}".</p>
            <button type="button" class="btn btn-sky" onclick="resetEncyFilter()">Đặt lại bộ lọc về Tất cả</button>
          </div>
        `;
        return;
      }

      gridEl.innerHTML = filtered.map(item => `
        <article class="ency-card">
          <div class="ency-head">
            <span class="badge">${item.cat}</span>
            <span class="badge badge-brass">${item.badge}</span>
          </div>
          <h3 class="ency-title">${item.title}</h3>
          <div class="ency-body">
            <p>${item.body}</p>
            <p><strong>Cơ chế vận hành:</strong> ${item.mechanism}</p>
            <p><strong>Ví dụ ứng dụng:</strong> ${item.example}</p>
          </div>
          <div class="ency-meta">
            <span><strong>Nguồn học thuật:</strong> ${item.source}</span>
          </div>
        </article>
      `).join(``);
    }

    function resetEncyFilter() {
      const searchEl = document.getElementById(`ency-search`);
      if (searchEl) searchEl.value = ``;
      activeEncyCat = `Tất cả`;
      renderEncyCategories();
      filterEncyclopedia();
    }

    /* =========================================================================
       7. KHỞI TẠO HỆ THỐNG & SHIM LIFECYCLE
       ========================================================================= */
    async function initPortal() {
      try {
        // Xóa cache cũ có thể còn lưu tên/ngày sinh mẫu trước khi ẩn danh
        localStorage.removeItem(`vttl_huyenhoc_banc_state`);
        const localRaw = localStorage.getItem(`vttl_huyenhoc_state_v8`);
        if (localRaw) {
          const parsed = JSON.parse(localRaw);
          if (parsed && typeof parsed === `object`) {
            if (Array.isArray(parsed.savedProfiles)) appState.savedProfiles = parsed.savedProfiles;
            if (parsed.lastInput) appState.lastInput = parsed.lastInput;
          }
        }
      } catch (e) {
        /* fallback gracefully */
      }
      try {
        if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === `function`) {
          const saved = await window.notebookAppApi.getAppState();
          if (saved && typeof saved === `object`) {
            if (Array.isArray(saved.savedProfiles)) appState.savedProfiles = saved.savedProfiles;
            if (saved.lastInput) appState.lastInput = saved.lastInput;
          }
        }
      } catch (e) {
        /* fallback gracefully */
      }

      const nameEl = document.getElementById(`inp-name`);
      const dateEl = document.getElementById(`inp-date`);
      const genderEl = document.getElementById(`inp-gender`);
      const hourEl = document.getElementById(`inp-hour`);

      if (appState.lastInput) {
        if (nameEl && appState.lastInput.name) nameEl.value = appState.lastInput.name;
        if (dateEl && appState.lastInput.date) dateEl.value = appState.lastInput.date;
        if (genderEl && appState.lastInput.gender) genderEl.value = appState.lastInput.gender;
        if (hourEl && typeof appState.lastInput.hour === `number`) hourEl.value = String(appState.lastInput.hour);
      }

      renderSavedProfiles();
      runCalculation();
      if (nameEl) nameEl.dispatchEvent(new Event(`change`));
      renderTuViBoard();
      initWuXingChart();
      renderEncyCategories();
      filterEncyclopedia();

      if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === `function`) {
        window.notebookAppApi.notifyAppReady();
      }
    }

    if (document.readyState === `loading`) {
      document.addEventListener(`DOMContentLoaded`, initPortal);
    } else {
      initPortal();
    }
