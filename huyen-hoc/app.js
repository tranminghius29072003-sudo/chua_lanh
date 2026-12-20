// =========================================================================
    // 1. ASTRONOMICAL VIETNAMESE LUNAR CALENDAR (Ho Ngoc Duc, UTC+7) & CAN CHI
    // =========================================================================
    const CAN = [`Giáp`, `Ất`, `Bính`, `Đinh`, `Mậu`, `Kỷ`, `Canh`, `Tân`, `Nhâm`, `Quý`];
    const CHI = [`Tý`, `Sửu`, `Dần`, `Mão`, `Thìn`, `Tỵ`, `Ngọ`, `Mùi`, `Thân`, `Dậu`, `Tuất`, `Hợi`];
    const CAN_HANH = [`Mộc`, `Mộc`, `Hỏa`, `Hỏa`, `Thổ`, `Thổ`, `Kim`, `Kim`, `Thủy`, `Thủy`];
    const CHI_HANH = [`Thủy`, `Thổ`, `Mộc`, `Mộc`, `Thổ`, `Hỏa`, `Hỏa`, `Thổ`, `Kim`, `Kim`, `Thổ`, `Thủy`];

    const NAP_AM = [
      `Hải Trung Kim`, `Hải Trung Kim`, `Lư Trung Hỏa`, `Lư Trung Hỏa`, `Đại Lâm Mộc`, `Đại Lâm Mộc`,
      `Lộ Bàng Thổ`, `Lộ Bàng Thổ`, `Kiếm Phong Kim`, `Kiếm Phong Kim`, `Sơn Đầu Hỏa`, `Sơn Đầu Hỏa`,
      `Giản Hạ Thủy`, `Giản Hạ Thủy`, `Thành Đầu Thổ`, `Thành Đầu Thổ`, `Bạch Lạp Kim`, `Bạch Lạp Kim`,
      `Dương Liễu Mộc`, `Dương Liễu Mộc`, `Tuyền Trung Thủy`, `Tuyền Trung Thủy`, `Ốc Thượng Thổ`, `Ốc Thượng Thổ`,
      `Tích Lịch Hỏa`, `Tích Lịch Hỏa`, `Tùng Bách Mộc`, `Tùng Bách Mộc`, `Trường Lưu Thủy`, `Trường Lưu Thủy`,
      `Sa Trung Kim`, `Sa Trung Kim`, `Sơn Hạ Hỏa`, `Sơn Hạ Hỏa`, `Bình Địa Mộc`, `Bình Địa Mộc`,
      `Bích Thượng Thổ`, `Bích Thượng Thổ`, `Kim Bạch Kim`, `Kim Bạch Kim`, `Phúc Đăng Hỏa`, `Phúc Đăng Hỏa`,
      `Thiên Hà Thủy`, `Thiên Hà Thủy`, `Đại Trạch Thổ`, `Đại Trạch Thổ`, `Thoa Xuyến Kim`, `Thoa Xuyến Kim`,
      `Tang Đố Mộc`, `Tang Đố Mộc`, `Đại Khê Thủy`, `Đại Khê Thủy`, `Sa Trung Thổ`, `Sa Trung Thổ`,
      `Thiên Thượng Hỏa`, `Thiên Thượng Hỏa`, `Thạch Lựu Mộc`, `Thạch Lựu Mộc`, `Đại Hải Thủy`, `Đại Hải Thủy`
    ];

    const TU_HOA_MAP = {
      0: { loc: `Liêm Trinh`, quyen: `Phá Quân`, khoa: `Vũ Khúc`, ky: `Thái Dương` },
      1: { loc: `Thiên Cơ`, quyen: `Thiên Lương`, khoa: `Tử Vi`, ky: `Thái Âm` },
      2: { loc: `Thiên Đồng`, quyen: `Thiên Cơ`, khoa: `Văn Xương`, ky: `Liêm Trinh` },
      3: { loc: `Thái Âm`, quyen: `Thiên Đồng`, khoa: `Thiên Cơ`, ky: `Cự Môn` },
      4: { loc: `Tham Lang`, quyen: `Thái Âm`, khoa: `Hữu Bật`, ky: `Thiên Cơ` },
      5: { loc: `Vũ Khúc`, quyen: `Tham Lang`, khoa: `Thiên Lương`, ky: `Văn Khúc` },
      6: { loc: `Thái Dương`, quyen: `Vũ Khúc`, khoa: `Thái Âm`, ky: `Thiên Đồng` },
      7: { loc: `Cự Môn`, quyen: `Thái Dương`, khoa: `Văn Khúc`, ky: `Văn Xương` },
      8: { loc: `Thiên Lương`, quyen: `Tử Vi`, khoa: `Tả Phụ`, ky: `Vũ Khúc` },
      9: { loc: `Phá Quân`, quyen: `Cự Môn`, khoa: `Thái Âm`, ky: `Tham Lang` }
    };

    const CUC_NAMES = {
      2: `Thủy Nhị Cục`,
      3: `Mộc Tam Cục`,
      4: `Kim Tứ Cục`,
      5: `Thổ Ngũ Cục`,
      6: `Hỏa Lục Cục`
    };

    const PALACE_NAMES = [
      `Mệnh`, `Phụ Mẫu`, `Phúc Đức`, `Điền Trạch`, `Quan Lộc`, `Nô Bộc`,
      `Thiên Di`, `Tật Ách`, `Tài Bạch`, `Tử Tức`, `Phu Thê`, `Huynh Đệ`
    ];

    const CUNG_PHI_NAMES = {
      1: `Nhất Khảm (Thủy · Đông Tứ Mệnh)`,
      2: `Nhì Khôn (Thổ · Tây Tứ Mệnh)`,
      3: `Tam Chấn (Mộc · Đông Tứ Mệnh)`,
      4: `Tứ Tốn (Mộc · Đông Tứ Mệnh)`,
      6: `Lục Càn (Kim · Tây Tứ Mệnh)`,
      7: `Thất Đoài (Kim · Tây Tứ Mệnh)`,
      8: `Bát Cấn (Thổ · Tây Tứ Mệnh)`,
      9: `Cửu Ly (Hỏa · Đông Tứ Mệnh)`
    };

    function jdFromDate(dd, mm, yy) {
      const a = Math.floor((14 - mm) / 12);
      const y = yy + 4800 - a;
      const m = mm + 12 * a - 3;
      let jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
      if (jd < 2299161) {
        jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
      }
      return jd;
    }

    function getNewMoonDay(k, timeZone) {
      const T = k / 1236.85;
      const T2 = T * T;
      const T3 = T2 * T;
      const dr = Math.PI / 180;
      let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
      Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
      const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
      const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
      const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
      let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
      C1 -= 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
      C1 -= 0.0004 * Math.sin(dr * 3 * Mpr);
      C1 += 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
      C1 -= 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
      C1 -= 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
      C1 += 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
      let deltat;
      if (T < -11) {
        deltat = 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3;
      } else {
        deltat = -0.000278 + 0.000265 * T + 0.000262 * T2;
      }
      const JdNew = Jd1 + C1 - deltat;
      return Math.floor(JdNew + 0.5 + timeZone / 24);
    }

    function getSunLongitudeDeg(jdn, timeZone) {
      const T = (jdn - 2451545.5 - timeZone / 24) / 36525;
      const T2 = T * T;
      const dr = Math.PI / 180;
      const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
      const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
      let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
      DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
      let L = L0 + DL;
      L = L - 360 * Math.floor(L / 360);
      return L;
    }

    function getSunLongitudeSegment(jdn, timeZone) {
      return Math.floor(getSunLongitudeDeg(jdn, timeZone) / 30);
    }

    function getLunarMonth11(yy, timeZone) {
      const off = jdFromDate(31, 12, yy) - 2415021;
      const k = Math.floor(off / 29.530588853);
      let nm = getNewMoonDay(k, timeZone);
      const sunLong = getSunLongitudeSegment(nm, timeZone);
      if (sunLong >= 9) {
        nm = getNewMoonDay(k - 1, timeZone);
      }
      return nm;
    }

    function getLeapMonthOffset(a11, timeZone) {
      const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
      let last = 0;
      let i = 1;
      let arc = getSunLongitudeSegment(getNewMoonDay(k + i, timeZone), timeZone);
      do {
        last = arc;
        i++;
        arc = getSunLongitudeSegment(getNewMoonDay(k + i, timeZone), timeZone);
      } while (arc !== last && i < 14);
      return i - 1;
    }

    function convertSolar2Lunar(dd, mm, yy, timeZone = 7) {
      const dayNumber = jdFromDate(dd, mm, yy);
      const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
      let monthStart = getNewMoonDay(k + 1, timeZone);
      if (monthStart > dayNumber) {
        monthStart = getNewMoonDay(k, timeZone);
      }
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
      const diff = Math.floor((monthStart - a11) / 29);
      let lunarLeap = 0;
      let lunarMonth = diff + 11;
      if (b11 - a11 > 365) {
        const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
        if (diff >= leapMonthDiff) {
          lunarMonth = diff + 10;
          if (diff === leapMonthDiff) {
            lunarLeap = 1;
          }
        }
      }
      if (lunarMonth > 12) {
        lunarMonth -= 12;
      }
      if (lunarMonth >= 11 && diff < 4) {
        lunarYear -= 1;
      }
      return { lunarDay, lunarMonth, lunarYear, lunarLeap, dayNumber };
    }

    function getSexagenaryIndex(canIdx, chiIdx) {
      for (let i = 0; i < 60; i++) {
        if (i % 10 === canIdx && i % 12 === chiIdx) return i;
      }
      return 0;
    }

    function getZodiacSign(dd, mm) {
      const signs = [
        { name: `Ma Kết`, en: `Capricorn`, el: `Đất`, mod: `Khởi Xướng`, planet: `Thổ Tinh`, house: 10, start: [12, 22], end: [1, 19] },
        { name: `Bảo Bình`, en: `Aquarius`, el: `Khí`, mod: `Kiên Định`, planet: `Thiên Vương Tinh`, house: 11, start: [1, 20], end: [2, 18] },
        { name: `Song Ngư`, en: `Pisces`, el: `Nước`, mod: `Linh Hoạt`, planet: `Hải Vương / Mộc Tinh`, house: 12, start: [2, 19], end: [3, 20] },
        { name: `Bạch Dương`, en: `Aries`, el: `Lửa`, mod: `Khởi Xướng`, planet: `Hỏa Tinh`, house: 1, start: [3, 21], end: [4, 19] },
        { name: `Kim Ngưu`, en: `Taurus`, el: `Đất`, mod: `Kiên Định`, planet: `Kim Tinh`, house: 2, start: [4, 20], end: [5, 20] },
        { name: `Song Tử`, en: `Gemini`, el: `Khí`, mod: `Linh Hoạt`, planet: `Thủy Tinh`, house: 3, start: [5, 21], end: [6, 20] },
        { name: `Cự Giải`, en: `Cancer`, el: `Nước`, mod: `Khởi Xướng`, planet: `Mặt Trăng`, house: 4, start: [6, 21], end: [7, 22] },
        { name: `Sư Tử`, en: `Leo`, el: `Lửa`, mod: `Kiên Định`, planet: `Mặt Trời`, house: 5, start: [7, 23], end: [8, 22] },
        { name: `Xử Nữ`, en: `Virgo`, el: `Đất`, mod: `Linh Hoạt`, planet: `Thủy Tinh`, house: 6, start: [8, 23], end: [9, 22] },
        { name: `Thiên Bình`, en: `Libra`, el: `Khí`, mod: `Khởi Xướng`, planet: `Kim Tinh`, house: 7, start: [9, 23], end: [10, 22] },
        { name: `Bọ Cạp`, en: `Scorpio`, el: `Nước`, mod: `Kiên Định`, planet: `Diêm Vương / Hỏa Tinh`, house: 8, start: [10, 23], end: [11, 21] },
        { name: `Nhân Mã`, en: `Sagittarius`, el: `Lửa`, mod: `Linh Hoạt`, planet: `Mộc Tinh`, house: 9, start: [11, 22], end: [12, 21] }
      ];
      for (const s of signs) {
        if (s.start[0] === 12) {
          if ((mm === 12 && dd >= s.start[1]) || (mm === 1 && dd <= s.end[1])) return s;
        } else {
          if ((mm === s.start[0] && dd >= s.start[1]) || (mm === s.end[0] && dd <= s.end[1])) return s;
        }
      }
      return signs[0];
    }

    function reduceNumerology(num, keepMasters = true) {
      let n = num;
      while (n > 9) {
        if (keepMasters && (n === 11 || n === 22 || n === 33)) return n;
        n = String(n).split(``).reduce((acc, ch) => acc + Number(ch), 0);
      }
      return n;
    }

    function stripVietnameseAccents(str) {
      return str.normalize(`NFD`).replace(/[\u0300-\u036f]/g, ``).replace(/đ/g, `d`).replace(/Đ/g, `D`).toUpperCase();
    }

    function computeNameNumerology(name) {
      const clean = stripVietnameseAccents(name).replace(/[^A-Z]/g, ``);
      if (!clean) return null;
      const pyMap = {
        A:1, J:1, S:1, B:2, K:2, T:2, C:3, L:3, U:3,
        D:4, M:4, V:4, E:5, N:5, W:5, F:6, O:6, X:6,
        G:7, P:7, Y:7, H:8, Q:8, Z:8, I:9, R:9
      };
      const vowels = new Set([`A`, `E`, `I`, `O`, `U`, `Y`]);
      let total = 0, soul = 0, pers = 0;
      for (const ch of clean) {
        const val = pyMap[ch] || 0;
        total += val;
        if (vowels.has(ch)) soul += val;
        else pers += val;
      }
      return {
        destiny: reduceNumerology(total, true),
        soul: reduceNumerology(soul, true),
        personality: reduceNumerology(pers, true)
      };
    }

    function formatMasterDisplay(val) {
      if (val === 11) return `11/2`;
      if (val === 22) return `22/4`;
      if (val === 33) return `33/6`;
      return String(val);
    }

    function computeFullProfileData(dobStr, hourChiIdx, gender, fullName) {
      const parts = dobStr.split(`-`).map(Number);
      if (parts.length !== 3 || parts.some(isNaN)) return null;
      const [yy, mm, dd] = parts;
      if (yy < 1920 || yy > 2050) return null;

      // 1. Lunar Calendar for Tu Vi
      const lunar = convertSolar2Lunar(dd, mm, yy, 7);
      const tuViYearCan = ((lunar.lunarYear - 4) % 10 + 10) % 10;
      const tuViYearChi = ((lunar.lunarYear - 4) % 12 + 12) % 12;
      const sexagIdx = getSexagenaryIndex(tuViYearCan, tuViYearChi);
      const napAm = NAP_AM[sexagIdx];

      // 2. Solar Term (Tiet Khi) for Ba Tu Four Pillars
      const sunDeg = getSunLongitudeDeg(lunar.dayNumber + 0.5, 7);
      // Year changes at Lap Xuan (315 deg)
      let baTuYear = yy;
      if (mm <= 2 && (sunDeg >= 270 && sunDeg < 315)) {
        baTuYear = yy - 1;
      }
      const btYearCan = ((baTuYear - 4) % 10 + 10) % 10;
      const btYearChi = ((baTuYear - 4) % 12 + 12) % 12;

      // Month Chi based on Solar Longitude (315->Dần(2), 345->Mão(3), 15->Thìn(4)...)
      const shiftedDeg = (sunDeg - 315 + 360) % 360;
      const monthOffset = Math.floor(shiftedDeg / 30); // 0=Dần, 1=Mão...
      const btMonthChi = (2 + monthOffset) % 12;
      // Ngu Ho Don from btYearCan: Giap/Ky->Binh(2), At/Canh->Mau(4), Binh/Tan->Canh(6), Dinh/Nham->Nham(8), Mau/Quy->Giap(0)
      const btMonthStartCan = ((btYearCan % 5) * 2 + 2) % 10;
      const btMonthCan = (btMonthStartCan + monthOffset) % 10;

      // Day Pillar from JDN
      const btDayCan = ((lunar.dayNumber + 9) % 10 + 10) % 10;
      const btDayChi = ((lunar.dayNumber + 1) % 12 + 12) % 12;

      // Hour Pillar using Ngu Thu Don
      const btHourStartCan = ((btDayCan % 5) * 2) % 10;
      const btHourCan = (btHourStartCan + hourChiIdx) % 10;
      const btHourChi = hourChiIdx;

      // 3. Am Duong Nam Nu & Cung Phi Bat Trach
      const isYangCan = tuViYearCan % 2 === 0;
      const amDuongLabel = `${isYangCan ? `Dương` : `Âm`} ${gender === `Nam` ? `Nam` : `Nữ`}`;
      let yearDigitSum = reduceNumerology(String(lunar.lunarYear).split(``).reduce((a, b) => a + Number(b), 0), false);
      let cungPhiNum;
      if (gender === `Nam`) {
        cungPhiNum = 11 - yearDigitSum;
        if (cungPhiNum > 9) cungPhiNum = reduceNumerology(cungPhiNum, false);
        if (cungPhiNum === 5) cungPhiNum = 2; // Khon
      } else {
        cungPhiNum = reduceNumerology(yearDigitSum + 4, false);
        if (cungPhiNum === 5) cungPhiNum = 8; // Can
      }
      const cungPhiText = CUNG_PHI_NAMES[cungPhiNum] || `Lục Càn`;

      // 4. Tu Vi An Menh, An Than, Ngu Hanh Cuc & 14 Chinh Tinh
      const monthPalace = (2 + (lunar.lunarMonth - 1)) % 12;
      const menhChi = ((monthPalace - hourChiIdx) % 12 + 12) % 12;
      const thanChi = (monthPalace + hourChiIdx) % 12;
      const thanRelativeIdx = ((thanChi - menhChi) % 12 + 12) % 12;
      const thanPalaceName = PALACE_NAMES[thanRelativeIdx];

      // Can of Menh Palace via Ngu Ho Don from Tu Vi Year Can
      const tvDanCan = ((tuViYearCan % 5) * 2 + 2) % 10;
      const menhOffsetFromDan = ((menhChi - 2) % 12 + 12) % 12;
      const menhCan = (tvDanCan + menhOffsetFromDan) % 10;

      // Cuc calculation
      const canVal = Math.floor(menhCan / 2) + 1; // 1..5
      const chiPair = menhChi % 6; // 0,1->0; 2,3->1; 4,5->2
      const chiVal = Math.floor(chiPair / 2);
      let cucSum = (canVal + chiVal) % 5;
      if (cucSum === 0) cucSum = 5;
      const cucCodeMap = { 1: 4, 2: 2, 3: 6, 4: 5, 5: 3 }; // Kim=4, Thuy=2, Hoa=6, Tho=5, Moc=3
      const cucNum = cucCodeMap[cucSum];
      const cucName = CUC_NAMES[cucNum];

      // Place Tu Vi Star
      let x = 0;
      while ((lunar.lunarDay + x) % cucNum !== 0) x++;
      const q = (lunar.lunarDay + x) / cucNum;
      let tvPos = (2 + q - 1) % 12;
      if (x % 2 === 1) tvPos = ((tvPos - x) % 12 + 12) % 12;
      else tvPos = (tvPos + x) % 12;

      const tpPos = ((4 - tvPos) % 12 + 12) % 12;

      // Map 14 stars to Chi indices (0..11)
      const starsByChi = Array.from({ length: 12 }, () => []);
      const addStar = (pos, name) => starsByChi[((pos % 12) + 12) % 12].push(name);
      addStar(tvPos, `Tử Vi`);
      addStar(tvPos - 1, `Thiên Cơ`);
      addStar(tvPos - 3, `Thái Dương`);
      addStar(tvPos - 4, `Vũ Khúc`);
      addStar(tvPos - 5, `Thiên Đồng`);
      addStar(tvPos - 8, `Liêm Trinh`);

      addStar(tpPos, `Thiên Phủ`);
      addStar(tpPos + 1, `Thái Âm`);
      addStar(tpPos + 2, `Tham Lang`);
      addStar(tpPos + 3, `Cự Môn`);
      addStar(tpPos + 4, `Thiên Tướng`);
      addStar(tpPos + 5, `Thiên Lương`);
      addStar(tpPos + 6, `Thất Sát`);
      addStar(tpPos + 10, `Phá Quân`);

      const menhStars = starsByChi[menhChi];
      const thanStars = starsByChi[thanChi];
      const tuHoa = TU_HOA_MAP[tuViYearCan];

      // 5. Numerology & Zodiac
      const allDigits = `${dd}${mm}${yy}`.split(``).reduce((a, b) => a + Number(b), 0);
      const lifePath = reduceNumerology(allDigits, true);
      const birthDayNum = reduceNumerology(dd, true);
      const attitudeNum = reduceNumerology(dd + mm, false);
      const nameNums = computeNameNumerology(fullName || ``);
      const zodiac = getZodiacSign(dd, mm);

      // Hoa Cai check (Dan Ngo Tuat -> Tuat(10), Than Ty Thin -> Thin(4), Ty Dau Suu -> Suu(1), Hoi Mao Mui -> Mui(7))
      const hcMap = { 2:10, 6:10, 10:10, 8:4, 0:4, 4:4, 5:1, 9:1, 1:1, 11:7, 3:7, 7:7 };
      const hcYearTarget = hcMap[btYearChi];
      const hcCount = [btYearChi, btMonthChi, btDayChi, btHourChi].filter(c => c === hcYearTarget).length;

      return {
        fullName: (fullName || `Khách tham chiếu`).trim(),
        dobStr,
        dd, mm, yy,
        hourChiIdx,
        gender,
        lunar,
        tuViYearCan, tuViYearChi,
        napAm,
        amDuongLabel,
        cungPhiText,
        menhChi, menhCan,
        thanChi, thanPalaceName,
        cucNum, cucName,
        tvPos, tpPos,
        starsByChi,
        menhStars,
        thanStars,
        tuHoa,
        pillars: [
          { label: `Năm`, can: btYearCan, chi: btYearChi },
          { label: `Tháng`, can: btMonthCan, chi: btMonthChi },
          { label: `Ngày (Nhật Chủ)`, can: btDayCan, chi: btDayChi, isDay: true },
          { label: `Giờ`, can: btHourCan, chi: btHourChi }
        ],
        hcCount,
        hcChiName: CHI[hcYearTarget],
        lifePath,
        birthDayNum,
        attitudeNum,
        nameNums,
        zodiac
      };
    }

    // =========================================================================
    // 2. CALCULATOR UI RENDERER & PERSISTENCE
    // =========================================================================
    let currentCalculated = null;
    let savedProfiles = [];

    const LIFE_PATH_SUMMARY = {
      1: `Đường đời 1 mang năng lượng tiên phong, tự chủ và bản lĩnh lãnh đạo độc lập.`,
      2: `Đường đời 2 đề cao sự hài hòa, lắng nghe, ngoại giao và kết nối cảm xúc tinh tế.`,
      3: `Đường đời 3 thiên về ngôn ngữ, sáng tạo nghệ thuật và khả năng truyền cảm hứng.`,
      4: `Đường đời 4 đại diện cho kỷ luật, quy trình hệ thống và kiến tạo nền tảng bền vững.`,
      5: `Đường đời 5 mang năng lượng tự do, cải cách, trải nghiệm đa chiều và phá bỏ lối mòn.`,
      6: `Đường đời 6 gắn với trách nhiệm gia đình, phụng sự cộng đồng và thẩm mỹ chăm sóc.`,
      7: `Đường đời 7 hướng nội sâu sắc, chiêm nghiệm triết lý, khoa học và trực giác tâm linh.`,
      8: `Đường đời 8 hướng tới quản trị tài chính, quyền lực thực thi và thành tựu vật chất.`,
      9: `Đường đời 9 mang tư tưởng nhân đạo, tổng kết tri thức và cống hiến cho tập thể.`,
      11: `Đường đời Master 11/2 mang tần số trực giác khai thị và sứ mệnh kết nối tâm thức.`,
      22: `Đường đời Master 22/4 là bậc thầy kiến tạo vĩ mô, biến lý tưởng lớn thành hiện thực.`,
      33: `Đường đời Master 33/6 biểu trưng cho tình thương phổ quát và năng lực chữa lành.`
    };

    function setCalcStatus(msg, type = ``) {
      const el = document.getElementById(`calc-status`);
      if (!el) return;
      el.textContent = msg;
      el.className = `status-note` + (type ? ` is-${type}` : ``);
    }

    function computeProfile() {
      const dobEl = document.getElementById(`inp-dob`);
      const hourEl = document.getElementById(`inp-hour`);
      const genderEl = document.getElementById(`inp-gender`);
      const nameEl = document.getElementById(`inp-name`);
      if (!dobEl || !hourEl || !genderEl) return;

      const data = computeFullProfileData(
        dobEl.value,
        Number(hourEl.value),
        genderEl.value,
        nameEl ? nameEl.value : ``
      );

      if (!data) {
        setCalcStatus(`Vui lòng chọn ngày sinh hợp lệ trong khoảng từ 1920 đến 2050 để quy đổi lịch pháp.`, `error`);
        return;
      }

      currentCalculated = data;
      setCalcStatus(``);

      const elAmDuong = document.getElementById(`res-amduong-badge`);
      if (elAmDuong) elAmDuong.textContent = `${data.amDuongLabel} · ${data.cucName}`;

      const leapTag = data.lunar.lunarLeap ? ` (Nhuận)` : ``;
      const elLunar = document.getElementById(`res-lunar`);
      if (elLunar) {
        elLunar.textContent = `${String(data.lunar.lunarDay).padStart(2, `0`)}/${String(data.lunar.lunarMonth).padStart(2, `0`)}${leapTag} ${CAN[data.tuViYearCan]} ${CHI[data.tuViYearChi]}`;
      }

      const elNapAm = document.getElementById(`res-napam`);
      if (elNapAm) elNapAm.textContent = `${data.napAm} · Cung Phi: ${data.cungPhiText}`;

      const elCuc = document.getElementById(`res-cuc`);
      if (elCuc) elCuc.textContent = data.cucName;

      const elMenthThan = document.getElementById(`res-menhthan`);
      if (elMenthThan) {
        elMenthThan.textContent = `Mệnh tại ${CHI[data.menhChi]} (${CAN[data.menhCan]} ${CHI[data.menhChi]}) · Thân cư ${data.thanPalaceName} (${CHI[data.thanChi]})`;
      }

      const elStar = document.getElementById(`res-star`);
      if (elStar) {
        elStar.textContent = data.menhStars.length ? data.menhStars.join(` – `) : `Vô Chính Diệu`;
      }

      const elTuViPos = document.getElementById(`res-tuvi-pos`);
      if (elTuViPos) {
        elTuViPos.textContent = `Tử Vi tại ${CHI[data.tvPos]} · Kỵ: ${data.tuHoa.ky} · Lộc: ${data.tuHoa.loc}`;
      }

      const elNum = document.getElementById(`res-numerology`);
      if (elNum) {
        const smStr = data.nameNums ? ` · SM ${formatMasterDisplay(data.nameNums.destiny)}` : ``;
        elNum.textContent = `ĐĐ ${formatMasterDisplay(data.lifePath)} · NS ${formatMasterDisplay(data.birthDayNum)}${smStr}`;
      }

      const elZodiac = document.getElementById(`res-zodiac`);
      if (elZodiac) {
        elZodiac.textContent = `${data.zodiac.name} (${data.zodiac.el} · ${data.zodiac.mod} · Cung ${data.zodiac.house})`;
      }

      const pillarsEl = document.getElementById(`res-pillars`);
      if (pillarsEl) {
        pillarsEl.innerHTML = data.pillars.map(p => `
          <div class="pillar-card ${p.isDay ? `is-day` : ``}">
            <span class="coord-label">Trụ ${p.label}</span>
            <span class="pillar-stem">${CAN[p.can]} <small style="font-size:0.75rem;color:var(--on-surface-variant)">(${CAN_HANH[p.can]})</small></span>
            <span class="pillar-branch">${CHI[p.chi]} <small style="font-size:0.75rem;color:var(--on-surface-variant)">(${CHI_HANH[p.chi]})</small></span>
          </div>
        `).join(``);
      }

      const interpEl = document.getElementById(`res-interpretation`);
      if (interpEl) {
        const menhDesc = data.menhStars.length
          ? `Mệnh tọa tại cung ${CHI[data.menhChi]} có chính tinh ${data.menhStars.join(`, `)}`
          : `Mệnh tại ${CHI[data.menhChi]} thuộc thế Vô Chính Diệu (cần xét chính tinh xung chiếu tại ${CHI[(data.menhChi + 6) % 12]})`;
        const thanDesc = `Thân cư ${data.thanPalaceName} tại ${CHI[data.thanChi]} (${data.thanStars.length ? data.thanStars.join(`, `) : `Vô Chính Diệu`})`;
        const hoaCaiDesc = data.hcCount > 0
          ? `Trong Tứ Trụ xuất hiện ${data.hcCount === 2 ? `Song ` : data.hcCount > 2 ? `${data.hcCount} ` : ``}Hoa Cái tại cung ${data.hcChiName}, gia tăng trực giác, thẩm mỹ và duyên nghiên cứu chuyên sâu.`
          : `Tứ Trụ lấy Nhật Chủ ${CAN[data.pillars[2].can]} ${CHI[data.pillars[2].chi]} làm trung tâm, sinh vào tháng ${CHI[data.pillars[1].chi]}.`;
        const lpText = LIFE_PATH_SUMMARY[data.lifePath] || ``;
        const nameExtra = data.nameNums
          ? ` Chỉ số Sứ mệnh từ họ tên đạt ${formatMasterDisplay(data.nameNums.destiny)} (Linh hồn ${formatMasterDisplay(data.nameNums.soul)}, Nhân cách ${formatMasterDisplay(data.nameNums.personality)}).`
          : ``;

        interpEl.textContent = `${data.fullName} (${data.amDuongLabel}, bản mệnh ${data.napAm}, ${data.cucName}) có ${menhDesc}; ${thanDesc}. Năm Can ${CAN[data.tuViYearCan]} đưa Hóa Lộc về ${data.tuHoa.loc} và Hóa Kỵ tại ${data.tuHoa.ky}. ${hoaCaiDesc} Kết hợp Thần Số Học: ${lpText} Chỉ số Ngày sinh ${formatMasterDisplay(data.birthDayNum)}, Thái độ ${data.attitudeNum}, Mặt Trời ${data.zodiac.name} (${data.zodiac.el}).${nameExtra}`;
      }
    }

    function loadSamplePreset() {
      const dobEl = document.getElementById(`inp-dob`);
      const hourEl = document.getElementById(`inp-hour`);
      const genderEl = document.getElementById(`inp-gender`);
      const nameEl = document.getElementById(`inp-name`);
      if (nameEl) nameEl.value = `Trần Minh Hiếu`;
      if (dobEl) dobEl.value = `2003-07-29`;
      if (hourEl) hourEl.value = `4`;
      if (genderEl) genderEl.value = `Nam`;
      computeProfile();
      setCalcStatus(`Đã nạp hồ sơ chuẩn của Trần Minh Hiếu (29/07/2003 · Giờ Thìn).`, `success`);
    }

    function loadTodayPreset() {
      const dobEl = document.getElementById(`inp-dob`);
      const hourEl = document.getElementById(`inp-hour`);
      const genderEl = document.getElementById(`inp-gender`);
      const nameEl = document.getElementById(`inp-name`);
      if (nameEl) nameEl.value = `Khảo sát Nhật Thời`;
      if (dobEl) dobEl.value = `2026-12-19`;
      if (hourEl) hourEl.value = `6`;
      if (genderEl) genderEl.value = `Nam`;
      computeProfile();
      setCalcStatus(`Đã quy đổi mốc thời gian hiện tại 19/12/2026 (Bính Ngọ).`, `success`);
    }

    async function persistState() {
      if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === `function`) {
        await window.notebookAppApi.setAppState({
          savedProfiles: savedProfiles
        });
      }
    }

    function renderSavedProfiles() {
      const container = document.getElementById(`saved-profiles-container`);
      if (!container) return;
      if (!savedProfiles.length) {
        container.innerHTML = `<div class="observation-well" style="font-size:0.85rem;color:var(--on-surface-variant);">Chưa có hồ sơ nào được lưu. Nhấn "Lưu vào sổ tay" để lưu nhanh lá số đang tính.</div>`;
        return;
      }
      container.innerHTML = savedProfiles.map((item, idx) => `
        <div class="saved-item">
          <div class="saved-item-meta">
            <strong style="font-size:0.9rem;color:var(--on-surface);">${item.fullName}</strong>
            <span class="coord-label" style="font-size:0.7rem;">${item.dobStr} · Giờ ${CHI[item.hourChiIdx]} · ${item.cucName} · ĐĐ ${formatMasterDisplay(item.lifePath)}</span>
          </div>
          <div style="display:flex;gap:var(--space-xs);">
            <button type="button" class="btn" style="min-height:44px;padding:var(--space-xs) var(--space-sm);" onclick="loadSavedProfile(${idx})">Nạp</button>
            <button type="button" class="btn" style="min-height:44px;padding:var(--space-xs) var(--space-sm);color:var(--error);" onclick="deleteSavedProfile(${idx})">Xóa</button>
          </div>
        </div>
      `).join(``);
    }

    async function saveCurrentProfile() {
      if (!currentCalculated) return;
      const entry = {
        fullName: currentCalculated.fullName,
        dobStr: currentCalculated.dobStr,
        hourChiIdx: currentCalculated.hourChiIdx,
        gender: currentCalculated.gender,
        cucName: currentCalculated.cucName,
        lifePath: currentCalculated.lifePath
      };
      savedProfiles.unshift(entry);
      if (savedProfiles.length > 8) savedProfiles = savedProfiles.slice(0, 8);
      renderSavedProfiles();
      await persistState();
      setCalcStatus(`Đã lưu hồ sơ "${entry.fullName}" vào sổ tay phiên làm việc.`, `success`);
    }

    function loadSavedProfile(idx) {
      const item = savedProfiles[idx];
      if (!item) return;
      const nameEl = document.getElementById(`inp-name`);
      const dobEl = document.getElementById(`inp-dob`);
      const hourEl = document.getElementById(`inp-hour`);
      const genderEl = document.getElementById(`inp-gender`);
      if (nameEl) nameEl.value = item.fullName;
      if (dobEl) dobEl.value = item.dobStr;
      if (hourEl) hourEl.value = String(item.hourChiIdx);
      if (genderEl) genderEl.value = item.gender;
      computeProfile();
      setCalcStatus(`Đã nạp lại hồ sơ "${item.fullName}".`, `success`);
    }

    async function deleteSavedProfile(idx) {
      savedProfiles.splice(idx, 1);
      renderSavedProfiles();
      await persistState();
      setCalcStatus(`Đã xóa hồ sơ khỏi danh sách lưu.`, ``);
    }

    function exportCurrentCsv() {
      if (!currentCalculated) return;
      const d = currentCalculated;
      const rows = [
        [`Truong`, `Gia tri`],
        [`Ho ten`, d.fullName],
        [`Duong lich`, d.dobStr],
        [`Am lich`, `${d.lunar.lunarDay}/${d.lunar.lunarMonth}/${d.lunar.lunarYear}`],
        [`Gio sinh`, CHI[d.hourChiIdx]],
        [`Am Duong`, d.amDuongLabel],
        [`Nap Am`, d.napAm],
        [`Ngu Hanh Cuc`, d.cucName],
        [`Cung Menh`, `${CHI[d.menhChi]} (${d.menhStars.join(` / `)})`],
        [`Cung Than`, `${d.thanPalaceName} tai ${CHI[d.thanChi]}`],
        [`Tu Tru`, d.pillars.map(p => `${CAN[p.can]} ${CHI[p.chi]}`).join(` - `)],
        [`Than So Hoc`, `Duong doi ${formatMasterDisplay(d.lifePath)} | Ngay sinh ${formatMasterDisplay(d.birthDayNum)}`],
        [`Mat Troi`, `${d.zodiac.name} (${d.zodiac.el})`]
      ];
      const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, `""`)}"`).join(`,`)).join(`\n`);
      if (window.notebookAppApi && typeof window.notebookAppApi.triggerFileDownload === `function`) {
        window.notebookAppApi.triggerFileDownload({
          content: csv,
          contentType: `text/csv`,
          encoding: `UTF-8`,
          filename: `menh_ly_${d.dobStr}.csv`
        });
        setCalcStatus(`Đã xuất tệp CSV tổng hợp thông số bản mệnh.`, `success`);
      } else {
        setCalcStatus(`Chế độ xuất tệp khả dụng khi chạy trong môi trường Gemini Notebook.`, ``);
      }
    }

    // =========================================================================
    // 3. TRẦN MINH HIẾU 12-PALACE INTERACTIVE TỬ VI CHART
    // =========================================================================
    const HIEU_PALACES = [
      {
        chi: `Tỵ`, gridCol: 1, gridRow: 1, name: `Phụ Mẫu`, age: `15–24`,
        major: [`Thiên Cơ`], subs: [`Thiên Việt`, `Bạch Hổ`], hoa: ``,
        desc: `Cung Phụ Mẫu tại Tỵ có Thiên Cơ chủ cha mẹ thông minh, lanh lợi, thường có sự biến động hoặc di chuyển trong công việc. Thiên Cơ thuộc Mộc tại Tỵ Hỏa sinh xuất nên mối quan hệ giữa hai thế hệ thiên về trao đổi lý trí hơn là biểu lộ cảm xúc.`,
        rel: `Nhị hợp Thân (Quan Lộc Phá Quân), tam hợp Dậu–Sửu (Nô Bộc – Tử Tức Cự Môn Hóa Quyền): gia phong coi trọng học vấn và sự rèn giũa tự lập.`
      },
      {
        chi: `Ngọ`, gridCol: 2, gridRow: 1, name: `Phúc Đức`, age: `25–34`,
        major: [`Tử Vi`], subs: [`Tả Phụ`, `Thiên Khôi`], hoa: ``,
        desc: `Cung Phúc Đức tại Ngọ là cách cục Tử Vi độc tọa miếu vượng (Tử Vi Cư Ngọ). Đây là điểm tựa tinh thần quý giá nhất trên toàn bộ lá số: nội tâm có chuẩn mực cao, dòng họ có truyền thống danh giá hoặc quý nhân âm thầm nâng đỡ mỗi khi Mệnh Thất Sát gặp áp lực.`,
        rel: `Tam hợp Dần (Thiên Tướng) – Tuất (Liêm Trinh Thiên Phủ) hội thành thế Tử Phủ Vũ Tướng ở tầng Phúc–Di–Phối, cân bằng lại bộ Sát Phá Tham đầy sóng gió của Mệnh–Tài–Quan.`
      },
      {
        chi: `Mùi`, gridCol: 3, gridRow: 1, name: `Điền Trạch`, age: `35–44`,
        major: [`Vô Chính Diệu`], subs: [`Hóa Lộc (chiếu)`, `Lộc Tồn (hội)`], hoa: `Thái Tuế 2027`,
        desc: `Cung Điền Trạch tại Mùi Vô Chính Diệu, mượn chính tinh xung chiếu tại Sửu là Cự Môn Hóa Quyền. Nhà cửa, bất động sản hình thành chậm mà chắc qua quá trình tự tay gây dựng; năm 2027 Đinh Mùi lưu niên nhập cung này kích hoạt Song Hoa Cái.`,
        rel: `Đối xung Sửu (Cự Môn Hóa Quyền), tam hợp Hợi (Thái Âm Hóa Khoa) – Mão (Thiên Lương): có duyên sở hữu bất động sản nhờ uy tín chuyên môn hoặc nghiên cứu.`
      },
      {
        chi: `Thân`, gridCol: 4, gridRow: 1, name: `Quan Lộc`, age: `45–54`,
        major: [`Phá Quân`], subs: [`Văn Xương`, `Hồng Loan`], hoa: `Hóa Lộc (Quý)`,
        desc: `Quan Lộc tại Thân có Phá Quân đắc Hóa Lộc năm Quý: sự nghiệp mang tính đột phá, cải tổ, tiên phong trong các lĩnh vực mới (công nghệ, chiến lược, tài chính hoặc tự chủ thương hiệu). Hóa Lộc giúp biến sự phá cách của Phá Quân thành nguồn lực sinh tài.`,
        rel: `Nằm trong tam hợp Sát – Phá – Tham cùng Mệnh (Thất Sát tại Thìn) và Thân cư Tài Bạch (Tham Lang Hóa Kỵ tại Tý): sự nghiệp là đòn bẩy chuyển hóa áp lực tài chính.`
      },
      {
        chi: `Thìn`, gridCol: 1, gridRow: 2, name: `MỆNH`, age: `5–14`, isMenh: true,
        major: [`Thất Sát`], subs: [`Thổ Ngũ Cục`, `Địa Võng`], hoa: `Trụ Cốt Cách`,
        desc: `Mệnh tại Thìn (Thiên La Địa Võng) có Thất Sát miếu vượng, đồng hành Thổ với Thổ Ngũ Cục (Bính Thìn · Sa Trung Thổ). Chủ tính cách độc lập, quyết đoán, chịu áp lực giỏi, ghét sự ràng buộc khuôn sáo và có khuynh hướng tự lập sớm. Phối hợp Đường đời 5 tạo bản lĩnh dám thử nghiệm.`,
        rel: `Xung chiếu Thiên Di tại Tuất (Liêm Trinh – Thiên Phủ), tam hợp Tài Bạch tại Tý (Tham Lang Hóa Kỵ) và Quan Lộc tại Thân (Phá Quân Hóa Lộc): bộ Sát Phá Tham điển hình.`
      },
      {
        chi: `Dậu`, gridCol: 4, gridRow: 2, name: `Nô Bộc`, age: `55–64`,
        major: [`Vô Chính Diệu`], subs: [`Đà La`, `Thiên Hình`], hoa: ``,
        desc: `Cung Nô Bộc tại Dậu Vô Chính Diệu, chịu ảnh hưởng từ Thiên Lương tại Mão xung chiếu. Bạn bè, cộng sự ít về số lượng nhưng có chiều sâu chuyên môn; cần chọn lọc kỹ đối tác hợp tác dài hạn để tránh hiểu lầm trong phân chia quyền lợi.`,
        rel: `Tam hợp Tỵ (Thiên Cơ) – Sửu (Cự Môn Hóa Quyền): giao tiếp với cộng sự thiên về tranh luận học thuật và nguyên tắc công việc.`
      },
      {
        chi: `Mão`, gridCol: 1, gridRow: 3, name: `Huynh Đệ`, age: `115–124`,
        major: [`Thiên Lương`], subs: [`Thái Dương (xung/giáp)`], hoa: ``,
        desc: `Cung Huynh Đệ tại Mão có Thiên Lương miếu vượng (Nhật Nguyệt tịnh minh hỗ trợ): anh chị em hoặc bạn tri kỷ có tư duy chín chắn, hay đóng vai trò cố vấn, che chở về mặt định hướng đạo lý và tinh thần.`,
        rel: `Tam hợp Hợi (Thái Âm Hóa Khoa) – Mùi (Điền Trạch): mạng lưới thân hữu gắn kết qua tri thức và sự tin cậy bền lâu.`
      },
      {
        chi: `Tuất`, gridCol: 4, gridRow: 3, name: `Thiên Di`, age: `65–74`,
        major: [`Liêm Trinh`, `Thiên Phủ`], subs: [`Thiên La`], hoa: ``,
        desc: `Cung Thiên Di tại Tuất có song tinh Liêm Trinh – Thiên Phủ đối xung Mệnh Thất Sát: khi bước ra môi trường xã hội rộng lớn sẽ bộc lộ phong thái đĩnh đạc, nguyên tắc và khả năng quản lý hệ thống, dễ gặp đối tác có thực quyền.`,
        rel: `Đối xung trực tiếp Mệnh (Thất Sát tại Thìn), tam hợp Ngọ (Tử Vi) – Dần (Thiên Tướng): càng đi xa hoặc hoạt động ở quy mô lớn càng dễ phát huy thế mạnh.`
      },
      {
        chi: `Dần`, gridCol: 1, gridRow: 4, name: `Phu Thê`, age: `105–114`,
        major: [`Thiên Tướng`], subs: [`Hữu Bật`, `Cô Thần`], hoa: ``,
        desc: `Cung Phu Thê tại Dần có Thiên Tướng miếu địa: người bạn đời thường có tác phong chỉnh tề, đáng tin cậy, biết quán xuyến và giữ thể diện chung. Tuy nhiên Mệnh Thất Sát – Thân Tham Lang Hóa Kỵ đòi hỏi sự thấu hiểu và không gian tự do tôn trọng lẫn nhau.`,
        rel: `Tam hợp Ngọ (Tử Vi) – Tuất (Liêm Phủ): hôn nhân bền vững hơn khi cả hai cùng chia sẻ lý tưởng và kết hôn ở độ tuổi chín chắn.`
      },
      {
        chi: `Sửu`, gridCol: 2, gridRow: 4, name: `Tử Tức`, age: `95–104`,
        major: [`Cự Môn`], subs: [`Văn Khúc`], hoa: `Hóa Quyền (Quý)`,
        desc: `Cung Tử Tức tại Sửu có Cự Môn gặp Hóa Quyền năm Quý: hậu duệ hoặc học trò/đệ tử có khả năng ăn nói sắc bén, tư duy phản biện mạnh và chủ kiến rõ ràng. Cự Môn Hóa Quyền biến khẩu thiệt thành uy tín thuyết phục.`,
        rel: `Tam hợp Tỵ (Thiên Cơ) – Dậu (Nô Bộc): môi trường giáo dục thế hệ sau đề cao tư duy logic và tính tự chủ.`
      },
      {
        chi: `Tý`, gridCol: 3, gridRow: 4, name: `THÂN · Tài Bạch`, age: `85–94`, isThan: true,
        major: [`Tham Lang`], subs: [`Đào Hoa`, `Kình Dương (hội)`], hoa: `Hóa Kỵ (Quý)`,
        desc: `Trọng tâm hậu vận nằm ở Thân cư Tài Bạch tại Tý với Tham Lang Hóa Kỵ (Can Quý: Phá Cự Âm Tham). Tham Lang tại Tý vốn là cách Đào Hoa Thủy vượng ham muốn trải nghiệm và tài chính; khi gặp Hóa Kỵ lại trở thành bộ lọc bắt buộc phải tiết chế tham vọng, tránh đầu cơ ngắn hạn và biến đam mê thành kỹ năng chuyên môn sâu.`,
        rel: `Tam hợp Thìn (Mệnh Thất Sát) – Thân (Quan Lộc Phá Quân Hóa Lộc): nguồn tiền bền vững nhất đến từ sự đột phá nghề nghiệp (Phá Quân Hóa Lộc) thay vì may rủi.`
      },
      {
        chi: `Hợi`, gridCol: 4, gridRow: 4, name: `Tật Ách`, age: `75–84`,
        major: [`Thái Âm`], subs: [`Thiên Y`, `Giải Thần`], hoa: `Hóa Khoa (Quý)`,
        desc: `Cung Tật Ách tại Hợi có Thái Âm miếu địa gặp Hóa Khoa năm Quý (Nguyệt Lãng Thiên Môn): Hóa Khoa tại Tật Ách là sao giải ách hàng đầu, giúp vượt qua bệnh tật hoặc rủi ro bất ngờ nhờ gặp đúng thầy đúng thuốc và có kiến thức dưỡng sinh khoa học. Chú ý cân bằng thần kinh, giấc ngủ và thận thủy.`,
        rel: `Tam hợp Mão (Thiên Lương) – Mùi (Điền Trạch): tự chăm sóc sức khỏe tinh thần và lối sống điều độ sẽ hóa giải phần lớn áp lực của Thổ vượng.`
      }
    ];

    let activePalaceChi = `Thìn`;

    function renderHieuTuViGrid() {
      const grid = document.getElementById(`hieu-tuvi-grid`);
      if (!grid) return;

      const centerHtml = `
        <div class="tuvi-center">
          <div>
            <span class="coord-label">Thiên Bàn · Lá Số Mẫu</span>
            <h3 class="tuvi-center-title">Trần Minh Hiếu</h3>
          </div>
          <div class="tuvi-center-meta">
            <div><strong>Dương lịch:</strong> <span class="mono-val">29/07/2003 · Giờ Thìn</span></div>
            <div><strong>Âm lịch:</strong> <span class="mono-val">01/07 Quý Mùi · Âm Nam</span></div>
            <div><strong>Bản mệnh:</strong> Dương Liễu Mộc · <strong>Thổ Ngũ Cục</strong></div>
            <div><strong>Mệnh / Thân:</strong> Mệnh Thìn · Thân cư Tài Bạch (Tý)</div>
            <div><strong>Tứ Hóa (Quý):</strong> Phá Lộc · Cự Quyền · Âm Khoa · Tham Kỵ</div>
          </div>
          <div class="badge badge-brass" style="align-self:start;">Nhấp từng cung để phân tích</div>
        </div>
      `;

      const cellsHtml = HIEU_PALACES.map(p => {
        const isActive = p.chi === activePalaceChi;
        const hoaTag = p.hoa
          ? `<span class="star-hoa ${p.hoa.includes(`Lộc`) || p.hoa.includes(`Khoa`) ? `is-good` : ``}">${p.hoa}</span>`
          : ``;
        return `
          <button type="button"
            class="palace-cell ${isActive ? `is-active` : ``}"
            style="grid-column:${p.gridCol};grid-row:${p.gridRow};"
            onclick="selectHieuPalace('${p.chi}')">
            <div class="palace-top">
              <span class="palace-name">${p.name}</span>
              <span>${p.chi}</span>
            </div>
            <div class="palace-stars">
              <span class="star-major">${p.major.join(` · `)}</span>
              <span class="star-sub">${p.subs.join(`, `)}</span>
              ${hoaTag}
            </div>
            <div class="palace-foot">
              <span>${p.isMenh ? `CỤC THỔ 5` : p.isThan ? `CƯ THÂN` : `CUNG`}</span>
              <span>${p.age}</span>
            </div>
          </button>
        `;
      }).join(``);

      grid.innerHTML = cellsHtml + centerHtml;
      updatePalaceInspector();
    }

    function selectHieuPalace(chi) {
      activePalaceChi = chi;
      renderHieuTuViGrid();
    }

    function updatePalaceInspector() {
      const p = HIEU_PALACES.find(item => item.chi === activePalaceChi) || HIEU_PALACES[4];
      const titleEl = document.getElementById(`insp-title`);
      const tagsEl = document.getElementById(`insp-tags`);
      const bodyEl = document.getElementById(`insp-body`);
      const relEl = document.getElementById(`insp-relation`);

      if (titleEl) titleEl.textContent = `${p.name} · Cung ${p.chi}`;
      if (tagsEl) {
        const tags = [
          `<span class="badge badge-brass">${p.major.join(` · `)}</span>`,
          `<span class="badge">Đại vận ${p.age}</span>`
        ];
        if (p.hoa) {
          const cls = (p.hoa.includes(`Lộc`) || p.hoa.includes(`Khoa`)) ? `badge-mint` : `badge-coral`;
          tags.push(`<span class="badge ${cls}">${p.hoa}</span>`);
        }
        tagsEl.innerHTML = tags.join(``);
      }
      if (bodyEl) bodyEl.textContent = p.desc;
      if (relEl) relEl.textContent = p.rel;
    }

    function renderHieuPythaGrid() {
      const container = document.getElementById(`hieu-pytha-grid`);
      if (!container) return;
      // 29/07/2003 -> non-zero digits: 2, 9, 7, 2, 3
      const layout = [
        { num: 3, val: `3`, note: `Trí nhớ` },
        { num: 6, val: ``, note: `Sáng tạo` },
        { num: 9, val: `9`, note: `Lý tưởng` },
        { num: 2, val: `22`, note: `Trực giác` },
        { num: 5, val: `(ĐĐ 5)`, note: `Tự do` },
        { num: 8, val: ``, note: `Thực thi` },
        { num: 1, val: ``, note: `Bản ngã` },
        { num: 4, val: ``, note: `Kỷ luật` },
        { num: 7, val: `7`, note: `Chiêm nghiệm` }
      ];
      container.innerHTML = layout.map(cell => {
        const filled = cell.val && !cell.val.startsWith(`(`);
        return `
          <div class="pytha-cell ${filled ? `is-filled` : ``}">
            <div class="${filled ? `pytha-digits` : `pytha-empty`}">${cell.val || cell.num}</div>
            <div style="font-size:0.68rem;color:var(--on-surface-variant);">${cell.note}</div>
          </div>
        `;
      }).join(``);
    }

    function renderHieuElementsChart() {
      const canvas = document.getElementById(`hieuElementsChart`);
      if (!canvas || typeof Chart === `undefined`) return;
      const styles = getComputedStyle(document.documentElement);
      const cBrass = styles.getPropertyValue(`--data-1`).trim();
      const cSky = styles.getPropertyValue(`--data-2`).trim();
      const cMint = styles.getPropertyValue(`--data-3`).trim();
      const cCoral = styles.getPropertyValue(`--data-4`).trim();
      const cCtx = styles.getPropertyValue(`--data-context`).trim();
      const cText = styles.getPropertyValue(`--on-surface-variant`).trim();
      const cGrid = styles.getPropertyValue(`--outline-variant`).trim();

      // Tứ trụ: Quý(Thủy) Mùi(Thổ) - Kỷ(Thổ) Mùi(Thổ) - Quý(Thủy) Mão(Mộc) - Bính(Hỏa) Thìn(Thổ)
      // Including hidden stems (Tàng can): Thổ 4 (dominant), Thủy 2 + tàng tại Thìn (2.5), Mộc 1 + tàng tại Mùi/Mùi/Thìn (2.2), Hỏa 1 + tàng tại Mùi/Mùi (1.8), Kim 0 lộ (0.2 -> Dụng thần thiếu!)
      new Chart(canvas, {
        type: `bar`,
        data: {
          labels: [`Thổ (Quan/Sát)`, `Thủy (Nhật Chủ)`, `Mộc (Thực/Thương)`, `Hỏa (Tài Tinh)`, `Kim (Ấn · Dụng Thần)`],
          datasets: [{
            label: `Cường độ Ngũ Hành (điểm quy đổi Can Chi & Tàng Can)`,
            data: [4.2, 2.5, 2.2, 1.8, 0.2],
            backgroundColor: [cBrass, cSky, cMint, cCoral, cCtx],
            borderWidth: 0,
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          indexAxis: `y`,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (ctx) => ` Điểm lực: ${ctx.parsed.x} / 5.0`
              }
            }
          },
          scales: {
            x: {
              min: 0,
              max: 5,
              grid: { color: cGrid },
              ticks: { color: cText, font: { family: `JetBrains Mono` } }
            },
            y: {
              grid: { display: false },
              ticks: { color: cText, font: { family: `Plus Jakarta Sans`, size: 12 } }
            }
          }
        }
      });
    }

    // =========================================================================
    // 4. ENCYCLOPEDIA DATA (GROUNDED IN ALL USER SOURCES)
    // =========================================================================
    const ENCYCLOPEDIA = [
      {
        cat: `Tử Vi Đẩu Số`,
        badge: `Mệnh Lý · 14 Chính Tinh`,
        title: `Cách Cục Sát – Phá – Tham & Thất Sát Tại Thìn`,
        body: `Bộ ba Thất Sát, Phá Quân, Tham Lang luôn hợp thành tam hợp Mệnh – Tài – Quan, chủ về hành động, khai phá và biến động. Khi Thất Sát tọa Thìn (Thiên La Địa Võng), nội lực độc lập càng mạnh; nếu phối hợp Tử Vi tại Phúc Đức (Ngọ) sẽ giữ được đạo lý cốt lõi giữa sóng gió.`,
        source: `Tử Vi Đẩu Số · Cổ Thư Thực Hành`
      },
      {
        cat: `Tử Vi Đẩu Số`,
        badge: `Mệnh Lý · Tứ Hóa`,
        title: `Tham Lang Hóa Kỵ Tại Tý (Can Quý)`,
        body: `Theo bảng Tứ Hóa Can Quý (Phá Cự Âm Tham), Tham Lang mang Hóa Kỵ. Tham Lang vốn chủ đào hoa, đa dục và tham vọng vật chất; Hóa Kỵ ép dòng năng lượng này thu liễm vào chiều sâu nghiên cứu hoặc kỷ luật tài chính, cảnh báo không nên đầu cơ cảm tính.`,
        source: `Tử Vi Đẩu Số · Chú Giải Tứ Hóa`
      },
      {
        cat: `Tử Vi Đẩu Số`,
        badge: `Phép An Sao`,
        title: `Quy Tắc An Mệnh, An Thân & Tính Ngũ Hành Cục`,
        body: `Khởi tháng Giêng tại cung Dần đếm thuận đến tháng sinh Âm lịch; từ cung đó lấy giờ Tý đếm nghịch đến giờ sinh để an Mệnh, đếm thuận đến giờ sinh để an Thân. Ngũ Hành Cục (Thủy 2, Mộc 3, Kim 4, Thổ 5, Hỏa 6) xác định từ Nạp Âm của Can Chi cung Mệnh.`,
        source: `Tử Vi Đẩu Số Toàn Thư`
      },
      {
        cat: `Bát Tự`,
        badge: `Tứ Trụ · Thân Vượng Nhược`,
        title: `Xét Rễ, Đắc Lệnh & Tàng Can Trong Tứ Trụ`,
        body: `Đánh giá Nhật Chủ không chỉ nhìn Thiên Can lộ xuất mà phải xét Rễ ở Địa Chi (khí chính và khí phụ trong Tàng Can). Ví dụ Nhật Chủ Canh sinh tháng Tỵ tuy không có gốc trực tiếp nhưng Tỵ tàng Canh khí phụ vẫn tính là có rễ; Nhật Chủ Quý sinh tháng Mùi nhờ thủy khố Thìn mà giữ căn.`,
        source: `Bát Tự Nhập Môn · Chân Minh Metaphysics`
      },
      {
        cat: `Bát Tự`,
        badge: `Tứ Trụ · Thần Sát`,
        title: `Hoa Cái & Song Hoa Cái Trong Mệnh Lý`,
        body: `Hoa Cái an theo Địa Chi tam hợp (Hợi–Mão–Mùi an tại Mùi; Thân–Tý–Thìn an tại Thìn; Tỵ–Dậu–Sửu an tại Sửu; Dần–Ngọ–Tuất an tại Tuất). Người mang Song Hoa Cái thường sở hữu trực giác sắc bén, duyên với triết học, nghệ thuật và huyền học nhưng dễ cảm thấy cô độc nội tâm.`,
        source: `Mệnh Lý Chỉ Yếu (Đoàn Kiến Nghiệp)`
      },
      {
        cat: `Thần Số Học`,
        badge: `Pythagoras · Chỉ Số Chính`,
        title: `Đường Đời Số 5 & Ngày Sinh Master 11/2`,
        body: `Đường đời 5 đại diện cho tinh thần tự do, sáng tạo, cải cách và phá bỏ lối mòn cũ, thuộc nhóm năng lượng khai phá (1/5). Khi đi kèm Ngày sinh Master 11/2 (giữ nguyên số từ 1–11 hoặc cộng ngày 29 thành 11), cá nhân vừa có sức bật hành động vừa có trực giác kết nối tâm thức sâu.`,
        source: `Thần Số Học Cơ Bản & Kiến Tạo Hạnh Phúc`
      },
      {
        cat: `Thần Số Học`,
        badge: `Pythagoras · Số Đặc Biệt`,
        title: `Số Master 22/4 & Ý Nghĩa Số 0 Vô Cực`,
        body: `Số 22/4 là phiên bản cộng đồng của số 4, đại diện cho bậc thầy kiến tạo vĩ mô với lý tưởng lớn và tính kỷ luật cao. Số 0 được xem là Vô Cực, có khả năng khuếch đại trạng thái tích cực hoặc tiêu cực của con số đứng liền kề trong biểu đồ.`,
        source: `Sơ Lược Cơ Bản Về Thần Số Học`
      },
      {
        cat: `Ngũ Thuật & Kinh Dịch`,
        badge: `Ngũ Thuật Phương Đông`,
        title: `Kiến Trúc Ngũ Thuật: Sơn – Y – Mệnh – Bốc – Tướng`,
        body: `Ngũ Thuật hệ thống hóa toàn bộ ứng dụng triết học Âm Dương Ngũ Hành: Sơn (tu tiên, khí công, Nội Đan), Y (y học cổ truyền, Chúc Do Khoa, dược liệu), Mệnh (Tử Vi, Bát Tự), Bốc (Kinh Dịch, Tam Thức) và Tướng (Nhân tướng, Chỉ tay, Phong thủy Kham Dư).`,
        source: `Nghiên Cứu Chuyên Sâu Huyền Học Đông – Tây`
      },
      {
        cat: `Ngũ Thuật & Kinh Dịch`,
        badge: `Kinh Dịch · Lý Thuyết`,
        title: `Kinh Dịch, Quẻ Dự & Nguyên Lý Toán Nhị Phân`,
        body: `Kinh Dịch diễn giải biến dịch tự nhiên qua 64 quẻ (6 hào Âm/Dương tương ứng hệ nhị phân). Chu Hy và Trình Di giảng về quẻ Lôi Địa Dự: "Vui thuận mà động, trời đất còn giống huống chi dựng nước hành quân". Tượng số Hà Đồ kết hợp Can Chi giúp định lượng hào vị tốt xấu.`,
        source: `Kinh Dịch Ngô Tất Tố & Nguyên Lý Toán Nhị Phân`
      },
      {
        cat: `Ngũ Thuật & Kinh Dịch`,
        badge: `Tướng Pháp · Chỉ Tay`,
        title: `Đường Định Mệnh (Fate Line) & Khớp Ngón Tay (Cheiro)`,
        body: `Theo Cheiro, bàn tay vuông/nhọn có khớp ngón trơn thiên về trực giác nhanh nhưng dễ bỏ sót tiểu tiết, còn khớp phát triển thiên về suy luận hệ thống. Theo nghiên cứu Ấn Độ giáo (Jyotish), đường Định Mệnh không xuyên qua Đường Trí Đạo báo hiệu danh tài sớm nhưng cần rèn tính kiên trì tránh bỏ dở giữa chừng.`,
        source: `Cheiro's Language of the Hand & Journal of Jyotish Research`
      },
      {
        cat: `Ngũ Thuật & Kinh Dịch`,
        badge: `Tướng Địa · Kham Dư`,
        title: `Phong Thủy Cải Vận & Tương Tác Môi Trường Tự Nhiên`,
        body: `Phong thủy ứng dụng điều chỉnh trường khí không gian sống dựa trên địa hình tự nhiên, ánh sáng, luồng gió và sắp đặt vật phẩm hợp Ngũ Hành. Trong mô hình 64 quẻ cải vận (như Phong Hỏa Gia Nhân, Trạch Sơn Hàm), việc hài hòa không gian giúp ổn định tâm thế Hậu Thiên.`,
        source: `Phong Thủy Cải Vận & Phong Thủy Ứng Dụng`
      },
      {
        cat: `Tam Thức`,
        badge: `Bốc Thuật Đỉnh Cao`,
        title: `Kỳ Môn Độn Giáp: Cửa Sinh, Tam Kỳ & Phong – Vân Độn`,
        body: `Trong Tam Thức (Kỳ Môn – Thái Ất – Đại Lục Nhâm), Kỳ Môn ứng dụng Trực Phù, Cửu Tinh và Bát Môn. Cửa Sinh tại Cấn (phương Thiếu Dương) chủ vạn vật sinh phát; hợp với Ất – Bính – Đinh tạo thành Địa Độn, Thiên Độn, Nhân Độn. Khi Khai–Hưu–Sinh hợp Ất tại Tốn có Thiên Xung/Thiên Phụ gọi là Phong Độn.`,
        source: `Kì Môn Độn Giáp Bí Kiếp Toàn Thư`
      },
      {
        cat: `Tam Thức`,
        badge: `Bốc Thuật Đỉnh Cao`,
        title: `Đại Lục Nhâm & Thái Ất Thần Số`,
        body: `Thái Ất Thần Số tính 12 vận để dự đoán biến động lịch sử và vận khí vĩ mô. Đại Lục Nhâm dựng Thiên Địa Bàn, lập Tứ Khóa và phát Tam Truyền (cùng 12 Thần Tướng và Bạch Gian / Đình Đình) nhằm luận đoán chi tiết diễn biến sự việc cụ thể và chọn ngày giờ (Trạch Nhật).`,
        source: `Báo Cáo Hệ Thống Khuyết Thiếu Huyền Học`
      },
      {
        cat: `Đạo Giáo & Mật Tông`,
        badge: `Sơn Thuật · Nội Đan`,
        title: `Tam Bảo Kinh Điển Đạo Giáo: Đạo Đức – Hoàng Đình – Tham Đồng Khế`,
        body: `Đạo Đức Kinh của Lão Tử đặt nền tảng vô vi thuận tự nhiên; Hoàng Đình Kinh hệ thống hóa phép quán tưởng thân thể nội cảnh; Chu Dịch Tham Đồng Khế của Ngụy Bá Dương hợp nhất Dịch lý với phương pháp Luyện Tinh – Khí – Thần của Nội Đan Toàn Chân.`,
        source: `Báo Cáo Nghiên Cứu Thư Tịch Huyền Học`
      },
      {
        cat: `Đạo Giáo & Mật Tông`,
        badge: `Mật Tông · Tâm Lý Học`,
        title: `Tam Mật Tương Ứng & Tổ Hợp Vô Thức Carl Jung`,
        body: `Mật Tông (Kim Cương Thừa) hợp nhất Thân (Thủ ấn), Khẩu (Thần chú như Tiêu Tai Kiết Tường Thần Chú) và Ý (Quán tưởng Mạn-đà-la) để chuyển hóa tâm thức. Ở Phương Tây, Carl Jung qua thực nghiệm liên tưởng từ đã chứng minh bản chất tự trị của tổ hợp vô thức, mở đường trị liệu tâm lý chiều sâu.`,
        source: `Giáo Trình Mật Tông & Carl Jung Thực Sự Nói Gì`
      },
      {
        cat: `Chiêm Tinh Học`,
        badge: `Hoàng Đạo · Hiện Đại`,
        title: `Cung Sư Tử (Leo) & Chu Kỳ Hành Tinh Chuyển Vận`,
        body: `Sư Tử thuộc nguyên tố Lửa, thể thức Kiên Định, chủ quản bởi Mặt Trời tại cung địa bàn Số 5, biểu trưng cho sự sáng tạo, tự chủ và nhu cầu thể hiện bản sắc. Khi xét Planets in Transit (như Mặt Trời vuông góc Mộc Tinh), cá nhân có xung lực mở rộng táo bạo nhưng cần kỷ luật tránh quá tải nguồn lực.`,
        source: `Chiêm Tinh Học Cơ Bản & Planets in Transit`
      },
      {
        cat: `Chiêm Tinh Học`,
        badge: `Chiêm Tinh Nội Môn & Hợp Bàn`,
        title: `Bảy Cung Tia (Esoteric Rulers) & Davison Synastry`,
        body: `Chiêm tinh học nội môn phân biệt chủ tinh truyền thống và chủ tinh linh hồn (như Kim Ngưu – Vulcan, Bảo Bình – Mộc Tinh, Song Ngư – Diêm Vương Tinh, Sư Tử – Thái Dương). Trong hợp bàn mối quan hệ (Davison Synastry), Kim Tinh chủ hòa hợp giá trị còn Thiên Vương Tinh tại cung 9 thúc đẩy đổi mới triết lý sống.`,
        source: `Chiêm Tinh Học Nội Môn & Davison Synastry`
      },
      {
        cat: `Tarot & Clow/Lenormand`,
        badge: `Biểu Tượng Dự Báo`,
        title: `Tarot 78 Lá & Lá Bài Four of Pentacles`,
        body: `Trải bài Tarot hỗ trợ phân tích tình huống, ra quyết định và nhận thức tâm linh. Lá Four of Pentacles phản ánh thành quả tài chính ổn định nhờ chi tiêu chặt chẽ, nhưng đồng thời cảnh báo thái độ giữ khư khư cái cũ sẽ làm mất cơ hội lưu động mới và dễ bị đối thủ vượt mặt.`,
        source: `Tarot Nhập Môn (Kim Huggens) & Ý Nghĩa 78 Lá Bài`
      },
      {
        cat: `Tarot & Clow/Lenormand`,
        badge: `Clow & Grand Jeu Lenormand`,
        title: `Trải Bài 7 Ngày Clow & Chiêm Tinh Thần Thoại Lenormand`,
        body: `Bộ bài Clow gồm 52 lá ứng bài Tây, có thể trải 7 hàng × 7 lá tương ứng Thứ Hai đến Chủ Nhật để thanh lọc lá cùng nhóm (như The Bubbles 2♦ chủ thanh lọc phiền muộn, The Libra 5♦ chủ cân bằng quyết định). Grand Jeu Lenormand kết hợp chòm sao (Aries) và biểu tượng giả kim thuật.`,
        source: `Hướng Dẫn Bói Bài Clow & Grand Jeu Lenormand`
      },
      {
        cat: `Hermetic, Qabalah & Runes`,
        badge: `Triết Lý Phương Tây`,
        title: `Chủ Nghĩa Hermetic & Lịch Sử Học Thuật (Wouter Hanegraaff)`,
        body: `Corpus Hermeticum và The Kybalion đặt nền tảng 7 nguyên lý vũ trụ Hermetic. Theo nghiên cứu của GS. Wouter Hanegraaff, khái niệm "Western Esotericism" là cấu trúc học thuật hiện đại nhằm khảo cứu lại những dòng tri thức từng bị chủ nghĩa duy lý châu Âu bài trừ ("internal eurocentrism").`,
        source: `Esotericism in Western Culture & Globalization of Esotericism`
      },
      {
        cat: `Hermetic, Qabalah & Runes`,
        badge: `Qabalah & Chaos Magic`,
        title: `Cây Đời Sống Qabalah & Kỹ Thuật Sigil (Liber Null)`,
        body: `The Mystical Qabalah (Dion Fortune) và The Qabalistic Tarot (Robert Wang) thiết lập cấu trúc 10 Sephirot trên Cây Đời Sống đối chiếu trực tiếp với 78 lá Tarot. Trong ma thuật hiện đại, Liber Null (Peter J. Carroll) hệ thống hóa kỹ thuật cô đọng ý niệm thành phù hiệu Sigil và trạng thái Gnosis.`,
        source: `Báo Cáo Hệ Thống Khuyết Thiếu Huyền Học`
      },
      {
        cat: `Hermetic, Qabalah & Runes`,
        badge: `Cổ Tự Bắc Âu`,
        title: `24 Cổ Tự Elder Futhark & Triết Lý Odian (Óðr – Hugr – Minni)`,
        body: `Elder Futhark là hệ cổ tự Bắc Âu cổ xưa nhất (Edred Thorsson), dùng cho chiêm bốc và khắc phù chú năng lượng. Triết lý Odian mô tả tiến trình tự hoàn thiện ý thức cá nhân hóa: đi từ cảm hứng sơ khai (Óðr) qua tư duy khách quan (Hugr) đến đánh thức ký ức nội tại (Minni).`,
        source: `Futhark (Edred Thorsson) & Looking For Mr Wednesday`
      },
      {
        cat: `Dược Thảo & Y Học`,
        badge: `Dược Lý & Hóa Thực Vật`,
        title: `Địa Liền (Kaempferia galanga · Chandramoolika)`,
        body: `Thân rễ Địa liền thuộc họ Gừng (Zingiberaceae) được dùng rộng rãi trong Ayurveda và y học Đông Nam Á. Tinh dầu chứa ethyl p-methoxycinnamate (32,08%) và ethyl cinnamate (28,30%), có tác dụng kháng viêm mạnh (ức chế IL-1, TNF-α), giảm đau khớp gối, hỗ trợ tiêu hóa và kháng khuẩn.`,
        source: `Kaempferia Galanga Systematic Review & Medicinal Uses`
      },
      {
        cat: `Dược Thảo & Y Học`,
        badge: `Tạng Phủ & Dược Thảo Nghi Lễ`,
        title: `Biện Chứng Đởm Phủ (Zang Fu) & Thảo Mộc Huyền Học`,
        body: `Y học cổ truyền coi Đởm (Túi mật) là phủ chủ quyết đoán: Đởm Nhiệt gây miệng đắng, cáu gắt, mạch huyền sác (dùng Đại Sài Hồ Thang, thanh Đởm); Đởm Hư gây hồi hộp, do dự, mất ngủ (dùng Ôn Đởm Thang). Song song đó, Scott Cunningham hệ thống hóa thảo mộc tự nhiên ứng với hành tinh và nghi lễ tâm linh.`,
        source: `Zang Fu TCM & Cunningham's Encyclopedia of Magical Herbs`
      }
    ];

    let activeCategory = `Tất cả`;

    function renderEncyclopediaChips() {
      const chipsEl = document.getElementById(`ency-chips`);
      if (!chipsEl) return;
      const cats = [`Tất cả`, ...new Set(ENCYCLOPEDIA.map(e => e.cat))];
      chipsEl.innerHTML = cats.map(cat => `
        <button type="button"
          class="chip-btn ${cat === activeCategory ? `is-active` : ``}"
          onclick="setEncyclopediaCategory('${cat}')">${cat}</button>
      `).join(``);
    }

    function setEncyclopediaCategory(cat) {
      activeCategory = cat;
      renderEncyclopediaChips();
      filterEncyclopedia();
    }

    function resetEncyclopediaFilter() {
      activeCategory = `Tất cả`;
      const searchEl = document.getElementById(`ency-search`);
      if (searchEl) searchEl.value = ``;
      renderEncyclopediaChips();
      filterEncyclopedia();
    }

    function filterEncyclopedia() {
      const searchEl = document.getElementById(`ency-search`);
      const gridEl = document.getElementById(`ency-grid`);
      const countBadge = document.getElementById(`ency-count-badge`);
      if (!gridEl) return;

      const query = (searchEl ? searchEl.value : ``).trim().toLowerCase();
      const filtered = ENCYCLOPEDIA.filter(item => {
        const matchCat = activeCategory === `Tất cả` || item.cat === activeCategory;
        if (!matchCat) return false;
        if (!query) return true;
        const hay = `${item.cat} ${item.badge} ${item.title} ${item.body} ${item.source}`.toLowerCase();
        return hay.includes(query);
      });

      if (countBadge) countBadge.textContent = `${filtered.length} / ${ENCYCLOPEDIA.length} mục tra cứu`;

      if (!filtered.length) {
        gridEl.innerHTML = `
          <div class="panel" style="grid-column: 1 / -1; text-align: center;">
            <p style="margin: 0 0 var(--space-md); color: var(--on-surface-variant);">
              Không tìm thấy mục từ phù hợp với từ khóa "${query}". Hãy thử từ khóa ngắn hơn hoặc đặt lại bộ lọc.
            </p>
            <button type="button" class="btn btn-primary" onclick="resetEncyclopediaFilter()">Hiển thị toàn bộ ${ENCYCLOPEDIA.length} mục</button>
          </div>
        `;
        return;
      }

      gridEl.innerHTML = filtered.map(item => `
        <article class="ency-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:var(--space-xs);flex-wrap:wrap;">
              <span class="badge">${item.cat}</span>
              <span class="coord-label" style="font-size:0.68rem;">${item.badge}</span>
            </div>
            <h3 class="ency-title">${item.title}</h3>
            <p class="ency-body" style="margin-top: var(--space-sm);">${item.body}</p>
          </div>
          <div class="ency-meta">
            <span>Nguồn: ${item.source}</span>
          </div>
        </article>
      `).join(``);
    }

    // =========================================================================
    // 5. BOOTSTRAP & GEMINI NOTEBOOK SHIM LIFECYCLE
    // =========================================================================
    async function initApp() {
      try {
        if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === `function`) {
          const saved = await window.notebookAppApi.getAppState();
          if (saved && Array.isArray(saved.savedProfiles)) {
            savedProfiles = saved.savedProfiles;
          }
        }
      } catch (err) {
        // Fallback gracefully if shim state unavailable
      }

      computeProfile();
      renderSavedProfiles();
      renderHieuTuViGrid();
      renderHieuPythaGrid();
      renderHieuElementsChart();
      renderEncyclopediaChips();
      filterEncyclopedia();

      if (window.lucide && typeof window.lucide.createIcons === `function`) {
        window.lucide.createIcons();
      }
      if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === `function`) {
        window.notebookAppApi.notifyAppReady();
      }
    }

    document.addEventListener(`DOMContentLoaded`, initApp);

async function sendHuuDuyenToAdmin() {
  if (!currentCalculated) {
    setCalcStatus("Vui lòng nhập ngày sinh hợp lệ trước khi gửi nhé.", "error");
    return;
  }
  const url = (typeof window !== "undefined" && window.VTTL_CLOUD_ENDPOINT) || "";
  if (!url) {
    setCalcStatus("Chưa kết nối máy chủ Google Apps Script.", "error");
    return;
  }
  const note = window.prompt("Bạn có muốn nhắn thêm 1 câu hỏi hoặc lời gửi gắm cho Admin không? (Có thể để trống)", "") || "";
  setCalcStatus("Đang gửi hồ sơ Hữu Duyên lên hệ thống...", "");
  const d = currentCalculated;
  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "sendHuuDuyen",
        request: {
          fullName: d.fullName,
          dobStr: d.dobStr,
          lunarStr: d.lunar ? `${d.lunar.lunarDay}/${d.lunar.lunarMonth}/${d.lunar.lunarYear}` : "",
          hourLabel: CHI[d.hourChiIdx] || "",
          gender: d.gender,
          cucName: d.cucName,
          napAm: d.napAm,
          pillarsStr: (d.pillars || []).map(p => `${CAN[p.can]} ${CHI[p.chi]}`).join(" - "),
          numerologyStr: `ĐĐ ${formatMasterDisplay(d.lifePath)} | NS ${formatMasterDisplay(d.birthDayNum)} | ${d.zodiac ? d.zodiac.name : ""}`,
          summary: `Hồ sơ ${d.fullName} (${d.dobStr}, ${d.cucName})`,
          note: note
        }
      })
    });
    const res = await resp.json();
    if (res && res.ok) {
      setCalcStatus("✨ Đã gửi hồ sơ Hữu Duyên thành công! Thông báo đã được chuyển thẳng về Gmail & Google Sheet của Admin.", "success");
    } else {
      setCalcStatus((res && res.messageVi) || "Chưa gửi được lúc này, bạn thử lại sau nhé.", "error");
    }
  } catch (_err) {
    setCalcStatus("Mạng đang chập chờn, chưa thể gửi hồ sơ Hữu Duyên lúc này.", "error");
  }
}
