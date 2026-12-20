(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("../contracts"));
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.ultimateContent = factory(root.VTTL.contracts);
  }
})(typeof globalThis === "object" ? globalThis : window, function (contracts) {
  "use strict";

  // 1. Live Astronomical Synodic Moon Phase Calculator (Zero external API)
  const LUNAR_PHASES = Object.freeze([
    { id: "new_moon", icon: "🌑", nameVi: "Trăng Non Khởi Đầu", ritualVi: "Thời điểm đẹp nhất để viết một ý định mới hoặc thả đèn ước nguyện cho chặng đường sắp tới.", recommendedScreen: "lanterns" },
    { id: "waxing_crescent", icon: "🌒", nameVi: "Trăng Lưỡi Liềm Đầu Tháng", ritualVi: "Năng lượng đang nảy mầm — hãy bắt đầu bằng một hành động nhỏ 5 phút vừa sức.", recommendedScreen: "focusSanctuary" },
    { id: "first_quarter", icon: "🌓", nameVi: "Trăng Bán Nguyệt Đầu", ritualVi: "Thời điểm cân bằng giữa suy nghĩ và hành động; phù hợp mở trải bài Ngã Rẽ A/B nếu đang phân vân.", recommendedScreen: "checkin" },
    { id: "waxing_gibbous", icon: "🌔", nameVi: "Trăng Khuyết Bồi Đắp", ritualVi: "Ghi nhận những tiến bộ nhỏ bạn đã làm được và thả một ngôi sao vào Hũ Sao Biết Ơn.", recommendedScreen: "starJar" },
    { id: "full_moon", icon: "🌕", nameVi: "Trăng Tròn Viên Mãn", ritualVi: "Cảm xúc thường dâng đầy dưới ánh trăng tròn — rất hợp để thở chậm và thả nhẹ những nỗi lo quá tải.", recommendedScreen: "worry" },
    { id: "waning_gibbous", icon: "🌖", nameVi: "Trăng Khuyết Chiêm Nghiệm", ritualVi: "Khoảng thời gian dịu lại để viết vài dòng nhật ký hoặc gửi lá thư động viên bản thân tương lai.", recommendedScreen: "sanctuary" },
    { id: "last_quarter", icon: "🌗", nameVi: "Trăng Bán Nguyệt Cuối", ritualVi: "Buông bớt những tiêu chuẩn cầu toàn không cần thiết và dọn dẹp lại không gian tâm trí.", recommendedScreen: "worry" },
    { id: "waning_crescent", icon: "🌘", nameVi: "Trăng Lưỡi Liềm Tĩnh Dưỡng", ritualVi: "Giai đoạn nghỉ ngơi sâu trước chu kỳ mới — ưu tiên ngủ sớm và nghe âm cảnh mưa đêm êm dịu.", recommendedScreen: "focusSanctuary" }
  ]);

  function computeLiveMoonPhase(dateInput) {
    const d = dateInput instanceof Date ? dateInput : new Date();
    const synodicDays = 29.530588853;
    const refNewMoonMs = Date.UTC(2000, 0, 6, 18, 14, 0);
    const diffDays = (d.getTime() - refNewMoonMs) / 86400000;
    let cyclePos = (diffDays % synodicDays) / synodicDays;
    if (cyclePos < 0) cyclePos += 1;

    const lunarAgeDays = Math.round(cyclePos * synodicDays * 10) / 10;
    const illuminationPct = Math.round(((1 - Math.cos(cyclePos * Math.PI * 2)) / 2) * 100);
    const phaseIdx = Math.floor(((cyclePos + 0.0625) % 1) * 8);
    const meta = LUNAR_PHASES[phaseIdx] || LUNAR_PHASES[0];

    return {
      phaseId: meta.id,
      icon: meta.icon,
      nameVi: meta.nameVi,
      ritualVi: meta.ritualVi,
      recommendedScreen: meta.recommendedScreen,
      lunarAgeDays: lunarAgeDays,
      illuminationPct: illuminationPct
    };
  }

  // 2. 8 Collectible Card Back Skins (100% Free Unlock via Participation)
  const CARD_BACK_SKINS = Object.freeze([
    { id: "default", nameVi: "Cổ Điển Tinh Tú", symbol: "✦", gradient: "radial-gradient(circle at 50% 50%, #272c56 0%, #141830 100%)", borderHex: "#dec082", reqLabelVi: "Mở sẵn mặc định", minPoints: 0 },
    { id: "sakura", nameVi: "Hoa Anh Đào Đêm", symbol: "✿", gradient: "radial-gradient(circle at 50% 40%, #68346e 0%, #2e1536 100%)", borderHex: "#f7abc7", reqLabelVi: "Mở sẵn mặc định", minPoints: 0 },
    { id: "cyber", nameVi: "Tinh Vân Thép Lạnh", symbol: "❖", gradient: "linear-gradient(155deg, #162b42 0%, #071019 100%)", borderHex: "#67c3e8", reqLabelVi: "Mở sẵn mặc định", minPoints: 0 },
    { id: "crystal", nameVi: "Thủy Tinh Ánh Trăng", symbol: "✧", gradient: "radial-gradient(circle at 50% 30%, #4b5582 0%, #1c223d 100%)", borderHex: "#e3e8ff", reqLabelVi: "Đạt 2 điểm hành trình", minPoints: 2 },
    { id: "lotus", nameVi: "Liên Hoa Tĩnh Tâm", symbol: "❀", gradient: "radial-gradient(circle at 50% 50%, #244f46 0%, #102622 100%)", borderHex: "#8ce0c2", reqLabelVi: "Đạt 4 điểm hành trình", minPoints: 4 },
    { id: "royal", nameVi: "Hoàng Kim Cổ Điển", symbol: "♛", gradient: "radial-gradient(circle at 50% 45%, #5c4318 0%, #241a09 100%)", borderHex: "#ffd984", reqLabelVi: "Đạt 6 điểm hành trình", minPoints: 6 },
    { id: "aurora", nameVi: "Cực Quang Phương Bắc", symbol: "✴", gradient: "linear-gradient(145deg, #1b4d5c 0%, #312359 55%, #12172e 100%)", borderHex: "#8ef5d8", reqLabelVi: "Đạt 9 điểm hành trình", minPoints: 9 },
    { id: "eclipse", nameVi: "Nhật Thực Huyền Bí", symbol: "🌘", gradient: "radial-gradient(circle at 50% 50%, #3d1b28 0%, #0b0912 100%)", borderHex: "#ff9e8a", reqLabelVi: "Đạt 12 điểm hành trình", minPoints: 12 }
  ]);

  // 3. 8 Collectible Constellation Badges & Gentle Streak Calculator
  const CONSTELLATION_BADGES = Object.freeze([
    { id: "b_starter", icon: "✦", titleVi: "Khởi Hành Tinh Tú", descVi: "Mở khóa lá bài đầu tiên trong Sổ Thông Hành", check: function (s) { return s.unlockedCount >= 1; } },
    { id: "b_checkin", icon: "🌙", titleVi: "Bạn Của Đêm Yên", descVi: "Thực hiện check-in nhịp cảm xúc đầu tiên", check: function (s) { return s.moodCount >= 1; } },
    { id: "b_star", icon: "🌟", titleVi: "Người Góp Ánh Sáng", descVi: "Lưu giữ ít nhất 2 ngôi sao biết ơn", check: function (s) { return s.starCount >= 2; } },
    { id: "b_lantern", icon: "🏮", titleVi: "Người Thắp Đèn Đêm", descVi: "Thả ít nhất 1 ngọn đèn ước nguyện lên bầu trời", check: function (s) { return s.lanternCount >= 1; } },
    { id: "b_focus", icon: "⏳", titleVi: "Bậc Thầy Tĩnh Tại", descVi: "Hoàn thành ít nhất 1 phiên đồng hồ tĩnh tâm", check: function (s) { return s.focusCount >= 1; } },
    { id: "b_collector", icon: "🃏", titleVi: "Nhà Thám Hiểm Arcana", descVi: "Mở khóa từ 6/22 lá Major Arcana trở lên", check: function (s) { return s.unlockedCount >= 6; } },
    { id: "b_quest", icon: "🌿", titleVi: "Nhịp Bước Kiên Trì", descVi: "Hoàn thành từ 3 ngày thử thách tự chăm sóc trở lên", check: function (s) { return s.questDoneCount >= 3; } },
    { id: "b_master", icon: "👑", titleVi: "Chòm Sao Viên Mãn", descVi: "Mở khóa từ 15/22 lá bài biểu tượng", check: function (s) { return s.unlockedCount >= 15; } }
  ]);

  // 4. 64 Vietnamese Symbolic Dream Dictionary Entries (Non-superstitious psychological reflection)
  const DREAM_SYMBOLS_DB = Object.freeze([
    { key: "Mặt nước trong tĩnh", cat: "Thiên nhiên", meaningVi: "Phản chiếu nhu cầu tìm lại sự bình yên và khoảng lặng trong tâm hồn sau những xáo trộn.", questionVi: "Góc nhỏ nào trong đời sống thực đang mang lại cho bạn cảm giác êm ả nhất?" },
    { key: "Sóng biển dâng cao", cat: "Thiên nhiên", meaningVi: "Gợi nhắc những cảm xúc dồn nén đang cần được lắng nghe và giải tỏa lành mạnh.", questionVi: "Có cảm xúc nào bạn đang cố kìm nén thay vì cho phép mình thừa nhận không?" },
    { key: "Cơn mưa rào", cat: "Thiên nhiên", meaningVi: "Biểu tượng của sự gột rửa, buông nhẹ căng thẳng cũ để tâm trí tươi mới trở lại.", questionVi: "Điều gì sau khi trút bỏ sẽ giúp lòng bạn nhẹ như trời sau mưa?" },
    { key: "Bầu trời đầy sao", cat: "Thiên nhiên", meaningVi: "Khơi gợi niềm hy vọng, cảm hứng sáng tạo và tầm nhìn rộng mở vượt lên lo toan vụn vặt.", questionVi: "Ước mơ dài hạn nào vẫn luôn lấp lánh trong bạn?" },
    { key: "Ánh bình minh", cat: "Thiên nhiên", meaningVi: "Tín hiệu của sự khởi đầu mới, sự sáng tỏ dần xuất hiện sau giai đoạn mông lung.", questionVi: "Một thói quen nhỏ nào bạn muốn bắt đầu vào sáng mai?" },
    { key: "Khu rừng sương mù", cat: "Thiên nhiên", meaningVi: "Phản ánh trạng thái đang dò đường giữa nhiều lựa chọn chưa rõ đáp án cuối cùng.", questionVi: "Bước chân ngắn nhất ngay trước mặt bạn lúc này là gì?" },
    { key: "Cây cổ thụ xanh mát", cat: "Thiên nhiên", meaningVi: "Biểu trưng cho nền tảng vững vàng, sự trưởng thành nội tâm và điểm tựa an toàn.", questionVi: "Giá trị cốt lõi nào giúp bạn đứng vững qua thử thách?" },
    { key: "Hoa nở rộ", cat: "Thiên nhiên", meaningVi: "Ghi nhận sự đơm hoa của những nỗ lực âm thầm và lòng trân trọng vẻ đẹp hiện tại.", questionVi: "Nỗ lực thầm lặng nào của bản thân mà bạn xứng đáng tự khen ngợi?" },
    { key: "Bay lượn giữa trời", cat: "Chuyển động", meaningVi: "Khát khao tự do, muốn vượt thoát khỏi những khuôn khổ hoặc áp lực đang trói buộc.", questionVi: "Ở khía cạnh nào bạn đang cần thêm không gian tự chủ?" },
    { key: "Rơi tự do", cat: "Chuyển động", meaningVi: "Thường xuất hiện khi cơ thể mỏi mệt hoặc cảm thấy thiếu kiểm soát trước một thay đổi.", questionVi: "Đâu là điểm tựa thực tế chắc chắn đang giữ bạn an toàn hôm nay?" },
    { key: "Chuyến tàu / Xe buýt", cat: "Chuyển động", meaningVi: "Hình ảnh của hành trình chuyển giao sang một giai đoạn học tập, công việc hoặc nhịp sống mới.", questionVi: "Bạn đang đi theo lộ trình của riêng mình hay chạy theo nhịp của đám đông?" },
    { key: "Trễ giờ thi / Trễ tàu", cat: "Đời sống", meaningVi: "Phản chiếu nỗi lo sợ bỏ lỡ cơ hội hoặc tự đặt áp lực hoàn hảo quá cao lên bản thân.", questionVi: "Bạn có đang quá khắt khe với tốc độ tiến bộ tự nhiên của mình không?" },
    { key: "Phòng thi / Bài kiểm tra", cat: "Đời sống", meaningVi: "Tâm trí đang tự rà soát năng lực trước một trách nhiệm hoặc thử thách mới ngoài đời.", questionVi: "Bạn đã chuẩn bị được điều gì tốt nhất trong khả năng hiện tại rồi?" },
    { key: "Ngôi nhà thơ ấu", cat: "Không gian", meaningVi: "Kết nối lại với ký ức nền tảng, nhu cầu được chở che và vỗ về đứa trẻ bên trong.", questionVi: "Kỷ niệm ấm áp nào thời nhỏ vẫn tiếp sức cho bạn đến hôm nay?" },
    { key: "Căn phòng bí mật mới mở", cat: "Không gian", meaningVi: "Khám phá ra một tiềm năng, sở thích hoặc khía cạnh tính cách mới mẻ chưa từng thử sức.", questionVi: "Năng khiếu hay đam mê nào bạn từng gác lại nay muốn đánh thức?" },
    { key: "Cầu thang xoắn ốc", cat: "Không gian", meaningVi: "Quá trình phát triển từng bậc kiên nhẫn — đôi khi lặp lại nhưng ở tầng nhận thức cao hơn.", questionVi: "Bài học nào bạn đã xử lý điềm tĩnh hơn nhiều so với năm ngoái?" },
    { key: "Con đường ngã ba", cat: "Không gian", meaningVi: "Tâm trí đang cân nhắc hai hướng đi; nhắc bạn lắng nghe giá trị dài hạn thay vì nỗi sợ nhất thời.", questionVi: "Hướng đi nào khiến bạn thấy bình tâm khi hình dung mình của 1 năm tới?" },
    { key: "Cây cầu bắc qua sông", cat: "Không gian", meaningVi: "Sự kết nối, hòa giải hoặc bước chuyển êm đẹp từ vùng quen thuộc sang chân trời mới.", questionVi: "Điều gì giúp bạn bắc nhịp cầu thông cảm với người khác hoặc với chính mình?" },
    { key: "Nhặt được chìa khóa", cat: "Biểu tượng", meaningVi: "Trực giác của bạn đang tiến rất gần tới lời giải tháo gỡ vướng mắc bấy lâu.", questionVi: "Cuộc trò chuyện thẳng thắn nào có thể là chiếc chìa khóa bạn đang tìm?" },
    { key: "Tấm gương soi", cat: "Biểu tượng", meaningVi: "Lời mời nhìn nhận trung thực, không tô hồng cũng không hạ thấp hình ảnh bản thân.", questionVi: "Khi nhìn vào mình không phán xét, bạn trân trọng phẩm chất nào nhất?" },
    { key: "Ngọn đèn / Ánh nến", cat: "Biểu tượng", meaningVi: "Sự dẫn đường âm thầm từ trí tuệ nội tâm ngay cả khi bức tranh lớn chưa sáng tỏ.", questionVi: "Điều nhỏ bé nào đang sưởi ấm tinh thần bạn trong tuần này?" },
    { key: "Chiếc đồng hồ", cat: "Biểu tượng", meaningVi: "Nhắc nhở về nhịp sinh học, sự phân bổ thời gian nghỉ ngơi và làm việc hài hòa hơn.", questionVi: "Bạn có đang dành đủ 15 phút mỗi ngày không màn hình cho riêng mình chưa?" },
    { key: "Đôi giày / Bước chân", cat: "Biểu tượng", meaningVi: "Sự vững chãi thực tế, sẵn sàng đồng hành đường dài với lựa chọn cá nhân.", questionVi: "Nhịp bước hiện tại đang vừa vặn hay hơi quá sức với đôi chân bạn?" },
    { key: "Cuốn sách mở trang trắng", cat: "Biểu tượng", meaningVi: "Quyền tự do viết tiếp chương mới mà không bị định nghĩa bởi những sai sót cũ.", questionVi: "Nếu hôm nay là trang mới tinh, dòng đầu tiên bạn muốn viết là gì?" },
    { key: "Rụng răng / Mất giọng", cat: "Cảm xúc", meaningVi: "Thường liên quan tới sự ngại ngần khi giao tiếp, sợ nói sai hoặc lo lắng trước thay đổi.", questionVi: "Điều gì bạn muốn bày tỏ rõ ràng hơn mà vẫn giữ được sự tôn trọng?" },
    { key: "Gặp lại người bạn cũ", cat: "Cảm xúc", meaningVi: "Hoài niệm về một phẩm chất vô tư hoặc một phần tính cách từng gắn liền với kỷ niệm đó.", questionVi: "Nét tính cách tích cực nào ở giai đoạn ấy bạn muốn mang trở lại hiện tại?" },
    { key: "Đàn mèo / Thú cưng quấn quýt", cat: "Đời sống", meaningVi: "Nhu cầu về sự dịu dàng, mềm mại, độc lập và cảm giác an toàn không điều kiện.", questionVi: "Hôm nay bạn có thể tự thưởng cho mình một cử chỉ chăm sóc êm ái nào?" },
    { key: "Đàn chim sải cánh", cat: "Thiên nhiên", meaningVi: "Sự nhẹ nhõm tinh thần, góc nhìn bao quát từ trên cao giúp chuyện lớn hóa nhỏ.", questionVi: "Nếu nhìn chuyện này từ độ cao 5 năm tới, nó còn nặng nề như lúc này không?" },
    { key: " dọn dẹp phòng ốc", cat: "Đời sống", meaningVi: "Nhu cầu sắp xếp lại thứ tự ưu tiên và loại bỏ những bận tâm dư thừa trong đầu.", questionVi: "Một góc bàn hay tệp tin nào bạn có thể dọn gọn trong 5 phút hôm nay?" },
    { key: "Nấu ăn / Bữa cơm ấm", cat: "Đời sống", meaningVi: "Sự nuôi dưỡng thân–tâm cơ bản và khao khát sự sum vầy, sẻ chia giản dị.", questionVi: "Cơ thể bạn hôm nay đang cần một bữa ăn ấm nóng và giấc ngủ đúng giờ thế nào?" }
  ]);

  // 5. 3 Guided 7-Day Self-Care Mini Quests
  const SELF_CARE_QUESTS = Object.freeze([
    {
      id: "quest_calm_night",
      icon: "🌙",
      titleVi: "7 Ngày Hạ Nhiệt Overthinking Trước Giờ Ngủ",
      subtitleVi: "Dành 3 phút mỗi tối để đầu óc ngừng chạy 100 tab trước khi nhắm mắt.",
      days: [
        "Ngày 1: Đặt điện thoại xa giường 1 cánh tay và hít thở chậm 3 chu kỳ cùng Vòng thở tĩnh tâm.",
        "Ngày 2: Viết 1 chuyện ngoài tầm kiểm soát vào góc Thả Nhẹ Nỗi Lo cho tan thành bụi sao.",
        "Ngày 3: Bật âm cảnh Mưa Đêm Êm Dịu 5 phút và thả lỏng cơ hàm, hai bờ vai.",
        "Ngày 4: Chỉ ghi ra đúng 1 việc quan trọng nhất cho ngày mai lên giấy để não ngừng phải nhớ hộ.",
        "Ngày 5: Rút 1 lá bài buổi tối và giữ lại 1 từ khóa bình tâm duy nhất.",
        "Ngày 6: Thả 1 ngôi sao vào Hũ Sao Biết Ơn ghi nhận điều nhỏ bé bạn đã làm tốt hôm nay.",
        "Ngày 7: Viết 3 dòng thư dịu dàng vào Viên Nang Thời Gian gửi bản thân tuần sau."
      ]
    },
    {
      id: "quest_focus_spark",
      icon: "⚡",
      titleVi: "7 Ngày Lấy Lại Đà Học Tập & Tập Trung Êm Ái",
      subtitleVi: "Khởi động lại sự tập trung không áp lực dành cho những ngày dễ xao nhãng.",
      days: [
        "Ngày 1: Dọn sạch mặt bàn học/làm việc chỉ chừa lại đúng 1 cuốn vở hoặc 1 tab đang làm.",
        "Ngày 2: Bật Đồng hồ tĩnh tâm 15 phút kèm Sóng Trầm để hoàn thành bản nháp đầu tiên.",
        "Ngày 3: Chia công việc lớn nhất trong tuần thành 3 gạch đầu dòng nhỏ dưới 20 phút.",
        "Ngày 4: Uống đầy 1 cốc nước ấm trước khi ngồi vào bàn và tắt thông báo mạng xã hội 25 phút.",
        "Ngày 5: Mở La bàn quyết định nhỏ để chọn dứt khoát việc cần làm trước thay vì phân vân.",
        "Ngày 6: Dành 5 phút nghỉ mắt nhìn xa cây xanh sau phiên tập trung Pomodoro.",
        "Ngày 7: Tự thưởng một buổi tối nghỉ ngơi trọn vẹn không cảm giác tội lỗi."
      ]
    },
    {
      id: "quest_gentle_boundary",
      icon: "🌸",
      titleVi: "7 Ngày Yêu Thương Mình & Giữ Ranh Giới Lành Mạnh",
      subtitleVi: "Nuôi dưỡng sự tự trân trọng và ngừng làm hài lòng tất cả mọi người quá sức.",
      days: [
        "Ngày 1: Gọi tên trung thực mức năng lượng (1–5) của cơ thể hôm nay mà không tự phán xét.",
        "Ngày 2: Tập nói “Để mình xem lại lịch rồi báo sau nhé” thay vì nhận lời ngay khi đang mệt.",
        "Ngày 3: Dành 15 phút làm một việc thuần túy vì niềm vui riêng (nghe nhạc, đi dạo, pha trà).",
        "Ngày 4: Khám phá Lá bài Ngày sinh hoặc Nguyên mẫu để đọc lại những điểm sáng tự nhiên của bạn.",
        "Ngày 5: Viết 1 lời cảm ơn cơ thể vì đã bền bỉ đồng hành cùng bạn suốt tuần qua.",
        "Ngày 6: Tạm tắt thông báo các hội nhóm gây tiêu hao năng lượng trong 1 buổi tối.",
        "Ngày 7: Thả 1 ngọn đèn ước nguyện mang ý định bình an cho hành trình tháng mới."
      ]
    }
  ]);

  // 6. SOS 5-4-3-2-1 Interactive Sensory Grounding Steps & Comfort Pocket Cards
  const GROUNDING_STEPS = Object.freeze([
    { count: 5, icon: "👀", titleVi: "Nhìn chậm 5 vật quanh bạn", hintVi: "Chạm để xác nhận khi mắt bạn đã dừng lại quan sát màu sắc của 5 đồ vật thật ngay trong phòng." },
    { count: 4, icon: "🤲", titleVi: "Chạm cảm nhận 4 bề mặt", hintVi: "Cảm nhận mặt bàn mát, vạt áo mềm, lòng bàn chân chạm sàn hoặc hơi ấm của cốc nước." },
    { count: 3, icon: "👂", titleVi: "Lắng nghe 3 âm thanh hiện hữu", hintVi: "Tiếng quạt quay đều, tiếng gió ngoài cửa sổ hoặc tiếng mưa đêm êm dịu ngay trên web." },
    { count: 2, icon: "🌿", titleVi: "Nhận biết 2 mùi hương hoặc nhịp thở", hintVi: "Hương không khí thoáng đãng, mùi xà phòng trên tay hoặc luồng hơi mát khi hít sâu bằng mũi." },
    { count: 1, icon: "💗", titleVi: "Gửi 1 câu vỗ về cho chính mình", hintVi: "Đặt tay lên ngực và nhắc thầm: “Ngay khoảnh khắc này, mình đang an toàn và được phép chậm lại.”" }
  ]);

  const POCKET_COMFORT_CARDS = Object.freeze([
    "Cơn lo lắng này giống như một đám mây đi ngang bầu trời — nó không phải là toàn bộ con người bạn.",
    "Bạn không cần giải quyết cả năm tới trong tối nay. Chỉ cần qua hết hôm nay thật êm là giỏi lắm rồi.",
    "Nhịp đi của mỗi người mỗi khác. Chậm lại để thở không phải là tụt hậu, mà là tích lũy sức bền.",
    "Một ngày hiệu suất thấp không làm giảm đi giá trị và sự đáng trân trọng của bạn.",
    "Bạn được phép đặt xuống những kỳ vọng mà người khác vô tình khoác lên vai bạn.",
    "Ngay cả khi chưa biết bước thứ mười, bạn vẫn hoàn toàn an toàn khi bước nhẹ bước đầu tiên."
  ]);

  // 7. Soul-Sync Duo Reading Synthesizer (2-Person Compatibility Reflection)
  function composeDuoCompatibility(cardA, cardB, nameA, nameB) {
    if (!cardA || !cardB) return null;
    const personA = String(nameA || "Bạn").trim() || "Bạn";
    const personB = String(nameB || "Người đồng hành").trim() || "Người đồng hành";

    const sharedThemes = (cardA.semanticThemes || []).filter(function (t) {
      return (cardB.semanticThemes || []).indexOf(t) >= 0;
    });
    const bridgeLabel = sharedThemes.length > 0
      ? (contracts.SEMANTIC_THEME_SHORT_VI[sharedThemes[0]] || "Đồng điệu tự nhiên")
      : "Bù đắp góc nhìn";

    return {
      personA: personA,
      personB: personB,
      cardA: cardA,
      cardB: cardB,
      harmonyBadgeVi: "Tần số kết nối: " + bridgeLabel,
      resonanceTextVi:
        personA + " mang sắc thái biểu tượng của “" + cardA.nameVi + "” (" + (cardA.core.light[0] || "chân thành") + "), trong khi " +
        personB + " hiện diện với năng lượng của “" + cardB.nameVi + "” (" + (cardB.core.light[0] || "sâu sắc") + "). " +
        "Khi đặt cạnh nhau, hai biểu tượng này không đòi hỏi hai người phải giống hệt nhau, mà gợi mở sự nâng đỡ qua lại: nơi người này cần khoảng lặng thì người kia có thể trao sự kiên nhẫn lắng nghe.",
      bridgeAdviceVi:
        "Bí quyết giữ nhịp êm ấm: Hãy chia sẻ thẳng thắn điều mỗi người đang cần (cần một lời khuyên thực tế hay chỉ cần một cái ôm/lắng nghe không phán xét) trước khi bắt đầu cuộc trò chuyện sâu.",
      sharedActivityVi:
        "Gợi ý gắn kết tuần này: Dành 20 phút đi dạo tối hoặc ngồi uống nước cùng nhau không lướt điện thoại, mỗi người kể 1 điều nhỏ khiến mình mỉm cười trong tuần."
    };
  }

  // 8. Encode / Decode 3D Gift-a-Card URL Payload (#gift=...)
  function encodeGiftPayload(senderName, recipientName, cardNumber, noteText) {
    try {
      const obj = {
        s: String(senderName || "Một người bạn").trim().slice(0, 40),
        r: String(recipientName || "Bạn").trim().slice(0, 40),
        c: Math.max(0, Math.min(21, Math.floor(Number(cardNumber) || 17))),
        n: String(noteText || "Gửi tặng bạn một khoảng lặng bình yên hôm nay nhé!").trim().slice(0, 220)
      };
      const json = JSON.stringify(obj);
      return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch (_e) {
      return "";
    }
  }

  function decodeGiftPayload(tokenStr) {
    try {
      const clean = String(tokenStr || "").trim().replace(/-/g, "+").replace(/_/g, "/");
      if (!clean) return null;
      const padded = clean + "===".slice((clean.length + 3) % 4);
      const json = decodeURIComponent(escape(atob(padded)));
      const parsed = JSON.parse(json);
      if (!parsed || typeof parsed !== "object") return null;
      return {
        senderName: String(parsed.s || "Một người bạn").slice(0, 40),
        recipientName: String(parsed.r || "Bạn").slice(0, 40),
        cardNumber: Math.max(0, Math.min(21, Math.floor(Number(parsed.c) || 17))),
        noteText: String(parsed.n || "").slice(0, 240)
      };
    } catch (_e) {
      return null;
    }
  }

  // 9. Mindful Micro-Decision Compass Prompts
  const COMPASS_GUIDES = Object.freeze([
    { directionVi: "Ưu tiên Phương án A nhẹ nhàng", angleDeg: 42, cueVi: "Hãy thử hình dung bạn vừa chọn Phương án A xong: lồng ngực bạn thấy nhẹ nhõm mở ra hay co thắt lại? Trực giác cơ thể thường biết câu trả lời trước lý trí." },
    { directionVi: "Nghiêng về Phương án B thực tế", angleDeg: 138, cueVi: "Phương án nào giúp bạn tiết kiệm năng lượng tinh thần hơn trong 48 giờ tới? Hãy chọn hướng ít gây tự ép bản thân nhất." },
    { directionVi: "Tạm dừng 1 nhịp thở trước khi chốt", angleDeg: 225, cueVi: "Nếu cả hai lựa chọn đều chưa làm bạn yên lòng, rất có thể bạn chỉ đang mệt — hãy uống cốc nước hoặc ngủ một giấc rồi quyết định vào sáng mai." },
    { directionVi: "Kết hợp bước thử nhỏ 10 phút", angleDeg: 315, cueVi: "Thay vì cam kết 100% ngay lập tức, hãy thử nháp 10 phút đầu tiên của lựa chọn bạn tò mò hơn để xem cảm nhận thực tế." }
  ]);

  return {
    LUNAR_PHASES: LUNAR_PHASES,
    computeLiveMoonPhase: computeLiveMoonPhase,
    CARD_BACK_SKINS: CARD_BACK_SKINS,
    CONSTELLATION_BADGES: CONSTELLATION_BADGES,
    DREAM_SYMBOLS_DB: DREAM_SYMBOLS_DB,
    SELF_CARE_QUESTS: SELF_CARE_QUESTS,
    GROUNDING_STEPS: GROUNDING_STEPS,
    POCKET_COMFORT_CARDS: POCKET_COMFORT_CARDS,
    composeDuoCompatibility: composeDuoCompatibility,
    encodeGiftPayload: encodeGiftPayload,
    decodeGiftPayload: decodeGiftPayload,
    COMPASS_GUIDES: COMPASS_GUIDES
  };
});
