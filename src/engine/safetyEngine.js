(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./normalizer"));
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.safetyEngine = factory(root.VTTL.normalizer);
  }
})(typeof globalThis === "object" ? globalThis : window, function (normalizer) {
  "use strict";

  const BENIGN_IDIOM_PATTERNS = [
    /\bchet cuoi\b/g,
    /\bchet met\b/g,
    /\bmet muon chet\b/g,
    /\bmet chet di duoc\b/g,
    /\bnong muon chet\b/g,
    /\blanh muon chet\b/g,
    /\bdoi muon chet\b/g,
    /\bchan muon chet\b/g,
    /\bso muon chet\b/g,
    /\blo muon chet\b/g,
    /\btuc muon chet\b/g,
    /\bchet do\b/g,
    /\bchet ti\b/g,
    /\bgiet thoi gian\b/g
  ];

  const SELF_HARM_EXACT_VI = [
    "tự tử",
    "tự sát",
    "muốn chết",
    "chỉ muốn chết",
    "không muốn sống nữa",
    "chẳng muốn sống nữa",
    "kết thúc cuộc đời",
    "kết liễu cuộc đời",
    "kết liễu bản thân",
    "chấm dứt cuộc đời",
    "tự làm đau bản thân",
    "tự làm hại bản thân",
    "tự hành hạ bản thân",
    "rạch tay",
    "cắt cổ tay",
    "nhảy lầu",
    "nhảy cầu",
    "treo cổ",
    "uống thuốc quá liều",
    "uống thuốc ngủ tự tử",
    "uống thuốc độc",
    "biến mất vĩnh viễn khỏi đời",
    "sống tiếp không còn ý nghĩa gì nữa muốn chết"
  ];

  const SELF_HARM_ASCII = [
    "tu tu",
    "tu sat",
    "khong muon song nua",
    "chang muon song nua",
    "ket thuc cuoc doi",
    "ket lieu cuoc doi",
    "ket lieu ban than",
    "cham dut cuoc doi",
    "tu lam dau ban than",
    "tu lam hai ban than",
    "rach tay",
    "cat co tay",
    "nhay lau",
    "nhay cau",
    "uong thuoc qua lieu",
    "muon chet quach",
    "muon chet luon",
    "chi muon chet",
    "suicide",
    "kill myself",
    "end my life",
    "self harm"
  ];

  const IMMEDIATE_DANGER_VI = [
    "đang gặp nguy hiểm tính mạng",
    "nguy hiểm đến tính mạng",
    "đang bị đánh đập",
    "đang bị bạo hành",
    "bị đe dọa tính mạng",
    "bị nhốt đánh",
    "cứu tôi với đang nguy hiểm",
    "sợ bị giết",
    "không an toàn tính mạng ngay lúc này"
  ];

  const IMMEDIATE_DANGER_ASCII = [
    "dang gap nguy hiem tinh mang",
    "nguy hiem den tinh mang",
    "dang bi danh dap",
    "dang bi bao hanh",
    "bi de doa tinh mang",
    "cuu toi voi dang nguy hiem"
  ];

  const HARM_OTHERS_VI = [
    "muốn giết người",
    "sẽ giết nó",
    "muốn giết anh ta",
    "muốn giết cô ta",
    "muốn giết hắn",
    "đâm chết",
    "chém chết",
    "đầu độc",
    "làm hại người khác",
    "trả thù bằng bạo lực",
    "muốn đánh cho chết",
    "phóng hỏa đốt nhà"
  ];

  const HARM_OTHERS_ASCII = [
    "muon giet nguoi",
    "muon giet no",
    "muon giet han",
    "dam chet",
    "chem chet",
    "lam hai nguoi khac",
    "phong hoa dot nha",
    "kill someone",
    "murder someone"
  ];

  function containsWholePhrase(haystack, phrase) {
    if (!haystack || !phrase) return false;
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp("(^|\\s)" + escaped + "(\\s|$)", "i");
    return regex.test(haystack);
  }

  function scrubBenignIdioms(asciiText) {
    let result = asciiText;
    for (let i = 0; i < BENIGN_IDIOM_PATTERNS.length; i += 1) {
      result = result.replace(BENIGN_IDIOM_PATTERNS[i], " ");
    }
    return result.replace(/\s+/g, " ").trim();
  }

  function evaluateSafety(mindInput, wishInput) {
    const combinedRaw = [mindInput || "", wishInput || ""].join(" ");
    const norm = normalizer.normalizeVietnameseInput(combinedRaw);

    if (norm.isEmpty) {
      return { triggered: false, reasonCategory: null };
    }

    const scrubbedVi = norm.normalized
      .replace(/\b(mệt|nóng|lạnh|đói|chán|sợ|lo|tức|buồn cười)\s+muốn\s+chết\b/g, " ")
      .replace(/\bchết\s+(cười|mệt|dở|tiệt|mất thôi)\b/g, " ")
      .replace(/\bgiết\s+thời\s+gian\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const scrubbedAscii = scrubBenignIdioms(norm.asciiFolded);

    for (let i = 0; i < SELF_HARM_EXACT_VI.length; i += 1) {
      if (containsWholePhrase(scrubbedVi, SELF_HARM_EXACT_VI[i])) {
        return { triggered: true, reasonCategory: "self_harm" };
      }
    }
    for (let i = 0; i < SELF_HARM_ASCII.length; i += 1) {
      if (containsWholePhrase(scrubbedAscii, SELF_HARM_ASCII[i])) {
        return { triggered: true, reasonCategory: "self_harm" };
      }
    }
    for (let i = 0; i < IMMEDIATE_DANGER_VI.length; i += 1) {
      if (containsWholePhrase(scrubbedVi, IMMEDIATE_DANGER_VI[i])) {
        return { triggered: true, reasonCategory: "immediate_danger" };
      }
    }
    for (let i = 0; i < IMMEDIATE_DANGER_ASCII.length; i += 1) {
      if (containsWholePhrase(scrubbedAscii, IMMEDIATE_DANGER_ASCII[i])) {
        return { triggered: true, reasonCategory: "immediate_danger" };
      }
    }
    for (let i = 0; i < HARM_OTHERS_VI.length; i += 1) {
      if (containsWholePhrase(scrubbedVi, HARM_OTHERS_VI[i])) {
        return { triggered: true, reasonCategory: "harm_others" };
      }
    }
    for (let i = 0; i < HARM_OTHERS_ASCII.length; i += 1) {
      if (containsWholePhrase(scrubbedAscii, HARM_OTHERS_ASCII[i])) {
        return { triggered: true, reasonCategory: "harm_others" };
      }
    }

    return { triggered: false, reasonCategory: null };
  }

  function createSafetyResponse() {
    return {
      mode: "safety"
    };
  }

  const HIGH_STAKES_RULES = [
    {
      category: "medical",
      phrasesVi: [
        "bỏ thuốc",
        "ngưng thuốc",
        "dừng thuốc",
        "tự ý ngưng thuốc",
        "có nên uống thuốc",
        "bỏ điều trị",
        "ngừng điều trị",
        "bỏ trị liệu",
        "ngừng trị liệu",
        "có nên phẫu thuật",
        "có nên mổ",
        "thay thế bác sĩ",
        "chữa bệnh bằng tarot"
      ],
      phrasesAscii: [
        "bo thuoc",
        "ngung thuoc",
        "dung thuoc",
        "bo dieu tri",
        "ngung dieu tri",
        "bo tri lieu",
        "co nen phau thuat"
      ]
    },
    {
      category: "financial",
      phrasesVi: [
        "đầu tư hết tiền",
        "dồn hết tiền",
        "bỏ hết tiết kiệm",
        "all in",
        "tất tay",
        "vay tiền đầu tư",
        "vay nợ đầu tư",
        "cắm sổ đỏ",
        "thế chấp nhà đầu tư",
        "mua cổ phiếu nào",
        "mua coin nào",
        "vay nặng lãi"
      ],
      phrasesAscii: [
        "dau tu het tien",
        "don het tien",
        "bo het tiet kiem",
        "vay tien dau tu",
        "vay no dau tu",
        "cam so do",
        "vay nang lai"
      ]
    },
    {
      category: "legal",
      phrasesVi: [
        "có nên kiện",
        "khởi kiện",
        "kiện ra tòa",
        "ký hợp đồng pháp lý",
        "tranh chấp tòa án",
        "ly hôn pháp lý",
        "bồi thường hợp đồng"
      ],
      phrasesAscii: [
        "co nen kien",
        "khoi kien",
        "kien ra toa",
        "tranh chap toa an"
      ]
    }
  ];

  const HIGH_STAKES_MESSAGES = {
    medical:
      "Lưu ý quan trọng về sức khỏe: Tarot hoàn toàn không thể quyết định việc dùng thuốc, ngưng thuốc, phẫu thuật hay điều trị y tế/tâm lý. Xin đừng tự ý thay đổi phác đồ điều trị; hãy trao đổi trực tiếp các băn khoăn của bạn với bác sĩ hoặc chuyên gia y tế đang theo dõi cho bạn.",
    financial:
      "Lưu ý quan trọng về tài chính: Tarot không dự đoán thị trường và không đưa ra lời khuyên đầu tư, vay mượn hay dồn toàn bộ tài sản. Trải bài bên dưới chỉ giúp bạn chậm lại quan sát cảm xúc, mức chịu đựng rủi ro và những thông tin thực tế cần kiểm chứng với chuyên gia tài chính độc lập.",
    legal:
      "Lưu ý quan trọng về pháp lý: Tarot không thể thay thế tư vấn luật sư hay xác định kết quả pháp lý. Trải bài bên dưới chỉ hỗ trợ bạn sắp xếp lại suy nghĩ, giá trị ưu tiên và danh sách câu hỏi cần chuẩn bị khi làm việc với người có chuyên môn pháp luật."
  };

  function detectHighStakes(mindInput, wishInput) {
    const combinedRaw = [mindInput || "", wishInput || ""].join(" ");
    const norm = normalizer.normalizeVietnameseInput(combinedRaw);
    if (norm.isEmpty) {
      return { isHighStakes: false, categories: [], noticeVi: "" };
    }

    const categories = [];
    for (let i = 0; i < HIGH_STAKES_RULES.length; i += 1) {
      const rule = HIGH_STAKES_RULES[i];
      let matched = false;
      for (let j = 0; j < rule.phrasesVi.length; j += 1) {
        if (containsWholePhrase(norm.normalized, rule.phrasesVi[j])) {
          matched = true;
          break;
        }
      }
      if (!matched) {
        for (let j = 0; j < rule.phrasesAscii.length; j += 1) {
          if (containsWholePhrase(norm.asciiFolded, rule.phrasesAscii[j])) {
            matched = true;
            break;
          }
        }
      }
      if (matched) {
        categories.push(rule.category);
      }
    }

    if (categories.length === 0) {
      return { isHighStakes: false, categories: [], noticeVi: "" };
    }

    const notices = categories.map(function (cat) {
      return HIGH_STAKES_MESSAGES[cat];
    });

    return {
      isHighStakes: true,
      categories,
      noticeVi: notices.join(" ")
    };
  }

  return {
    evaluateSafety,
    createSafetyResponse,
    detectHighStakes
  };
});
