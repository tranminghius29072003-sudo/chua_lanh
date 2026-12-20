(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("../contracts"), require("./normalizer"));
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.intentClassifier = factory(root.VTTL.contracts, root.VTTL.normalizer);
  }
})(typeof globalThis === "object" ? globalThis : window, function (contracts, normalizer) {
  "use strict";

  const TOPIC_LEXICON = {
    career: [
      { kw: "nghỉ việc", ascii: "nghi viec", weight: 5 },
      { kw: "công việc", ascii: "cong viec", weight: 4 },
      { kw: "chuyển việc", ascii: "chuyen viec", weight: 5 },
      { kw: "nhảy việc", ascii: "nhay viec", weight: 5 },
      { kw: "sự nghiệp", ascii: "su nghiep", weight: 4 },
      { kw: "đi làm", ascii: "di lam", weight: 3 },
      { kw: "đồng nghiệp", ascii: "dong nghiep", weight: 4 },
      { kw: "sếp", ascii: "sep", weight: 4 },
      { kw: "công ty", ascii: "cong ty", weight: 4 },
      { kw: "phỏng vấn", ascii: "phong van", weight: 4 },
      { kw: "thăng tiến", ascii: "thang tien", weight: 4 },
      { kw: "dự án", ascii: "du an", weight: 3 },
      { kw: "nghề nghiệp", ascii: "nghe nghiep", weight: 4 },
      { kw: "deadline", ascii: "deadline", weight: 3 },
      { kw: "thất nghiệp", ascii: "that nghiep", weight: 5 }
    ],
    study: [
      { kw: "kỳ thi", ascii: "ky thi", weight: 5 },
      { kw: "thi cử", ascii: "thi cu", weight: 5 },
      { kw: "ôn thi", ascii: "on thi", weight: 5 },
      { kw: "điểm số", ascii: "diem so", weight: 4 },
      { kw: "học tập", ascii: "hoc tap", weight: 4 },
      { kw: "việc học", ascii: "viec hoc", weight: 4 },
      { kw: "môn học", ascii: "mon hoc", weight: 4 },
      { kw: "bài tập", ascii: "bai tap", weight: 3 },
      { kw: "luận văn", ascii: "luan van", weight: 5 },
      { kw: "đồ án", ascii: "do an", weight: 4 },
      { kw: "tốt nghiệp", ascii: "tot nghiep", weight: 4 },
      { kw: "trường lớp", ascii: "truong lop", weight: 4 },
      { kw: "đại học", ascii: "dai hoc", weight: 3 },
      { kw: "cao học", ascii: "cao hoc", weight: 4 },
      { kw: "ielts", ascii: "ielts", weight: 4 },
      { kw: "bài thi", ascii: "bai thi", weight: 5 }
    ],
    relationship: [
      { kw: "người yêu", ascii: "nguoi yeu", weight: 5 },
      { kw: "người ấy", ascii: "nguoi ay", weight: 5 },
      { kw: "bạn trai", ascii: "ban trai", weight: 5 },
      { kw: "bạn gái", ascii: "ban gai", weight: 5 },
      { kw: "tình cảm", ascii: "tinh cam", weight: 4 },
      { kw: "tình yêu", ascii: "tinh yeu", weight: 4 },
      { kw: "chia tay", ascii: "chia tay", weight: 5 },
      { kw: "hẹn hò", ascii: "hen ho", weight: 4 },
      { kw: "mối quan hệ", ascii: "moi quan he", weight: 4 },
      { kw: "người cũ", ascii: "nguoi cu", weight: 4 },
      { kw: "yêu xa", ascii: "yeu xa", weight: 5 },
      { kw: "vợ chồng", ascii: "vo chong", weight: 4 },
      { kw: "crush", ascii: "crush", weight: 4 },
      { kw: "khó nói chuyện với nhau", ascii: "kho noi chuyen voi nhau", weight: 5 },
      { kw: "chiến tranh lạnh", ascii: "chien tranh lanh", weight: 4 }
    ],
    family: [
      { kw: "gia đình", ascii: "gia dinh", weight: 5 },
      { kw: "bố mẹ", ascii: "bo me", weight: 5 },
      { kw: "ba mẹ", ascii: "ba me", weight: 5 },
      { kw: "cha mẹ", ascii: "cha me", weight: 5 },
      { kw: "người thân", ascii: "nguoi than", weight: 4 },
      { kw: "anh chị em", ascii: "anh chi em", weight: 4 },
      { kw: "con cái", ascii: "con cai", weight: 4 },
      { kw: "ở nhà", ascii: "o nha", weight: 3 },
      { kw: "người nhà", ascii: "nguoi nha", weight: 4 }
    ],
    finance: [
      { kw: "tài chính", ascii: "tai chinh", weight: 5 },
      { kw: "tiền bạc", ascii: "tien bac", weight: 5 },
      { kw: "tiết kiệm", ascii: "tiet kiem", weight: 4 },
      { kw: "chi tiêu", ascii: "chi tieu", weight: 4 },
      { kw: "thu nhập", ascii: "thu nhap", weight: 4 },
      { kw: "nợ nần", ascii: "no nan", weight: 5 },
      { kw: "khoản vay", ascii: "khoan vay", weight: 4 },
      { kw: "đầu tư", ascii: "dau tu", weight: 4 },
      { kw: "lương", ascii: "luong", weight: 3 },
      { kw: "thiếu tiền", ascii: "thieu tien", weight: 5 },
      { kw: "chi phí", ascii: "chi phi", weight: 3 }
    ],
    selfWorth: [
      { kw: "không đủ tốt", ascii: "khong du tot", weight: 6 },
      { kw: "kém cỏi", ascii: "kem coi", weight: 5 },
      { kw: "tự ti", ascii: "tu ti", weight: 5 },
      { kw: "giá trị bản thân", ascii: "gia tri ban than", weight: 6 },
      { kw: "thua kém", ascii: "thua kem", weight: 5 },
      { kw: "vô dụng", ascii: "vo dung", weight: 5 },
      { kw: "so sánh bản thân", ascii: "so sanh ban than", weight: 5 },
      { kw: "tự trách", ascii: "tu trach", weight: 4 },
      { kw: "nghi ngờ bản thân", ascii: "nghi ngo ban than", weight: 5 },
      { kw: "không xứng đáng", ascii: "khong xung dang", weight: 5 },
      { kw: "mất tự tin", ascii: "mat tu tin", weight: 5 }
    ],
    uncertainty: [
      { kw: "làm gì tiếp theo", ascii: "lam gi tiep theo", weight: 6 },
      { kw: "chẳng biết phải làm gì", ascii: "chang biet phai lam gi", weight: 6 },
      { kw: "không biết phải làm sao", ascii: "khong biet phai lam sao", weight: 5 },
      { kw: "mất phương hướng", ascii: "mat phuong huong", weight: 5 },
      { kw: "vô định", ascii: "vo dinh", weight: 5 },
      { kw: "mông lung", ascii: "mong lung", weight: 5 },
      { kw: "chênh vênh", ascii: "chenh venh", weight: 5 },
      { kw: "tương lai ra sao", ascii: "tuong lai ra sao", weight: 4 },
      { kw: "ngã rẽ", ascii: "nga re", weight: 4 },
      { kw: "chưa biết đi đâu", ascii: "chua biet di dau", weight: 5 }
    ]
  };

  const EMOTION_LEXICON = {
    anxious: [
      { kw: "lo lắng", ascii: "lo lang", weight: 5 },
      { kw: "rất lo", ascii: "rat lo", weight: 5 },
      { kw: "lo cho", ascii: "lo cho", weight: 5 },
      { kw: "bồn chồn", ascii: "bon chon", weight: 5 },
      { kw: "bất an", ascii: "bat an", weight: 5 },
      { kw: "hồi hộp", ascii: "hoi hop", weight: 4 },
      { kw: "căng thẳng", ascii: "cang thang", weight: 4 },
      { kw: "áp lực", ascii: "ap luc", weight: 4 },
      { kw: "sợ", ascii: "so", weight: 3 },
      { kw: "hoang mang", ascii: "hoang mang", weight: 4 }
    ],
    sad: [
      { kw: "buồn", ascii: "buon", weight: 5 },
      { kw: "tủi thân", ascii: "tui than", weight: 5 },
      { kw: "nặng lòng", ascii: "nang long", weight: 5 },
      { kw: "thất vọng", ascii: "that vong", weight: 4 },
      { kw: "chạnh lòng", ascii: "chanh long", weight: 5 },
      { kw: "tổn thương", ascii: "ton thuong", weight: 4 },
      { kw: "muốn khóc", ascii: "muon khoc", weight: 5 }
    ],
    confused: [
      { kw: "không biết có nên", ascii: "khong biet co nen", weight: 6 },
      { kw: "phân vân", ascii: "phan van", weight: 5 },
      { kw: "bối rối", ascii: "boi roi", weight: 5 },
      { kw: "lưỡng lự", ascii: "luong lu", weight: 5 },
      { kw: "đắn đo", ascii: "dan do", weight: 5 },
      { kw: "rối bời", ascii: "roi boi", weight: 5 },
      { kw: "khó nghĩ", ascii: "kho nghi", weight: 4 },
      { kw: "mâu thuẫn", ascii: "mau thuan", weight: 4 },
      { kw: "chẳng biết", ascii: "chang biet", weight: 4 }
    ],
    tired: [
      { kw: "mệt mỏi", ascii: "met moi", weight: 5 },
      { kw: "kiệt sức", ascii: "kiet suc", weight: 6 },
      { kw: "cạn năng lượng", ascii: "can nang luong", weight: 6 },
      { kw: "quá tải", ascii: "qua tai", weight: 5 },
      { kw: "đuối sức", ascii: "duoi suc", weight: 5 },
      { kw: "oải", ascii: "oai", weight: 4 },
      { kw: "mệt", ascii: "met", weight: 4 }
    ],
    hopeful: [
      { kw: "hy vọng", ascii: "hy vong", weight: 5 },
      { kw: "mong chờ", ascii: "mong cho", weight: 4 },
      { kw: "háo hức", ascii: "hao huc", weight: 4 },
      { kw: "khởi đầu mới", ascii: "khoi dau moi", weight: 4 },
      { kw: "tin tưởng", ascii: "tin tuong", weight: 4 },
      { kw: "sẵn sàng", ascii: "san sang", weight: 3 }
    ],
    lonely: [
      { kw: "cô đơn", ascii: "co don", weight: 6 },
      { kw: "lạc lõng", ascii: "lac long", weight: 5 },
      { kw: "trống trải", ascii: "trong trai", weight: 5 },
      { kw: "không ai hiểu", ascii: "khong ai hieu", weight: 5 },
      { kw: "lẻ loi", ascii: "le loi", weight: 5 },
      { kw: "xa cách", ascii: "xa cach", weight: 4 }
    ],
    stuck: [
      { kw: "bế tắc", ascii: "be tac", weight: 6 },
      { kw: "mắc kẹt", ascii: "mac ket", weight: 6 },
      { kw: "giậm chân tại chỗ", ascii: "giam chan tai cho", weight: 6 },
      { kw: "ngột ngạt", ascii: "ngot ngat", weight: 5 },
      { kw: "luẩn quẩn", ascii: "luan quan", weight: 5 },
      { kw: "không thoát ra", ascii: "khong thoat ra", weight: 4 }
    ]
  };

  const NEED_LEXICON = {
    decision: [
      { kw: "có nên", ascii: "co nen", weight: 6 },
      { kw: "quyết định", ascii: "quyet dinh", weight: 5 },
      { kw: "lựa chọn", ascii: "lua chon", weight: 5 },
      { kw: "chọn hướng nào", ascii: "chon huong nao", weight: 5 },
      { kw: "tiếp tục hay dừng", ascii: "tiep tuc hay dung", weight: 6 },
      { kw: "đi hay ở", ascii: "di hay o", weight: 5 },
      { kw: "ranh giới", ascii: "ranh gioi", weight: 4 }
    ],
    direction: [
      { kw: "hướng đi", ascii: "huong di", weight: 6 },
      { kw: "bước tiếp theo", ascii: "buoc tiep theo", weight: 6 },
      { kw: "làm gì tiếp theo", ascii: "lam gi tiep theo", weight: 6 },
      { kw: "định hướng", ascii: "dinh huong", weight: 5 },
      { kw: "con đường", ascii: "con duong", weight: 4 },
      { kw: "lối đi", ascii: "loi di", weight: 5 }
    ],
    clarity: [
      { kw: "nhìn rõ", ascii: "nhin ro", weight: 5 },
      { kw: "sáng tỏ", ascii: "sang to", weight: 5 },
      { kw: "hiểu rõ", ascii: "hieu ro", weight: 5 },
      { kw: "nhìn lại bản thân", ascii: "nhin lai ban than", weight: 5 },
      { kw: "hiểu mình", ascii: "hieu minh", weight: 5 },
      { kw: "góc nhìn", ascii: "goc nhin", weight: 4 }
    ],
    change: [
      { kw: "thay đổi", ascii: "thay doi", weight: 5 },
      { kw: "làm mới", ascii: "lam moi", weight: 5 },
      { kw: "bước ra khỏi", ascii: "buoc ra khoi", weight: 5 },
      { kw: "chuyển mình", ascii: "chuyen minh", weight: 5 },
      { kw: "khác đi", ascii: "khac di", weight: 4 }
    ],
    confidence: [
      { kw: "tự tin", ascii: "tu tin", weight: 5 },
      { kw: "can đảm", ascii: "can dam", weight: 5 },
      { kw: "vững vàng", ascii: "vung vang", weight: 5 },
      { kw: "mạnh mẽ hơn", ascii: "manh me hon", weight: 4 },
      { kw: "tin vào bản thân", ascii: "tin vao ban than", weight: 5 },
      { kw: "không đủ tốt", ascii: "khong du tot", weight: 3 }
    ],
    rest: [
      { kw: "nghỉ ngơi", ascii: "nghi ngoi", weight: 6 },
      { kw: "bình yên", ascii: "binh yen", weight: 5 },
      { kw: "nhẹ lòng", ascii: "nhe long", weight: 5 },
      { kw: "thư giãn", ascii: "thu gian", weight: 5 },
      { kw: "khoảng lặng", ascii: "khoang lang", weight: 4 },
      { kw: "ngủ ngon", ascii: "ngu ngon", weight: 4 },
      { kw: "chậm lại", ascii: "cham lai", weight: 4 }
    ],
    connection: [
      { kw: "thấu hiểu", ascii: "thau hieu", weight: 5 },
      { kw: "kết nối", ascii: "ket noi", weight: 5 },
      { kw: "nói chuyện với nhau", ascii: "noi chuyen voi nhau", weight: 5 },
      { kw: "hàn gắn", ascii: "han gan", weight: 5 },
      { kw: "lắng nghe nhau", ascii: "lang nghe nhau", weight: 5 },
      { kw: "chia sẻ", ascii: "chia se", weight: 4 }
    ],
    acceptance: [
      { kw: "chấp nhận", ascii: "chap nhan", weight: 6 },
      { kw: "buông bỏ", ascii: "buong bo", weight: 5 },
      { kw: "buông nhẹ", ascii: "buong nhe", weight: 5 },
      { kw: "tha thứ", ascii: "tha thu", weight: 5 },
      { kw: "bình tâm", ascii: "binh tam", weight: 5 },
      { kw: "an lòng", ascii: "an long", weight: 4 }
    ]
  };

  function matchPhrase(normObj, kwVi, kwAscii) {
    const escVi = kwVi.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const reVi = new RegExp("(^|\\s)" + escVi + "(\\s|$)", "i");
    if (reVi.test(normObj.normalized)) return true;

    const escAscii = kwAscii.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const reAscii = new RegExp("(^|\\s)" + escAscii + "(\\s|$)", "i");
    return reAscii.test(normObj.asciiFolded);
  }

  function scoreLexicon(normObj, lexicon, matchedSet) {
    const scores = {};
    const keys = Object.keys(lexicon);
    for (let i = 0; i < keys.length; i += 1) {
      const cat = keys[i];
      scores[cat] = 0;
      const entries = lexicon[cat];
      for (let j = 0; j < entries.length; j += 1) {
        const entry = entries[j];
        if (matchPhrase(normObj, entry.kw, entry.ascii)) {
          scores[cat] += entry.weight;
          matchedSet.add(entry.kw);
        }
      }
    }
    return scores;
  }

  function pickTopKey(scores, fallbackKey) {
    let bestKey = fallbackKey;
    let bestScore = 0;
    const keys = Object.keys(scores);
    for (let i = 0; i < keys.length; i += 1) {
      if (scores[keys[i]] > bestScore) {
        bestScore = scores[keys[i]];
        bestKey = keys[i];
      }
    }
    return { key: bestKey, score: bestScore };
  }

  const EMOTION_TO_DEFAULT_NEED = {
    anxious: "acceptance",
    sad: "acceptance",
    confused: "decision",
    tired: "rest",
    hopeful: "direction",
    lonely: "connection",
    stuck: "change",
    neutral: "clarity"
  };

  const TOPIC_TO_DEFAULT_NEED = {
    relationship: "connection",
    career: "direction",
    study: "confidence",
    family: "acceptance",
    finance: "clarity",
    selfWorth: "confidence",
    uncertainty: "direction",
    general: "clarity"
  };

  function classifyIntent(mindInput, wishInput, uiSelections) {
    const selections = uiSelections || {};
    const combinedRaw = [mindInput || "", wishInput || ""].join(" . ");
    const norm = normalizer.normalizeVietnameseInput(combinedRaw);
    const wishNorm = normalizer.normalizeVietnameseInput(wishInput || "");

    const matchedSet = new Set();

    const topicScores = scoreLexicon(norm, TOPIC_LEXICON, matchedSet);
    const emotionScores = scoreLexicon(norm, EMOTION_LEXICON, matchedSet);
    const needScores = scoreLexicon(norm, NEED_LEXICON, matchedSet);

    // Give extra weight to explicit intention text in wishInput
    if (!wishNorm.isEmpty) {
      const wishNeedScores = scoreLexicon(wishNorm, NEED_LEXICON, matchedSet);
      const wnKeys = Object.keys(wishNeedScores);
      for (let i = 0; i < wnKeys.length; i += 1) {
        needScores[wnKeys[i]] = (needScores[wnKeys[i]] || 0) + Math.round(wishNeedScores[wnKeys[i]] * 0.5);
      }
    }

    // Integrate optional check-in emotion chip without overriding strong explicit text
    if (selections.emotionChipId) {
      for (let i = 0; i < contracts.CHECKIN_EMOTION_CHIPS.length; i += 1) {
        const chip = contracts.CHECKIN_EMOTION_CHIPS[i];
        if (chip.id === selections.emotionChipId && chip.emotionId) {
          if (chip.emotionId !== "neutral") {
            emotionScores[chip.emotionId] = (emotionScores[chip.emotionId] || 0) + 4;
          }
          matchedSet.add("chip:" + chip.labelVi);
        }
      }
    }

    // Integrate optional intention chip
    if (selections.intentionChipId) {
      for (let i = 0; i < contracts.INTENTION_CHIPS.length; i += 1) {
        const intChip = contracts.INTENTION_CHIPS[i];
        if (intChip.id === selections.intentionChipId && intChip.needId) {
          needScores[intChip.needId] = (needScores[intChip.needId] || 0) + 5;
          matchedSet.add("ý định:" + intChip.labelVi);
        }
      }
    }

    const pickedTopic = pickTopKey(topicScores, "general");
    const pickedEmotion = pickTopKey(emotionScores, "neutral");
    let pickedNeed = pickTopKey(needScores, "");

    if (!pickedNeed.key || pickedNeed.score === 0) {
      if (pickedTopic.key !== "general" && TOPIC_TO_DEFAULT_NEED[pickedTopic.key]) {
        pickedNeed = { key: TOPIC_TO_DEFAULT_NEED[pickedTopic.key], score: 1 };
      } else if (pickedEmotion.key !== "neutral" && EMOTION_TO_DEFAULT_NEED[pickedEmotion.key]) {
        pickedNeed = { key: EMOTION_TO_DEFAULT_NEED[pickedEmotion.key], score: 1 };
      } else {
        pickedNeed = { key: "clarity", score: 0 };
      }
    }

    const rawSignal = pickedTopic.score + pickedEmotion.score + pickedNeed.score;
    const confidence = rawSignal === 0 ? 0.25 : Math.min(0.95, Number((0.35 + rawSignal * 0.04).toFixed(2)));

    return {
      topic: contracts.TOPIC_IDS.indexOf(pickedTopic.key) >= 0 ? pickedTopic.key : "general",
      emotion: contracts.EMOTION_IDS.indexOf(pickedEmotion.key) >= 0 ? pickedEmotion.key : "neutral",
      need: contracts.NEED_IDS.indexOf(pickedNeed.key) >= 0 ? pickedNeed.key : "clarity",
      confidence,
      matchedKeywords: Array.from(matchedSet)
    };
  }

  return {
    classifyIntent
  };
});
