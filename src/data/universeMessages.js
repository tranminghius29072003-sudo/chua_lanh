(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.universeMessages = factory();
  }
})(typeof globalThis === "object" ? globalThis : window, function () {
  "use strict";

  const UNIVERSE_MESSAGES = [
    {
      id: "um-01",
      themes: ["uncertainty", "patience", "direction"],
      text: "Sương mù chỉ che khuất đoạn đường phía xa, chứ không làm biến mất mặt đất ngay dưới bàn chân bạn.",
      reflection: "Khi chưa thể nhìn thấy bức tranh của sáu tháng tới, bạn vẫn có thể tin cậy vào một bước nhỏ rõ ràng trong buổi chiều hôm nay.",
      question: "Đâu là một việc nhỏ nằm trọn trong tầm kiểm soát của bạn ngay lúc này mà không cần chờ toàn bộ tương lai sáng tỏ?",
      action: "Viết ra đúng một việc nhỏ vừa sức trong 24 giờ tới và tạm gác những câu hỏi quá xa sang một bên.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-02",
      themes: ["rest", "self-worth", "acceptance"],
      text: "Một mảnh vườn để trống qua mùa đông không phải mảnh vườn vô dụng; đó là lúc đất âm thầm gom lại dưỡng chất.",
      reflection: "Có thể sự chậm lại hôm nay không phải là thụt lùi, mà là phản ứng tự nhiên của cơ thể và tâm trí sau một chặng gồng mình dài.",
      question: "Nếu không tự phán xét mình là lười biếng, cơ thể bạn lúc này đang thật sự cần được bù đắp điều gì nhất?",
      action: "Cho phép mình nghỉ 15 phút rời mắt khỏi màn hình và không tự trách về những việc chưa kịp hoàn thành.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-03",
      themes: ["change", "letting-go", "courage"],
      text: "Chiếc áo từng rất vừa vặn ở tuổi cũ không sai khi trở nên chật chội ở hiện tại.",
      reflection: "Nhận ra một thói quen, vai trò hay môi trường không còn phù hợp là dấu hiệu bạn đã lớn thêm, chứ không phải bạn thất bại.",
      question: "Thói quen hay kỳ vọng cũ nào từng giúp ích cho bạn trước đây nhưng nay đang khiến bạn thấy chật chội?",
      action: "Gọi tên một điều bạn đang giữ lại chỉ vì quen thuộc và viết xuống lý do bạn có thể nới lỏng nó.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-04",
      themes: ["career", "direction", "patience"],
      text: "Đi chậm mà đúng hướng vẫn nhẹ nhõm hơn chạy thật nhanh trên con đường khiến bạn đánh rơi chính mình.",
      reflection: "Trong công việc, tốc độ của người xung quanh dễ làm bạn sốt ruột, nhưng nhịp bền bỉ của riêng bạn mới là thứ đi đường dài.",
      question: "Nếu tạm tắt mọi sự so sánh với đồng trang lứa, điều bạn cần nhất ở công việc hiện tại là gì?",
      action: "Liệt kê ba tiêu chí quan trọng nhất với bạn trong công việc lúc này thay vì nhìn vào cột mốc của người khác.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-05",
      themes: ["study", "patience", "self-worth"],
      text: "Sự hiểu biết lớn lên giống như rễ cây dưới đất: nhiều ngày chưa thấy mầm cao thêm, nhưng độ bám đã sâu hơn.",
      reflection: "Áp lực thi cử hay việc học dễ khiến bạn chỉ đo mình bằng điểm số tức thời mà quên mất quãng đường tích lũy thầm lặng.",
      question: "Phần kiến thức hay kỹ năng nào bạn đã hiểu rõ hơn so với một tháng trước dù chưa hoàn hảo?",
      action: "Chia nội dung đang ôn tập thành một phiên nhỏ kéo dài 25 phút và ghi nhận ngay khi hoàn tất phiên đó.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-06",
      themes: ["relationships", "boundaries", "self-worth"],
      text: "Một cánh cửa có chốt cài không phải để xua đuổi yêu thương, mà để bạn mở cửa bằng sự tự nguyện thay vì kiệt sức.",
      reflection: "Giữ ranh giới lành mạnh trong một mối quan hệ giúp sự quan tâm của bạn chân thật và bền lâu hơn.",
      question: "Ở đâu trong các mối quan hệ gần đây bạn đang nói 'không sao' trong khi lòng thật sự thấy quá tải?",
      action: "Nhận diện một lời đồng ý miễn cưỡng gần đây và tập viết lại một câu từ chối lịch sự, rõ ràng.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-07",
      themes: ["relationships", "acceptance", "patience"],
      text: "Hai người cùng thiện chí đôi khi vẫn lệch nhịp, chỉ vì mỗi người đang nghe cuộc trò chuyện qua nỗi lo riêng của mình.",
      reflection: "Trước khi kết luận ai đúng ai sai, có thể dừng lại để tự hỏi điều mình thật sự mong được lắng nghe lúc này là gì.",
      question: "Ẩn sau sự im lặng hoặc căng thẳng gần đây, nhu cầu thật sự bạn muốn bày tỏ với người ấy là gì?",
      action: "Viết nháp điều bạn muốn chia sẻ dưới dạng 'Mình cảm thấy... khi...' trước khi mở lời trò chuyện.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-08",
      themes: ["family", "boundaries", "acceptance"],
      text: "Thương gia đình không đồng nghĩa với việc bạn phải gánh hộ mọi cảm xúc chưa được gọi tên trong ngôi nhà ấy.",
      reflection: "Bạn có thể vừa trân trọng người thân, vừa giữ cho tâm trí mình một khoảng thở riêng để không bị cuốn vào áp lực quen thuộc.",
      question: "Đâu là ranh giới giữa phần trách nhiệm thực tế của bạn và phần cảm xúc riêng của người thân?",
      action: "Viết rõ hai dòng: một việc bạn có thể hỗ trợ gia đình vừa sức, và một áp lực bạn xin phép không tự gánh thêm.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-09",
      themes: ["self-worth", "courage", "hope"],
      text: "Giá trị của bạn không giảm đi vào những ngày bạn chỉ đủ sức làm tròn những điều rất bình thường.",
      reflection: "Bạn không cần phải liên tục xuất sắc hay chứng minh điều gì phi thường để xứng đáng được tôn trọng và nghỉ ngơi.",
      question: "Bạn sẽ nói gì với một người bạn thân nếu họ cũng đang tự khắt khe với bản thân giống hệt bạn lúc này?",
      action: "Ghi lại ba việc nhỏ bạn đã tự lo liệu chu đáo trong tuần qua mà thường ngày bạn hay coi là hiển nhiên.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-10",
      themes: ["uncertainty", "direction", "courage"],
      text: "La bàn không cho bạn thấy toàn bộ bản đồ địa hình, nhưng nó vẫn đủ để giúp bạn không đi vòng tròn.",
      reflection: "Khi chưa có kế hoạch hoàn hảo, việc quay về hỏi lại giá trị cốt lõi của mình sẽ giúp bạn bớt hoang mang hơn nhiều.",
      question: "Hai giá trị nào bạn muốn ưu tiên bảo vệ nhất trong giai đoạn chuyển tiếp này?",
      action: "Viết ra hai điều bạn chọn ưu tiên bảo vệ tuần này, chẳng hạn giấc ngủ ổn định và sự minh bạch trong giao tiếp.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-11",
      themes: ["letting-go", "acceptance", "rest"],
      text: "Buông bớt một kỳ vọng quá nặng không phải là bỏ cuộc; đó là trả lại chỗ trống cho những gì vừa sức hơn.",
      reflection: "Đôi khi nỗi mệt không đến từ khối lượng việc, mà đến từ tiêu chuẩn khắt khe rằng mọi thứ phải diễn ra đúng một kịch bản duy nhất.",
      question: "Việc nào trong danh sách hôm nay bạn có thể cho phép mình làm ở mức 'đủ tốt' thay vì cầu toàn?",
      action: "Chọn một đầu việc đang gây áp lực và giảm bớt một yêu cầu hình thức không thật sự thiết yếu.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-12",
      themes: ["hope", "patience", "change"],
      text: "Ánh sáng buổi sớm không bật lên như công tắc điện; nó làm dịu bóng tối từng chút một đến khi mắt bạn kịp quen.",
      reflection: "Những chuyển biến lành mạnh trong cuộc sống thường diễn ra âm thầm qua từng lựa chọn nhỏ lặp lại mỗi ngày.",
      question: "Một thay đổi nhỏ tích cực nào trong cách bạn chăm sóc mình đã âm thầm nảy mầm vài tháng gần đây?",
      action: "Nhìn lại một thói quen lành mạnh dù rất nhỏ mà bạn đang giữ tốt hơn trước và tự ghi nhận điều đó.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-13",
      themes: ["career", "courage", "boundaries"],
      text: "Sự tận tâm đáng quý nhất khi nó đi cùng giới hạn rõ ràng, để ngọn lửa nghề không đốt cạn chính người giữ lửa.",
      reflection: "Nếu công việc đang chiếm hết tâm trí cả khi bạn đã khép máy tính lại, có thể bạn đang cần thiết lập lại nhịp ngắt nghỉ.",
      question: "Khoảnh khắc nào trong ngày giúp bạn thực sự tách tâm trí ra khỏi guồng công việc?",
      action: "Đặt một mốc giờ cụ thể tối nay để khép lại thông báo công việc và dành trọn phần tối cho bản thân.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-14",
      themes: ["study", "direction", "courage"],
      text: "Đặt một câu hỏi về điều mình chưa hiểu luôn đưa bạn đi xa hơn việc cố giấu nỗi bối rối một mình.",
      reflection: "Cảm giác choáng ngợp khi học một kỹ năng mới là trải nghiệm rất tự nhiên trước khi não bộ kịp sắp xếp lại cấu trúc mới.",
      question: "Điểm vướng cụ thể nào trong bài học hôm nay bạn có thể tách nhỏ ra hoặc hỏi người có kinh nghiệm?",
      action: "Ghi ra đúng một câu hỏi cụ thể nhất đang làm bạn vướng để tra cứu tài liệu hoặc trao đổi với người hướng dẫn.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-15",
      themes: ["relationships", "hope", "self-worth"],
      text: "Sự đồng điệu bền vững bắt đầu từ việc bạn không phải thu nhỏ bản thân lại để vừa với khoảng trống của ai đó.",
      reflection: "Một kết nối lành mạnh thường mang lại cảm giác được là chính mình bình thản hơn, chứ không phải hồi hộp đoán ý suốt ngày.",
      question: "Ở bên cạnh ai hoặc trong không gian nào bạn cảm thấy được thở phào và là chính mình tự nhiên nhất?",
      action: "Ghi nhận một phẩm chất chân thật của bản thân mà bạn không muốn đánh đổi chỉ để làm vừa lòng người khác.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-16",
      themes: ["family", "patience", "hope"],
      text: "Có những cuộc đối thoại trong gia đình cần nhiều lần mở lời dịu dàng hơn là một lần tranh luận cho ra lẽ.",
      reflection: "Khoảng cách thế hệ hay khác biệt góc nhìn thường cần thời gian để lắng nghe từng phần nhỏ thay vì kỳ vọng thay đổi ngay lập tức.",
      question: "Điều gì nhỏ bé và ấm áp bạn vẫn có thể chia sẻ với người thân ngay cả khi hai bên chưa đồng thuận mọi chuyện?",
      action: "Chọn một lời hỏi thăm giản dị, không chạm vào chủ đề căng thẳng, để giữ nhịp kết nối nhẹ nhàng.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-17",
      themes: ["uncertainty", "acceptance", "rest"],
      text: "Bạn chưa cần có câu trả lời dứt khoát ngay tối nay chỉ vì tâm trí đang nôn nóng muốn hết cảm giác chênh vênh.",
      reflection: "Đôi khi quyết định vội vã chỉ là cách ta trốn khỏi cảm giác khó chịu khi phải chờ thêm thông tin rõ ràng.",
      question: "Thông tin thực tế nào bạn cần biết thêm trước khi đưa ra lựa chọn có cân nhắc?",
      action: "Viết ra giấy hai câu ngắn: 'Điều mình đã biết chắc' và 'Thông tin mình cần tìm hiểu thêm'.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-18",
      themes: ["change", "direction", "hope"],
      text: "Mỗi ngã rẽ đều khép lại vài khả năng cũ, nhưng đồng thời mở ra khoảng không cho trải nghiệm bạn chưa từng gọi tên.",
      reflection: "Sự tiếc nuối nhẹ khi đứng trước thay đổi không có nghĩa là lựa chọn mới sai, mà chỉ cho thấy bạn trân trọng chặng đường đã qua.",
      question: "Điều đẹp đẽ nào từ giai đoạn vừa qua bạn muốn giữ làm hành trang khi bước sang nhịp mới?",
      action: "Liệt kê một bài học bạn muốn mang theo và một nỗi lo cũ bạn sẵn sàng để lại phía sau.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-19",
      themes: ["boundaries", "rest", "self-worth"],
      text: "Sự tĩnh lặng của bạn cũng là một nguồn lực quý, không phải khoảng thời gian rảnh chờ người khác lấp đầy.",
      reflection: "Khi bạn biết giữ năng lượng cho những điều thực sự có ý nghĩa, sự hiện diện của bạn ở đâu cũng trọn vẹn hơn.",
      question: "Khoảng thời gian nào trong ngày hôm nay bạn có thể dành riêng làm vùng yên tĩnh không bị làm phiền?",
      action: "Dành ra 20 phút yên tĩnh hôm nay không nhận thêm việc phát sinh không khẩn cấp.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-20",
      themes: ["courage", "direction", "career"],
      text: "Sự tự tin hiếm khi có sẵn trước vạch xuất phát; nó thường xuất hiện sau khi bạn đã thử bước thử nghiệm đầu tiên.",
      reflection: "Bạn có thể bắt đầu ở quy mô nhỏ, an toàn để kiểm chứng ý tưởng thay vì đợi đến lúc hết sạch nỗi sợ mới hành động.",
      question: "Phiên bản thử nghiệm nhỏ nhất, ít rủi ro nhất của dự định bạn đang ấp ủ trông sẽ như thế nào?",
      action: "Chọn một bước chuẩn bị nhỏ kéo dài 15 phút cho dự định đang trì hoãn và thực hiện thử ngay hôm nay.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-21",
      themes: ["letting-go", "relationships", "acceptance"],
      text: "Có những câu chuyện khép lại không phải vì thiếu chân thành, mà vì hai hành trình đã rẽ sang hai nhịp trưởng thành khác nhau.",
      reflection: "Nhìn nhận một mối liên kết bằng sự tử tế với cả hai phía giúp lòng bạn nhẹ dần mà không cần đổ lỗi.",
      question: "Trải nghiệm vừa qua giúp bạn hiểu rõ hơn điều gì về nhu cầu tình cảm lành mạnh của chính mình?",
      action: "Viết vài dòng ghi nhận điều bạn học được về bản thân qua câu chuyện ấy rồi nhẹ nhàng gấp trang giấy lại.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-22",
      themes: ["patience", "study", "hope"],
      text: "Một trang sách đọc chậm mà thấm còn quý hơn mười chương lướt vội trong tâm thế tự hối thúc.",
      reflection: "Khi tâm trí căng cứng, hiệu quả tiếp thu tự nhiên giảm xuống; dịu dàng với nhịp tập trung của mình lại giúp bạn tiến xa hơn.",
      question: "Cách học hay khung giờ nào trong ngày thường giúp đầu óc bạn tiếp thu nhẹ nhàng nhất?",
      action: "Uống một cốc nước ấm, hít thở chậm ba nhịp rồi chỉ đặt mục tiêu hoàn thành trọn vẹn một mục nhỏ trước mắt.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-23",
      themes: ["self-worth", "acceptance", "boundaries"],
      text: "Lời góp ý từ bên ngoài chỉ là một góc nhìn tham khảo, không phải bản định giá toàn bộ con người bạn.",
      reflection: "Bạn có quyền lắng nghe điều hữu ích để hoàn thiện kỹ năng mà vẫn giữ nguyên sự trân trọng dành cho bản thân.",
      question: "Đâu là phần góp ý thực tế có thể tham khảo và đâu là lời phán xét chủ quan bạn không cần mang vào lòng?",
      action: "Tách bạch rõ trên giấy giữa 'kỹ năng cụ thể có thể rèn thêm' và 'giá trị con người không đổi của mình'.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-24",
      themes: ["rest", "patience", "family"],
      text: "Một bữa cơm ăn chậm rãi và một giấc ngủ đủ giấc đôi khi làm dịu một nửa độ rối của ngày dài.",
      reflection: "Trước khi giải quyết những bài toán lớn về tương lai hay trách nhiệm, việc chăm lại nhu cầu cơ bản của cơ thể là nền tảng thiết thực nhất.",
      question: "Hôm nay cơ thể bạn đã được ăn uống tử tế, uống đủ nước và duỗi vai thư giãn chưa?",
      action: "Dừng lại vài phút để uống nước ấm, thả lỏng vai gáy và chuẩn bị cho mình một bữa ăn hoặc giấc nghỉ chu đáo.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-25",
      themes: ["direction", "uncertainty", "change"],
      text: "Nếu hai lối rẽ đều có ưu và nhược điểm riêng, điều quan trọng không chỉ là chọn lối nào, mà là cách bạn đồng hành cùng lựa chọn đó.",
      reflection: "Hiếm có phương án nào loại bỏ hoàn toàn rủi ro; sự chủ động chuẩn bị phương án dự phòng mới là điều mang lại cảm giác vững tâm.",
      question: "Trong tình huống hiện tại, yếu tố nào thực sự nằm trong tay bạn và yếu tố nào thuộc về ngoại cảnh?",
      action: "Kẻ hai cột đơn giản ghi rõ điều bạn kiểm soát được và điều nằm ngoài tầm kiểm soát để dồn sức đúng chỗ.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-26",
      themes: ["hope", "courage", "letting-go"],
      text: "Bàn tay chỉ có thể đón nhận hạt giống mới khi đã nhẹ nhàng nới lỏng những nắm cát khô từ hôm qua.",
      reflection: "Tha thứ cho một thiếu sót cũ của chính mình là cách thiết thực nhất để trả lại năng lượng cho hiện tại.",
      question: "Nếu thôi trách mình về chuyện đã qua, bạn muốn dùng nguồn năng lượng đó cho điều gì ở hiện tại?",
      action: "Thay một câu tự trách quen thuộc bằng câu hỏi: 'Lần tới mình có thể chuẩn bị khác đi một chi tiết nhỏ nào?'.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-27",
      themes: ["career", "self-worth", "acceptance"],
      text: "Con đường nghề nghiệp ngày nay hiếm khi là một đường thẳng tắp; những khúc quanh tích lũy kỹ năng đều có giá trị riêng.",
      reflection: "Kinh nghiệm từ những việc tưởng chừng chưa như ý vẫn đang âm thầm rèn cho bạn khả năng thấu hiểu bản thân rõ hơn.",
      question: "Hai kỹ năng hoặc phẩm chất thực tế nào bạn đã rèn được qua những thử thách công việc vừa rồi?",
      action: "Ghi lại hai kỹ năng thực tế bạn đã tích lũy được trong 6 tháng qua vào sổ tay cá nhân.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-28",
      themes: ["relationships", "courage", "direction"],
      text: "Sự rõ ràng dịu dàng luôn nhân hậu hơn sự im lặng để mặc đối phương tự suy đoán.",
      reflection: "Dù trong tình cảm hay tình bạn, một lời chia sẻ trung thực và tôn trọng thường giúp cả hai bớt tiêu hao năng lượng vì hiểu lầm.",
      question: "Nếu diễn đạt bằng thái độ thiện chí và bình tĩnh nhất, câu nói thật lòng bạn muốn gửi đi là gì?",
      action: "Chuẩn bị trước một câu mở lời ngắn gọn, tôn trọng nếu bạn đang cần làm rõ một khúc mắc với người thương quý.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-29",
      themes: ["boundaries", "family", "courage"],
      text: "Bạn có thể lắng nghe lời khuyên của người đi trước bằng lòng biết ơn, rồi vẫn tự chọn bước đi phù hợp với đời sống của mình.",
      reflection: "Trưởng thành là học cách phân biệt giữa sự hiếu thảo, tôn trọng với việc giao phó hoàn toàn quyền quyết định cuộc sống riêng.",
      question: "Lựa chọn nào vừa phản ánh giá trị riêng của bạn, vừa giữ được thái độ điềm đạm khi trao đổi với gia đình?",
      action: "Ghi rõ một lý do thực tế vì sao hướng đi bạn đang cân nhắc phù hợp với hoàn cảnh sống hiện tại của riêng bạn.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    },
    {
      id: "um-30",
      themes: ["hope", "rest", "uncertainty"],
      text: "Ngay cả mặt biển động ngoài khơi cũng có những tầng nước lặng hơn ở phía sâu bên dưới.",
      reflection: "Giữa một tuần nhiều biến động, bạn vẫn có thể tìm về một neo giữ quen thuộc — một bản nhạc êm, một trang sổ tay, hay vài nhịp thở chậm.",
      question: "Đâu là góc nhỏ hoặc thói quen bình dị thường giúp lòng bạn dịu lại nhanh nhất sau một ngày nhiều tiếng ồn?",
      action: "Chọn một góc yên tĩnh, thả lỏng hai vai và thở ra thật chậm năm nhịp trước khi quay lại nhịp sinh hoạt thường ngày.",
      sourceType: "original",
      author: "Vũ Trụ Trả Lời",
      copyrightStatus: "project-owned"
    }
  ];

  return {
    UNIVERSE_MESSAGES
  };
});
