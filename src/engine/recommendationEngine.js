(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("../contracts"));
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.recommendationEngine = factory(root.VTTL.contracts);
  }
})(typeof globalThis === "object" ? globalThis : window, function (contracts) {
  "use strict";

  const TIME_SLOTS = Object.freeze({
    morning: {
      id: "morning",
      icon: "🌅",
      labelVi: "Buổi sáng khởi đầu",
      greetingVi: "Chào buổi sáng dịu lành",
      journalPrompt: "Nếu hôm nay chỉ cần hoàn thành đúng một điều khiến lòng nhẹ nhõm vào cuối ngày, điều đó là gì?",
      ritualHint: "Mở đầu ngày mới chậm rãi, chưa cần vội ôm đồm mọi câu trả lời cùng lúc."
    },
    midday: {
      id: "midday",
      icon: "☀️",
      labelVi: "Nhịp nghỉ giữa ngày",
      greetingVi: "Khoảng nghỉ trưa êm ả",
      journalPrompt: "Từ sáng đến giờ, điều gì đang lấy đi nhiều năng lượng của bạn nhất — và bạn có thể nới lỏng nó 10% bằng cách nào?",
      ritualHint: "Tách mắt khỏi luồng công việc vài phút để cơ thể kịp lấy lại nhịp thở tự nhiên."
    },
    afternoon: {
      id: "afternoon",
      icon: "🌇",
      labelVi: "Chiều lắng đọng",
      greetingVi: "Buổi chiều bình tâm",
      journalPrompt: "Việc nào có thể khép lại vừa đủ trong hôm nay, và việc nào xứng đáng được để sang ngày mai mà không cần tự trách?",
      ritualHint: "Chuyển dần từ nhịp hối hả sang nhịp thu vén nhẹ nhàng cho phần còn lại của ngày."
    },
    night: {
      id: "night",
      icon: "🌙",
      labelVi: "Đêm tĩnh lặng",
      greetingVi: "Khoảng lặng cuối ngày",
      journalPrompt: "Hôm nay có một khoảnh khắc nhỏ nào bạn đã cố gắng kiên nhẫn với chính mình mà bạn chưa kịp ghi nhận không?",
      ritualHint: "Đêm khuya rất dễ phóng đại nỗi lo; ưu tiên vỗ về tâm trí thay vì ép mình ra quyết định lớn."
    }
  });

  const ENERGY_PRACTICES = Object.freeze({
    1: {
      badgeVi: "Chế độ Hồi phục sâu · 3 phút",
      titleVi: "Đặt xuống mọi tiêu chuẩn khắt khe ngay lúc này",
      stepsVi: [
        "Uống chậm vài ngụm nước ấm và thả lỏng hai bờ vai khỏi mang tai.",
        "Tạm hoãn mọi quyết định quan trọng sang lúc cơ thể đã ngủ đủ hơn.",
        "Mở góc Thả Nhẹ Nỗi Lo để trút bớt 1 câu suy nghĩ đang quay vòng trong đầu."
      ],
      targetScreen: "worry",
      ctaLabelVi: "🍃 Mở góc Thả Nhẹ Nỗi Lo"
    },
    2: {
      badgeVi: "Nhịp vỗ về dịu nhẹ · 4 phút",
      titleVi: "Làm dịu hệ thần kinh bằng nhịp thở chậm và âm thanh nền",
      stepsVi: [
        "Thực hiện 3 chu kỳ thở 4 nhịp hít vào — 4 nhịp giữ nhẹ — 6 nhịp thở ra.",
        "Thu nhỏ danh sách việc cần làm xuống đúng 1 việc nhỏ dễ nhất.",
        "Thả một ngôi sao biết ơn nhỏ để nhắc mình rằng hôm nay bạn vẫn đang cố gắng."
      ],
      targetScreen: "breathing",
      ctaLabelVi: "🌬️ Tập 3 nhịp thở tĩnh tâm"
    },
    3: {
      badgeVi: "Nhịp cân bằng sáng tỏ · 5 phút",
      titleVi: "Gỡ rối suy nghĩ bằng một góc nhìn biểu tượng có cấu trúc",
      stepsVi: [
        "Viết ra giấy hoặc ô Check-in đúng 2 dòng: điều mình kiểm soát được và điều không thể kiểm soát.",
        "Rút 1 lá hôm nay hoặc mở trải bài 3 lá để soi chiếu góc nhìn khách quan hơn.",
        "Chọn giữ lại 1 từ khóa bình tâm làm điểm tựa cho buổi hôm nay."
      ],
      targetScreen: "checkin",
      ctaLabelVi: "🃏 Bắt đầu trải bài soi chiếu"
    },
    4: {
      badgeVi: "Nhịp hành động vừa sức · 7 phút",
      titleVi: "Chuyển hóa sự tỉnh táo thành một bước tiến cụ thể",
      stepsVi: [
        "Chọn 1 việc bạn đã trì hoãn vì cầu toàn và làm thử bản nháp 10 phút đầu tiên.",
        "Đặt ranh giới rõ ràng: tắt thông báo không cần thiết trong 25 phút tới.",
        "Ghi lại một cam kết ngắn gọn vào sổ tay hành trình để giữ đà tích cực."
      ],
      targetScreen: "checkin",
      ctaLabelVi: "✨ Định hình bước nhỏ với 3 lá bài"
    },
    5: {
      badgeVi: "Nhịp khởi tạo cảm hứng · 10 phút",
      titleVi: "Khai mở ý định mới và lưu giữ nguồn năng lượng tích cực",
      stepsVi: [
        "Viết rõ mục tiêu bạn muốn nuôi dưỡng trong tuần này ở sắc thái chủ động, thực tế.",
        "Khám phá một lá bài mới trong Cẩm nang 22 lá để mở rộng lăng kính chiêm nghiệm.",
        "Lưu lại một ngôi sao biết ơn vào Hũ Sao để dành tặng bản thân vào những ngày chùng xuống."
      ],
      targetScreen: "starJar",
      ctaLabelVi: "🌟 Lưu năng lượng vào Hũ Sao"
    }
  });

  const EMOTION_COMPANION_CARD = Object.freeze({
    anxious: { cardNumber: 14, reasonVi: "Biểu tượng Sự Điều Hòa (Temperance) nhắc bạn pha trộn lại nhịp độ vừa phải, không cần ép mọi thứ ngã ngũ ngay lập tức." },
    sad: { cardNumber: 17, reasonVi: "Biểu tượng Ánh Sao Hy Vọng (The Star) mở ra khoảng lặng hồi phục dịu dàng sau những mỏi mệt kéo dài." },
    tired: { cardNumber: 9, reasonVi: "Biểu tượng Người Ẩn Sĩ (The Hermit) cho phép bạn tạm lùi khỏi tiếng ồn bên ngoài để giữ ấm ngọn đèn nội tâm." },
    confused: { cardNumber: 2, reasonVi: "Biểu tượng Nữ Tư Tế (The High Priestess) khuyến khích bạn lắng lại quan sát trực giác trước khi vội vã kết luận." },
    lonely: { cardNumber: 6, reasonVi: "Biểu tượng Sự Đồng Điệu (The Lovers) gợi nhắc sự kết nối chân thành bắt đầu từ việc thấu hiểu và trân trọng chính mình." },
    stuck: { cardNumber: 12, reasonVi: "Biểu tượng Góc Nhìn Đảo Ngược (The Hanged Man) mời bạn đổi góc đứng thay vì cố vùng vẫy theo lối mòn cũ." },
    hopeful: { cardNumber: 19, reasonVi: "Biểu tượng Ánh Dương Sáng Tỏ (The Sun) đồng hành cùng sự rõ ràng, ấm áp và niềm vui từ những điều chân thật." },
    neutral: { cardNumber: 8, reasonVi: "Biểu tượng Sức Mạnh Nội Tâm (Strength) nuôi dưỡng sự vững vàng mềm mại, kiên nhẫn mà không cần gồng cứng." }
  });

  const TOPIC_MICRO_GUIDES = Object.freeze({
    relationship: "Trong kết nối với người khác, hãy phân biệt giữa nhu cầu được lắng nghe thật sự và nỗi sợ bị hiểu lầm.",
    career: "Trong công việc, một bước nhỏ hoàn thành trọn vẹn hôm nay có giá trị hơn mười kịch bản lo xa cho tháng tới.",
    study: "Trong học tập, chia nhỏ bài vở thành từng chặng 20 phút giúp não bộ bớt choáng ngợp và ghi nhớ bền hơn.",
    family: "Trong gia đình, giữ một khoảng thở bình tĩnh trước khi phản hồi giúp bảo vệ cả sự gắn kết lẫn ranh giới cá nhân.",
    finance: "Với tài chính, nhìn thẳng vào con số thực tế trên giấy luôn giúp tâm trí bớt bất an hơn là ước chừng trong đầu.",
    selfWorth: "Giá trị của bạn không tăng giảm theo một ngày năng suất thấp hay một lời nhận xét thoáng qua.",
    uncertainty: "Khi đường dài chưa rõ, bạn chỉ cần đủ ánh sáng cho đúng bước chân tiếp theo ngay dưới chân mình.",
    general: "Cho phép mình dừng lại vài phút để thở sâu đã là một cách chăm sóc tinh thần rất có trách nhiệm."
  });

  function detectTimeSlot(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date();
    const hour = d.getHours();
    if (hour >= 5 && hour < 11) return TIME_SLOTS.morning;
    if (hour >= 11 && hour < 14) return TIME_SLOTS.midday;
    if (hour >= 14 && hour < 19) return TIME_SLOTS.afternoon;
    return TIME_SLOTS.night;
  }

  function pickSoundscapePairing(emotionId, energyScore, themeId) {
    if (emotionId === "anxious" || emotionId === "sad" || emotionId === "tired" || energyScore <= 2) {
      return {
        modeId: "rain",
        labelVi: "Mưa Đêm Êm Dịu + Nhịp thở 4-6",
        reasonVi: "Âm mưa rả rích tần số ấm giúp làm dịu cảm giác quá tải và đưa nhịp tim về trạng thái thư giãn."
      };
    }
    if (themeId === "obsidian" || emotionId === "confused" || emotionId === "stuck") {
      return {
        modeId: "drone",
        labelVi: "Sóng Trầm Tĩnh Tâm + Tập trung sâu",
        reasonVi: "Âm nền trầm sâu tạo không gian tĩnh tại, tách biệt tạp âm để bạn nhìn rõ trọng tâm câu chuyện."
      };
    }
    return {
      modeId: "celestial",
      labelVi: "Chuông Gió Tinh Tú + Mở rộng cảm hứng",
      reasonVi: "Hợp âm trong trẻo, sáng nhẹ nâng đỡ tinh thần tích cực và khơi gợi sự sáng tỏ dịu dàng."
    };
  }

  function analyzeHistoryInsights(savedReadings, moodLogs, unlockedCardIds) {
    const readingList = Array.isArray(savedReadings) ? savedReadings : [];
    const logList = Array.isArray(moodLogs) ? moodLogs : [];
    const unlocked = Array.isArray(unlockedCardIds) ? unlockedCardIds : [];

    if (readingList.length === 0 && logList.length === 0) {
      return {
        hasData: false,
        headlineVi: "Hành trình cá nhân của bạn đang chờ trang đầu tiên",
        summaryVi: "Khi bạn ghi nhận nhịp cảm xúc hằng ngày hoặc lưu lại các lượt trải bài, bảng phân tích cục bộ sẽ tổng hợp xu hướng năng lượng và chủ đề bạn quan tâm nhất tại đây.",
        avgMood: null,
        avgEnergy: null,
        topTopicLabelVi: "",
        unlockedCount: unlocked.length
      };
    }

    let moodSum = 0;
    let energySum = 0;
    for (let i = 0; i < logList.length; i += 1) {
      moodSum += Number(logList[i].moodScore || 3);
      energySum += Number(logList[i].energyScore || 3);
    }
    const avgMood = logList.length > 0 ? Math.round((moodSum / logList.length) * 10) / 10 : null;
    const avgEnergy = logList.length > 0 ? Math.round((energySum / logList.length) * 10) / 10 : null;

    const topicCounts = {};
    let topTopic = "general";
    let topCount = 0;
    for (let r = 0; r < readingList.length; r += 1) {
      const t = readingList[r].topic || "general";
      topicCounts[t] = (topicCounts[t] || 0) + 1;
      if (topicCounts[t] > topCount) {
        topCount = topicCounts[t];
        topTopic = t;
      }
    }

    const topTopicLabelVi = contracts.TOPIC_LABELS_VI[topTopic] || contracts.TOPIC_LABELS_VI.general;
    const parts = [];
    if (readingList.length > 0) {
      parts.push("Qua " + readingList.length + " lượt phản tư đã lưu, tâm trí bạn đang dành nhiều sự quan tâm nhất cho chủ đề “" + topTopicLabelVi + "”.");
    }
    if (avgMood !== null && avgEnergy !== null) {
      parts.push("Mức bình tâm trung bình đạt " + avgMood + "/5 và mức năng lượng trung bình đạt " + avgEnergy + "/5 qua " + logList.length + " lần check-in.");
      if (avgEnergy < 2.6) {
        parts.push("Gợi ý nhịp sinh hoạt: Năng lượng gần đây hơi thấp — hãy ưu tiên giấc ngủ, uống đủ nước và giảm bớt việc tự ép tiến độ.");
      } else if (avgEnergy >= 3.8) {
        parts.push("Gợi ý nhịp sinh hoạt: Nguồn năng lượng của bạn đang khá vững — rất thuận lợi để duy trì đều đặn một thói quen nhỏ mỗi ngày.");
      }
    }

    return {
      hasData: true,
      headlineVi: "Nhịp điệu nội tâm được ghi nhận từ dữ liệu thật của bạn",
      summaryVi: parts.join(" "),
      avgMood: avgMood,
      avgEnergy: avgEnergy,
      topTopic: topTopic,
      topTopicLabelVi: topTopicLabelVi,
      unlockedCount: unlocked.length
    };
  }

  function buildPersonalizedRecommendations(options, deck) {
    const opts = options || {};
    const emotionId = contracts.EMOTION_IDS.indexOf(opts.emotionId) >= 0 ? opts.emotionId : "neutral";
    const topicId = contracts.TOPIC_IDS.indexOf(opts.topicId) >= 0 ? opts.topicId : "general";
    const rawEnergy = Number(opts.energyScore);
    const energyScore = rawEnergy >= 1 && rawEnergy <= 5 ? Math.round(rawEnergy) : 3;
    const themeId = opts.themeId || "night";
    const cardsList = Array.isArray(deck) ? deck : [];

    const timeSlot = detectTimeSlot(opts.now);
    const practice = ENERGY_PRACTICES[energyScore] || ENERGY_PRACTICES[3];
    const soundPairing = pickSoundscapePairing(emotionId, energyScore, themeId);
    const companionSpec = EMOTION_COMPANION_CARD[emotionId] || EMOTION_COMPANION_CARD.neutral;

    const companionCard =
      cardsList.find(function (c) {
        return c.number === companionSpec.cardNumber;
      }) || cardsList[0] || null;

    const historyInsight = analyzeHistoryInsights(
      opts.savedReadings,
      opts.moodLogs,
      opts.unlockedCardIds
    );

    return {
      timeSlot: timeSlot,
      emotionId: emotionId,
      emotionLabelVi: contracts.EMOTION_LABELS_VI[emotionId] || contracts.EMOTION_LABELS_VI.neutral,
      topicId: topicId,
      topicLabelVi: contracts.TOPIC_LABELS_VI[topicId] || contracts.TOPIC_LABELS_VI.general,
      topicMicroGuideVi: TOPIC_MICRO_GUIDES[topicId] || TOPIC_MICRO_GUIDES.general,
      energyScore: energyScore,
      energyMeta: contracts.ENERGY_LEVELS[energyScore - 1] || contracts.ENERGY_LEVELS[2],
      practice: practice,
      soundPairing: soundPairing,
      companionCard: companionCard,
      companionReasonVi: companionSpec.reasonVi,
      historyInsight: historyInsight
    };
  }

  return {
    TIME_SLOTS: TIME_SLOTS,
    detectTimeSlot: detectTimeSlot,
    pickSoundscapePairing: pickSoundscapePairing,
    analyzeHistoryInsights: analyzeHistoryInsights,
    buildPersonalizedRecommendations: buildPersonalizedRecommendations
  };
});
