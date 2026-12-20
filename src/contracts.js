(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.contracts = factory();
  }
})(typeof globalThis === "object" ? globalThis : window, function () {
  "use strict";

  const APP_VERSION = "6.0.0";

  const ADMIN_IDENTIFIER_HASHES = Object.freeze([
    "4679b24d9e71ecb86bd7f6975539f299ba949d7c9b148343833bd296b0bda3a3",
    "c83457eba881771333c667240be0559df9751256b8fcc4a67d8cb4032f255155",
    "6dc16164a0fcceff20fa91f49ed1a4ffe33de047aa40bc4f903ec91ea0b48cfc"
  ]);

  const NAV_TABS = Object.freeze([
    { id: "intro", icon: "✦", labelVi: "Không gian", matchScreens: ["intro", "daily", "worry", "starJar", "lanterns", "archetype", "focusSanctuary", "duo", "gift", "wrapped", "dreams", "quests", "sosGrounding", "compass"] },
    { id: "checkin", icon: "🃏", labelVi: "Trải bài", matchScreens: ["checkin", "breathing", "selection", "reveal", "journal"] },
    { id: "recommendations", icon: "🧭", labelVi: "Gợi ý", matchScreens: ["recommendations"] },
    { id: "sanctuary", icon: "📊", labelVi: "Hành trình", matchScreens: ["sanctuary"] },
    { id: "compendium", icon: "📖", labelVi: "22 Lá", matchScreens: ["compendium"] }
  ]);

  // V4.0 VIP PRO: 4 Specialized Tarot Spread Layouts
  const SPREAD_LAYOUTS = Object.freeze([
    {
      id: "classic",
      icon: "🔮",
      labelVi: "Ba Lá Soi Chiếu Toàn Diện",
      descVi: "Nhìn rõ bối cảnh hiện tại, mở góc nhìn mới và tìm một bước nhỏ vừa sức.",
      positions: [
        "Điều đang ảnh hưởng đến bạn",
        "Góc nhìn bạn có thể cân nhắc",
        "Một bước nhẹ nhàng tiếp theo"
      ]
    },
    {
      id: "crossroads",
      icon: "⚖️",
      labelVi: "Ngã Rẽ Hai Lựa Chọn (A / B)",
      descVi: "Dành cho lúc phân vân giữa hai hướng đi trong học tập, công việc hoặc quyết định cá nhân.",
      positions: [
        "Điều cốt lõi bạn thực sự cần lúc này",
        "Góc nhìn nếu nghiêng về Hướng thứ nhất",
        "Góc nhìn nếu nghiêng về Hướng thứ hai"
      ]
    },
    {
      id: "heart",
      icon: "💗",
      labelVi: "Lăng Kính Trái Tim & Kết Nối",
      descVi: "Soi chiếu cảm xúc thật bên trong, sự đồng điệu và cách giữ ranh giới lành mạnh.",
      positions: [
        "Cảm xúc thật đang lên tiếng trong bạn",
        "Điều mối quan hệ này đang phản chiếu",
        "Cách yêu thương & giữ ranh giới êm dịu"
      ]
    },
    {
      id: "burnout",
      icon: "🔋",
      labelVi: "Phục Hồi Năng Lượng & Chống Quá Tải",
      descVi: "Nhận diện thứ đang rút cạn pin của bạn và đánh thức nguồn lực tự nâng đỡ bên trong.",
      positions: [
        "Áp lực ngầm đang làm bạn hao hụt pin",
        "Nguồn sức mạnh tĩnh lặng sẵn có trong bạn",
        "Nghi thức nghỉ dịu giúp bạn hồi phục"
      ]
    }
  ]);

  // V4.0 VIP PRO: Floating Sky Lanterns (Manifestation Auras)
  const LANTERN_AURAS = Object.freeze([
    { id: "peace", icon: "🌸", labelVi: "Bình An & Dịu Lòng", colorHex: "#f7abc7", mantraVi: "Mình cho phép tâm trí được thở êm và đón nhận sự bình yên giản dị mỗi ngày." },
    { id: "clarity", icon: "✨", labelVi: "Sáng Tỏ & Thông Suốt", colorHex: "#dec082", mantraVi: "Từng bước nhỏ rõ ràng sẽ dẫn mình tới quyết định phù hợp nhất với giá trị bản thân." },
    { id: "courage", icon: "🔥", labelVi: "Bản Lĩnh & Vững Vàng", colorHex: "#67c3e8", mantraVi: "Mình đủ kiên định để thử sức với điều mới mà không cần ép bản thân phải hoàn hảo ngay." },
    { id: "harmony", icon: "🍀", labelVi: "Kết Nối & Thuận Hòa", colorHex: "#7bb599", mantraVi: "Mình mở lòng đón những kết nối chân thành và trân trọng sự tử tế quanh mình." }
  ]);

  const SAMPLE_SKY_LANTERNS = Object.freeze([
    { auraId: "peace", text: "Mong tháng này mình ngủ sâu giấc hơn và bớt tự khắt khe với bản thân." },
    { auraId: "clarity", text: "Mong kỳ thi sắp tới mình giữ được cái đầu tỉnh táo và bình tĩnh làm hết sức." },
    { auraId: "courage", text: "Dám bắt đầu dự án cá nhân ấp ủ bấy lâu bằng 20 phút tập trung mỗi tối." },
    { auraId: "harmony", text: "Mong gia đình mình luôn ấm êm và có nhiều bữa cơm tối vui vẻ bên nhau." }
  ]);

  // V4.0 VIP PRO: 4-Question Inner Archetype Quiz
  const ARCHETYPE_QUIZ_QUESTIONS = Object.freeze([
    {
      id: "q1",
      questionVi: "1. Khi đối diện một ngày nhiều biến động, phản xạ tự nhiên nhất của bạn là:",
      options: [
        { labelVi: "Tìm một góc thật yên để tự sắp xếp lại suy nghĩ trước khi nói ra", cardNums: [2, 9] },
        { labelVi: "Bắt tay hành động ngay từng việc cụ thể để lấy lại cảm giác chủ động", cardNums: [1, 7] },
        { labelVi: "Lắng nghe cảm xúc và tìm sự sẻ chia ấm áp với người mình tin tưởng", cardNums: [3, 6, 17] },
        { labelVi: "Hít sâu, giữ nhịp độ cân bằng và linh hoạt thích nghi từng chút", cardNums: [8, 14, 19] }
      ]
    },
    {
      id: "q2",
      questionVi: "2. Khung cảnh nào dưới đây khiến tâm trí bạn thấy được nạp lại pin nhanh nhất?",
      options: [
        { labelVi: "Căn phòng ánh nến dịu cùng tiếng mưa đêm rả rích bên khung cửa", cardNums: [2, 9, 18] },
        { labelVi: "Đứng trước biển rộng hoặc cung đường mới tràn ngập gió sớm", cardNums: [0, 7, 21] },
        { labelVi: "Khu vườn nắng ấm có cây xanh, hoa nở và tách trà thơm dịu", cardNums: [3, 17, 19] },
        { labelVi: "Bàn làm việc tối giản, ngăn nắp, tĩnh lặng và rành mạch", cardNums: [1, 4, 11] }
      ]
    },
    {
      id: "q3",
      questionVi: "3. Điều bạn đang mong mỏi nuôi dưỡng thêm cho bản thân trong giai đoạn này là:",
      options: [
        { labelVi: "Sự dũng cảm bước ra khỏi vùng an toàn cũ kỹ", cardNums: [0, 7, 8] },
        { labelVi: "Sự bao dung và khả năng buông nhẹ những chuyện ngoài tầm tay", cardNums: [12, 13, 14] },
        { labelVi: "Trực giác sắc bén để nhìn thấu điều gì thực sự xứng đáng", cardNums: [2, 5, 11] },
        { labelVi: "Niềm vui thuần khiết và niềm tin ấm áp vào chặng đường phía trước", cardNums: [17, 19, 21] }
      ]
    },
    {
      id: "q4",
      questionVi: "4. Nếu chọn một biểu tượng làm điểm tựa cho tuần tới, bạn nghiêng về:",
      options: [
        { labelVi: "Ngọn đèn lồng soi sáng từng bước chân kiên nhẫn", cardNums: [9, 5] },
        { labelVi: "Ngôi sao hy vọng lấp lánh sau cơn mưa dài", cardNums: [17, 14] },
        { labelVi: "Mặt trời rực rỡ, chân thật và tràn đầy sinh khí", cardNums: [19, 1] },
        { labelVi: "Cổ xe vững chãi tiến thẳng về phía mục tiêu đã chọn", cardNums: [7, 8, 11] }
      ]
    }
  ]);

  // V4.0 VIP PRO: Cozy Focus & Mindful Pause Timer Presets
  const FOCUS_TIMER_PRESETS = Object.freeze([
    { id: "calm5", minutes: 5, icon: "🌬️", labelVi: "5 phút · Hạ nhiệt căng thẳng", soundMode: "rain", noteVi: "Thả lỏng vai, nhắm mắt nghe tiếng mưa hoặc viết tự do vài dòng." },
    { id: "journal15", minutes: 15, icon: "✍️", labelVi: "15 phút · Viết sổ tay sâu", soundMode: "celestial", noteVi: "Tách khỏi mạng xã hội 15 phút để lắng nghe và gỡ rối suy nghĩ." },
    { id: "deep25", minutes: 25, icon: "⚡", labelVi: "25 phút · Tập trung tĩnh tâm", soundMode: "drone", noteVi: "Một phiên Pomodoro êm dịu hoàn thành trọn vẹn 1 việc quan trọng nhất." }
  ]);

  // V4.0 VIP PRO: Share Card Studio Styles & Formats
  const SHARE_CARD_STYLES = Object.freeze([
    { id: "auto", labelVi: "Theo giao diện hiện tại" },
    { id: "rose", labelVi: "🌸 Hồng Ánh Trăng" },
    { id: "obsidian", labelVi: "⚡ Đen Thép Lạnh" },
    { id: "night", labelVi: "✨ Huyền Bí Ánh Kim" }
  ]);

  const ENERGY_LEVELS = Object.freeze([
    { score: 1, icon: "🪫", labelVi: "Cạn năng lượng", hintVi: "Cần nghỉ dịu và giảm tối đa áp lực" },
    { score: 2, icon: "🌙", labelVi: "Hơi mỏi mệt", hintVi: "Hợp nhịp điệu chậm rãi, vỗ về nhẹ nhàng" },
    { score: 3, icon: "⚖️", labelVi: "Cân bằng vừa đủ", hintVi: "Sẵn sàng quan sát và sắp xếp lại suy nghĩ" },
    { score: 4, icon: "🌤️", labelVi: "Tỉnh táo, ấm áp", hintVi: "Thuận lợi để thực hiện một bước nhỏ rõ ràng" },
    { score: 5, icon: "⚡", labelVi: "Tràn đầy sinh khí", hintVi: "Sẵn sàng khởi động ý định hoặc thói quen mới" }
  ]);

  const MOOD_SCORE_BY_EMOTION = Object.freeze({
    sad: 2,
    tired: 2,
    anxious: 2,
    lonely: 2,
    stuck: 2,
    confused: 3,
    neutral: 4,
    hopeful: 5
  });

  const TOPIC_IDS = Object.freeze([
    "relationship",
    "career",
    "study",
    "family",
    "finance",
    "selfWorth",
    "uncertainty",
    "general"
  ]);

  const EMOTION_IDS = Object.freeze([
    "anxious",
    "sad",
    "confused",
    "tired",
    "hopeful",
    "lonely",
    "stuck",
    "neutral"
  ]);

  const NEED_IDS = Object.freeze([
    "clarity",
    "change",
    "confidence",
    "rest",
    "connection",
    "decision",
    "acceptance",
    "direction"
  ]);

  const MESSAGE_THEMES = Object.freeze([
    "uncertainty",
    "change",
    "patience",
    "self-worth",
    "relationships",
    "direction",
    "rest",
    "courage",
    "study",
    "career",
    "family",
    "boundaries",
    "acceptance",
    "hope",
    "letting-go"
  ]);

  const SEMANTIC_THEMES = Object.freeze([
    "clarity",
    "change",
    "boundaries",
    "rest",
    "courage",
    "patience",
    "self-trust",
    "release",
    "connection",
    "direction",
    "responsibility",
    "acceptance"
  ]);

  const SEMANTIC_THEME_SHORT_VI = Object.freeze({
    clarity: "Sáng tỏ",
    change: "Chuyển dịch",
    boundaries: "Ranh giới",
    rest: "Nghỉ ngơi",
    courage: "Can đảm",
    patience: "Kiên nhẫn",
    "self-trust": "Tin mình",
    release: "Buông nhẹ",
    connection: "Kết nối",
    direction: "Định hướng",
    responsibility: "Tự chủ",
    acceptance: "Bao dung"
  });

  const REFLECTION_TONES = Object.freeze([
    {
      id: "gentle",
      labelVi: "Dịu dàng",
      descVi: "Ấm áp, chậm rãi, vỗ về và nâng đỡ cảm xúc"
    },
    {
      id: "candid",
      labelVi: "Thẳng nhưng không phán xét",
      descVi: "Đi thẳng vào trọng tâm rõ ràng, bản lĩnh, tôn trọng"
    },
    {
      id: "concise",
      labelVi: "Ngắn gọn",
      descVi: "Cô đọng, súc tích, dễ nắm bắt ngay"
    },
    {
      id: "deep",
      labelVi: "Sâu hơn một chút",
      descVi: "Mở rộng chiều sâu chiêm nghiệm và góc nhìn nội tâm"
    }
  ]);

  const CHECKIN_EMOTION_CHIPS = Object.freeze([
    { id: "calm_chip", labelVi: "Bình yên", emotionId: "neutral", moodScore: 4 },
    { id: "anxious_chip", labelVi: "Lo lắng", emotionId: "anxious", moodScore: 2 },
    { id: "sad_chip", labelVi: "Buồn", emotionId: "sad", moodScore: 2 },
    { id: "tired_chip", labelVi: "Mệt", emotionId: "tired", moodScore: 2 },
    { id: "confused_chip", labelVi: "Bối rối", emotionId: "confused", moodScore: 3 },
    { id: "lonely_chip", labelVi: "Cô đơn", emotionId: "lonely", moodScore: 2 },
    { id: "stuck_chip", labelVi: "Mắc kẹt", emotionId: "stuck", moodScore: 2 },
    { id: "hopeful_chip", labelVi: "Hy vọng", emotionId: "hopeful", moodScore: 5 },
    { id: "unnamed_chip", labelVi: "Khó gọi tên", emotionId: "confused", moodScore: 3 }
  ]);

  const INTENTION_CHIPS = Object.freeze([
    { id: "int_clarity", labelVi: "Một góc nhìn rõ hơn", needId: "clarity" },
    { id: "int_calm", labelVi: "Bình tâm hơn", needId: "acceptance" },
    { id: "int_courage", labelVi: "Can đảm hơn", needId: "confidence" },
    { id: "int_next", labelVi: "Biết bước tiếp theo", needId: "direction" },
    { id: "int_accept", labelVi: "Chấp nhận điều chưa thể đổi", needId: "acceptance" },
    { id: "int_understand", labelVi: "Hiểu cảm xúc của mình", needId: "clarity" },
    { id: "int_boundary", labelVi: "Tạo một ranh giới lành mạnh", needId: "decision" },
    { id: "int_rest", labelVi: "Cho phép bản thân nghỉ ngơi", needId: "rest" },
    { id: "int_other", labelVi: "Điều khác…", needId: null }
  ]);

  const CLOSING_WORDS = Object.freeze([
    "Bình tâm",
    "Rõ ràng",
    "Can đảm",
    "Kiên nhẫn",
    "Tự trọng",
    "Hy vọng",
    "Nghỉ ngơi"
  ]);

  const CARD_POSITIONS = Object.freeze([
    {
      id: "influence",
      index: 0,
      labelVi: "Điều đang ảnh hưởng đến bạn",
      subtitleVi: "Bối cảnh cảm xúc hoặc nhịp điệu đang hiện diện quanh bạn lúc này"
    },
    {
      id: "perspective",
      index: 1,
      labelVi: "Góc nhìn bạn có thể cân nhắc",
      subtitleVi: "Một lăng kính biểu tượng khác để nhìn lại câu chuyện dịu dàng hơn"
    },
    {
      id: "nextStep",
      index: 2,
      labelVi: "Một bước nhẹ nhàng tiếp theo",
      subtitleVi: "Gợi ý nhỏ, thực tế và vừa sức mà bạn có thể tự chủ lựa chọn"
    }
  ]);

  const TOPIC_LABELS_VI = Object.freeze({
    relationship: "Mối quan hệ & Kết nối",
    career: "Công việc & Sự nghiệp",
    study: "Học tập & Thi cử",
    family: "Gia đình & Tổ ấm",
    finance: "Tài chính & Nguồn lực",
    selfWorth: "Giá trị bản thân",
    uncertainty: "Chênh vênh & Chưa rõ lối",
    general: "Khoảng lặng nhìn lại mình"
  });

  const EMOTION_LABELS_VI = Object.freeze({
    anxious: "Lo lắng, bồn chồn",
    sad: "Chùng xuống, buồn nhẹ",
    confused: "Bối rối, phân vân",
    tired: "Mỏi mệt, cạn năng lượng",
    hopeful: "Ấp ủ hy vọng mới",
    lonely: "Cô đơn, thiếu kết nối",
    stuck: "Bế tắc, giậm chân",
    neutral: "Bình yên, lắng lại"
  });

  const NEED_LABELS_VI = Object.freeze({
    clarity: "Một góc nhìn sáng tỏ",
    change: "Sự chuyển dịch mới",
    confidence: "Sự vững vàng tự thân",
    rest: "Sự nghỉ ngơi hồi phục",
    connection: "Sự thấu hiểu & kết nối",
    decision: "Ranh giới & lựa chọn rõ ràng",
    acceptance: "Sự bình tâm & chấp nhận",
    direction: "Bước tiếp theo vừa sức"
  });

  const FEATURE_BOUNDARIES = Object.freeze({
    CORE_FREE: Object.freeze({
      enabled: true,
      description: "Toàn bộ trải nghiệm V4.0 Ultra VIP Pro: 4 sơ đồ trải bài, bàn quạt 3D, bầu trời đèn ước nguyện, khám phá nguyên mẫu ngày sinh, phòng thiền Pomodoro, viên nang thời gian và studio thẻ chia sẻ."
    }),
    OPTIONAL_SUPPORT: Object.freeze({
      enabled: false,
      description: "Ranh giới kiến trúc dành cho trang đóng góp tự nguyện minh bạch trong tương lai."
    }),
    OPTIONAL_CREATOR_PACKS: Object.freeze({
      enabled: false,
      description: "Ranh giới kiến trúc dành cho các bộ chủ đề câu hỏi phản tư chuyên sâu không mang tính điều trị."
    }),
    OPTIONAL_PREMIUM_JOURNAL: Object.freeze({
      enabled: false,
      description: "Ranh giới kiến trúc dành cho giao diện sổ tay in ấn cao cấp bổ sung."
    })
  });

  const THEMES_UI = Object.freeze({
    rose: {
      id: "rose",
      shortVi: "Dịu Ngọt",
      labelVi: "Bản Dịu Ngọt (Pastel Ánh Trăng)",
      icon: "🌸",
      cardBackSymbol: "✿",
      taglineVi: "Góc nhỏ mềm mại, ấm áp để vỗ về cảm xúc và yêu thương lại chính mình.",
      recommendedTone: "gentle"
    },
    obsidian: {
      id: "obsidian",
      shortVi: "Bản Lĩnh",
      labelVi: "Bản Bản Lĩnh (Đêm Thép Lạnh)",
      icon: "⚡",
      cardBackSymbol: "❖",
      taglineVi: "Không gian trầm tĩnh, sắc nét và dứt khoát để nhìn thấu trọng tâm vấn đề.",
      recommendedTone: "candid"
    },
    night: {
      id: "night",
      shortVi: "Đêm Tĩnh Lặng",
      labelVi: "Đêm Tĩnh Lặng (Cổ Điển)",
      icon: "☾",
      cardBackSymbol: "✦",
      taglineVi: "Bầu trời đêm yên ả kết hợp ánh nến vàng cổ điển và trang sổ tay tĩnh tại.",
      recommendedTone: "gentle"
    },
    dawn: {
      id: "dawn",
      shortVi: "Bình Minh",
      labelVi: "Bình Minh Dịu Nhẹ (Giấy Sáng)",
      icon: "☀",
      cardBackSymbol: "☼",
      taglineVi: "Màu giấy kem nắng sớm thoáng đãng, dễ đọc như một cuốn nhật ký buổi sáng.",
      recommendedTone: "gentle"
    }
  });

  const THEME_ORDER = Object.freeze(["rose", "obsidian", "night", "dawn"]);

  const SOUNDSCAPE_MODES = Object.freeze([
    {
      id: "celestial",
      labelVi: "Chuông Gió Tinh Tú",
      descVi: "Âm thanh hợp âm trong trẻo, dịu ngọt"
    },
    {
      id: "rain",
      labelVi: "Mưa Đêm Êm Dịu",
      descVi: "Tiếng mưa rả rích trầm ấm bên hiên nhà"
    },
    {
      id: "drone",
      labelVi: "Sóng Trầm Tĩnh Tâm",
      descVi: "Tần số trầm sâu, vững chãi và tập trung"
    }
  ]);

  const WORRY_RELEASE_COMFORTS = Object.freeze([
    "Bạn vừa cho phép tâm trí đặt xuống một gánh nặng ngoài tầm tay. Hôm nay chỉ cần giữ lại nhịp thở bình yên này là đủ.",
    "Không phải nỗi lo nào cũng cần bạn giải quyết ngay trong đêm nay. Hãy để đôi vai được thả lỏng thêm một chút nhé.",
    "Nhận diện và buông nhẹ điều làm mình mỏi mệt chính là một biểu hiện rất đẹp của sự tự trân trọng bản thân.",
    "Mặt đất dưới chân bạn vẫn vững vàng. Sau khi gửi bớt đám mây này đi, bạn có quyền nghỉ ngơi thật êm.",
    "Cảm xúc nặng nề rồi cũng trôi qua như một cơn mưa chiều; bạn đã làm rất tốt khi không giữ nó một mình quá chặt."
  ]);

  const SAMPLE_GRATITUDE_STARS = Object.freeze([
    "Hôm nay mình đã dành vài phút dừng lại lắng nghe cảm xúc của bản thân.",
    "Một cốc nước ấm và vài nhịp thở chậm giữa ngày bận rộn.",
    "Mình vẫn đang kiên nhẫn đi tiếp từng bước nhỏ vừa sức."
  ]);

  const ROMAN_NUMERALS = Object.freeze([
    "0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"
  ]);

  const APP_DISCLAIMER =
    "Tarot trong ứng dụng được sử dụng như một khung biểu tượng cho mục đích tự phản tư, vỗ về tinh thần và giải trí nhẹ nhàng. Nội dung được tạo cục bộ, không sử dụng AI phân tích, không phải lời tiên tri định sẵn tương lai, không phải chẩn đoán tâm lý, điều trị y khoa hay lời khuyên tài chính, pháp lý chuyên môn.";

  const SHORT_DISCLAIMER =
    "Biểu tượng Tarot dùng cho mục đích tự phản tư & thư giãn — không phải lời tiên tri, chẩn đoán hay điều trị chuyên môn.";

  function toRoman(num) {
    if (typeof num === "number" && num >= 0 && num < ROMAN_NUMERALS.length) {
      return ROMAN_NUMERALS[num];
    }
    return String(num);
  }

  // Deterministic Birth Card Symbolic Calculator (0-21 Major Arcana)
  function computeBirthArchetypes(day, month, year) {
    const d = Math.floor(Number(day) || 0);
    const m = Math.floor(Number(month) || 0);
    const y = Math.floor(Number(year) || 0);
    if (d < 1 || d > 31 || m < 1 || m > 12 || y < 1900 || y > 2100) {
      return null;
    }
    const digits = String(d) + String(m) + String(y);
    let sum = 0;
    for (let i = 0; i < digits.length; i += 1) {
      sum += Number(digits.charAt(i));
    }
    let primaryNum = sum;
    while (primaryNum > 21) {
      let next = 0;
      const s = String(primaryNum);
      for (let j = 0; j < s.length; j += 1) {
        next += Number(s.charAt(j));
      }
      primaryNum = next;
    }
    let soulNum = primaryNum;
    while (soulNum > 9) {
      let nextSoul = 0;
      const ss = String(soulNum);
      for (let k = 0; k < ss.length; k += 1) {
        nextSoul += Number(ss.charAt(k));
      }
      soulNum = nextSoul;
    }
    if (soulNum === primaryNum) {
      soulNum = (primaryNum + 9) % 22;
    }
    return {
      primaryNumber: primaryNum,
      companionNumber: soulNum
    };
  }

  return {
    APP_VERSION,
    ADMIN_IDENTIFIER_HASHES,
    NAV_TABS,
    SPREAD_LAYOUTS,
    LANTERN_AURAS,
    SAMPLE_SKY_LANTERNS,
    ARCHETYPE_QUIZ_QUESTIONS,
    FOCUS_TIMER_PRESETS,
    SHARE_CARD_STYLES,
    ENERGY_LEVELS,
    MOOD_SCORE_BY_EMOTION,
    TOPIC_IDS,
    EMOTION_IDS,
    NEED_IDS,
    MESSAGE_THEMES,
    SEMANTIC_THEMES,
    SEMANTIC_THEME_SHORT_VI,
    REFLECTION_TONES,
    CHECKIN_EMOTION_CHIPS,
    INTENTION_CHIPS,
    CLOSING_WORDS,
    CARD_POSITIONS,
    TOPIC_LABELS_VI,
    EMOTION_LABELS_VI,
    NEED_LABELS_VI,
    FEATURE_BOUNDARIES,
    THEMES_UI,
    THEME_ORDER,
    SOUNDSCAPE_MODES,
    WORRY_RELEASE_COMFORTS,
    SAMPLE_GRATITUDE_STARS,
    ROMAN_NUMERALS,
    APP_DISCLAIMER,
    SHORT_DISCLAIMER,
    toRoman,
    computeBirthArchetypes
  };
});
