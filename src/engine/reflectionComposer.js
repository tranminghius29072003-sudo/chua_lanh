(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(
      require("../contracts"),
      require("./randomEngine")
    );
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.reflectionComposer = factory(
      root.VTTL.contracts,
      root.VTTL.randomEngine
    );
  }
})(typeof globalThis === "object" ? globalThis : window, function (contracts, randomEngine) {
  "use strict";

  const TITLE_BY_TOPIC = {
    relationship: [
      "Khoảng lặng soi chiếu kết nối & sự đồng điệu",
      "Ba góc nhìn biểu tượng cho câu chuyện tình cảm của bạn"
    ],
    career: [
      "Khoảng lặng nhìn lại công việc & nhịp đi phía trước",
      "Ba biểu tượng phản tư cho hành trình sự nghiệp"
    ],
    study: [
      "Khoảng lặng đồng hành cùng nhịp học tập & ôn luyện",
      "Ba góc nhìn bình tâm trước chặng đường tri thức"
    ],
    family: [
      "Khoảng lặng lắng nghe tình thân & ranh giới lành mạnh",
      "Ba biểu tượng soi chiếu câu chuyện gia đình"
    ],
    finance: [
      "Khoảng lặng nhìn lại nguồn lực & sự vững tâm thực tế",
      "Ba góc nhìn tỉnh táo về quản lý nguồn lực cá nhân"
    ],
    selfWorth: [
      "Khoảng lặng trở về trân trọng giá trị tự thân",
      "Ba biểu tượng dịu dàng dành cho lòng tự trọng của bạn"
    ],
    uncertainty: [
      "Khoảng lặng giữa những ngày chưa rõ hết lối đi",
      "Ba ngọn đèn biểu tượng cho giai đoạn chuyển tiếp"
    ],
    general: [
      "Khoảng lặng dành riêng cho chính bạn hôm nay",
      "Ba biểu tượng phản tư cho một nhịp dừng bình tâm"
    ]
  };

  const OPENING_BY_TONE = {
    gentle: {
      anxious: [
        "Cảm ơn bạn đã dành cho mình một khoảng dừng nhỏ giữa lúc lòng đang có nhiều nỗi lo bồn chồn. Bạn chưa cần giải quyết trọn vẹn mọi câu hỏi về {topicLabel} ngay trong hôm nay; hãy để ba lá bài bên dưới đóng vai trò như những góc nhìn biểu tượng dịu dàng để bạn tìm thấy {needLabel}.",
        "Khi tâm trí đang mang nhiều áp lực xoay quanh {topicLabel}, việc cho phép mình ngồi lại hít thở chậm đã là một điều đáng trân trọng. Trải bài này không đoán định tương lai, mà cùng bạn gỡ nhẹ từng lớp suy nghĩ theo hướng {needLabel}."
      ],
      sad: [
        "Có những ngày lòng chùng xuống nặng nề hơn thường lệ khi nghĩ về {topicLabel}, và cảm giác ấy hoàn toàn được phép hiện diện ở đây mà không bị phán xét. Ba biểu tượng dưới đây được sắp xếp để đồng hành nhẹ nhàng cùng mong muốn hướng tới {needLabel} của bạn.",
        "Giữa lúc cảm xúc đang lắng buồn xoay quanh {topicLabel}, bạn không cần ép bản thân phải vui lên ngay lập tức. Hãy xem trang phản tư này như một góc sổ tay yên tĩnh giúp bạn tìm thêm {needLabel}."
      ],
      confused: [
        "Đứng trước những băn khoăn chưa dễ gọi tên rõ trong {topicLabel}, cảm giác phân vân cho thấy bạn đang thật sự nghiêm túc với lựa chọn của mình. Ba lá bài này sẽ gợi mở các lăng kính khác nhau để bạn từng bước tiếp cận {needLabel}.",
        "Không sao cả nếu lúc này bạn vẫn đang bối rối trước câu chuyện {topicLabel}. Thay vì đưa ra câu trả lời đóng khung thay bạn, ba biểu tượng bên dưới mời bạn quan sát chậm lại để nhận ra {needLabel}."
      ],
      tired: [
        "Nếu hôm nay bạn bước vào đây với đôi vai đã thấm mệt vì {topicLabel}, xin hãy đọc những dòng này thật thong thả. Mục đích của khoảng lặng này không phải giao thêm gánh nặng, mà là cùng bạn tìm về {needLabel}.",
        "Khi năng lượng đang cạn dần giữa những lo toan về {topicLabel}, điều thiết thực nhất là giảm bớt tiếng ồn tự hối thúc. Ba lá bài sau đây được dùng như những điểm tựa biểu tượng nhẹ nhàng hướng về {needLabel}."
      ],
      hopeful: [
        "Thật ấm áp khi giữa những suy tư về {topicLabel}, bên trong bạn vẫn đang ấp ủ một ngọn lửa hy vọng. Hãy dùng ba biểu tượng Tarot này như tấm gương phản chiếu thực tế để nuôi dưỡng {needLabel} một cách vững chãi.",
        "Tâm thế cởi mở và hy vọng của bạn đối với {topicLabel} là một điểm khởi đầu rất đẹp. Trải bài bên dưới sẽ giúp bạn gắn kết niềm cảm hứng ấy với những bước đi cụ thể hướng tới {needLabel}."
      ],
      lonely: [
        "Cảm giác lẻ loi hay thiếu người thực sự thấu hiểu trong câu chuyện {topicLabel} đôi khi làm ngày dài hơn rất nhiều. Hy vọng khoảng lặng nhỏ này giúp bạn cảm thấy được lắng nghe tôn trọng khi hướng về {needLabel}.",
        "Khi mang trong lòng nỗi trống trải xoay quanh {topicLabel}, việc quay về trò chuyện tử tế với chính mình là một điểm tựa lành mạnh. Ba biểu tượng bên dưới sẽ gợi mở góc nhìn ấm áp cho {needLabel} của bạn."
      ],
      stuck: [
        "Cảm giác giậm chân tại chỗ trong {topicLabel} thường khiến ta sốt ruột, nhưng đôi khi chỉ một độ nghiêng quan sát mới cũng đủ nới lỏng nút thắt. Ba lá bài dưới đây mời bạn thử nhìn lại vấn đề theo hướng {needLabel}.",
        "Khi mọi thứ quanh {topicLabel} dường như đang chững lại, bạn không cần ép mình phá tung mọi thứ trong một ngày. Hãy cùng quan sát ba biểu tượng này để tìm một khe cửa vừa sức dẫn tới {needLabel}."
      ],
      neutral: [
        "Dành một khoảng dừng bình thản để nhìn lại {topicLabel} là một thói quen tự chăm sóc tinh thần rất đáng quý. Ba biểu tượng dưới đây mời bạn quan sát hiện tại từ nhiều góc độ để làm rõ thêm {needLabel}.",
        "Trong nhịp lắng dịu hôm nay, bạn có thể thong thả đọc từng góc nhìn biểu tượng xoay quanh {topicLabel} và giữ lại bất kỳ ý gợi mở nào hữu ích cho {needLabel} của riêng mình."
      ]
    },
    candid: [
      "Nhìn thẳng và không phán xét vào câu chuyện {topicLabel} lúc này ({emotionLabel}), điều thiết thực nhất không phải là đoán xem tương lai sẽ ra sao, mà là bóc tách rõ phần nào bạn kiểm soát được để tiến tới {needLabel}.",
      "Trong bối cảnh {topicLabel} đang mang lại cảm giác {emotionLabel}, ba lá bài dưới đây đóng vai trò như ba khung phân tích biểu tượng giúp bạn nhìn rõ thực tế và tự chọn bước hướng tới {needLabel}."
    ],
    concise: [
      "Khoảng dừng ngắn cho {topicLabel} ({emotionLabel}): ba biểu tượng dưới đây tập trung gợi mở góc nhìn thực tế để bạn hướng tới {needLabel} mà không quyết định thay bạn.",
      "Điểm nhìn cô đọng hôm nay về {topicLabel}: lắng nghe trạng thái {emotionLabel} một cách bình tĩnh và chọn một bước nhỏ vừa sức cho {needLabel}."
    ],
    deep: [
      "Mỗi khi tâm trí dừng lại lâu trước câu chuyện {topicLabel} cùng sắc thái {emotionLabel}, đó thường là lúc một nhu cầu sâu bên trong — nhu cầu về {needLabel} — đang gõ cửa xin được lắng nghe nghiêm túc. Ba lá bài Ẩn Chính dưới đây không phán quyết số phận, mà mở ra ba tầng soi chiếu từ bối cảnh hiện tại đến hành động tự chủ của bạn.",
      "Giữa dòng trôi hối hả thường nhật, việc bạn chủ động ngồi xuống đối diện với {topicLabel} và gọi tên trạng thái {emotionLabel} đã là một bước tự nhận thức sâu sắc. Hãy đọc ba biểu tượng sau đây như cuộc đối thoại nội tâm hướng về {needLabel}."
    ]
  };

  const TRANSITIONS_1_TO_2 = [
    "Từ việc nhận diện bối cảnh đang tác động ở lá thứ nhất, biểu tượng thứ hai mời bạn lùi nhẹ một bước để thử một lăng kính quan sát khác.",
    "Khi đã nhìn rõ điều đang hiện diện quanh mình, bạn có thể cân nhắc xoay sang góc nhìn bổ sung từ lá bài thứ hai.",
    "Nếu lá bài đầu tiên phản chiếu nhịp điệu hiện tại, thì lá bài tiếp theo mở ra một câu hỏi mới để làm mềm lại cách nhìn quen thuộc."
  ];

  const TRANSITIONS_2_TO_3 = [
    "Từ góc nhìn suy ngẫm ấy, lá bài thứ ba đưa câu chuyện trở về mặt đất thực tại với một bước chuyển động nhỏ nằm trong tay bạn.",
    "Để góc nhìn mới không chỉ dừng ở suy nghĩ, biểu tượng thứ ba gợi ý một hướng thực hành nhẹ nhàng, vừa sức cho hôm nay.",
    "Khép lại phần quan sát nội tâm, lá bài cuối cùng hướng sự chú ý về một hành động tự chủ và khả thi ngay trước mắt."
  ];

  const SEMANTIC_THEME_LABELS_VI = {
    clarity: "sự sáng tỏ thực tế",
    change: "nhịp chuyển giao tự nhiên",
    boundaries: "ranh giới lành mạnh",
    rest: "nhu cầu nghỉ ngơi hồi phục",
    courage: "lòng can đảm điềm tĩnh",
    patience: "sự kiên nhẫn theo từng chặng",
    "self-trust": "sự tin cậy vào nội lực tự thân",
    release: "việc buông bớt gánh nặng cũ",
    connection: "sự kết nối chân thành",
    direction: "định hướng từng bước nhỏ",
    responsibility: "sự tự chủ có cân nhắc",
    acceptance: "sự bao dung và chấp nhận thực tại"
  };

  const COMBINED_TEMPLATES = {
    clarity: [
      "Khi đặt {card1}, {card2} và {card3} cạnh nhau trong câu chuyện {topicLabel}, sợi chỉ xuyên suốt nổi lên rõ nhất là {theme1Label} đi cùng {theme2Label}. Có thể bạn chưa thiếu năng lực giải quyết vấn đề, mà chỉ đang cần tách bạch lớp sương cảm xúc nhất thời ra khỏi những dữ kiện thực tế trước mắt. Bạn chưa cần giải quyết mọi thứ ngay hôm nay; chỉ cần làm sáng tỏ một mảnh thông tin gần nhất đã đủ giúp lòng vững hơn.",
      "Sự kết hợp giữa {card1}, {card2} và {card3} tạo nên một nhịp chuyển mạch lạc hướng về {theme1Label} và {theme2Label}. Thay vì ép mình phải có ngay bản kế hoạch hoàn hảo cho {topicLabel}, trải bài gợi ý bạn quay về quan sát trung thực những gì đang có thật và điềm tĩnh chọn bước kế tiếp."
    ],
    change: [
      "Ba biểu tượng {card1}, {card2} và {card3} cùng gặp nhau ở điểm giao của {theme1Label} và {theme2Label}. Trong {topicLabel}, cảm giác chênh vênh lúc này rất có thể là dấu hiệu tự nhiên của một giai đoạn cũ đang khép dần để nhường chỗ cho cách tiếp cận trưởng thành hơn. Mọi sự thích nghi bền vững đều bắt đầu từ những điều chỉnh nhỏ, an toàn chứ không cần những cú nhảy vội vã.",
      "Nhìn tổng thể từ {card1} sang {card2} rồi đến {card3}, câu chuyện {topicLabel} của bạn đang mang âm hưởng của {theme1Label} kết hợp cùng {theme2Label}. Hãy cho phép bản thân khép lại nhẹ nhàng một thói quen đã chật chội để dành khoảng thở cho nhịp mới."
    ],
    boundaries: [
      "Điểm chạm chung đáng chú ý giữa {card1}, {card2} và {card3} chính là {theme1Label} song hành cùng {theme2Label}. Có vẻ năng lượng dành cho {topicLabel} của bạn sẽ bớt hao hụt đi rất nhiều khi bạn phân định rõ đâu là phần trách nhiệm vừa sức của mình, và đâu là áp lực bên ngoài bạn được phép từ chối lịch sự.",
      "Qua lăng kính của {card1}, {card2} và {card3}, sợi chỉ kết nối xoay quanh {topicLabel} hướng về {theme1Label} và {theme2Label}. Giữ một khoảng không gian tự chủ rõ ràng không làm bạn xa cách ai, mà giúp sự hiện diện của bạn bền bỉ, chân thật hơn."
    ],
    rest: [
      "Cả ba lá bài — {card1}, {card2} và {card3} — đều khẽ nhắc về {theme1Label} gắn liền với {theme2Label}. Giữa những trăn trở về {topicLabel}, có lẽ điều thiết thực nhất lúc này không phải là tự thúc ép chạy nhanh hơn, mà là trả lại cho cơ thể và tâm trí một nhịp nghỉ đàng hoàng để độ sáng suốt tự nhiên quay về.",
      "Sợi chỉ êm dịu nối {card1}, {card2} với {card3} trong bức tranh {topicLabel} chính là {theme1Label} và {theme2Label}. Khi nền tảng sức lực được chăm sóc tử tế, những nút thắt từng trông rất nặng nề sẽ dần trở nên vừa sức tháo gỡ hơn."
    ],
    courage: [
      "Từ {card1} qua {card2} tới {card3}, thông điệp tổng hòa cho {topicLabel} hội tụ ở {theme1Label} và {theme2Label}. Bản lĩnh mà trải bài gợi mở không phải sự gồng mình liều lĩnh, mà là sự điềm đạm dám thành thật với lòng mình và thử thực hiện một bước nhỏ đầu tiên trên mặt đất thực tế.",
      "Ba biểu tượng {card1}, {card2}, {card3} đan thành lời nhắc ấm áp về {theme1Label} đi đôi với {theme2Label}. Ngay cả khi trong lòng vẫn còn chút hồi hộp trước {topicLabel}, bạn vẫn có đủ sự chủ động để tiến từng quãng ngắn vừa vặn."
    ],
    patience: [
      "Nhìn xuyên suốt {card1}, {card2} và {card3}, mạch ngầm kết nối câu chuyện {topicLabel} của bạn là {theme1Label} cùng {theme2Label}. Có những hạt giống đã gieo cần đủ ngày tháng tĩnh lặng mới nhú mầm; việc giữ nhịp sinh hoạt đều đặn lúc này có giá trị hơn nhiều so với sự sốt ruột.",
      "Ba lá bài {card1}, {card2} và {card3} cùng đồng thanh gợi nhắc về {theme1Label} và {theme2Label} trong bối cảnh {topicLabel}. Chậm lại một nhịp để mọi dữ kiện kịp chín muồi chính là cách bạn tôn trọng hành trình dài hạn của mình."
    ],
    default: [
      "Khi kết nối {card1}, {card2} và {card3} lại với nhau, câu chuyện {topicLabel} của bạn hiện lên qua hai gam màu chủ đạo: {theme1Label} và {theme2Label}. Không có định mệnh cố định nào đóng khung lựa chọn của bạn; chính sự quan sát bình tĩnh và một bước điều chỉnh nhỏ vừa sức hôm nay sẽ mở ra khoảng sáng tiếp theo.",
      "Tổng hòa ba biểu tượng {card1}, {card2} và {card3} phản chiếu nhu cầu cân bằng giữa {theme1Label} và {theme2Label} trong {topicLabel}. Bạn hoàn toàn có quyền giữ lại góc nhìn nào thấy đồng cảm nhất và thong thả bước đi theo tốc độ riêng của mình."
    ]
  };

  const TOPIC_TO_MESSAGE_THEME = {
    relationship: ["relationships", "boundaries", "acceptance"],
    career: ["career", "direction", "courage"],
    study: ["study", "patience", "courage"],
    family: ["family", "boundaries", "patience"],
    finance: ["direction", "boundaries", "patience"],
    selfWorth: ["self-worth", "acceptance", "hope"],
    uncertainty: ["uncertainty", "direction", "patience"],
    general: ["hope", "rest", "acceptance"]
  };

  const EMOTION_TO_MESSAGE_THEME = {
    anxious: ["rest", "patience", "uncertainty"],
    sad: ["acceptance", "hope", "self-worth"],
    confused: ["uncertainty", "direction", "patience"],
    tired: ["rest", "boundaries", "acceptance"],
    hopeful: ["hope", "courage", "direction"],
    lonely: ["relationships", "self-worth", "hope"],
    stuck: ["change", "letting-go", "direction"],
    neutral: ["acceptance", "patience", "hope"]
  };

  const NEED_TO_SEMANTIC_THEME = {
    clarity: "clarity",
    change: "change",
    confidence: "courage",
    rest: "rest",
    connection: "connection",
    decision: "boundaries",
    acceptance: "acceptance",
    direction: "direction"
  };

  function resolveTokens(templateStr, mapObj) {
    let out = templateStr;
    const keys = Object.keys(mapObj);
    for (let i = 0; i < keys.length; i += 1) {
      const token = "{" + keys[i] + "}";
      const val = String(mapObj[keys[i]] || "");
      out = out.split(token).join(val);
    }
    return out;
  }

  function selectUniverseMessage(messages, intent) {
    if (!Array.isArray(messages) || messages.length === 0) {
      return {
        id: "um-fallback",
        text: "Bạn chưa cần giải quyết toàn bộ chặng đường xa ngay tối nay; một bước nhỏ bình tâm hôm nay đã là đủ.",
        reflection: "Giữ sự chú ý ở những điều thực tế nằm trong tầm tay giúp lòng bạn nhẹ bớt áp lực.",
        question: "Một điều nhỏ nào bạn có thể làm nhẹ nhàng cho bản thân ngay lúc này?",
        action: "Uống một ngụm nước ấm, thở chậm ba nhịp và ghi lại một ưu tiên vừa sức nhất.",
        author: "Vũ Trụ Trả Lời"
      };
    }

    const desiredThemes = new Set(
      (TOPIC_TO_MESSAGE_THEME[intent.topic] || []).concat(
        EMOTION_TO_MESSAGE_THEME[intent.emotion] || []
      )
    );

    let maxScore = -1;
    const scored = messages.map(function (msg) {
      let score = 0;
      if (Array.isArray(msg.themes)) {
        for (let i = 0; i < msg.themes.length; i += 1) {
          if (desiredThemes.has(msg.themes[i])) {
            score += 2;
          }
        }
      }
      if (score > maxScore) maxScore = score;
      return { msg: msg, score: score };
    });

    const topCandidates = scored
      .filter(function (item) {
        return maxScore > 0 ? item.score >= Math.max(2, maxScore - 2) : true;
      })
      .map(function (item) {
        return item.msg;
      });

    const pool = topCandidates.length > 0 ? topCandidates : messages;
    return pool[randomEngine.secureRandomIndex(pool.length)];
  }

  function computeSemanticBridge(drawnCards, intent) {
    const counts = {};
    for (let i = 0; i < contracts.SEMANTIC_THEMES.length; i += 1) {
      counts[contracts.SEMANTIC_THEMES[i]] = 0;
    }

    for (let c = 0; c < drawnCards.length; c += 1) {
      const themes = Array.isArray(drawnCards[c].semanticThemes) ? drawnCards[c].semanticThemes : [];
      for (let t = 0; t < themes.length; t += 1) {
        const th = themes[t];
        counts[th] = (counts[th] || 0) + 2;
      }
    }

    const mappedNeedTheme = NEED_TO_SEMANTIC_THEME[intent.need];
    if (mappedNeedTheme) {
      counts[mappedNeedTheme] = (counts[mappedNeedTheme] || 0) + 3;
    }
    if (intent.emotion === "tired") counts.rest = (counts.rest || 0) + 2;
    if (intent.emotion === "anxious" || intent.emotion === "confused") counts.clarity = (counts.clarity || 0) + 2;
    if (intent.emotion === "stuck") counts.change = (counts.change || 0) + 2;

    const sorted = Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a];
    });

    const primary = sorted[0] || "clarity";
    const secondary = sorted[1] && sorted[1] !== primary ? sorted[1] : "patience";

    return {
      dominantThemes: [primary, secondary],
      dominantLabelsVi: [
        SEMANTIC_THEME_LABELS_VI[primary] || "sự sáng tỏ thực tế",
        SEMANTIC_THEME_LABELS_VI[secondary] || "nhịp đi kiên nhẫn"
      ]
    };
  }

  const HIGH_STAKES_SAFE_ACTIONS = {
    medical: [
      "Ghi ra danh sách các triệu chứng hoặc băn khoăn cụ thể trên giấy để trao đổi trực tiếp với bác sĩ chuyên khoa trong buổi khám gần nhất.",
      "Giữ nguyên hướng dẫn chăm sóc hiện tại của nhân viên y tế và nhờ một người thân tin cậy đi cùng nếu bạn thấy lo lắng khi đi khám.",
      "Dành 15 phút nghỉ ngơi yên tĩnh, uống nước ấm và tránh tự tra cứu các thông tin y khoa thiếu kiểm chứng lúc đêm muộn."
    ],
    financial: [
      "Tạm dừng mọi giao dịch lớn trong ít nhất 48 giờ và liệt kê rõ khoản quỹ dự phòng sinh hoạt thiết yếu không được phép chạm tới.",
      "Viết ra giấy các rủi ro xấu nhất có thể xảy ra cùng câu hỏi kiểm chứng để tham khảo chuyên gia tài chính độc lập, không có xung đột lợi ích.",
      "Tách bạch cảm xúc nôn nóng nhất thời ra khỏi con số thu - chi thực tế hàng tháng trên trang giấy."
    ],
    legal: [
      "Tập hợp gọn gàng các văn bản, mốc thời gian và dữ kiện thực tế liên quan để tham vấn luật sư hoặc tổ chức trợ giúp pháp lý chính thống.",
      "Tạm hoãn việc ký kết hoặc phát ngôn nóng vội cho tới khi bạn hiểu rõ đầy đủ quyền lợi và nghĩa vụ pháp lý bằng văn bản.",
      "Ghi ra 3 câu hỏi trọng tâm nhất cần người có chuyên môn pháp luật giải đáp rõ trước khi bạn cân nhắc bước tiếp theo."
    ]
  };

  function composeReading(params) {
    const intent = params.intent;
    const drawnCards = params.cards;
    const universeMessages = params.universeMessages;
    const highStakes = params.highStakes || { isHighStakes: false, categories: [], noticeVi: "" };
    const tone = params.tone || "gentle";

    const usedStrings = new Set();
    const topicKey = contracts.TOPIC_IDS.indexOf(intent.topic) >= 0 ? intent.topic : "general";
    const emotionKey = contracts.EMOTION_IDS.indexOf(intent.emotion) >= 0 ? intent.emotion : "neutral";
    const needKey = contracts.NEED_IDS.indexOf(intent.need) >= 0 ? intent.need : "clarity";

    const topicLabel = (contracts.TOPIC_LABELS_VI[topicKey] || "khoảng lặng hôm nay").toLocaleLowerCase("vi-VN");
    const emotionLabel = (contracts.EMOTION_LABELS_VI[emotionKey] || "lắng lại quan sát").toLocaleLowerCase("vi-VN");
    const needLabel = (contracts.NEED_LABELS_VI[needKey] || "sự sáng tỏ").toLocaleLowerCase("vi-VN");

    const titlePool = TITLE_BY_TOPIC[topicKey] || TITLE_BY_TOPIC.general;
    const title = randomEngine.pickUniqueFromPool(titlePool, usedStrings);

    let openingTemplates;
    if (tone === "gentle") {
      openingTemplates = OPENING_BY_TONE.gentle[emotionKey] || OPENING_BY_TONE.gentle.neutral;
    } else {
      openingTemplates = OPENING_BY_TONE[tone] || OPENING_BY_TONE.gentle.neutral;
    }
    const rawOpening = randomEngine.pickUniqueFromPool(openingTemplates, usedStrings);
    let opening = resolveTokens(rawOpening, {
      topicLabel: topicLabel,
      emotionLabel: emotionLabel,
      needLabel: needLabel
    });
    if (highStakes.isHighStakes && highStakes.noticeVi) {
      opening = highStakes.noticeVi + " " + opening;
    }
    usedStrings.add(opening);

    // Build 3 positioned cards
    const cardOutputs = [];
    const candidateActions = [];
    const candidateQuestions = [];

    for (let i = 0; i < 3; i += 1) {
      const card = drawnCards[i];
      const posMeta = contracts.CARD_POSITIONS[i];
      const posId = posMeta.id;
      const ctx = (card.contexts && card.contexts[topicKey]) || card.contexts.general;
      const posMeanings = (card.positionMeanings && card.positionMeanings[posId]) || [];

      const posIntro = randomEngine.pickUniqueFromPool(posMeanings, usedStrings);
      const ctxRef = randomEngine.pickUniqueFromPool(ctx.reflection, usedStrings);

      let composedCardReflection;
      if (tone === "concise") {
        composedCardReflection = ctxRef;
      } else if (tone === "deep") {
        const lightHint = card.core && card.core.light && card.core.light[0] ? card.core.light[0].toLocaleLowerCase("vi-VN") : "";
        composedCardReflection = posIntro + " " + ctxRef + (lightHint ? " Ở tầng sâu hơn, biểu tượng này gợi nhắc về " + lightHint + "." : "");
      } else {
        composedCardReflection = posIntro + " " + ctxRef;
      }
      usedStrings.add(composedCardReflection);

      const qPicked = randomEngine.pickUniqueFromPool(ctx.questions, usedStrings);
      const aPicked = randomEngine.pickUniqueFromPool(ctx.actions, usedStrings);

      candidateQuestions.push(qPicked);
      candidateActions.push(aPicked);

      cardOutputs.push({
        id: card.id,
        number: card.number,
        position: posId,
        positionLabelVi: posMeta.labelVi,
        nameVi: card.nameVi,
        nameEn: card.nameEn,
        symbolicLine: card.symbolicLine || "",
        fallbackMotif: card.fallbackMotif || "sunburst",
        imageUrl: card.image.remoteUrl,
        sourcePage: card.image.sourcePage,
        attribution: card.image.attribution,
        altVi: card.image.altVi,
        fallbackSymbol: card.image.fallbackSymbol,
        coreLight: card.core ? card.core.light.slice() : [],
        reflection: composedCardReflection,
        question: qPicked,
        action: aPicked
      });
    }

    const transition1 = randomEngine.pickUniqueFromPool(TRANSITIONS_1_TO_2, usedStrings);
    const transition2 = randomEngine.pickUniqueFromPool(TRANSITIONS_2_TO_3, usedStrings);

    // Semantic Bridge Combined Reflection
    const bridge = computeSemanticBridge(drawnCards, intent);
    const primaryBridgeTheme = bridge.dominantThemes[0];
    const combinedPool = COMBINED_TEMPLATES[primaryBridgeTheme] || COMBINED_TEMPLATES.default;
    const rawCombined = randomEngine.pickUniqueFromPool(combinedPool, usedStrings);
    const combinedReflection = resolveTokens(rawCombined, {
      card1: cardOutputs[0].nameVi + " (" + cardOutputs[0].nameEn + ")",
      card2: cardOutputs[1].nameVi + " (" + cardOutputs[1].nameEn + ")",
      card3: cardOutputs[2].nameVi + " (" + cardOutputs[2].nameEn + ")",
      topicLabel: topicLabel,
      theme1Label: bridge.dominantLabelsVi[0],
      theme2Label: bridge.dominantLabelsVi[1]
    });
    usedStrings.add(combinedReflection);

    // Universe Message
    const selectedMsg = selectUniverseMessage(universeMessages, intent);

    // Three Unique Gentle Practical Actions
    const gentleActions = [];
    const actionUsedSet = new Set();
    if (highStakes.isHighStakes && highStakes.categories.length > 0) {
      const hsCat = highStakes.categories[0];
      const hsPool = HIGH_STAKES_SAFE_ACTIONS[hsCat] || [];
      for (let h = 0; h < hsPool.length && gentleActions.length < 3; h += 1) {
        if (!actionUsedSet.has(hsPool[h])) {
          actionUsedSet.add(hsPool[h]);
          gentleActions.push(hsPool[h]);
        }
      }
    }
    for (let i = 0; i < candidateActions.length && gentleActions.length < 3; i += 1) {
      if (candidateActions[i] && !actionUsedSet.has(candidateActions[i])) {
        actionUsedSet.add(candidateActions[i]);
        gentleActions.push(candidateActions[i]);
      }
    }
    if (gentleActions.length < 3 && selectedMsg && selectedMsg.action && !actionUsedSet.has(selectedMsg.action)) {
      actionUsedSet.add(selectedMsg.action);
      gentleActions.push(selectedMsg.action);
    }
    const backupActions = [
      "Dành 10 phút viết ra giấy những điều thực sự nằm trong tầm kiểm soát của bạn hôm nay.",
      "Uống một cốc nước ấm và cho phép mình nghỉ mắt rời màn hình 15 phút trước khi suy tính tiếp.",
      "Chọn đúng một ưu tiên nhỏ gọn nhất trong ngày để hoàn thành trọn vẹn thay vì ôm đồm nhiều việc."
    ];
    for (let b = 0; b < backupActions.length && gentleActions.length < 3; b += 1) {
      if (!actionUsedSet.has(backupActions[b])) {
        actionUsedSet.add(backupActions[b]);
        gentleActions.push(backupActions[b]);
      }
    }

    // One distinct Journal Question (never identical to any gentleAction)
    let journalQuestion = "";
    const extraCtxQuestions = [];
    for (let c = 0; c < 3; c += 1) {
      const card = drawnCards[c];
      const ctx = (card.contexts && card.contexts[topicKey]) || card.contexts.general;
      if (ctx && Array.isArray(ctx.questions)) {
        for (let qIdx = 0; qIdx < ctx.questions.length; qIdx += 1) {
          extraCtxQuestions.push(ctx.questions[qIdx]);
        }
      }
    }
    const nonDuplicateQuestions = extraCtxQuestions.filter(function (q) {
      return q && !actionUsedSet.has(q);
    });
    if (nonDuplicateQuestions.length > 0) {
      journalQuestion = nonDuplicateQuestions[randomEngine.secureRandomIndex(nonDuplicateQuestions.length)];
    } else {
      journalQuestion = "Nếu hôm nay bạn đối xử với chính mình bằng sự kiên nhẫn dịu dàng nhất, điều đầu tiên bạn muốn thừa nhận với lòng mình là gì?";
    }

    // Affirmation (agency-preserving)
    const affPool = [];
    for (let c = 0; c < 3; c += 1) {
      if (Array.isArray(drawnCards[c].affirmations)) {
        for (let a = 0; a < drawnCards[c].affirmations.length; a += 1) {
          affPool.push(drawnCards[c].affirmations[a]);
        }
      }
    }
    const affirmation =
      affPool.length > 0
        ? affPool[randomEngine.secureRandomIndex(affPool.length)]
        : "Mình có thể tiến từng bước nhỏ vừa sức mà chưa cần biết trọn vẹn toàn bộ con đường.";

    const journalPrompts = [
      "Điều gì trong trải bài khiến mình dừng lại lâu nhất?",
      journalQuestion,
      "Mình muốn mang theo điều gì sau khi rời khỏi đây?"
    ];

    return {
      mode: "reflection",
      title: title,
      opening: opening,
      intent: {
        topic: topicKey,
        emotion: emotionKey,
        need: needKey
      },
      cards: cardOutputs,
      transitions: [transition1, transition2],
      semanticBridge: bridge,
      combinedReflection: combinedReflection,
      universeMessage: {
        id: selectedMsg.id,
        text: selectedMsg.text,
        reflection: selectedMsg.reflection,
        question: selectedMsg.question || "Góc nhìn nào từ thông điệp này gần gũi nhất với hiện tại của bạn?",
        action: selectedMsg.action,
        author: selectedMsg.author || "Vũ Trụ Trả Lời"
      },
      gentleActions: gentleActions,
      journalQuestion: journalQuestion,
      journalPrompts: journalPrompts,
      affirmation: affirmation,
      highStakes: highStakes,
      tone: tone,
      disclaimer: contracts.APP_DISCLAIMER,
      createdAtIso: new Date().toISOString()
    };
  }

  return {
    composeReading,
    computeSemanticBridge,
    selectUniverseMessage
  };
});
