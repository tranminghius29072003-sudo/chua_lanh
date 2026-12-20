(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.tarotCards = factory();
  }
})(typeof globalThis === "object" ? globalThis : window, function () {
  "use strict";
  const TAROT_CARDS = [
  {
    "id": "major-00-fool",
    "number": 0,
    "nameVi": "Kẻ Khởi Hành",
    "nameEn": "The Fool",
    "symbolicLine": "Trang giấy mới • Sự cởi mở • Bước thử nghiệm nhẹ nhàng",
    "semanticThemes": [
      "courage",
      "change",
      "self-trust",
      "release"
    ],
    "fallbackMotif": "sunburst",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/9/90/RWS_Tarot_00_Fool.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_00_Fool.jpg",
      "fallbackSymbol": "☀",
      "altVi": "Lá bài 0 - Kẻ Khởi Hành (The Fool): Biểu tượng của sự khởi đầu cởi mở và tinh thần thử nghiệm nhẹ nhàng"
    },
    "core": {
      "light": [
        "Sự tò mò trong trẻo trước điều mới",
        "Cho phép mình bắt đầu dù chưa hoàn hảo",
        "Nhẹ bớt gánh nặng kỳ vọng cũ"
      ],
      "shadow": [
        "Vội vàng bỏ qua thông tin thực tế",
        "Nôn nóng nhảy qua bước chuẩn bị cơ bản",
        "Sợ cảm giác bỡ ngỡ của người mới"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Lá bài này gợi lên hình ảnh của một khoảng thở mới trong kết nối: có thể bạn đang cần nhìn người đối diện bằng sự tò mò hiện tại thay vì qua những định kiến từ chuyện cũ.",
          "Trong chuyện tình cảm hay kết nối, biểu tượng Kẻ Khởi Hành nhắc rằng sự chân thành giản dị đôi khi quý hơn việc cố đoán trước toàn bộ kịch bản xa xôi."
        ],
        "questions": [
          "Điều gì sẽ nhẹ đi nếu bạn tạm đặt xuống nỗi sợ lặp lại chuyện cũ để lắng nghe cuộc trò chuyện hôm nay?",
          "Một cử chỉ chân thành, không cầu kỳ nào có thể mở lại không khí tự nhiên giữa bạn và người ấy?"
        ],
        "actions": [
          "Ghi lại một giả định cũ bạn đang áp lên mối quan hệ này và kiểm chứng xem hiện tại nó còn đúng không.",
          "Mở đầu một cuộc trò chuyện ngắn bằng sự hỏi thăm nhẹ nhàng, không đặt nặng phải giải quyết hết mọi khúc mắc ngay lập tức."
        ]
      },
      "career": {
        "reflection": [
          "Trong công việc, lá bài này là biểu tượng của tinh thần thử nghiệm: bạn có thể cho phép mình tìm hiểu một hướng đi mới ở quy mô nhỏ mà chưa cần đánh cược sự an toàn hiện có.",
          "Có thể bạn đang đứng trước một ý tưởng hoặc vai trò chưa từng làm; cảm giác bỡ ngỡ lúc này là phản ứng tự nhiên khi bước ra khỏi vùng quen thuộc."
        ],
        "questions": [
          "Nếu xem dự định công việc này như một bản nháp đầu tiên thay vì phán quyết cuối cùng, bạn muốn thử tìm hiểu khía cạnh nào trước?",
          "Đâu là ranh giới an toàn cần kiểm tra kỹ trước khi bạn bước thêm một bước mới?"
        ],
        "actions": [
          "Dành 20 phút ghi ra ba điều bạn tò mò muốn tìm hiểu thêm về hướng công việc đang nghĩ tới.",
          "Liệt kê những nguồn lực thực tế bạn đang có sẵn trước khi lên kế hoạch cho bất kỳ thay đổi công việc nào."
        ]
      },
      "study": {
        "reflection": [
          "Với chuyện học tập, Kẻ Khởi Hành nhắc về tâm thế của người mới bắt đầu: cho phép mình chưa biết hết mọi thứ chính là cánh cửa dễ chịu nhất để tiếp thu sâu.",
          "Có thể áp lực phải giỏi ngay từ đầu đang làm bạn căng thẳng; quay lại sự hiếu kỳ tự nhiên với từng phần kiến thức nhỏ sẽ giúp tâm trí thoáng hơn."
        ],
        "questions": [
          "Chủ đề nào trong môn học bạn sẽ thấy thú vị hơn nếu tạm quên đi áp lực điểm số trong 30 phút tới?",
          "Bạn có đang tự trách mình vì chưa thành thạo một kỹ năng vốn cần thời gian làm quen không?"
        ],
        "actions": [
          "Mở một trang giấy trắng và tóm tắt lại phần bài học hôm nay bằng ngôn ngữ đời thường dễ hiểu nhất của chính bạn.",
          "Chọn một khái niệm cơ bản nhất mà bạn còn mơ hồ để xem lại từ đầu mà không tự phán xét."
        ]
      },
      "family": {
        "reflection": [
          "Trong không gian gia đình, lá bài này gợi ý một cái nhìn bớt nặng nề hơn trước những khuôn mẫu quen thuộc lặp đi lặp lại giữa các thành viên.",
          "Có thể bạn đang cần một cách tiếp cận mới mẻ, nhẹ nhàng hơn thay vì phản ứng theo thói quen cũ mỗi khi trò chuyện cùng người nhà."
        ],
        "questions": [
          "Nếu hôm nay bạn thử lắng nghe người thân như một người đang học cách hiểu họ lại từ đầu, điều gì có thể khác đi?",
          "Kỳ vọng vô hình nào trong gia đình bạn có thể nhẹ nhàng nới lỏng để bản thân dễ thở hơn?"
        ],
        "actions": [
          "Thử đổi sang một chủ đề đời thường dễ chịu khi trò chuyện cùng gia đình hôm nay.",
          "Viết ra một thói quen phản ứng tự động của bạn khi ở nhà và chọn một nhịp dừng 5 giây trước khi đáp lời."
        ]
      },
      "finance": {
        "reflection": [
          "Ở góc độ tài chính và nguồn lực, lá bài này vừa gợi mở sự linh hoạt tìm hướng mới, vừa nhắc bạn nhìn kỹ mặt đất dưới chân để tránh những quyết định cảm tính.",
          "Sự hứng khởi với một ý tưởng chi tiêu hay dự án mới sẽ bền vững hơn nhiều khi đi kèm vài con số kiểm chứng thực tế."
        ],
        "questions": [
          "Khoản chi hoặc ý tưởng bạn đang cân nhắc xuất phát từ nhu cầu thực chất hay từ cảm xúc bốc đồng nhất thời?",
          "Thông tin thực tế nào về chi phí dự phòng bạn cần kiểm tra rõ trước khi hành động?"
        ],
        "actions": [
          "Tạm hoãn mọi khoản chi không thiết yếu trong 24 giờ để xem ngày mai bạn còn thấy nó thực sự cần thiết không.",
          "Ghi nhanh ba khoản chi cố định quan trọng nhất trong tháng để giữ cái nhìn thực tế về nguồn lực hiện có."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Về giá trị bản thân, Kẻ Khởi Hành nhắc rằng bạn có quyền thử, có quyền bỡ ngỡ và chưa hoàn thiện mà vẫn trọn vẹn giá trị con người mình.",
          "Có thể bạn đang tự đòi hỏi mình phải dày dạn kinh nghiệm ở cả những chặng đường lần đầu tiên bước tới."
        ],
        "questions": [
          "Bạn sẽ bao dung hơn thế nào nếu nhớ rằng đây cũng là lần đầu bạn đi qua giai đoạn sống hiện tại?",
          "Nỗi sợ bị đánh giá vụng về có đang ngăn bạn thử một điều nhỏ mang lại niềm vui lành mạnh không?"
        ],
        "actions": [
          "Làm thử một việc nhỏ mang tính sáng tạo hoặc thư giãn trong 15 phút mà không chấm điểm kết quả.",
          "Viết một câu nhắc nhẹ cho chính mình: 'Mình được phép học từng bước mà không cần hoàn hảo ngay.'"
        ]
      },
      "uncertainty": {
        "reflection": [
          "Giữa cảm giác chưa rõ lối, lá bài này không đòi bạn phải hết lo ngay, mà mời bạn nhìn khoảng trống phía trước như một không gian chưa viết kịch bản cứng nhắc.",
          "Chưa biết toàn bộ con đường không có nghĩa là bạn đang lạc lối; đôi khi đó chỉ là khoảnh khắc chuyển giao tự nhiên trước khi thông tin mới kịp rõ dần."
        ],
        "questions": [
          "Nếu chỉ cần chọn một bước thử nhỏ an toàn cho tuần này thay vì kế hoạch cho cả năm, bước đó sẽ là gì?",
          "Điều gì giúp bạn giữ được sự vững vàng cơ bản ngay cả khi câu trả lời lớn vẫn còn bỏ ngỏ?"
        ],
        "actions": [
          "Ghi ra một việc thử nghiệm nhỏ ít rủi ro nhất mà bạn có thể làm để thu thập thêm trải nghiệm thực tế.",
          "Dành 10 phút dọn gọn góc bàn làm việc như một nghi thức nhỏ để đầu óc bớt rối."
        ]
      },
      "general": {
        "reflection": [
          "Lá bài Kẻ Khởi Hành xuất hiện như lời mời bạn dành cho hôm nay một ánh nhìn tươi mới, bớt mang theo sức nặng của những ngày đã qua.",
          "Có thể bạn chưa cần một kế hoạch khổng lồ lúc này; một chút tò mò dịu dàng với hiện tại đã đủ để mở ra khoảng thở dễ chịu."
        ],
        "questions": [
          "Điều nhỏ bé nào trong ngày hôm nay bạn có thể đón nhận bằng tâm thế nhẹ nhõm, ít phán xét hơn?",
          "Gánh nặng tự áp đặt nào bạn có thể tạm cất khỏi chiếc ba lô tinh thần trong buổi tối nay?"
        ],
        "actions": [
          "Đi bộ ngắn hoặc đứng bên cửa sổ vài phút, quan sát xung quanh mà không kiểm tra điện thoại.",
          "Viết ra một điều mới mẻ nhỏ bạn muốn trải nghiệm nhẹ nhàng trong tuần này."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Bạn có thể đang đứng ở ngưỡng cửa của một trải nghiệm mới hoặc mang cảm giác vừa háo hức vừa chênh vênh trước điều chưa quen.",
        "Bối cảnh hiện tại mang sắc thái của một trang giấy đang mở: cũ đã vơi dần nhưng nhịp mới vẫn đang thành hình."
      ],
      "perspective": [
        "Bạn có thể cân nhắc nhìn tình huống này như một bước thử nghiệm học hỏi thay vì một bài kiểm tra không được phép sai.",
        "Thay vì ép mình phải biết trước mọi kết quả, sự cởi mở đi kèm quan sát thực tế sẽ giúp lòng bạn nhẹ hơn."
      ],
      "nextStep": [
        "Một bước tiếp theo vừa sức là bắt đầu từ một thử nghiệm nhỏ, ít rủi ro để cảm nhận thực tế trước khi tính chuyện đường dài.",
        "Hãy chọn một hành động khởi động thật giản dị trong hôm nay và giữ cho mình sự tỉnh táo quan sát từng chặng."
      ]
    },
    "affirmations": [
      "Mình được phép bắt đầu từng bước nhỏ mà chưa cần biết trọn vẹn cả chặng đường.",
      "Mình có thể vừa giữ lòng cởi mở trước điều mới, vừa bước đi cẩn trọng trên mặt đất thực tế."
    ],
    "prohibitedClaims": [
      "khẳng định kết cục may rủi tuyệt đối",
      "khuyến khích hành động liều lĩnh tài chính hoặc sức khỏe"
    ]
  },
  {
    "id": "major-01-magician",
    "number": 1,
    "nameVi": "Người Kiến Tạo",
    "nameEn": "The Magician",
    "symbolicLine": "Nguồn lực sẵn có • Sự chủ động • Chuyển ý định thành bước cụ thể",
    "semanticThemes": [
      "self-trust",
      "clarity",
      "direction",
      "responsibility"
    ],
    "fallbackMotif": "infinity",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/d/de/RWS_Tarot_01_Magician.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_01_Magician.jpg",
      "fallbackSymbol": "∞",
      "altVi": "Lá bài I - Người Kiến Tạo (The Magician): Biểu tượng của nguồn lực sẵn có và khả năng chủ động bắt tay vào việc nhỏ"
    },
    "core": {
      "light": [
        "Nhận ra những công cụ và kỹ năng mình đang có sẵn",
        "Tập trung năng lượng vào một điểm rõ ràng",
        "Diễn đạt ý định mạch lạc"
      ],
      "shadow": [
        "Ôm đồm quá nhiều việc cùng lúc gây phân tán",
        "Nghĩ quá lâu trên lý thuyết mà ngại bắt tay làm thử",
        "Cầu toàn về công cụ trước khi hành động"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Lá bài này gợi nhắc về khả năng chủ động giao tiếp: thay vì chờ đối phương tự đoán được lòng mình, bạn có sẵn ngôn từ và sự chân thành để mở lời rõ ràng.",
          "Trong kết nối, Người Kiến Tạo khuyến khích sự nhất quán giữa điều bạn mong mỏi bên trong và cách bạn thể hiện ra bên ngoài."
        ],
        "questions": [
          "Điều cụ thể nào bạn đang mong người ấy hiểu nhưng lại chưa từng nói ra một cách trực tiếp và bình tĩnh?",
          "Cách lắng nghe hoặc chia sẻ nào vốn là thế mạnh tự nhiên của bạn trong các mối quan hệ?"
        ],
        "actions": [
          "Viết ra một thông điệp ngắn gọn, rõ ý nhất về điều bạn muốn trao đổi thay vì vòng vo nhiều tầng ý.",
          "Chủ động tạo một khoảnh khắc trò chuyện không vướng điện thoại trong 15 phút với người bạn quan tâm."
        ]
      },
      "career": {
        "reflection": [
          "Ở khía cạnh công việc, biểu tượng trên bàn của Người Kiến Tạo nhắc rằng bạn đang nắm trong tay nhiều kỹ năng và kinh nghiệm thực tế hơn bạn tưởng.",
          "Có thể vấn đề lúc này không phải là thiếu năng lực, mà là năng lượng của bạn đang bị chia nhỏ cho quá nhiều đầu việc cùng lúc."
        ],
        "questions": [
          "Trong những kỹ năng bạn đã tích lũy, đâu là công cụ hữu ích nhất có thể áp dụng ngay cho bài toán hiện tại?",
          "Đầu việc duy nhất nào nếu được dồn sự tập trung trọn vẹn hôm nay sẽ giúp các việc khác nhẹ đi?"
        ],
        "actions": [
          "Chọn đúng một đầu việc quan trọng nhất trong ngày và dành 30 phút làm việc đơn nhiệm không ngắt quãng.",
          "Ghi ra danh sách 3 nguồn lực sẵn có của bạn: kỹ năng, tài liệu hoặc người có thể tham vấn chuyên môn."
        ]
      },
      "study": {
        "reflection": [
          "Với việc học, lá bài này đại diện cho việc chuyển từ đọc thụ động sang thực hành chủ động bằng chính những tài liệu bạn đang có.",
          "Bạn không cần sưu tầm thêm thật nhiều giáo trình mới để yên tâm; sử dụng trọn vẹn một tài liệu cốt lõi sẽ hiệu quả hơn nhiều."
        ],
        "questions": [
          "Bạn có đang dành quá nhiều thời gian tìm thêm tài liệu thay vì bắt tay giải thử phần bài đang có trước mặt không?",
          "Phương pháp ghi chép hay tự giảng lại nào từng giúp bạn nhớ bài tốt nhất trước đây?"
        ],
        "actions": [
          "Tạm đóng các tab tài liệu phụ, chỉ giữ lại một nguồn chính và hoàn thành trọn vẹn một bài tập nhỏ.",
          "Tự nói to hoặc viết tóm tắt 3 ý cốt lõi của bài học hôm nay bằng lời của riêng bạn."
        ]
      },
      "family": {
        "reflection": [
          "Trong chuyện gia đình, Người Kiến Tạo hướng sự chú ý về những điều nhỏ nằm trong khả năng chủ động điều chỉnh của chính bạn.",
          "Bạn không thể thay đổi tính cách người thân, nhưng bạn có thể chủ động chọn cách sắp xếp không gian, thời gian và lời nói của mình."
        ],
        "questions": [
          "Hành động thực tế nhỏ nào từ phía bạn có thể giúp không khí chung bớt rối hoặc rõ ràng hơn?",
          "Đâu là việc bạn có thể tự thu xếp rõ ràng để giảm bớt hiểu lầm trong sinh hoạt gia đình?"
        ],
        "actions": [
          "Trao đổi rõ ràng về thời gian biểu hoặc một việc chung cụ thể trong nhà thay vì giữ sự bực dọc âm ỉ.",
          "Chủ động hoàn tất một phần việc nhỏ bạn đã hứa với người thân để tâm trí nhẹ nhõm."
        ]
      },
      "finance": {
        "reflection": [
          "Về nguồn lực và tài chính, lá bài này mời bạn nhìn thẳng và minh bạch vào những gì đang có trên bàn: thu nhập, chi phí thực tế và kỹ năng tạo giá trị.",
          "Sự vững tâm về tài chính bắt đầu từ việc nắm rõ con số hiện tại và quản lý tốt những khoản nhỏ nằm trong tầm kiểm soát hàng ngày."
        ],
        "questions": [
          "Bạn đã nắm rõ bức tranh thu - chi thực tế trong tháng này trên giấy trắng mực đen chưa?",
          "Kỹ năng hay thói quen quản lý nào bạn có thể áp dụng ngay để sử dụng nguồn lực hiện có hợp lý hơn?"
        ],
        "actions": [
          "Dành 15 phút rà soát lại các khoản chi tuần qua một cách khách quan, không tự phán xét.",
          "Ghi rõ mục đích sử dụng cho từng khoản dự phòng cơ bản trong tháng này."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Khi soi chiếu giá trị bản thân, Người Kiến Tạo nhắc bạn nhìn lại những việc thực tế đôi tay và khối óc bạn từng xoay xở vượt qua.",
          "Sự tự tin lành mạnh không đến từ lời khen suông, mà đến từ việc nhận ra mình vẫn có quyền chủ động trong từng lựa chọn nhỏ."
        ],
        "questions": [
          "Ba năng lực đời thường nào của bản thân mà bạn thường quên ghi nhận vì nghĩ ai cũng làm được?",
          "Làm thế nào để bạn dùng chính thế mạnh sẵn có để nâng đỡ mình trong tuần này?"
        ],
        "actions": [
          "Viết lại một tình huống khó trước đây mà bạn đã tự mình tìm cách tháo gỡ từng bước.",
          "Hoàn thành dứt điểm một việc nhỏ đang tồn đọng để khôi phục cảm giác chủ động tự thân."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Giữa lúc mông lung, lá bài này kéo tâm trí từ những kịch bản xa xôi trở về với những gì đang có thật ngay trước mặt bạn.",
          "Bạn chưa cần giải quyết hết sương mù phía trước; gom lại những dữ kiện rõ ràng và làm bước đầu tiên là đủ để tạo đà."
        ],
        "questions": [
          "Ngay trong hoàn cảnh hiện tại, ba điều cụ thể nào vẫn hoàn toàn nằm trong quyền chủ động của bạn?",
          "Nếu bớt phân tán năng lượng cho mười nỗi lo cùng lúc, bạn muốn dồn sự chú ý vào việc gì nhất hôm nay?"
        ],
        "actions": [
          "Viết ra 3 dữ kiện thực tế bạn đã biết chắc chắn và dùng chúng làm điểm tựa cho kế hoạch ngày mai.",
          "Chọn một hành động cụ thể kéo dài 15 phút thay vì tiếp tục suy tính thêm trong đầu."
        ]
      },
      "general": {
        "reflection": [
          "Biểu tượng Người Kiến Tạo nhắc rằng hôm nay bạn có đủ những chất liệu giản dị để tạo nên một ngày có ý nghĩa theo nhịp riêng.",
          "Khi ý định bên trong gặp một hành động nhỏ cụ thể bên ngoài, cảm giác trì trệ thường bắt đầu tan dần."
        ],
        "questions": [
          "Đâu là một ưu tiên duy nhất mà nếu làm xong hôm nay, bạn sẽ thấy buổi tối của mình trọn vẹn hơn?",
          "Điều gì đang làm phân tán sự chú ý của bạn khỏi điều bạn thật sự quan tâm?"
        ],
        "actions": [
          "Cất điện thoại sang góc khác trong 25 phút để hoàn thành một việc bạn thực sự muốn ưu tiên hôm nay.",
          "Viết xuống một ý định rõ ràng cho phần còn lại của ngày bằng một câu ngắn gọn."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Bạn đang có sẵn nhiều nguồn lực và sự chủ động hơn cảm giác lo âu hiện tại cho bạn thấy, hoặc đang bị phân tán bởi nhiều đầu việc.",
        "Năng lượng hiện tại xoay quanh nhu cầu biến những suy nghĩ ngổn ngang trong đầu thành một bước cụ thể nhìn thấy được."
      ],
      "perspective": [
        "Hãy thử nhìn lại những công cụ, kinh nghiệm và mối hỗ trợ thực tế bạn đã có sẵn trong tay thay vì chỉ nhìn vào phần còn thiếu.",
        "Tập trung năng lượng vào một điểm vừa sức lúc này sẽ hữu ích hơn cố gắng xoay xở mọi mặt trận cùng lúc."
      ],
      "nextStep": [
        "Hãy chọn một công cụ sẵn có và thực hiện một bước thực hành nhỏ, cụ thể ngay hôm nay để tạo chuyển động thực tế.",
        "Thu gọn danh sách việc cần làm về một ưu tiên rõ ràng nhất và dành sự tập trung trọn vẹn cho nó."
      ]
    },
    "affirmations": [
      "Mình có thể sử dụng những gì đang có sẵn hôm nay để tạo ra một bước tiến nhỏ thực tế.",
      "Mình chọn tập trung năng lượng vào điều nằm trong tầm tay thay vì tự làm kiệt sức vì mọi thứ cùng lúc."
    ],
    "prohibitedClaims": [
      "hứa hẹn phép màu siêu nhiên biến ước muốn thành sự thật tức thì",
      "đảm bảo thành công tài chính"
    ]
  },
  {
    "id": "major-02-high-priestess",
    "number": 2,
    "nameVi": "Nữ Tư Tế",
    "nameEn": "The High Priestess",
    "symbolicLine": "Sự tĩnh lặng • Lắng nghe nội tâm • Chưa vội kết luận",
    "semanticThemes": [
      "clarity",
      "patience",
      "rest",
      "self-trust"
    ],
    "fallbackMotif": "crescent-pillars",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/8/88/RWS_Tarot_02_High_Priestess.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_02_High_Priestess.jpg",
      "fallbackSymbol": "☽",
      "altVi": "Lá bài II - Nữ Tư Tế (The High Priestess): Biểu tượng của khoảng lặng quan sát và lắng nghe tiếng nói thầm lặng bên trong"
    },
    "core": {
      "light": [
        "Lắng nghe cảm nhận tinh tế bên trong khi bớt tiếng ồn",
        "Kiên nhẫn quan sát trước khi phản ứng vội",
        "Tôn trọng không gian riêng tư của bản thân"
      ],
      "shadow": [
        "Giữ kín mọi tâm tư đến mức cô lập",
        "Ngần ngại tìm hiểu thông tin thực tế vì chỉ đoán ngầm",
        "Bỏ qua nhu cầu lên tiếng khi cần thiết"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Lá bài này gợi ý một nhịp lùi nhẹ để quan sát cảm xúc thật của bạn trong mối quan hệ, tách khỏi những lời bàn tán bên ngoài.",
          "Có những điều giữa hai người chưa cần ép phải gọi tên ngay trong lúc căng thẳng; một khoảng lắng dịu dàng sẽ giúp bạn hiểu mình thật sự cần gì."
        ],
        "questions": [
          "Khi ở một mình sau cuộc gặp hay cuộc trò chuyện ấy, cảm giác lắng lại thật sự trong cơ thể bạn là nhẹ nhõm hay gồng cứng?",
          "Bạn đang lắng nghe cảm nhận thực tế của mình hay đang suy diễn quá nhiều từ sự im lặng của đối phương?"
        ],
        "actions": [
          "Dành vài phút viết riêng cho mình những gì bạn đang cảm nhận mà chưa vội gửi tin nhắn phản ứng ngay.",
          "Tạm dừng việc hỏi ý kiến quá nhiều người ngoài về mối quan hệ này trong vài ngày để nghe rõ tiếng nói của riêng bạn."
        ]
      },
      "career": {
        "reflection": [
          "Trong công việc, Nữ Tư Tế đại diện cho giai đoạn quan sát, thu thập thông tin và lắng nghe mức độ phù hợp nội tâm trước khi công bố quyết định.",
          "Bạn chưa cần phải trả lời hay cam kết ngay với mọi lời đề nghị khi các dữ kiện quan trọng vẫn còn nằm sau tấm màn chưa rõ."
        ],
        "questions": [
          "Chi tiết công việc nào bạn cảm thấy lấn cấn nhẹ dù trên giấy tờ nghe có vẻ hợp lý?",
          "Bạn cần thêm khoảng thời gian yên tĩnh bao lâu để đọc kỹ và suy xét trước khi phản hồi?"
        ],
        "actions": [
          "Xin phép đối tác hoặc đồng nghiệp thêm một khoảng thời gian hợp lý để xem xét kỹ thông tin trước khi chốt.",
          "Ghi lại những câu hỏi cần làm rõ thêm về điều kiện làm việc thay vì gật đầu vội vàng."
        ]
      },
      "study": {
        "reflection": [
          "Ở khía cạnh học tập, lá bài này khuyến khích việc học sâu trong không gian yên tĩnh, để kiến thức kịp lắng xuống thay vì nhồi nhét gấp gáp.",
          "Đôi khi bộ não cần một khoảng nghỉ không tiếp nhận thêm tin tức ồn ào để tự kết nối những gì bạn đã đọc trong ngày."
        ],
        "questions": [
          "Môi trường học hiện tại của bạn có đang quá nhiều thông báo gây xao nhãng không?",
          "Phần kiến thức nào cần bạn ngồi đọc chậm và suy ngẫm bản chất thay vì học thuộc lòng máy móc?"
        ],
        "actions": [
          "Tạo một khung giờ 30 phút học trong im lặng hoàn toàn, bật chế độ không làm phiền trên thiết bị.",
          "Đọc lại ghi chú bài học trước giờ nghỉ tối một cách thư thả, không ép mình làm thêm đề mới quá khuya."
        ]
      },
      "family": {
        "reflection": [
          "Với gia đình, Nữ Tư Tế nhắc bạn giữ một khoảng không gian nội tâm bình tĩnh, không cần cuốn theo mọi cuộc tranh luận nóng vội.",
          "Giữ lại một số dự định riêng cho đến khi chúng đủ cứng cáp đôi khi là cách lành mạnh để bảo vệ sự bình tâm của bạn."
        ],
        "questions": [
          "Chuyện riêng nào bạn có quyền giữ cho mình thêm một thời gian cho tới khi thực sự sẵn sàng chia sẻ với gia đình?",
          "Khi người nhà sốt ruột, điều gì giúp bạn giữ được nhịp điềm tĩnh mà không phản ứng gay gắt?"
        ],
        "actions": [
          "Lắng nghe trọn vẹn nhưng xin phép suy nghĩ thêm thay vì tranh cãi ngay trong bữa ăn hay lúc cả hai đang mệt.",
          "Dành 15 phút cuối ngày ở góc riêng yên tĩnh để tách cảm xúc cá nhân khỏi áp lực chung trong nhà."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, lá bài này khuyên sự kín đáo, điềm tĩnh và đọc kỹ từng điều khoản nhỏ trước mọi lời mời gọi hấp dẫn bên ngoài.",
          "Khi chưa hiểu tường tận cơ chế hoạt động của một khoản chi hay cam kết tiền bạc, dừng lại quan sát luôn là lựa chọn an toàn."
        ],
        "questions": [
          "Có điều khoản hay rủi ro tiềm ẩn nào bạn chưa thực sự hiểu hết nhưng lại ngại hỏi lại không?",
          "Nếu bỏ qua tâm lý sợ lỡ cơ hội từ đám đông, đánh giá bình tĩnh nhất của bạn lúc này là gì?"
        ],
        "actions": [
          "Đọc kỹ lại toàn bộ chi tiết điều khoản hoặc chi phí ẩn trước khi ký kết hay chi trả bất kỳ khoản lớn nào.",
          "Giữ thói quen không quyết định chuyện tiền bạc vào lúc khuya muộn hoặc khi đang căng thẳng cảm xúc."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Về giá trị bản thân, Nữ Tư Tế tôn vinh chiều sâu lặng lẽ: bạn không cần phải ồn ào thể hiện liên tục mới có giá trị.",
          "Sự hiểu mình thầm lặng và lòng tự trọng từ bên trong bền vững hơn nhiều so với sự công nhận tức thời trên mạng xã hội."
        ],
        "questions": [
          "Phẩm chất thầm lặng nào ở bản thân mà bạn trân quý dù ít người bên ngoài để ý tới?",
          "Tiếng ồn so sánh nào bạn có thể tạm tắt bớt hôm nay để nghe lại nhịp sống thật của mình?"
        ],
        "actions": [
          "Tạm ngắt mạng xã hội một buổi tối để giảm bớt sự so sánh vô thức với hình ảnh bên ngoài của người khác.",
          "Viết vài dòng nhật ký chỉ dành riêng cho mắt bạn đọc, không cần trau chuốt câu chữ."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Trong giai đoạn chưa rõ ràng, Nữ Tư Tế nhắc rằng việc 'chưa hành động vội' cũng là một lựa chọn có ý thức khi thông tin chưa chín muồi.",
          "Khi bức màn phía trước còn mờ, lắng lại quan sát thêm dữ kiện thực tế sẽ sáng suốt hơn cố ép ra một kết luận gượng gạo."
        ],
        "questions": [
          "Điều gì sẽ tự bộc lộ rõ hơn nếu bạn cho phép mình quan sát thêm vài ngày mà không thúc ép bản thân?",
          "Cảm giác bất an hiện tại đến từ thực tế khách quan hay từ áp lực phải có câu trả lời ngay lập tức?"
        ],
        "actions": [
          "Cho phép mình tạm hoãn một quyết định chưa cấp bách sang ngày mai sau khi đã ngủ đủ giấc.",
          "Ghi lại những tín hiệu thực tế bạn quan sát được mỗi ngày thay vì đoán trước kết cục."
        ]
      },
      "general": {
        "reflection": [
          "Lá bài Nữ Tư Tế mời bạn bước vào một khoảng tĩnh lặng dịu dàng, nơi bạn không cần phải giải thích mình với bất kỳ ai.",
          "Giữa nhịp sống nhiều thông tin, dành thời gian ngồi yên lắng nghe cơ thể và cảm xúc là món quà thiết thực cho sự sáng suốt."
        ],
        "questions": [
          "Điều gì bên trong bạn đang khẽ lên tiếng mà guồng bận rộn mấy ngày qua khiến bạn chưa kịp nghe?",
          "Hôm nay bạn có thể bớt đi một cuộc trò chuyện xã giao không cần thiết nào để giữ năng lượng cho mình?"
        ],
        "actions": [
          "Ngồi yên 10 phút bên tách trà ấm hoặc nước lọc, chỉ quan sát hơi thở và để suy nghĩ tự lắng xuống.",
          "Viết xuống một cảm nhận chân thật nhất trong ngày mà không cố phân tích đúng sai."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Có thể đang có những thông tin chưa lộ diện hết hoặc tâm trí bạn đang cần một khoảng lặng riêng tư để lắng nghe lại mình.",
        "Bối cảnh lúc này nghiêng về sự quan sát thầm lặng hơn là hành động ồn ào hay thúc ép câu trả lời ngay."
      ],
      "perspective": [
        "Bạn có thể cân nhắc lùi lại một nhịp khỏi tiếng ồn ý kiến xung quanh để kiểm tra cảm nhận điềm tĩnh nhất của chính mình.",
        "Chưa vội kết luận khi dữ kiện chưa đủ chính là một biểu hiện của sự chín chắn và tự chủ."
      ],
      "nextStep": [
        "Hãy dành cho mình một khoảng yên tĩnh không bị làm phiền và tìm hiểu kỹ thêm thông tin còn khuất trước khi quyết định.",
        "Tạm dừng phản ứng vội; ghi chú lại những điểm còn băn khoăn để quan sát thêm một cách bình thản."
      ]
    },
    "affirmations": [
      "Mình cho phép bản thân dừng lại quan sát và chưa cần kết luận khi thông tin chưa rõ ràng.",
      "Trong sự tĩnh lặng, mình có thể lắng nghe nhu cầu thật của bản thân một cách điềm đạm."
    ],
    "prohibitedClaims": [
      "khẳng định bí mật ngoại tình hay lừa dối như sự thật",
      "tuyên bố trực giác thay thế chẩn đoán chuyên môn"
    ]
  },
  {
    "id": "major-03-empress",
    "number": 3,
    "nameVi": "Hoàng Hậu",
    "nameEn": "The Empress",
    "symbolicLine": "Sự nuôi dưỡng • Chăm sóc thân tâm • Nhịp nảy mầm tự nhiên",
    "semanticThemes": [
      "rest",
      "patience",
      "connection",
      "acceptance"
    ],
    "fallbackMotif": "wheat-crown",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d2/RWS_Tarot_03_Empress.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_03_Empress.jpg",
      "fallbackSymbol": "✿",
      "altVi": "Lá bài III - Hoàng Hậu (The Empress): Biểu tượng của sự nuôi dưỡng ấm áp, chăm sóc cơ thể và sự phát triển tuần tự như tự nhiên"
    },
    "core": {
      "light": [
        "Chăm sóc nhu cầu thể chất và cảm xúc một cách ấm áp",
        "Kiên nhẫn để ý tưởng và công việc chín dần theo mùa",
        "Kết nối dịu dàng với đời sống thực tại"
      ],
      "shadow": [
        "Chăm lo cho người khác quá mức mà bỏ quên chính mình",
        "Tự trách khi kết quả chưa nở rộ ngay lập tức",
        "Trì trệ vì thiếu ranh giới rõ ràng"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Biểu tượng Hoàng Hậu gợi nhắc về sự ấm áp hai chiều: một mối quan hệ bền vững cần nuôi dưỡng cả bạn lẫn người đồng hành, chứ không chỉ một phía vắt sức chăm lo.",
          "Sự quan tâm giản dị qua những điều đời thường đôi khi nói lên nhiều hơn những lời hứa lớn lao."
        ],
        "questions": [
          "Trong kết nối này, bạn có đang dành cho bản thân sự dịu dàng tương đương với phần bạn trao đi cho người khác không?",
          "Điều giản dị nào làm bạn cảm thấy được trân trọng và an tâm khi ở cạnh người thương quý?"
        ],
        "actions": [
          "Bày tỏ một nhu cầu được quan tâm hoặc sẻ chia rất cụ thể, nhẹ nhàng thay vì âm thầm chịu đựng một mình.",
          "Dành một buổi tối chăm sóc lại chính mình chu đáo trước khi lo toan tiếp cho chuyện của người khác."
        ]
      },
      "career": {
        "reflection": [
          "Trong công việc, lá bài này ví dự án của bạn như một khu vườn: có giai đoạn gieo hạt, tưới nước âm thầm trước khi đến mùa thu hoạch.",
          "Làm việc hiệu quả lâu dài đòi hỏi bạn phải nuôi dưỡng cả sức bền thể chất và không gian sáng tạo, không thể chỉ vắt kiệt năng lượng."
        ],
        "questions": [
          "Dự án hay công việc hiện tại đang ở giai đoạn cần kiên nhẫn chăm bón thêm điều kiện gì?",
          "Nhịp làm việc mấy tuần qua có đang làm cạn kiệt nguồn năng lượng nền tảng của bạn không?"
        ],
        "actions": [
          "Sắp xếp lại góc làm việc cho thoáng đãng, thêm ánh sáng dễ chịu hoặc một cốc nước ngay tầm tay.",
          "Chia mục tiêu công việc lớn thành từng chặng nuôi dưỡng nhỏ theo tuần thay vì ép chín trong một ngày."
        ]
      },
      "study": {
        "reflection": [
          "Ở việc học, Hoàng Hậu nhắc rằng trí nhớ và sự sáng tạo hoạt động tốt nhất khi cơ thể được ngủ nghỉ, ăn uống tử tế.",
          "Kiến thức cần thời gian thẩm thấu tự nhiên; đối xử dịu dàng với tiến độ tiếp thu của mình sẽ giúp bạn đi bền hơn."
        ],
        "questions": [
          "Giấc ngủ và bữa ăn gần đây của bạn có đang đủ để nâng đỡ khối lượng bài vở hiện tại không?",
          "Cách học nào mang lại cho bạn cảm giác hứng thú tự nhiên thay vì chỉ toàn áp lực?"
        ],
        "actions": [
          "Nghỉ giải lao 10 phút sau mỗi phiên học để vươn vai, uống nước và nhìn ra khoảng không xanh mát.",
          "Ghi nhận phần bài bạn đã hoàn thành hôm nay trước khi gấp sách đi ngủ đúng giờ."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, lá bài này gợi lên hơi ấm của sự sẻ chia đời thường nhưng cũng nhắc bạn đừng tự gánh hết vai trò chăm sóc mọi người đến mức quên mình.",
          "Một tổ ấm dễ thở là nơi mỗi người đều được phép nói lên lúc mình mệt và cần được đỡ đần."
        ],
        "questions": [
          "Việc nhà hay trách nhiệm chăm lo nào bạn có thể san sẻ bớt cùng người thân thay vì ôm trọn một mình?",
          "Khoảnh khắc sum họp giản dị nào gần đây mang lại cho bạn cảm giác ấm lòng?"
        ],
        "actions": [
          "Nhờ người thân phụ giúp một việc cụ thể trong nhà bằng lời lẽ nhẹ nhàng, rõ ràng.",
          "Cùng gia đình hoặc tự nấu cho mình một bữa ăn ấm nóng, ăn chậm rãi không vướng công việc."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Hoàng Hậu hướng tới cảm giác đủ đầy bền vững: chăm chút cho những nhu cầu thiết thực nuôi dưỡng sức khỏe và cuộc sống dài hạn.",
          "Thay vì chạy theo mua sắm giải tỏa căng thẳng tức thời, sự vun vén đều đặn từng chút sẽ tạo nên nền tảng an tâm."
        ],
        "questions": [
          "Khoản chi nào gần đây thực sự nuôi dưỡng chất lượng sống lâu dài của bạn, và khoản nào chỉ để khỏa lấp mệt mỏi chốc lát?",
          "Làm thế nào để việc tiết kiệm cảm thấy như sự chăm sóc tương lai thay vì sự khắc nghiệt quá mức?"
        ],
        "actions": [
          "Trích riêng một khoản nhỏ vừa sức cho nhu cầu chăm sóc sức khỏe và thực phẩm lành mạnh tuần này.",
          "Kiểm tra lại một thói quen mua sắm theo cảm xúc và thay bằng một hoạt động thư giãn không tốn kém."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Với giá trị bản thân, lá bài này mời bạn trở về đối xử tử tế với chính cơ thể và cảm xúc của mình ngay trong hiện tại.",
          "Bạn xứng đáng được nghỉ ngơi, ăn một bữa ngon và hít thở bình yên ngay cả khi danh sách việc làm chưa gạch hết."
        ],
        "questions": [
          "Nếu xem bản thân như một người thương cần được chăm sóc hôm nay, bạn sẽ làm điều gì dịu dàng cho mình?",
          "Giọng nói nội tâm của bạn lúc mệt mỏi đang nâng đỡ hay đang chì chiết chính bạn?"
        ],
        "actions": [
          "Thực hiện một việc chăm sóc cơ thể giản dị hôm nay: tắm nước ấm, đi ngủ sớm hơn 30 phút hoặc ăn bữa cơm tử tế.",
          "Đặt tay lên vai mình và tự nhắc: 'Hôm nay mình đã cố gắng vừa sức rồi, giờ là lúc được nghỉ.'"
        ]
      },
      "uncertainty": {
        "reflection": [
          "Khi tương lai chưa rõ, Hoàng Hậu nhắc rằng hạt giống dưới đất cũng cần những ngày nằm yên trong bóng tối ẩm ấm trước khi nảy mầm.",
          "Quay về chăm chút những nhịp sinh hoạt cụ thể hàng ngày sẽ giúp bạn giữ được gốc rễ vững vàng giữa lúc chờ đợi."
        ],
        "questions": [
          "Những điều bình dị nào trong đời sống hàng ngày vẫn đang nâng đỡ bạn đều đặn lúc này?",
          "Bạn có đang nôn nóng bới đất xem hạt giống mỗi ngày thay vì kiên nhẫn chờ đủ thời gian không?"
        ],
        "actions": [
          "Giữ đều đặn một thói quen sinh hoạt cơ bản hôm nay như giờ ăn, giờ ngủ hoặc chăm sóc một chậu cây nhỏ.",
          "Dành 10 phút ra ngoài hít khí trời hoặc chạm vào thiên nhiên để tâm trí bớt xoay vòng."
        ]
      },
      "general": {
        "reflection": [
          "Biểu tượng Hoàng Hậu mang đến lời nhắc ấm áp về sự nuôi dưỡng: hãy chăm lại nền tảng sức lực và cảm xúc trước khi đòi hỏi bản thân chạy nhanh hơn.",
          "Mọi sự trưởng thành bền vững đều có nhịp mùa vụ tự nhiên của nó."
        ],
        "questions": [
          "Điều gì đang nuôi dưỡng năng lượng cho bạn gần đây, và điều gì đang âm thầm làm bạn hao hụt?",
          "Một niềm vui đời thường nhỏ bé nào bạn có thể dành tặng bản thân ngay tối nay?"
        ],
        "actions": [
          "Chuẩn bị một cốc nước ấm hoặc bữa ăn nhẹ lành mạnh và thưởng thức trọn vẹn trong vài phút yên ả.",
          "Ghi ra ba điều giản dị quanh mình khiến bạn cảm thấy dễ chịu trong ngày hôm nay."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Nhu cầu được nghỉ ngơi, nuôi dưỡng lại sức lực hoặc chăm chút một dự định dài hơi đang hiện diện rõ quanh bạn.",
        "Có thể bạn đã dành nhiều tâm sức lo cho bên ngoài và nay cơ thể đang nhắc bạn quay về bồi đắp cho chính mình."
      ],
      "perspective": [
        "Hãy thử nhìn vấn đề như một quá trình trồng cây cần đủ nắng và thời gian thay vì đòi hỏi kết quả tức thì.",
        "Sự dịu dàng và chăm sóc nền tảng sức khỏe lúc này không phải là xa xỉ, mà là điều kiện thiết thực để đi tiếp."
      ],
      "nextStep": [
        "Hãy bắt đầu từ một hành động chăm sóc cơ thể và không gian sống rất cụ thể ngay hôm nay.",
        "Nuôi dưỡng từng bước nhỏ đều đặn và cho phép tiến trình phát triển theo nhịp tự nhiên vừa sức."
      ]
    },
    "affirmations": [
      "Mình được phép chăm sóc cơ thể và cảm xúc của mình chu đáo trước khi gánh thêm việc mới.",
      "Mình kiên nhẫn đồng hành cùng nhịp lớn lên tự nhiên của bản thân qua từng ngày."
    ],
    "prohibitedClaims": [
      "dự đoán mang thai hay sinh sản",
      "tuyên bố chữa khỏi bệnh lý thể chất hoặc tâm lý"
    ]
  },
  {
    "id": "major-04-emperor",
    "number": 4,
    "nameVi": "Hoàng Đế",
    "nameEn": "The Emperor",
    "symbolicLine": "Cấu trúc vững chãi • Ranh giới rõ ràng • Kỷ luật tự thân êm ái",
    "semanticThemes": [
      "boundaries",
      "responsibility",
      "direction",
      "clarity"
    ],
    "fallbackMotif": "stone-throne",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c3/RWS_Tarot_04_Emperor.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_04_Emperor.jpg",
      "fallbackSymbol": "🏛",
      "altVi": "Lá bài IV - Hoàng Đế (The Emperor): Biểu tượng của cấu trúc rõ ràng, ranh giới lành mạnh và sự vững chãi tự chủ"
    },
    "core": {
      "light": [
        "Thiết lập trật tự và lịch trình thực tế giúp giảm hỗn loạn",
        "Giữ ranh giới cá nhân vững vàng, tôn trọng",
        "Chịu trách nhiệm điềm tĩnh cho phần việc của mình"
      ],
      "shadow": [
        "Cứng nhắc muốn kiểm soát cả những điều ngoài tầm tay",
        "Khắt khe quá mức với bản thân khi mọi việc lệch kế hoạch",
        "Ngại bộc lộ sự mệt mỏi tự nhiên"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Trong kết nối, lá bài Hoàng Đế nhắc về giá trị của sự rõ ràng, đáng tin cậy và những ranh giới lành mạnh để cả hai cùng thấy an tâm.",
          "Đôi khi bạn cần phân biệt giữa sự vững vàng bảo vệ nguyên tắc cá nhân với thói quen dựng tường phòng thủ quá cứng nhắc."
        ],
        "questions": [
          "Ranh giới quan trọng nào trong mối quan hệ này cần được bạn diễn đạt rõ ràng và bình tĩnh hơn?",
          "Bạn có đang cố kiểm soát phản ứng của người kia thay vì chỉ giữ vững phần nguyên tắc ứng xử của riêng mình không?"
        ],
        "actions": [
          "Nói rõ điều bạn có thể và không thể đáp ứng trong lúc này bằng giọng điệu tôn trọng, không trách móc.",
          "Giữ đúng một lời hứa nhỏ với người đối diện để củng cố sự tin cậy thực tế."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, biểu tượng này đề cao việc sắp xếp lại quy trình, thứ tự ưu tiên và phạm vi trách nhiệm rõ ràng để tránh quá tải.",
          "Khi mọi thứ rối bời, một khung kế hoạch đơn giản chia theo từng bước cụ thể sẽ giúp tâm trí bạn lấy lại điểm tựa nhanh chóng."
        ],
        "questions": [
          "Đâu là ba đầu việc cốt lõi thuộc đúng trách nhiệm chính của bạn trong tuần này?",
          "Quy trình hay khung giờ làm việc nào cần được lập lại trật tự để bạn bớt bị cuốn theo việc phát sinh?"
        ],
        "actions": [
          "Viết danh sách tối đa 3 việc ưu tiên theo thứ tự quan trọng cho ngày mai và gạch bỏ những mục râu ria.",
          "Làm rõ phạm vi bàn giao hoặc thời hạn cụ thể khi nhận một nhiệm vụ mới trong công việc."
        ]
      },
      "study": {
        "reflection": [
          "Với chuyện học hành, Hoàng Đế là lời nhắc về sức mạnh của một thời gian biểu đều đặn, vừa sức hơn là chờ cảm hứng bất chợt.",
          "Một khung ôn tập gọn gàng, chia mục rõ ràng sẽ làm vơi đi đáng kể nỗi lo mơ hồ trước kỳ thi."
        ],
        "questions": [
          "Lịch học hiện tại của bạn đã đủ cụ thể và thực tế để duy trì đều đặn chưa, hay đang quá dày trên giấy?",
          "Khung giờ cố định nào trong ngày bạn có thể giữ kỷ luật nhẹ nhàng cho việc ôn bài?"
        ],
        "actions": [
          "Chia đề cương ôn tập thành từng phần nhỏ gắn với các buổi cụ thể trong 3 ngày tới.",
          "Bắt đầu ngồi vào bàn đúng giờ đã định dù chỉ cam kết học tập trung trong 20 phút đầu tiên."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, lá bài này gợi lên câu chuyện về trách nhiệm và ranh giới giữa sự lo toan chu đáo với áp lực kiểm soát lẫn nhau.",
          "Bạn có thể giữ thái độ điềm tĩnh, chín chắn khi trao đổi việc nhà mà không cần gồng mình gánh vác thay phần tự lập của mọi người."
        ],
        "questions": [
          "Bạn có đang tự đặt lên vai mình vai trò phải luôn mạnh mẽ, không được phép than mệt trước gia đình không?",
          "Nguyên tắc sinh hoạt chung nào nếu được thống nhất rõ sẽ giúp cả nhà bớt va chạm vụn vặt?"
        ],
        "actions": [
          "Thống nhất rõ ràng một nguyên tắc sinh hoạt hoặc phân công thực tế trong gia đình bằng thái độ ôn hòa.",
          "Cho phép mình buông bớt việc kiểm soát những chi tiết nhỏ không ảnh hưởng lớn trong nhà."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Hoàng Đế là biểu tượng rất thiết thực của ngân sách có cấu trúc, kế hoạch rõ ràng và sự tự chủ trước cám dỗ chi tiêu.",
          "Một khung phân bổ đơn giản, minh bạch giúp bạn cảm thấy làm chủ nguồn lực thay vì lo âu mơ hồ cuối tháng."
        ],
        "questions": [
          "Nguyên tắc tài chính cá nhân nào đang giúp bạn giữ được sự ổn định trong giai đoạn này?",
          "Khoản chi nào cần đặt hạn mức cụ thể để bảo vệ quỹ dự phòng cơ bản của bạn?"
        ],
        "actions": [
          "Thiết lập một hạn mức chi tiêu tuần rõ ràng và dễ theo dõi cho các khoản sinh hoạt linh hoạt.",
          "Sắp xếp gọn lại các hóa đơn hoặc ghi chú tài chính vào một nơi duy nhất dễ kiểm tra."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Về giá trị bản thân, Hoàng Đế nhắc về lòng tự trọng vững chãi: biết tôn trọng thời gian, lời hứa và giới hạn năng lượng của chính mình.",
          "Kỷ luật tử tế với bản thân không phải là tự ép xác, mà là giữ lời hứa nhỏ với chính mình mỗi ngày."
        ],
        "questions": [
          "Lời hứa nhỏ nào với bản thân gần đây bạn thường hay xếp sau nhu cầu của người khác?",
          "Bạn có đang quá nghiêm khắc đến mức quên ghi nhận sự bền bỉ mà mình đã duy trì suốt thời gian qua?"
        ],
        "actions": [
          "Chọn một cam kết thật nhỏ với chính mình hôm nay và giữ trọn lời hứa đó.",
          "Nới lỏng một tiêu chuẩn quá khắt khe đang khiến bạn tự căng thẳng không cần thiết."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Khi ngoại cảnh nhiều biến động, Hoàng Đế gợi ý xây dựng lại những 'cột trụ nhỏ' ổn định trong sinh hoạt hàng ngày làm điểm tựa.",
          "Bạn không kiểm soát được gió bên ngoài, nhưng vẫn có thể dựng lại trật tự cho góc phòng, lịch trình và nguyên tắc ưu tiên của mình."
        ],
        "questions": [
          "Đâu là phần nền tảng ổn định nhất trong đời sống hiện tại mà bạn có thể dựa vào?",
          "Ở điểm nào bạn cần phân biệt rõ giữa việc lập kế hoạch chu đáo và việc cố kiểm soát điều bất khả kháng?"
        ],
        "actions": [
          "Viết ra một lịch trình khung thật đơn giản cho ngày mai gồm giờ thức dậy, ba việc chính và giờ nghỉ tối.",
          "Gạch bỏ khỏi danh sách lo âu một yếu tố khách quan hoàn toàn nằm ngoài quyền quyết định của bạn."
        ]
      },
      "general": {
        "reflection": [
          "Lá bài Hoàng Đế mang tới cảm giác vững chãi của cấu trúc và ranh giới rõ ràng, giúp thu gọn lại những ngổn ngang trong ngày.",
          "Sự trật tự vừa phải bên ngoài thường nâng đỡ sự bình ổn bên trong một cách rất tự nhiên."
        ],
        "questions": [
          "Khía cạnh nào trong ngày hôm nay đang cần thêm một chút cấu trúc gọn gàng hơn?",
          "Ranh giới nào bạn cần giữ vững tuần này để bảo vệ thời gian và sức lực của mình?"
        ],
        "actions": [
          "Sắp xếp lại danh sách việc cần làm theo hai nhóm rõ ràng: 'Cần làm hôm nay' và 'Có thể để sau'.",
          "Tập nói lời từ chối lịch sự với một yêu cầu phát sinh vượt quá quỹ thời gian hợp lý của bạn."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Yếu tố cấu trúc, trách nhiệm hoặc nhu cầu thiết lập lại trật tự và ranh giới đang ảnh hưởng rõ tới tâm trí bạn.",
        "Có thể bạn đang tự gồng gánh trách nhiệm khá chặt và cần xem lại đâu là cấu trúc hỗ trợ, đâu là áp lực quá cứng nhắc."
      ],
      "perspective": [
        "Bạn có thể cân nhắc đưa câu chuyện rối rắm hiện tại về những tiêu chí, ranh giới và bước đi có cấu trúc cụ thể.",
        "Sự vững tâm đến từ việc quản lý tốt phần nằm trong tầm kiểm soát và buông bớt nhu cầu kiểm soát ngoại cảnh."
      ],
      "nextStep": [
        "Hãy tạo một khung kế hoạch ngắn gọn, rõ thứ tự ưu tiên và giữ vững ranh giới thời gian của bạn trong hôm nay.",
        "Chọn một nguyên tắc thực tế để neo giữ nhịp sinh hoạt ổn định trong vài ngày tới."
      ]
    },
    "affirmations": [
      "Mình có thể giữ ranh giới rõ ràng bằng thái độ điềm tĩnh và tôn trọng.",
      "Một cấu trúc nhỏ vừa sức giúp mình vững tâm hơn giữa những ngày bận rộn."
    ],
    "prohibitedClaims": [
      "áp đặt quyền lực lên người khác",
      "đảm bảo kết quả kiện tụng hay pháp lý"
    ]
  },
  {
    "id": "major-05-hierophant",
    "number": 5,
    "nameVi": "Người Dẫn Đường",
    "nameEn": "The Hierophant",
    "symbolicLine": "Giá trị cốt lõi • Học hỏi có nền tảng • Lời khuyên đáng tin cậy",
    "semanticThemes": [
      "clarity",
      "connection",
      "responsibility",
      "patience"
    ],
    "fallbackMotif": "twin-keys",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8d/RWS_Tarot_05_Hierophant.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_05_Hierophant.jpg",
      "fallbackSymbol": "🗝",
      "altVi": "Lá bài V - Người Dẫn Đường (The Hierophant): Biểu tượng của nền tảng kiến thức, giá trị cốt lõi và sự tham vấn có chọn lọc"
    },
    "core": {
      "light": [
        "Quay về những nguyên tắc nền tảng đáng tin cậy",
        "Học hỏi từ người có chuyên môn hoặc kinh nghiệm đi trước",
        "Hiểu rõ hệ giá trị đạo đức và ưu tiên sống của mình"
      ],
      "shadow": [
        "Sống rập khuôn theo kỳ vọng xã hội mà quên hoàn cảnh riêng",
        "Ngại đặt câu hỏi trước những lối mòn cũ",
        "Áp lực phải giống hệt chuẩn mực của số đông"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Trong mối quan hệ, lá bài này gợi mở việc nhìn lại những giá trị nền tảng mà cả hai cùng coi trọng, chẳng hạn sự tôn trọng, trung thực và cách đồng hành lâu dài.",
          "Đồng thời, bạn cũng có thể tự hỏi liệu mình đang lắng nghe nhu cầu thực tế của hai người hay đang bị áp lực bởi những khuôn mẫu bên ngoài."
        ],
        "questions": [
          "Hai giá trị cốt lõi nào bạn mong muốn luôn được gìn giữ trong mối quan hệ này?",
          "Áp lực nào hiện tại thực chất đến từ tiêu chuẩn của người ngoài hơn là mong muốn thật của chính bạn?"
        ],
        "actions": [
          "Viết ra ba giá trị quan trọng nhất với bạn trong một kết nối bền vững để tự làm rõ lòng mình.",
          "Trò chuyện nhẹ nhàng với người đồng hành về kỳ vọng thực tế của mỗi bên thay vì mặc định cả hai nghĩ giống nhau."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, Người Dẫn Đường nhấn mạnh giá trị của kiến thức nền tảng vững chắc và việc tham khảo góc nhìn từ người hướng dẫn có kinh nghiệm thực tế.",
          "Bạn cũng có thể cân nhắc xem quy trình truyền thống nào vẫn đang hữu ích và lối mòn nào có thể linh hoạt điều chỉnh cho phù hợp hơn."
        ],
        "questions": [
          "Ai là người có chuyên môn thực chất mà bạn có thể hỏi xin góc nhìn thực tế về khúc mắc nghề nghiệp này?",
          "Kỹ năng nền tảng nào nếu được củng cố thêm sẽ giúp bạn tự tin hơn trong công việc dài hạn?"
        ],
        "actions": [
          "Chuẩn bị 2-3 câu hỏi trọng tâm để trao đổi với đồng nghiệp giàu kinh nghiệm hoặc người hướng dẫn đáng tin cậy.",
          "Ôn lại quy chuẩn hoặc tài liệu hướng dẫn cốt lõi liên quan tới phần việc đang khiến bạn lúng túng."
        ]
      },
      "study": {
        "reflection": [
          "Đây là lá bài rất gần gũi với việc học có phương pháp: nắm chắc nguyên lý gốc rễ trước khi đi vào các mẹo vặt bề nổi.",
          "Học cùng bạn bè nghiêm túc hoặc chủ động hỏi thầy cô, người đi trước sẽ giúp bạn tiết kiệm rất nhiều thời gian tự mò mẫm trong lo lắng."
        ],
        "questions": [
          "Nguyên lý nền tảng nào của môn học này bạn cần nắm chắc hơn thay vì chỉ giải đề theo thói quen?",
          "Bạn có thể tham khảo kinh nghiệm ôn tập từ thầy cô hoặc người học trước ở điểm cụ thể nào?"
        ],
        "actions": [
          "Hệ thống hóa lại dàn ý kiến thức gốc của một chương học lên một mặt giấy gọn gàng.",
          "Gửi câu hỏi hoặc trao đổi cùng bạn học, giảng viên về phần kiến thức bạn chưa hiểu thấu đáo."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, lá bài này phản chiếu những truyền thống, nếp nhà và kỳ vọng giữa các thế hệ vốn được hình thành từ mong muốn an toàn.",
          "Bạn có thể trân trọng thiện chí phía sau lời dặn dò của gia đình, đồng thời bình tĩnh giải thích bối cảnh sống mới của thế hệ mình."
        ],
        "questions": [
          "Giá trị tốt đẹp nào từ gia đình bạn vẫn muốn giữ gìn, và khuôn mẫu cũ nào cần được thích nghi mềm dẻo hơn?",
          "Nỗi lo thực sự ẩn đằng sau những lời khuyên quen thuộc của người lớn trong nhà là gì?"
        ],
        "actions": [
          "Ghi nhận thiện chí quan tâm của người thân trước khi trình bày góc nhìn riêng của bạn một cách điềm đạm.",
          "Tách biệt trong tâm trí giữa lòng biết ơn gia đình và quyền tự chịu trách nhiệm cho lộ trình riêng của bạn."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Người Dẫn Đường ủng hộ những nguyên tắc quản lý cơ bản, minh bạch và việc tham vấn thông tin chính thống thay vì tin đồn truyền miệng.",
          "Những thói quen nền tảng như ghi chép rõ ràng, chuẩn bị quỹ dự phòng luôn đáng tin cậy hơn các lời hứa lợi nhuận vội vàng."
        ],
        "questions": [
          "Thông tin tài chính bạn đang nghe tới có nguồn gốc minh bạch, chính thống hay chỉ là lời rỉ tai thiếu kiểm chứng?",
          "Nguyên tắc an toàn cơ bản nào bạn muốn tuân thủ trước mọi quyết định liên quan tới nguồn lực?"
        ],
        "actions": [
          "Đối chiếu mọi thông tin liên quan đến tài chính hay thủ tục với nguồn hướng dẫn chính thống hoặc chuyên gia có chứng chỉ.",
          "Duy trì đều đặn thói quen phân tách khoản chi thiết yếu trước khi tính tới các khoản chi khác."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Khi nhìn về bản thân, lá bài này mời bạn phân biệt giữa chuẩn mực thành công mượn từ xã hội và thước đo ý nghĩa thật sự của riêng bạn.",
          "Không đi theo đúng lịch trình chung của số đông không làm giảm đi phẩm giá hay sự tử tế trong con người bạn."
        ],
        "questions": [
          "Tiêu chuẩn 'phải đạt được ở tuổi này' mà bạn đang mang nặng thực sự là của bạn hay của áp lực xung quanh?",
          "Đâu là nguyên tắc sống tử tế của riêng bạn mà bạn luôn cảm thấy tự hào khi giữ vững?"
        ],
        "actions": [
          "Viết ra định nghĩa của riêng bạn về một cuộc sống vừa vặn, có ý nghĩa ở giai đoạn hiện tại.",
          "Nhận diện một thước đo so sánh xã hội không phù hợp với hoàn cảnh riêng của bạn và cho phép mình đặt nó xuống."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Giữa lúc phân vân, việc quay về tham chiếu hệ giá trị cốt lõi và tham vấn người có chuyên môn thực tế sẽ giúp bạn bớt phải tự đoán mò một mình.",
          "Bạn không nhất thiết phải tự nghĩ ra mọi câu trả lời trong cô độc; tìm đến nguồn tri thức đáng tin cậy là bước đi khôn ngoan."
        ],
        "questions": [
          "Lựa chọn nào phù hợp nhất với các nguyên tắc sống lâu dài mà bạn coi trọng?",
          "Nguồn thông tin chính thống hoặc người có chuyên môn nào có thể giúp bạn làm sáng tỏ phần dữ kiện còn thiếu?"
        ],
        "actions": [
          "Liệt kê 3 giá trị bạn không muốn thỏa hiệp và dùng chúng để soi lại tình huống đang phân vân.",
          "Tìm đọc tài liệu chuẩn xác hoặc đặt lịch trao đổi với người có chuyên môn phù hợp nếu vấn đề mang tính kỹ thuật."
        ]
      },
      "general": {
        "reflection": [
          "Lá bài Người Dẫn Đường gợi nhắc sự bình tâm khi đứng trên nền tảng các giá trị chân chính và sự học hỏi có chọn lọc.",
          "Giữa muôn vàn xu hướng thay đổi nhanh, biết điều gì thật sự cốt lõi với mình giúp bạn không bị cuốn trôi."
        ],
        "questions": [
          "Bài học thực tế đáng quý nào bạn đã đúc kết được từ những người thầy hoặc trải nghiệm đi trước?",
          "Hôm nay hành động nhỏ nào thể hiện đúng giá trị sống mà bạn trân trọng?"
        ],
        "actions": [
          "Dành 15 phút đọc một trang kiến thức nền tảng hữu ích hoặc ghi lại một nguyên tắc sống tâm đắc của bạn.",
          "Chia sẻ một kinh nghiệm nhỏ hữu ích hoặc hỏi xin góc nhìn từ một người bạn tin cậy."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Những chuẩn mực quen thuộc, kỳ vọng từ môi trường xung quanh hoặc nhu cầu tìm điểm tựa tri thức đang tác động tới bạn.",
        "Bạn có thể đang đứng giữa mong muốn giữ sự ổn định truyền thống và nhu cầu tìm lối đi phù hợp với hoàn cảnh riêng."
      ],
      "perspective": [
        "Hãy cân nhắc đối chiếu câu chuyện với hệ giá trị cốt lõi của riêng bạn và tham khảo thêm nguồn thông tin có chuyên môn đáng tin.",
        "Trân trọng kinh nghiệm đi trước nhưng vẫn giữ sự tỉnh táo chọn lọc điều thực sự hợp với đời sống hiện tại của bạn."
      ],
      "nextStep": [
        "Hãy chuẩn bị câu hỏi cụ thể để tham khảo một nguồn tri thức chuẩn xác hoặc người hướng dẫn đáng tin cậy.",
        "Quay lại củng cố phần kiến thức và nguyên tắc nền tảng nhất trước khi mở rộng sang bước phức tạp hơn."
      ]
    },
    "affirmations": [
      "Mình có thể học hỏi từ những kinh nghiệm quý giá mà vẫn giữ quyền lựa chọn phù hợp với hoàn cảnh riêng.",
      "Sự rõ ràng về giá trị cốt lõi giúp mình bước đi vững vàng và bình thản hơn."
    ],
    "prohibitedClaims": [
      "áp đặt giáo điều tôn giáo",
      "thay thế tư vấn chuyên gia pháp lý, y tế hoặc tài chính"
    ]
  },
  {
    "id": "major-06-lovers",
    "number": 6,
    "nameVi": "Sự Đồng Điệu",
    "nameEn": "The Lovers",
    "symbolicLine": "Sự lựa chọn chân thật • Đồng điệu giá trị • Trung thực với lòng mình",
    "semanticThemes": [
      "connection",
      "clarity",
      "self-trust",
      "responsibility"
    ],
    "fallbackMotif": "harmony-arch",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/d/db/RWS_Tarot_06_Lovers.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_06_Lovers.jpg",
      "fallbackSymbol": "♡",
      "altVi": "Lá bài VI - Sự Đồng Điệu (The Lovers): Biểu tượng của sự kết nối chân thành và lựa chọn đồng nhất với giá trị cá nhân"
    },
    "core": {
      "light": [
        "Giao tiếp chân thành và tôn trọng sự khác biệt",
        "Đưa ra lựa chọn đồng điệu với giá trị bên trong",
        "Sự hài hòa giữa lý trí và cảm xúc"
      ],
      "shadow": [
        "Phân vân kéo dài vì muốn giữ tất cả các phương án cùng lúc",
        "Chiều theo ý người khác đến mức đánh mất tiếng nói riêng",
        "Né tránh cuộc đối thoại trung thực cần thiết"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Không phải lời tiên tri về duyên số định sẵn, lá bài Sự Đồng Điệu nhắc rằng chất lượng kết nối được xây từ những lựa chọn lắng nghe và tôn trọng nhau mỗi ngày.",
          "Có thể mối quan hệ đang mời cả hai bước vào một cuộc trò chuyện cởi mở hơn về nhu cầu và hướng đi chung."
        ],
        "questions": [
          "Điều gì giúp bạn cảm thấy cả hai đang thực sự đứng cùng một phía khi đối diện thử thách?",
          "Bạn có đang giấu bớt suy nghĩ thật chỉ để giữ vẻ êm ấm bề ngoài tạm thời không?"
        ],
        "actions": [
          "Chia sẻ một lời trân trọng chân thành về điều người kia đã làm hoặc mở lời bình tĩnh về một mong muốn chung.",
          "Lắng nghe trọn vẹn góc nhìn của người đối diện mà không ngắt lời để chuẩn bị lý lẽ phản biện."
        ]
      },
      "career": {
        "reflection": [
          "Trong công việc, lá bài này thường xuất hiện khi bạn cần cân nhắc mức độ đồng điệu giữa công việc đang làm với giá trị và mục tiêu dài hạn của mình.",
          "Khi đứng trước hai hướng đi nghề nghiệp, việc làm rõ điều gì bạn thực sự trân trọng sẽ hữu ích hơn chỉ đếm lợi ích ngắn hạn."
        ],
        "questions": [
          "Hướng công việc nào cho phép bạn sống gần hơn với những nguyên tắc và thế mạnh chân thật của mình?",
          "Môi trường hợp tác hiện tại có đang mang lại sự tôn trọng tương hỗ không?"
        ],
        "actions": [
          "Viết bảng so sánh hai phương án công việc dựa trên sự phù hợp với sức khỏe, kỹ năng và giá trị sống của bạn.",
          "Trao đổi rõ kỳ vọng hợp tác ngay từ đầu với đồng nghiệp để tạo sự phối hợp ăn ý."
        ]
      },
      "study": {
        "reflection": [
          "Ở việc học, Sự Đồng Điệu gợi ý kết nối môn học với mối quan tâm thực sự của bạn để khơi lại động lực nội tại thay vì chỉ học đối phó.",
          "Nếu bạn đang phân vân chọn chuyên ngành hay khóa học, hãy nhìn cả sự hứng thú lâu dài lẫn điều kiện thực tế."
        ],
        "questions": [
          "Khía cạnh nào của lĩnh vực đang học chạm tới sự tò mò chân thật nhất của bạn?",
          "Bạn có thể học nhóm hoặc trao đổi cùng người bạn đồng hành nào để việc ôn tập đỡ đơn độc hơn?"
        ],
        "actions": [
          "Ghi lại một lý do cá nhân thật sự ý nghĩa khiến bạn chọn theo đuổi mục tiêu học tập này.",
          "Chọn một khung giờ học tập trung trọn vẹn, không vừa học vừa phân tâm sang việc khác."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, lá bài này hướng về sự thấu cảm giữa những cá nhân khác biệt cùng chung sống dưới một mái nhà.",
          "Sự hòa thuận lành mạnh không đòi hỏi mọi người phải nghĩ giống hệt nhau, mà bắt đầu từ việc tôn trọng lựa chọn trưởng thành của mỗi người."
        ],
        "questions": [
          "Làm sao để bạn giữ được tình cảm ấm áp với gia đình mà vẫn trung thực với lựa chọn sống của chính mình?",
          "Điểm chung nào giữa bạn và người thân có thể trở thành cầu nối cho cuộc trò chuyện sắp tới?"
        ],
        "actions": [
          "Bày tỏ sự trân trọng với tình cảm gia đình đồng thời nói rõ nhu cầu riêng một cách nhẹ nhàng.",
          "Dành một khoảng thời gian chất lượng, trọn vẹn sự chú ý khi trò chuyện cùng người thân."
        ]
      },
      "finance": {
        "reflection": [
          "Ở khía cạnh tài chính, Sự Đồng Điệu mời bạn xem cách chi tiêu và sử dụng nguồn lực hiện tại có đang phản ánh đúng những điều bạn thực sự coi trọng không.",
          "Mỗi lựa chọn phân bổ ngân sách đều ngầm ưu tiên một điều gì đó và tạm gác một điều khác lại."
        ],
        "questions": [
          "Các khoản chi lớn gần đây có thật sự phục vụ những điều mang lại giá trị bền vững cho cuộc sống của bạn không?",
          "Nếu có tài chính chung trong gia đình hay hợp tác, hai bên đã trao đổi minh bạch về nguyên tắc chi tiêu chưa?"
        ],
        "actions": [
          "Xem lại 3 khoản chi gần nhất và đánh dấu khoản nào thực sự xứng đáng, khoản nào có thể tinh giản.",
          "Trao đổi thẳng thắn, tôn trọng về kế hoạch ngân sách chung nếu bạn đang chia sẻ chi phí cùng người khác."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Với giá trị bản thân, lá bài này là biểu tượng của sự hòa giải bên trong: đón nhận cả điểm mạnh lẫn những phần còn đang hoàn thiện ở chính mình.",
          "Khi lời nói và lựa chọn của bạn thống nhất với lòng tự trọng bên trong, bạn sẽ bớt cảm thấy giằng xé hơn rất nhiều."
        ],
        "questions": [
          "Ở tình huống nào gần đây bạn đã tự hào vì dám sống thật với nguyên tắc tử tế của mình?",
          "Phần nào trong con người mình mà bạn đang dần học cách chấp nhận dịu dàng hơn?"
        ],
        "actions": [
          "Viết một lời ghi nhận chân thành dành cho sự nỗ lực dung hòa nhiều trách nhiệm của chính bạn thời gian qua.",
          "Từ bỏ một lời đồng ý lấy lòng nho nhỏ hôm nay để giữ sự chân thật với cảm nhận của mình."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Đứng trước ngã ba đường phân vân, Sự Đồng Điệu nhắc rằng cảm giác lưỡng lự xảy ra vì cả hai lựa chọn đều chạm tới những nhu cầu có lý của bạn.",
          "Thay vì tìm lựa chọn hoàn hảo tuyệt đối, hãy nhìn xem lựa chọn nào bạn sẵn lòng gắn bó và chịu trách nhiệm bằng cả sự chân thành."
        ],
        "questions": [
          "Khi hình dung mình chọn từng phương án, phương án nào mang lại cảm giác ngay thẳng và bình tâm hơn về lâu dài?",
          "Bạn đang sợ chọn sai hay đang ngại phải tạm khép lại các phương án còn lại?"
        ],
        "actions": [
          "Viết ra giấy điều cốt lõi nhất bạn muốn ưu tiên ở giai đoạn này để làm tiêu chí soi chiếu các lựa chọn.",
          "Trò chuyện cùng một người biết lắng nghe khách quan để nghe lại lập luận của chính mình rõ hơn."
        ]
      },
      "general": {
        "reflection": [
          "Lá bài Sự Đồng Điệu gợi nhắc về sự gắn kết chân thật — với chính lòng mình và với những người bạn trân quý quanh đây.",
          "Một ngày bình tâm thường đến từ những lựa chọn nhỏ ăn khớp với điều bạn thực sự coi trọng."
        ],
        "questions": [
          "Lựa chọn nhỏ nào hôm nay giúp bạn cảm thấy sống đúng với con người thật của mình hơn?",
          "Kết nối ấm áp nào trong cuộc sống bạn muốn gửi một lời hỏi thăm chân thành hôm nay?"
        ],
        "actions": [
          "Gửi một lời cảm ơn hoặc hỏi thăm ngắn gọn, chân thật tới một người bạn quý mến.",
          "Kiểm tra xem lịch trình hôm nay đã dành chút chỗ nào cho điều bạn thật sự trân trọng chưa."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Một câu hỏi về sự lựa chọn, sự đồng điệu giá trị hoặc chất lượng kết nối đang chiếm vị trí quan trọng trong tâm trí bạn.",
        "Bạn có thể đang đứng giữa hai hướng nghiêng của lý trí và cảm xúc cần được lắng nghe công bằng."
      ],
      "perspective": [
        "Hãy nhìn tình huống qua lăng kính đồng điệu giá trị lâu dài thay vì chỉ tìm cách làm vừa lòng tức thời.",
        "Sự trung thực dịu dàng với chính mình và với người liên quan sẽ mở ra hướng đi sáng tỏ hơn."
      ],
      "nextStep": [
        "Hãy mở một cuộc đối thoại chân thành hoặc ghi rõ tiêu chí giá trị cốt lõi trước khi đưa ra lựa chọn.",
        "Chọn bước đi khiến bạn vẫn cảm thấy tự trọng và ngay thẳng với lòng mình."
      ]
    },
    "affirmations": [
      "Mình chọn những kết nối và hướng đi đồng điệu với sự tự trọng và giá trị chân thật của mình.",
      "Mình có thể lắng nghe cả lý trí lẫn cảm xúc để đưa ra lựa chọn có cân nhắc."
    ],
    "prohibitedClaims": [
      "khẳng định người kia chắc chắn quay lại hay rời bỏ",
      "tiên đoán hôn nhân định mệnh"
    ]
  },
  {
    "id": "major-07-chariot",
    "number": 7,
    "nameVi": "Cỗ Xe Ý Chí",
    "nameEn": "The Chariot",
    "symbolicLine": "Định hướng rõ ràng • Giữ vững tay lái • Điều phối hai luồng cảm xúc",
    "semanticThemes": [
      "direction",
      "courage",
      "self-trust",
      "boundaries"
    ],
    "fallbackMotif": "star-chariot",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9b/RWS_Tarot_07_Chariot.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_07_Chariot.jpg",
      "fallbackSymbol": "✵",
      "altVi": "Lá bài VII - Cỗ Xe Ý Chí (The Chariot): Biểu tượng của định hướng tập trung và sự điềm tĩnh điều phối cảm xúc trái chiều"
    },
    "core": {
      "light": [
        "Xác định mục tiêu rõ và tiến từng chặng có chủ đích",
        "Điều phối khéo léo các cảm xúc trái chiều để không chệch hướng",
        "Giữ sự tự chủ trước áp lực xung quanh"
      ],
      "shadow": [
        "Lao đi quá nhanh quên kiểm tra hướng rẽ và sức bền",
        "Cố ép mọi việc theo ý muốn bằng sự căng cứng",
        "Mất phương hướng khi hai mong muốn kéo ngược chiều nhau"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Trong mối quan hệ, Cỗ Xe Ý Chí đặt câu hỏi về việc hai người có đang nhìn về cùng một hướng đi thực tế hay đang kéo cỗ xe về hai ngả khác nhau.",
          "Giữ vững lòng tự chủ cảm xúc khi bất đồng giúp cuộc trao đổi không trượt sang tổn thương không đáng có."
        ],
        "questions": [
          "Bạn và người đồng hành đã từng trao đổi thẳng thắn về nhịp đi và mong muốn sắp tới của mỗi người chưa?",
          "Trong lúc cảm xúc dâng cao, điều gì giúp bạn giữ vững tay lái lời nói của mình?"
        ],
        "actions": [
          "Tạm dừng vài nhịp thở để hạ nhiệt nếu thấy cuộc nói chuyện bắt đầu căng thẳng quá đà.",
          "Làm rõ một mục tiêu chung gần gũi mà cả hai có thể cùng phối hợp thực hiện trong thời gian tới."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, lá bài này mang năng lượng của sự tập trung tiến bước: khi mục tiêu ngắn hạn đã rõ, việc chia chặng hành động dứt khoát giúp bạn thoát khỏi sự trì trệ.",
          "Tuy nhiên, người cầm lái giỏi không chỉ biết tăng tốc mà còn biết giữ nhịp ổn định để không kiệt sức giữa đường."
        ],
        "questions": [
          "Đâu là đích đến cụ thể trong 2-4 tuần tới mà bạn muốn dồn sức hoàn thành gọn gàng?",
          "Hai ưu tiên trái ngược nào trong công việc đang kéo sự chú ý của bạn về hai hướng?"
        ],
        "actions": [
          "Xác định một cột mốc công việc rõ ràng trong tuần này và chia thành các bước nhỏ theo ngày.",
          "Loại bỏ một yếu tố gây xao nhãng lớn nhất trong khung giờ làm việc tập trung của bạn."
        ]
      },
      "study": {
        "reflection": [
          "Với học tập và thi cử, Cỗ Xe Ý Chí là lời cổ vũ thực tế về sự bền bỉ bám sát lộ trình ôn luyện từng chặng.",
          "Ngay cả khi vừa lo lắng vừa muốn tiến lên, bạn vẫn có thể đặt cả hai cảm xúc ấy lên xe và đi tiếp bằng kỷ luật vừa sức."
        ],
        "questions": [
          "Chặng ôn tập ngắn tiếp theo bạn muốn cán đích trong 3 ngày tới là phần nào?",
          "Thói quen trì hoãn nào thường làm bạn chệch bánh vào đầu mỗi buổi học?"
        ],
        "actions": [
          "Chuẩn bị sẵn sách vở mở đúng trang cần học trên bàn từ tối hôm trước để hôm sau bắt đầu dễ dàng hơn.",
          "Hoàn thành một chặng bài tập ngắn có bấm giờ vừa phải rồi đứng dậy thư giãn."
        ]
      },
      "family": {
        "reflection": [
          "Trong bối cảnh gia đình, lá bài này nói về hành trình trưởng thành tự lập: vừa giữ kết nối ấm áp với gốc rễ, vừa tự cầm lái lộ trình sống của riêng mình.",
          "Dung hòa giữa trách nhiệm gia đình và khoảng trời riêng đòi hỏi sự định hướng rõ ràng và kiên nhẫn."
        ],
        "questions": [
          "Ở đâu bạn cần chủ động cầm lái lựa chọn cá nhân một cách điềm đạm thay vì đợi mọi người đồng thuận tuyệt đối?",
          "Làm sao để giữ nhịp phân bổ thời gian hài hòa giữa việc nhà và mục tiêu riêng?"
        ],
        "actions": [
          "Chủ động sắp xếp lịch trình cá nhân rõ ràng và thông báo sớm với gia đình để tránh bị động.",
          "Giữ giọng điệu bình tĩnh, nhất quán khi chia sẻ kế hoạch riêng với người thân."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Cỗ Xe Ý Chí nhấn mạnh vai trò của mục tiêu cụ thể và việc giữ kỷ luật trước những cám dỗ làm chệch kế hoạch giữa chừng.",
          "Khi biết rõ khoản tích lũy phục vụ cho mục tiêu thiết thực nào, việc chi tiêu có chừng mực trở nên nhẹ nhàng hơn nhiều."
        ],
        "questions": [
          "Mục tiêu tài chính thực tế gần nhất bạn đang hướng tới trong vài tháng tới là gì?",
          "Thói quen chi tiêu ngẫu hứng nào hay làm chệch hướng kế hoạch của bạn nhất?"
        ],
        "actions": [
          "Đặt tên rõ ràng cho khoản dự phòng hoặc tiết kiệm nhỏ của bạn gắn với một nhu cầu thiết thực.",
          "Kiểm tra lại tiến độ chi tiêu giữa tháng để kịp điều chỉnh nhịp nhẹ nhàng thay vì đợi tới cuối tháng."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Với giá trị bản thân, lá bài này gợi nhớ khả năng tự dẫn dắt mình vượt qua những ngày tâm trạng nắng mưa thất thường.",
          "Can đảm không phải là không bao giờ bối rối, mà là vẫn nhẹ nhàng giữ tay lái đi tiếp từng quãng ngắn."
        ],
        "questions": [
          "Chặng đường khó nào trước đây bạn đã kiên trì tự cầm lái vượt qua dù lúc đầu rất lo?",
          "Bạn có đang đo giá trị của mình chỉ bằng tốc độ nhanh chậm so với xe của người bên cạnh không?"
        ],
        "actions": [
          "Ghi nhận một nỗ lực kiên trì bạn đã giữ được trong tuần này dù tâm trạng không phải lúc nào cũng hứng khởi.",
          "Điều chỉnh tốc độ kỳ vọng hôm nay về mức bền bỉ, vừa sức thay vì ép mình chạy nước rút."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Khi còn lưỡng lự giữa hai lực kéo cảm xúc trái chiều, Cỗ Xe Ý Chí khuyên bạn chọn lấy một hướng thử nghiệm ngắn hạn thay vì đứng yên chịu giằng xé mãi.",
          "Chỉ khi bánh xe bắt đầu lăn nhẹ, bạn mới có thêm góc nhìn thực tế để tinh chỉnh hướng lái."
        ],
        "questions": [
          "Hai mong muốn trái ngược nào trong lòng bạn đang cần được ngồi lại thương lượng với nhau?",
          "Một đích đến ngắn hạn trong 7 ngày tới giúp bạn gom lại sự tập trung là gì?"
        ],
        "actions": [
          "Chọn một mục tiêu ngắn trong tuần này để thử bước đi thực tế thay vì đứng phân tích vô tận tại chỗ.",
          "Viết rõ hai luồng suy nghĩ trái chiều ra giấy để nhìn chúng tách bạch hơn."
        ]
      },
      "general": {
        "reflection": [
          "Biểu tượng Cỗ Xe Ý Chí mang lại nguồn động lực tỉnh táo: gom lại năng lượng phân tán và hướng về điều thực sự quan trọng trước mắt.",
          "Sự tiến bộ bền vững đến từ tay lái điềm tĩnh, biết lúc nào tiến bước và lúc nào giảm nhịp qua khúc cua."
        ],
        "questions": [
          "Đâu là hướng ưu tiên rõ nhất bạn muốn giữ cho tuần lễ này?",
          "Bạn cần buông bớt việc phụ nào để cỗ xe tinh thần hôm nay nhẹ gánh hơn?"
        ],
        "actions": [
          "Chọn một việc cụ thể giúp bạn tiến gần hơn một chút tới mục tiêu tuần và hoàn thành trong hôm nay.",
          "Kiểm tra lại mức năng lượng cơ thể để điều chỉnh nhịp làm việc chiều tối cho vừa vặn."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Bạn đang chịu tác động của mong muốn tiến về phía trước hoặc đang phải điều phối hai luồng suy nghĩ kéo về hai hướng.",
        "Nhu cầu xác lập phương hướng rõ ràng và tự cầm lái hoàn cảnh đang nổi lên mạnh mẽ."
      ],
      "perspective": [
        "Bạn có thể cân nhắc gom những cảm xúc mâu thuẫn về cùng một mục tiêu ngắn hạn thực tế thay vì để chúng triệt tiêu nhau.",
        "Giữ nhịp đi chủ động nhưng vừa sức sẽ bền hơn nhiều so với tăng tốc bằng sự căng thẳng."
      ],
      "nextStep": [
        "Hãy chọn một cột mốc ngắn rõ ràng và tập trung hoàn thành bước đầu tiên mà không nhìn ngang ngó dọc.",
        "Nắm lại quyền chủ động trong phần việc thuộc tầm tay bạn bằng một hành động dứt khoát, vừa sức."
      ]
    },
    "affirmations": [
      "Mình có thể giữ tay lái điềm tĩnh và tiến từng chặng theo nhịp độ phù hợp với bản thân.",
      "Dù có nhiều cảm xúc đan xen, mình vẫn có quyền chủ động chọn hướng đi hôm nay."
    ],
    "prohibitedClaims": [
      "đảm bảo chiến thắng tuyệt đối trong tranh chấp",
      "khuyến khích lao lực bất chấp sức khỏe"
    ]
  },
  {
    "id": "major-08-strength",
    "number": 8,
    "nameVi": "Sức Mạnh Nội Tâm",
    "nameEn": "Strength",
    "symbolicLine": "Bản lĩnh dịu dàng • Kiên nhẫn tự thân • Làm dịu phản ứng gay gắt",
    "semanticThemes": [
      "courage",
      "patience",
      "acceptance",
      "self-trust"
    ],
    "fallbackMotif": "gentle-lion",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f5/RWS_Tarot_08_Strength.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_08_Strength.jpg",
      "fallbackSymbol": "♌",
      "altVi": "Lá bài VIII - Sức Mạnh Nội Tâm (Strength): Biểu tượng của lòng can đảm điềm đạm và sự bao dung trước những cảm xúc mạnh"
    },
    "core": {
      "light": [
        "Sự vững vàng không cần lớn tiếng hay gồng ép",
        "Lắng nghe và làm dịu nỗi sợ, sự nóng giận bằng lòng trắc ẩn",
        "Bền bỉ đi qua giai đoạn thử thách"
      ],
      "shadow": [
        "Tự ép mình phải luôn kiên cường không được yếu lòng",
        "Đè nén cảm xúc khó chịu thay vì thừa nhận nó nhẹ nhàng",
        "Mệt nhoài vì cố chịu đựng quá giới hạn"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Hình ảnh người phụ nữ nhẹ nhàng đặt tay lên chú sư tử nhắc rằng trong kết nối, sự mềm mỏng vững vàng luôn có sức thuyết phục sâu hơn lời nói gay gắt.",
          "Khi có va chạm, dừng lại làm dịu cơn tự ái hoặc lo sợ bên trong mình trước sẽ giúp cuộc trò chuyện bớt sắc cạnh."
        ],
        "questions": [
          "Phản ứng nóng nảy hay phòng thủ gần đây trong mối quan hệ đang che giấu nỗi sợ tổn thương nào?",
          "Làm thế nào để bạn diễn đạt lập trường vững vàng mà vẫn giữ được giọng điệu ấm áp, tôn trọng?"
        ],
        "actions": [
          "Chờ cơn cảm xúc mạnh lắng xuống vài mươi phút trước khi hồi âm một tin nhắn hay câu nói nhạy cảm.",
          "Thay một câu trách móc bằng việc nói thật cảm giác mong manh hoặc điều bạn đang cần được thấu hiểu."
        ]
      },
      "career": {
        "reflection": [
          "Trong công việc, Sức Mạnh Nội Tâm là bản lĩnh điềm tĩnh giữa áp lực: không hoảng loạn trước việc khó và cũng không tự mắng nhiếc mình khi gặp trở ngại.",
          "Sự kiên trì êm ái từng ngày hiệu quả hơn nhiều so với việc vắt kiệt sức trong cơn căng thẳng."
        ],
        "questions": [
          "Tình huống công việc nào đang thử thách sự kiên nhẫn điềm tĩnh của bạn lúc này?",
          "Bạn có đang nhầm lẫn giữa sự bền bỉ lành mạnh với việc âm thầm chịu đựng khối lượng việc quá sức không?"
        ],
        "actions": [
          "Hít thở sâu ba nhịp chậm trước khi mở email khó hoặc bước vào cuộc trao đổi căng thẳng.",
          "Chia công việc khó nhất hôm nay thành phần mở đầu thật nhỏ để vượt qua tâm lý ngại ngần."
        ]
      },
      "study": {
        "reflection": [
          "Với chuyện học tập, lá bài này động viên bạn giữ lòng kiên nhẫn dịu dàng với tốc độ tiến bộ của mình trước những môn học khó nhằn.",
          "Càng tự quát mắng khi chưa hiểu bài, tâm trí càng co cụm lại; sự khích lệ bình tĩnh mới giúp đầu óc mở ra."
        ],
        "questions": [
          "Khi gặp một dạng bài khó, bạn thường tự động viên mình tiếp tục tìm hiểu hay lập tức kết luận mình kém cỏi?",
          "Làm sao để bạn giữ nhịp bền bỉ ôn tập mà không tự tạo áp lực nghẹt thở?"
        ],
        "actions": [
          "Khi gặp câu khó chưa giải được sau 15 phút, tạm đánh dấu lại, chuyển sang câu vừa sức rồi quay lại sau với đầu óc thoáng hơn.",
          "Tự ghi nhận sự kiên trì ngồi vào bàn học hôm nay bất kể số trang hoàn thành nhiều hay ít."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, Sức Mạnh Nội Tâm giúp bạn giữ được sự ấm áp điềm đạm ngay cả khi người thân có những phản ứng lo âu hay nóng nảy quen thuộc.",
          "Bạn không cần thắng một cuộc tranh cãi trong nhà để chứng minh mình trưởng thành; giữ được tâm bình thản đã là bản lĩnh lớn."
        ],
        "questions": [
          "Điều gì giúp bạn không bị cuốn theo cơn nóng giận hay sốt ruột của người xung quanh?",
          "Khi nào bạn cần cho phép mình nói thật với người nhà rằng hôm nay bạn đang mệt và cần nghỉ?"
        ],
        "actions": [
          "Hạ thấp âm lượng giọng nói và chậm nhịp trả lời lại khi không khí trò chuyện trong nhà có dấu hiệu căng lên.",
          "Cho phép mình bước ra ngoài hít thở vài phút nếu cảm thấy cuộc nói chuyện đang vượt ngưỡng bình tĩnh."
        ]
      },
      "finance": {
        "reflection": [
          "Ở khía cạnh tài chính, lá bài này thể hiện bản lĩnh tự chủ nhẹ nhàng: không để nỗi lo thiếu hụt hay cơn bốc đồng mua sắm điều khiển hành vi của bạn.",
          "Kiên nhẫn tích lũy từng khoản nhỏ đòi hỏi sức bền thầm lặng đáng trân trọng."
        ],
        "questions": [
          "Cảm xúc căng thẳng nào thường kích hoạt thói quen chi tiêu giải khuây của bạn?",
          "Bước điều chỉnh nhỏ nào giúp bạn cảm thấy bình tâm hơn khi nhìn vào kế hoạch tài chính?"
        ],
        "actions": [
          "Khi muốn mua gấp một món đồ để xoa dịu tâm trạng, hãy thử uống nước ấm hoặc đi dạo 10 phút trước.",
          "Ghi nhận nỗ lực tự chủ chi tiêu hợp lý mà bạn đã làm được trong tuần qua."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Về giá trị bản thân, đây là lá bài của lòng tự trắc ẩn sâu sắc: sức mạnh thật sự nằm ở khả năng ôm lấy cả những phần vụng về, lo âu của mình mà không xua đuổi chúng.",
          "Bạn không cần phải sắt đá vô cảm mới là người mạnh mẽ."
        ],
        "questions": [
          "Phần cảm xúc yếu mềm nào trong bạn đang cần được lắng nghe tử tế thay vì bị ép phải giấu đi?",
          "Trong suốt những tháng ngày khó khăn vừa qua, sức bền thầm lặng nào đã giúp bạn vẫn đứng vững tới hôm nay?"
        ],
        "actions": [
          "Viết một câu tử tế gửi cho chính mình đúng như cách bạn vẫn an ủi người bạn thân nhất lúc họ mỏi mệt.",
          "Thả lỏng cơ hàm, hạ hai vai xuống và cho phép mình không cần gồng cứng trong vài phút tới."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Trước những điều chưa chắc chắn, Sức Mạnh Nội Tâm nhắc rằng bạn có đủ độ dẻo dai bên trong để đi qua cảm giác chênh vênh từng ngày một.",
          "Làm bạn với chút hồi hộp tự nhiên sẽ nhẹ nhàng hơn nhiều so với việc cố chiến đấu bắt nỗi lo phải biến mất ngay lập tức."
        ],
        "questions": [
          "Nếu xem nỗi lo hiện tại chỉ như một vị khách ghé ngang cần được trấn an nhẹ nhàng, bạn sẽ nói gì với nó?",
          "Điều gì từng giúp bạn giữ được sự bình tĩnh qua những lần chuyển giao trước đây?"
        ],
        "actions": [
          "Thực hành nhịp thở ra dài hơn nhịp hít vào trong một phút để làm dịu phản ứng căng thẳng của cơ thể.",
          "Chọn một việc nhỏ quen thuộc làm điểm tựa bình ổn cho buổi tối hôm nay."
        ]
      },
      "general": {
        "reflection": [
          "Biểu tượng Sức Mạnh Nội Tâm nhắc rằng sự điềm đạm, tử tế và kiên nhẫn chính là nguồn nội lực bền bỉ nhất.",
          "Hôm nay bạn không cần phải gồng lên chiến thắng mọi thứ; dịu dàng bước tiếp đã là rất đáng quý."
        ],
        "questions": [
          "Ở đâu trong ngày hôm nay bạn có thể thay sự tự hối thúc gay gắt bằng sự kiên nhẫn dịu dàng hơn?",
          "Cảm xúc mạnh nào đang cần bạn gọi tên bình thản thay vì đè nén?"
        ],
        "actions": [
          "Dành 5 phút thư giãn cơ mặt, vai gáy và thở chậm trước khi chuyển sang phần việc tiếp theo.",
          "Chọn cách phản hồi mềm mỏng nhưng rõ ràng trước một tình huống gây sốt ruột trong ngày."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Bạn đang vận dụng nhiều sự kiên nhẫn nội tâm để đi qua áp lực, hoặc đang hơi mỏi vì cố gồng mình mạnh mẽ quá lâu.",
        "Một cảm xúc mạnh như lo âu hay sốt ruột đang cần được vỗ về điềm tĩnh thay vì kìm nén."
      ],
      "perspective": [
        "Hãy cân nhắc tiếp cận vấn đề bằng sự kiên trì mềm mỏng và lòng tự trắc ẩn thay vì tự ép bản thân quá gắt.",
        "Bản lĩnh thật sự lúc này nằm ở sự bình tĩnh giữ nhịp, không nằm ở việc phản ứng quyết liệt tức thời."
      ],
      "nextStep": [
        "Hãy làm dịu nhịp độ cơ thể trước, rồi giải quyết từng phần việc nhỏ bằng thái độ kiên nhẫn, không tự trách.",
        "Mở lời hoặc hành động bằng sự điềm đạm ấm áp thay vì gồng căng phòng thủ."
      ]
    },
    "affirmations": [
      "Mình có thể đi qua giai đoạn này bằng sự kiên nhẫn dịu dàng thay vì tự ép mình khắc nghiệt.",
      "Sự bình tĩnh và tử tế với chính mình cũng là một sức mạnh vững vàng."
    ],
    "prohibitedClaims": [
      "yêu cầu chịu đựng bạo hành hay nguy hiểm",
      "tuyên bố sức mạnh tinh thần thay thế điều trị y khoa"
    ]
  },
  {
    "id": "major-09-hermit",
    "number": 9,
    "nameVi": "Người Ẩn Sĩ",
    "nameEn": "The Hermit",
    "symbolicLine": "Khoảng lùi tĩnh tại • Ngọn đèn vừa đủ cho bước kế tiếp • Chiêm nghiệm riêng",
    "semanticThemes": [
      "rest",
      "clarity",
      "self-trust",
      "patience"
    ],
    "fallbackMotif": "lantern-peak",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4d/RWS_Tarot_09_Hermit.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_09_Hermit.jpg",
      "fallbackSymbol": "✦",
      "altVi": "Lá bài IX - Người Ẩn Sĩ (The Hermit): Biểu tượng của ngọn đèn soi sáng vừa đủ một bước chân trong khoảng lặng riêng tư"
    },
    "core": {
      "light": [
        "Tạm lùi khỏi đám đông để nghe rõ suy nghĩ thật của mình",
        "Chấp nhận ngọn đèn chỉ cần soi rõ bước ngay trước mặt",
        "Trân trọng sự tĩnh tại có chủ đích"
      ],
      "shadow": [
        "Thu mình quá lâu thành cảm giác cô lập đơn độc",
        "Ngại mở lời đón nhận sự sẻ chia lành mạnh từ người thân thiết",
        "Mải suy tư một mình mà quên kết nối thực tại"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Trong các mối quan hệ, Người Ẩn Sĩ nhắc rằng đôi khi một khoảng không gian riêng lành mạnh giúp mỗi người tự lắng lại cảm xúc tốt hơn là bám sát nhau trong mệt mỏi.",
          "Nếu bạn đang cảm thấy cô đơn ngay cả khi có người bên cạnh, có thể bạn đang cần kết nối lại với nhu cầu thật của chính mình trước."
        ],
        "questions": [
          "Bạn đang cần một khoảng tĩnh lặng riêng để nạp lại năng lượng hay đang vô tình khép cửa vì ngại mở lòng?",
          "Làm thế nào để bạn xin một khoảng không gian riêng mà người thương quý vẫn hiểu đó không phải là sự lạnh nhạt?"
        ],
        "actions": [
          "Nói rõ một cách dịu dàng nếu bạn cần một buổi tối yên tĩnh nghỉ ngơi để lấy lại cân bằng cảm xúc.",
          "Viết ra điều bạn thực sự mong tìm thấy ở một sự đồng hành chân thành trước khi tìm kiếm bên ngoài."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, lá bài này gợi ý dành thời gian ngồi lại đánh giá chặng đường nghề nghiệp một cách độc lập, tách khỏi áp lực chạy đua bề nổi.",
          "Ngọn đèn nhỏ trên tay Người Ẩn Sĩ nhắc rằng bạn chỉ cần làm rõ bước công việc tiếp theo chứ chưa cần thấy trọn vẹn 10 năm tới."
        ],
        "questions": [
          "Nếu không tính đến ánh nhìn khen chê bên ngoài, phần nào trong công việc hiện tại thực sự mang lại ý nghĩa cho bạn?",
          "Bạn cần khoảng thời gian làm việc độc lập yên tĩnh nào để giải quyết thấu đáo bài toán chuyên môn đang vướng?"
        ],
        "actions": [
          "Dành 20 phút viết tổng kết ngắn những điều công việc hiện tại đang dạy bạn và những điều không còn phù hợp.",
          "Tắt thông báo trò chuyện nhóm trong một khung giờ ngắn để tập trung suy nghĩ sâu cho phần việc quan trọng."
        ]
      },
      "study": {
        "reflection": [
          "Người Ẩn Sĩ là hình ảnh quen thuộc của việc tự học sâu sắc: chậm rãi nghiền ngẫm từng vấn đề cho tới khi thực sự thấu hiểu.",
          "Đừng lo nếu tốc độ ôn bài của bạn trầm lắng hơn người khác; sự hiểu sâu bền bỉ luôn có giá trị lâu dài."
        ],
        "questions": [
          "Phần kiến thức nào cần bạn tự ngồi lại vẽ sơ đồ suy luận riêng thay vì lướt qua lời giải có sẵn?",
          "Sau khi tự suy ngẫm, điểm nào bạn nên mang ra trao đổi thêm để không bị kẹt một mình quá lâu?"
        ],
        "actions": [
          "Chọn một góc học yên tĩnh, ít đồ vật gây xao nhãng để ôn kỹ một chủ đề trọng tâm.",
          "Viết nhật ký học tập 3 dòng cuối buổi: điều đã hiểu, điều còn vướng và bước xem tiếp ngày mai."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, nhu cầu có góc riêng tư để tĩnh tâm là hoàn toàn chính đáng, không phải sự xa cách vô tâm.",
          "Một khoảng lùi nhẹ giúp bạn nhìn chuyện nhà bằng con mắt điềm tĩnh, thấu suốt hơn."
        ],
        "questions": [
          "Góc nhỏ hay khung giờ nào trong ngày giúp bạn giữ được khoảng thở riêng ấm áp khi sống cùng gia đình?",
          "Lùi lại một bước quan sát giúp bạn nhận ra quy luật cảm xúc quen thuộc nào trong nhà?"
        ],
        "actions": [
          "Tạo cho mình một nghi thức tĩnh lặng 15 phút buổi tối như đọc vài trang sách hoặc viết sổ tay riêng.",
          "Khi vừa đi làm hoặc đi học về mệt, xin phép nghỉ ngơi đôi chút trước khi bàn chuyện quan trọng cùng người nhà."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Người Ẩn Sĩ hướng tới lối sống giản dị, biết đủ và tỉnh táo đứng ngoài những cơn sốt mua sắm hay xu hướng hào nhoáng.",
          "Khi hiểu rõ điều gì thực sự mang lại sự bình yên cho mình, nhu cầu chi tiêu phô trương tự khắc giảm bớt."
        ],
        "questions": [
          "Khoản chi tiêu nào thực chất chỉ để chạy theo hình ảnh bên ngoài chứ không mang lại niềm vui thật cho bạn?",
          "Sự giản dị ở khía cạnh nào đang giúp cuộc sống của bạn nhẹ nhõm hơn?"
        ],
        "actions": [
          "Rà soát và hủy bớt một dịch vụ định kỳ hoặc khoản chi nhỏ mà bạn hầu như không còn dùng tới.",
          "Dành một ngày cuối tuần tận hưởng những niềm vui yên tĩnh ít tốn kém như đọc sách, dạo bộ, nấu ăn tại nhà."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Với giá trị bản thân, lá bài này mời bạn trở về làm người bạn đồng hành tin cậy nhất của chính mình.",
          "Sự từng trải và chiều sâu suy ngẫm mà bạn tích lũy qua những chặng lặng lẽ là vốn quý không ồn ào nào thay thế được."
        ],
        "questions": [
          "Điều sâu sắc nào về bản thân bạn chỉ mới nhận ra nhờ những khoảng trầm lắng gần đây?",
          "Bạn có đang nhầm cảm giác ở một mình yên tĩnh với việc mình bị bỏ lại phía sau không?"
        ],
        "actions": [
          "Dành một buổi hẹn nhỏ tử tế với chính mình: pha một thức uống yêu thích và ngồi viết lại điều bạn trân trọng ở chặng đường đã qua.",
          "Nếu thấy việc thu mình bắt đầu chuyển thành cô đơn nặng nề, hãy chủ động nhắn một lời hỏi thăm tới người bạn tin cậy."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Hình ảnh chiếc đèn lồng của Người Ẩn Sĩ là ẩn dụ đẹp nhất cho lúc chênh vênh: ngọn đèn chỉ chiếu sáng vài bước chân trước mặt, nhưng chừng đó là đủ để bước tiếp an toàn.",
          "Bạn không cần thấy hết chân núi mới được phép đặt bước chân tiếp theo."
        ],
        "questions": [
          "Trong vùng ánh sáng nhỏ ngay trước mắt hôm nay, bước chân rõ ràng nhất bạn có thể thấy là gì?",
          "Tạm rời khỏi những luồng ý kiến trái chiều bên ngoài một lúc giúp lòng bạn lắng lại ở điểm nào?"
        ],
        "actions": [
          "Ghi xuống đúng một việc nhỏ rõ ràng cho sáng mai và cho phép tâm trí nghỉ ngơi khỏi câu hỏi của năm sau.",
          "Tắt bớt các nguồn tin tức gây nhiễu loạn tối nay để giữ cho đầu óc một khoảng sáng yên tĩnh."
        ]
      },
      "general": {
        "reflection": [
          "Người Ẩn Sĩ mời bạn cho phép mình chậm lại một nhịp, lùi khỏi sự hối hả để lắng nghe lại chiếc la bàn điềm đạm bên trong.",
          "Một khoảng tĩnh lặng chất lượng vào hôm nay sẽ giúp những bước đi ngày mai bớt vội vã hơn."
        ],
        "questions": [
          "Hôm nay tâm trí bạn đang cần thêm thông tin mới hay đang cần một khoảng yên ắng để tiêu hóa những gì đã qua?",
          "Ngọn đèn nhỏ nào — một giá trị, một thói quen êm dịu — đang giữ ấm cho bạn lúc này?"
        ],
        "actions": [
          "Dành 15 phút yên tĩnh không âm thanh nền ồn ào để viết tự do vài dòng suy nghĩ trong ngày.",
          "Đi ngủ sớm hơn thường lệ một chút để trả lại sự tĩnh dưỡng cho tâm trí."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Nhu cầu tìm một khoảng lùi yên tĩnh để tự suy xét hoặc cảm giác hơi đơn độc giữa đám đông đang hiện diện rõ.",
        "Đây là giai đoạn tâm trí cần sự lắng đọng sâu hơn là những hoạt động ồn ào bên ngoài."
      ],
      "perspective": [
        "Hãy nhớ hình ảnh chiếc đèn nhỏ: bạn chỉ cần soi rõ bước kế tiếp vừa sức chứ chưa cần nhìn thấu toàn bộ đường xa.",
        "Một khoảng tĩnh lặng chủ động sẽ giúp bạn phân biệt đâu là mong muốn thật của mình, đâu là tiếng ồn bên ngoài."
      ],
      "nextStep": [
        "Hãy dành thời gian tĩnh tâm viết ra suy nghĩ riêng, đồng thời tránh tự cô lập quá lâu nếu cần một lời sẻ chia tin cậy.",
        "Chỉ tập trung làm rõ và thực hiện một bước nhỏ nằm ngay trong vùng sáng trước mắt hôm nay."
      ]
    },
    "affirmations": [
      "Ngọn đèn nhỏ cho bước chân hôm nay đã là đủ để mình đi tiếp bình tâm.",
      "Mình trân trọng những khoảng lặng giúp mình lắng nghe bản thân sâu sắc hơn."
    ],
    "prohibitedClaims": [
      "khuyến khích cô lập cực đoan cắt đứt mọi hỗ trợ xã hội",
      "tiên đoán cô độc suốt đời"
    ]
  },
  {
    "id": "major-10-wheel-of-fortune",
    "number": 10,
    "nameVi": "Vòng Quay Chuyển Dịch",
    "nameEn": "Wheel of Fortune",
    "symbolicLine": "Nhịp điệu thay đổi • Tính mùa vụ của cuộc sống • Giữ tâm điểm bình ổn",
    "semanticThemes": [
      "change",
      "acceptance",
      "patience",
      "release"
    ],
    "fallbackMotif": "turning-wheel",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3c/RWS_Tarot_10_Wheel_of_Fortune.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_10_Wheel_of_Fortune.jpg",
      "fallbackSymbol": "☸",
      "altVi": "Lá bài X - Vòng Quay Chuyển Dịch (Wheel of Fortune): Biểu tượng của những chu kỳ thay đổi tự nhiên và điểm tựa bình tĩnh ở tâm vòng quay"
    },
    "core": {
      "light": [
        "Hiểu rằng không có giai đoạn nặng nề nào đứng yên mãi mãi",
        "Linh hoạt thích nghi trước những thay đổi khách quan",
        "Giữ sự bình tĩnh ở trục tâm khi ngoại cảnh xoay chuyển"
      ],
      "shadow": [
        "Phó mặc hoàn toàn cho may rủi mà bỏ quên phần chủ động của mình",
        "Hoảng hốt cố giữ chặt mọi thứ không được phép đổi thay",
        "Tự trách mình vì những biến động vốn thuộc ngoại cảnh"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Lá bài này nhắc rằng mọi mối quan hệ đều đi qua những mùa khác nhau: có lúc gần gũi rộn ràng, có lúc trầm xuống vì nhịp sống bận rộn.",
          "Nhìn nhận sự thay đổi nhịp điệu một cách bình tĩnh giúp bạn không vội hoảng sợ hay suy diễn quá đà trước một vài ngày lệch pha."
        ],
        "questions": [
          "Sự thay đổi gần đây trong mối quan hệ đến từ hoàn cảnh sống khách quan bên ngoài hay từ cách giao tiếp của hai bên?",
          "Làm sao để bạn giữ được tâm thế vững vàng thay vì để tâm trạng trồi sụt theo từng phản hồi nhanh chậm?"
        ],
        "actions": [
          "Quan sát bối cảnh bận rộn thực tế của cả hai lúc này để điều chỉnh kỳ vọng giao tiếp cho linh hoạt hơn.",
          "Chủ động giữ một thói quen quan tâm nhỏ ổn định dù lịch trình tuần này có thay đổi."
        ]
      },
      "career": {
        "reflection": [
          "Trong công việc, Vòng Quay Chuyển Dịch phản chiếu những thay đổi về tổ chức, thị trường hoặc chu kỳ năng lượng vốn không nằm hoàn toàn trong tay một cá nhân.",
          "Khi vành bánh xe bên ngoài xoay nhanh, việc trau dồi kỹ năng thích nghi và giữ tâm thế bình tĩnh ở trục giữa là điểm tựa thực tế nhất."
        ],
        "questions": [
          "Biến động công việc hiện tại có phần nào là xu thế khách quan mà bạn không nên tự đổ lỗi cho bản thân?",
          "Cơ hội học hỏi nhỏ nào đang mở ra đi kèm với sự thay đổi bối cảnh này?"
        ],
        "actions": [
          "Phân tách rõ trên giấy đâu là biến động khách quan của môi trường và đâu là kỹ năng cá nhân bạn có thể chủ động bồi đắp.",
          "Cập nhật nhẹ nhàng hồ sơ kỹ năng hoặc ghi chú công việc để luôn chủ động trước các nhịp chuyển mới."
        ]
      },
      "study": {
        "reflection": [
          "Ở việc học, phong độ tiếp thu cũng có nhịp lên xuống tự nhiên; một bài kiểm tra hay một buổi học chưa trôi chảy không định đoạt cả hành trình của bạn.",
          "Quan trọng là cách bạn nhẹ nhàng quay lại nhịp ôn tập đều đặn sau những ngày chững lại."
        ],
        "questions": [
          "Bạn có đang đánh đồng một kết quả chưa như ý tạm thời với năng lực lâu dài của mình không?",
          "Điều chỉnh nhỏ nào trong lịch sinh hoạt sẽ giúp bạn bắt lại nhịp học thuận lợi hơn vào ngày mai?"
        ],
        "actions": [
          "Xem lại một lỗi sai gần đây như dữ kiện kỹ thuật để rút kinh nghiệm thay vì dùng nó để tự nản lòng.",
          "Quay lại nhịp ôn tập bằng một phiên học ngắn 20 phút vừa sức ngay hôm nay."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, các giai đoạn sống thay đổi — con cái lớn lên, công việc đổi khác, sức khỏe theo mùa — đều kéo theo sự dịch chuyển vai trò tự nhiên.",
          "Chấp nhận rằng nếp sinh hoạt cần linh hoạt theo từng chặng mới sẽ giúp mọi người bớt căng thẳng hơn."
        ],
        "questions": [
          "Sự thay đổi nào trong hoàn cảnh gia đình gần đây đang đòi hỏi một cách phối hợp mới linh hoạt hơn?",
          "Điều ấm áp cốt lõi nào vẫn giữ nguyên dù lịch sinh hoạt chung đã khác trước?"
        ],
        "actions": [
          "Trò chuyện cởi mở với người thân để điều chỉnh lại một thói quen sinh hoạt cho hợp với giai đoạn mới.",
          "Đón nhận những thay đổi lịch trình nhỏ trong nhà bằng sự mềm dẻo thay vì bực bội."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Vòng Quay Chuyển Dịch nhắc về tính chu kỳ: có tháng chi phí phát sinh nhiều hơn dự kiến và đó chính là lý do sự dự phòng bình tĩnh luôn hữu ích.",
          "Đừng để những biến động ngắn hạn cuốn bạn vào các quyết định vội vàng mang tính may rủi."
        ],
        "questions": [
          "Kế hoạch chi tiêu hiện tại đã có khoảng đệm linh hoạt cho những việc phát sinh thông thường chưa?",
          "Bạn có đang bị tâm lý may rủi tác động tới cách nhìn nhận nguồn lực của mình không?"
        ],
        "actions": [
          "Rà soát lại quỹ dự phòng chi phí sinh hoạt cơ bản và ưu tiên sự an toàn, ổn định thay vì mạo hiểm.",
          "Điều chỉnh linh hoạt ngân sách tuần này nếu vừa có khoản chi thiết yếu phát sinh ngoài dự tính."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Về giá trị bản thân, lá bài này nhắc rằng phẩm giá của bạn nằm ở trục tâm vững chãi, không lên xuống thất thường theo những lời khen chê hay hoàn cảnh thuận nghịch bên ngoài.",
          "Những ngày trầm lắng cũng là một phần tự nhiên của đời sống con người."
        ],
        "questions": [
          "Nếu hôm nay là một ngày năng lượng thấp, bạn có vẫn dành cho mình sự tôn trọng tử tế như những ngày làm được nhiều việc không?",
          "Điểm tựa nội tâm nào giúp bạn giữ được sự bình tâm khi mọi thứ xung quanh đổi nhịp?"
        ],
        "actions": [
          "Nhắc mình rằng cảm xúc nặng nề hôm nay chỉ là một chặng thời tiết đang đi ngang qua chứ không phải mãi mãi.",
          "Giữ một thói quen chăm sóc bản thân cố định làm mỏ neo bình yên giữa tuần bận rộn."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Khi đứng giữa giai đoạn chuyển mùa nhiều bấp bênh, lá bài này mang lại góc nhìn nhẹ nhõm: sự bất định hiện tại cũng là một trạng thái chuyển tiếp tạm thời.",
          "Thay vì đứng ở rìa bánh xe để bị quay chao đảo, hãy lùi về trục tâm của những việc thiết thực hàng ngày."
        ],
        "questions": [
          "Đâu là 'trục tâm' bình ổn nhất trong ngày của bạn khi hoàn cảnh bên ngoài đang đổi thay?",
          "Thay đổi nào bạn có thể chủ động thích nghi mềm dẻo thay vì tốn sức chống lại điều đã xảy ra?"
        ],
        "actions": [
          "Chọn hai thói quen nhỏ cố định mỗi sáng và tối để giữ nhịp sinh học ổn định giữa lúc nhiều việc đổi thay.",
          "Ghi lại một lần trước đây bạn từng thích nghi thành công với sự thay đổi tưởng chừng rất khó."
        ]
      },
      "general": {
        "reflection": [
          "Lá bài Vòng Quay Chuyển Dịch gợi nhắc về dòng chảy tự nhiên của cuộc sống: biết nương theo sự thay đổi ở ngoại cảnh trong khi vẫn giữ vững sự tỉnh táo tự chủ ở bên trong.",
          "Mọi chặng chùng xuống đều mang theo mầm chuyển dịch sang nhịp mới."
        ],
        "questions": [
          "Giai đoạn hiện tại đang dạy bạn điều gì về sự linh hoạt và buông bớt tính cầu toàn cứng nhắc?",
          "Điều gì trong tầm tay bạn hôm nay có thể làm ngay mà không phụ thuộc vào may rủi?"
        ],
        "actions": [
          "Đón nhận một thay đổi nhỏ ngoài dự kiến trong hôm nay bằng một hơi thở chậm và phương án thay thế nhẹ nhàng.",
          "Tập trung năng lượng vào phần hành động chủ động của mình thay vì lo xa về những biến số chưa tới."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Những biến chuyển khách quan của hoàn cảnh hoặc cảm giác mọi thứ đang đổi nhịp nhanh đang tác động đến bạn.",
        "Bạn đang đi qua một khúc chuyển giao tự nhiên, nơi cách làm cũ bắt đầu cần sự thích nghi linh hoạt hơn."
      ],
      "perspective": [
        "Hãy nhớ rằng giai đoạn khó khăn hay chênh vênh hiện tại không phải trạng thái cố định vĩnh viễn.",
        "Tách bạch phần biến động ngoại cảnh khỏi giá trị bản thân sẽ giúp bạn về lại tâm điểm bình tĩnh hơn."
      ],
      "nextStep": [
        "Hãy giữ vững vài thói quen sinh hoạt cốt lõi làm mỏ neo và linh hoạt điều chỉnh kế hoạch nhỏ theo thực tế mới.",
        "Tránh các quyết định dựa trên may rủi; hãy tập trung vào bước chuẩn bị chủ động và an toàn."
      ]
    },
    "affirmations": [
      "Giữa những thay đổi của hoàn cảnh, mình vẫn có thể giữ một điểm tựa bình tĩnh ở bên trong.",
      "Mình linh hoạt thích nghi với nhịp mới mà không đánh mất sự chủ động của bản thân."
    ],
    "prohibitedClaims": [
      "tiên đoán vận may đổi đời hay trúng thưởng",
      "tuyên bố số phận đã an bài không thể làm gì"
    ]
  },
  {
    "id": "major-11-justice",
    "number": 11,
    "nameVi": "Sự Công Minh",
    "nameEn": "Justice",
    "symbolicLine": "Cân nhắc khách quan • Trung thực thực tế • Sự công bằng với cả chính mình",
    "semanticThemes": [
      "clarity",
      "responsibility",
      "boundaries",
      "self-trust"
    ],
    "fallbackMotif": "balance-scales",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e0/RWS_Tarot_11_Justice.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_11_Justice.jpg",
      "fallbackSymbol": "⚖",
      "altVi": "Lá bài XI - Sự Công Minh (Justice): Biểu tượng của cán cân khách quan, trung thực với dữ kiện thực tế và sự công bằng nội tâm"
    },
    "core": {
      "light": [
        "Nhìn nhận tình huống dựa trên dữ kiện thực tế thay vì cảm tính",
        "Đối xử công bằng với cả người khác lẫn chính bản thân",
        "Chịu trách nhiệm rõ ràng cho lựa chọn của mình"
      ],
      "shadow": [
        "Tự phán xét bản thân quá khắt khe như đứng trước quan tòa",
        "Sa đà vào việc phân định thắng thua trong kết nối gần gũi",
        "Thiếu linh hoạt trước hoàn cảnh con người"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Trong kết nối, Sự Công Minh gợi nhắc về cán cân trao - nhận lành mạnh và cách lắng nghe công tâm cả hai phía của câu chuyện.",
          "Khi có bất đồng, nhìn thẳng vào hành động thực tế thay vì dán nhãn tính cách đối phương sẽ giúp cuộc trao đổi tôn trọng hơn."
        ],
        "questions": [
          "Cán cân lắng nghe và chia sẻ trách nhiệm trong mối quan hệ này hiện đang cân bằng ở đâu và lệch ở đâu?",
          "Bạn đang tìm kiếm sự thấu hiểu chung hay đang cố chứng minh mình hoàn toàn đúng?"
        ],
        "actions": [
          "Viết ra góc nhìn của bạn và thử viết thêm góc nhìn có thể có của người kia một cách bình tĩnh, khách quan.",
          "Nêu rõ một thỏa thuận công bằng, cụ thể cho cả hai trong sinh hoạt hoặc giao tiếp sắp tới."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, lá bài này mời bạn đánh giá mọi lựa chọn dựa trên thông tin minh bạch, quyền lợi và trách nhiệm thực tế.",
          "Sự rõ ràng trong thỏa thuận và ghi nhận đúng công sức — bao gồm cả công sức của chính bạn — là nền tảng bền vững."
        ],
        "questions": [
          "Nếu chỉ nhìn vào các dữ kiện thực tế thay vì nỗi lo mơ hồ, ưu và nhược điểm của công việc hiện tại là gì?",
          "Có điều khoản hay phân công trách nhiệm nào cần được ghi nhận rõ ràng bằng văn bản để tránh hiểu nhầm không?"
        ],
        "actions": [
          "Lập bảng đối chiếu ưu điểm - hạn chế thực tế trên giấy cho vấn đề công việc bạn đang cân nhắc.",
          "Kiểm tra và lưu giữ gọn gàng các ghi chú, thỏa thuận công việc quan trọng để đảm bảo sự minh bạch."
        ]
      },
      "study": {
        "reflection": [
          "Với việc học, Sự Công Minh phản ánh quy luật nhân quả rất thực tế: phương pháp đúng và thời gian đầu tư đều đặn sẽ dần mang lại độ vững tương xứng.",
          "Hãy đánh giá năng lực học tập của mình một cách trung thực nhưng công tâm, không phóng đại điểm yếu."
        ],
        "questions": [
          "Phần nào trong cách ôn tập hiện tại đang thực sự hiệu quả, và phần nào chỉ làm tốn thời gian hình thức?",
          "Bạn đã ghi nhận công bằng những phần bài mình làm tốt bên cạnh những câu còn sai chưa?"
        ],
        "actions": [
          "Xem lại bài làm gần nhất để phân loại rõ phần kiến thức đã vững và phần cần bổ sung thêm.",
          "Điều chỉnh phân bổ thời gian ôn tập tỷ lệ thuận với mức độ quan trọng thực tế của từng phần."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, lá bài này gợi ý cách phân chia trách nhiệm hợp lý và giữ cái nhìn khách quan trước những mâu thuẫn cũ.",
          "Đối xử công bằng cũng có nghĩa là không bắt bản thân phải nhận lỗi thay cho những chuyện không thuộc phạm vi của mình."
        ],
        "questions": [
          "Cách phân bổ công việc hoặc kỳ vọng trong nhà hiện có đang công bằng với sức lực thực tế của bạn không?",
          "Dữ kiện thực tế nào cần được nói rõ ràng để tránh hiểu lầm kéo dài giữa các thành viên?"
        ],
        "actions": [
          "Trao đổi bình tĩnh, cụ thể về việc san sẻ phần việc chung dựa trên thời gian thực tế của mỗi người.",
          "Giữ thái độ trung dung, không vội đứng về một phe khi nghe chuyện chưa đủ hai chiều."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Sự Công Minh là lời nhắc về tính minh bạch, cân đối thu chi rõ ràng và đọc kỹ quyền lợi - nghĩa vụ trước mọi giao dịch.",
          "Khi cần giải quyết các thủ tục phức tạp, việc tham khảo quy định chính thức hoặc chuyên gia có thẩm quyền luôn cần thiết."
        ],
        "questions": [
          "Bảng cân đối thu - chi thực tế hiện tại đang phản ánh điều gì một cách trung thực nhất?",
          "Có cam kết tài chính nào bạn cần đọc kỹ lại các điều khoản và nghĩa vụ đi kèm không?"
        ],
        "actions": [
          "Đối chiếu lại số liệu thu chi thực tế trong tháng một cách trung thực, rõ ràng từng khoản.",
          "Nếu có vấn đề liên quan tới quy định hay hợp đồng, hãy ghi danh sách câu hỏi để hỏi người có chuyên môn phù hợp."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Khi soi vào giá trị bản thân, nhiều người thường khắt khe với chính mình gấp nhiều lần so với người ngoài; Sự Công Minh mời bạn trả lại sự công tâm cho chính mình.",
          "Nhìn nhận thiếu sót để sửa đổi khác hoàn toàn với việc tự kết tội bản thân suốt ngày."
        ],
        "questions": [
          "Lời tự phê bình trong đầu bạn lúc này có thực sự công bằng với hoàn cảnh và nguồn lực bạn đã có lúc đó không?",
          "Nếu đánh giá khách quan cả nỗ lực lẫn giới hạn thực tế, bạn xứng đáng được ghi nhận ở điểm nào?"
        ],
        "actions": [
          "Bên cạnh mỗi điều bạn thấy mình chưa làm trọn, hãy viết kèm một bối cảnh thực tế và một nỗ lực bạn đã cố gắng.",
          "Dừng việc tự xét xử lại một chuyện cũ đã khép lại từ lâu bằng góc nhìn khắt khe của hiện tại."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Khi đang phân vân, Sự Công Minh khuyên bạn tạm tách lớp sương cảm xúc ra khỏi các dữ kiện thực tế kiểm chứng được.",
          "Một quyết định chín chắn không đòi hỏi sự hoàn hảo, mà cần sự trung thực về điều bạn coi trọng và hệ quả thực tế đi kèm."
        ],
        "questions": [
          "Đâu là sự thật khách quan đã kiểm chứng và đâu mới chỉ là nỗi sợ suy diễn của bạn?",
          "Tiêu chí khách quan nào quan trọng nhất để bạn cân nhắc tình huống này?"
        ],
        "actions": [
          "Kẻ đôi trang giấy: một bên ghi 'Sự kiện thực tế đã rõ', một bên ghi 'Cảm xúc và lo lắng của mình' để nhìn rành mạch hơn.",
          "Thu thập thêm thông tin khách quan còn thiếu trước khi đưa ra đánh giá cuối cùng."
        ]
      },
      "general": {
        "reflection": [
          "Biểu tượng Sự Công Minh đem lại sự tỉnh táo, rành mạch và lời nhắc sống ngay thẳng, công tâm với cả người khác lẫn bản thân.",
          "Sự rõ ràng về nguyên tắc giúp tâm trí bớt vướng bận rất nhiều."
        ],
        "questions": [
          "Điều gì trong tuần này cần bạn nhìn lại bằng con mắt khách quan, bớt thiên vị cảm xúc nhất thời?",
          "Hôm nay bạn có đang đối xử công bằng với quỹ sức lực của chính mình không?"
        ],
        "actions": [
          "Giải quyết dứt điểm một thủ tục, giấy tờ hoặc lời hồi đáp nhỏ đang tồn đọng để tâm trí gọn gàng.",
          "Thực hành tự trò chuyện với bản thân bằng ngôn từ khách quan, tôn trọng thay vì phán xét nặng lời."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Nhu cầu cân nhắc đúng - sai, đánh giá ưu nhược điểm khách quan hoặc mong muốn sự công bằng đang ảnh hưởng rõ tới bạn.",
        "Có thể bạn đang tự đặt mình dưới áp lực phán xét khá nặng và cần một cái nhìn công tâm, dịu dàng hơn."
      ],
      "perspective": [
        "Hãy cân nhắc tách riêng dữ kiện thực tế khỏi cảm xúc nhất thời để nhìn toàn cảnh công bằng hơn.",
        "Sự công bằng đích thực luôn bao gồm cả lòng công tâm đối với giới hạn sức lực của chính bạn."
      ],
      "nextStep": [
        "Hãy viết ra các dữ kiện khách quan lên giấy và rà soát rõ quyền lợi - trách nhiệm trước khi hành động.",
        "Chọn cách ứng xử minh bạch, tôn trọng sự thật và không tự khắt khe quá mức với bản thân."
      ]
    },
    "affirmations": [
      "Mình có thể nhìn nhận thực tế một cách khách quan mà vẫn giữ lòng công bằng, tử tế với chính mình.",
      "Sự minh bạch và rõ ràng giúp mình đưa ra những lựa chọn chín chắn hơn."
    ],
    "prohibitedClaims": [
      "dự đoán phán quyết tòa án hay kết quả pháp lý",
      "kết tội người khác không có căn cứ"
    ]
  },
  {
    "id": "major-12-hanged-man",
    "number": 12,
    "nameVi": "Góc Nhìn Tạm Dừng",
    "nameEn": "The Hanged Man",
    "symbolicLine": "Tạm dừng chủ động • Đổi góc quan sát • Không thúc ép khi chưa chín muồi",
    "semanticThemes": [
      "patience",
      "acceptance",
      "clarity",
      "release"
    ],
    "fallbackMotif": "still-pendulum",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2b/RWS_Tarot_12_Hanged_Man.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_12_Hanged_Man.jpg",
      "fallbackSymbol": "⏳",
      "altVi": "Lá bài XII - Góc Nhìn Tạm Dừng (The Hanged Man): Biểu tượng của khoảng dừng chủ động và việc xoay ngược góc nhìn quen thuộc"
    },
    "core": {
      "light": [
        "Chấp nhận một nhịp chững lại để nhìn sự việc từ góc độ mới mẻ",
        "Buông thói quen vùng vẫy vô ích trước việc cần thời gian",
        "Tìm thấy sự thư thái ngay trong lúc chờ đợi"
      ],
      "shadow": [
        "Cảm thấy bất lực như thể mình không có quyền lựa chọn nào",
        "Hy sinh nhu cầu cá nhân quá mức mà không nói ra",
        "Trì hoãn những việc thực tế vốn đã có thể làm ngay"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Lá bài này gợi ý tạm dừng thói quen thúc ép câu trả lời ngay lập tức và thử đặt mình ở một góc nhìn khác để quan sát mối quan hệ.",
          "Đồng thời, hãy để ý xem bạn đang tự nguyện nhường một nhịp chờ đợi lành mạnh hay đang âm thầm chịu thiệt thòi một phía."
        ],
        "questions": [
          "Nếu nhìn cuộc trò chuyện vừa qua từ góc độ nỗi lo của người đối diện, bạn nhận ra thêm điều gì?",
          "Ở điểm nào bạn cần phân biệt giữa sự kiên nhẫn bao dung và việc tự bỏ quên nhu cầu chính đáng của mình?"
        ],
        "actions": [
          "Tạm ngừng thúc giục một phản hồi đang cần thời gian lắng lại và quay về chăm sóc nhịp sống riêng trong ngày.",
          "Viết lại câu chuyện đang vướng mắc từ một góc nhìn trung lập thứ ba để thấy chi tiết trước đó bị khuất."
        ]
      },
      "career": {
        "reflection": [
          "Trong công việc, khi tiến độ tạm chững lại ngoài ý muốn, Góc Nhìn Tạm Dừng mời bạn tận dụng khoảng nghỉ này để rà soát lại cách tiếp cận cũ.",
          "Đôi khi cố đẩy mạnh một cánh cửa đang kẹt không hiệu quả bằng lùi lại nửa bước xem bản lề mở về hướng nào."
        ],
        "questions": [
          "Khoảng chững hiện tại trong công việc đang cho bạn thời gian nhìn ra điểm bất cập nào trong cách làm cũ?",
          "Nếu thử đảo ngược câu hỏi từ 'Làm sao làm nhanh hơn?' sang 'Phần nào thực sự không cần làm?', bạn thấy gì?"
        ],
        "actions": [
          "Xem lại một đầu việc đang tắc nghẽn và thử hỏi có cách tiếp cận đơn giản hơn ngược với thói quen cũ không.",
          "Chấp nhận tiến độ chờ phản hồi khách quan của bên liên quan và chuyển sự chú ý sang việc chủ động khác."
        ]
      },
      "study": {
        "reflection": [
          "Ở việc học, khi đọc đi đọc lại một vấn đề mà vẫn bí, việc tạm gấp sách lại đi dạo một lát thường giúp não bộ tự mở ra hướng hiểu mới.",
          "Đổi cách tiếp cận — từ đọc chữ sang vẽ sơ đồ hoặc xem ví dụ thực tế — có thể tháo gỡ nút thắt bất ngờ."
        ],
        "questions": [
          "Phần bài đang làm bạn kẹt có thể được nhìn qua một ví dụ thực tế hoặc hình vẽ trực quan hơn không?",
          "Bạn có đang ngồi nhìn trang sách trong trạng thái quá mệt thay vì cho não nghỉ 15 phút để làm mới góc nhìn?"
        ],
        "actions": [
          "Thử đổi phương pháp học cho phần đang khó hiểu: vẽ sơ đồ nhánh hoặc giải thích ngược từ ví dụ cụ thể.",
          "Tạm rời bàn học 10 phút để thư giãn mắt rồi quay lại nhìn bài toán với tâm thế mới."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, lá bài này mời bạn thử xoay góc nhìn để thấy bối cảnh sống hình thành nên thói quen của người thân, mà vẫn không đánh mất ranh giới riêng.",
          "Tạm ngưng phản ứng theo kịch bản tranh luận cũ đã là một bước thay đổi đáng kể."
        ],
        "questions": [
          "Trải nghiệm sống nào trong quá khứ của người thân khiến họ hay lo lắng theo cách đó?",
          "Bạn có đang gánh hộ một việc vì ngại từ chối rồi sau đó thấy ấm ức trong lòng không?"
        ],
        "actions": [
          "Chọn không lặp lại kiểu tranh luận quen thuộc hôm nay và chỉ lắng nghe ở khoảng cách bình tâm.",
          "Kiểm tra xem sự hỗ trợ bạn dành cho gia đình có xuất phát từ sự tự nguyện vừa sức hay không."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Góc Nhìn Tạm Dừng là lời nhắc rất hữu ích về giá trị của việc 'khoan vội xuống tiền' khi tâm trí còn lưỡng lự.",
          "Tạm dừng vài ngày trước một khoản chi lớn giúp bạn phân biệt rõ giá trị sử dụng lâu dài với hứng thú nhất thời."
        ],
        "questions": [
          "Nếu trì hoãn khoản chi này thêm một tuần nữa, có bất lợi thực sự nào xảy ra không?",
          "Góc nhìn của bạn về chữ 'đủ' sẽ thay đổi thế nào nếu nhìn lại những thứ sẵn có chưa dùng hết?"
        ],
        "actions": [
          "Áp dụng quy tắc tạm chờ 48 giờ trước mọi khoản mua sắm không cấp thiết.",
          "Kiểm kê lại những đồ dùng, tài liệu hoặc nguồn lực đang có sẵn trong nhà trước khi mua mới."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Về giá trị bản thân, lá bài này gỡ bỏ áp lực rằng bạn phải liên tục tiến về phía trước với tốc độ cao thì mới có ý nghĩa.",
          "Những giai đoạn tạm lắng, chưa có thành tích mới bề nổi vẫn là phần quý giá để nội tâm chín chắn hơn."
        ],
        "questions": [
          "Nếu không đo ngày hôm nay bằng năng suất công việc, giá trị hiện diện của bạn nằm ở điều gì?",
          "Kỳ vọng cứng nhắc nào bạn có thể buông xuống để thấy nhẹ vai hơn lúc này?"
        ],
        "actions": [
          "Cho phép mình có một khoảng thời gian 'không cần tạo ra kết quả' vào cuối ngày hôm nay.",
          "Viết lại một định kiến khắt khe về bản thân dưới một góc nhìn bao dung, thực tế hơn."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Khi mọi thứ đang ở thế chờ và chưa thể ngã ngũ ngay, vùng vẫy chống lại sự chờ đợi thường làm bạn mệt gấp đôi.",
          "Chủ động chấp nhận nhịp tạm dừng ngắn hạn giúp bạn giữ nguyên năng lượng cho lúc thời điểm hành động chín muồi."
        ],
        "questions": [
          "Điều gì trở nên dễ chịu hơn nếu bạn coi tuần lễ này là khoảng đệm quan sát thay vì tuần lễ bắt buộc phải chốt xong mọi thứ?",
          "Góc nhìn mới nào mở ra khi bạn thôi ép sự việc phải diễn ra theo đúng mốc thời gian tự đặt?"
        ],
        "actions": [
          "Tạm gác câu hỏi chưa đủ dữ kiện sang một ngày cụ thể cuối tuần và dành hôm nay cho việc sinh hoạt bình thường.",
          "Hỏi thử bản thân: 'Có điều gì hữu ích mình chỉ nhận ra được nhờ khoảng dừng bất đắc dĩ này không?'"
        ]
      },
      "general": {
        "reflection": [
          "Góc Nhìn Tạm Dừng mời bạn bước ra khỏi phản xạ vội vã thường ngày để nhìn sự việc từ một độ nghiêng khác lạ và thư thả hơn.",
          "Không phải mọi sự chậm lại đều là tắc nghẽn; đôi khi đó là khoảng lặng cần thiết để thấy ra lối mở mới."
        ],
        "questions": [
          "Thói quen nhìn nhận cũ nào đang khiến vấn đề trông nặng nề hơn thực tế?",
          "Việc gì hôm nay sẽ tự nhiên dễ tháo gỡ hơn nếu bạn lùi lại thở chậm vài nhịp trước khi làm?"
        ],
        "actions": [
          "Đổi chỗ ngồi làm việc hoặc đi một lối dạo bộ ngắn để làm mới cảm giác không gian của tâm trí.",
          "Tạm hoãn phản hồi vội trước một chuyện gây bối rối để cho mình thêm thời gian nhìn đa chiều."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Một nhịp chững lại hoặc trạng thái chờ đợi đang hiện diện, khiến việc thúc ép nhanh lúc này dễ gây mệt mỏi.",
        "Tình huống hiện tại đang mời bạn dừng phản xạ quen thuộc để quan sát từ một góc độ khác."
      ],
      "perspective": [
        "Bạn có thể cân nhắc xoay ngược góc nhìn: thay vì hỏi sao mọi việc chậm thế, hãy xem khoảng dừng này giúp bạn tránh được sự vội vàng nào.",
        "Buông bớt sự sốt ruột đối với phần chưa chín muồi sẽ trả lại sự bình thản cho hiện tại."
      ],
      "nextStep": [
        "Hãy cho phép mình tạm dừng thúc ép, quan sát thêm dữ kiện và thử một cách tiếp cận khác hẳn lối cũ.",
        "Giữ ranh giới lành mạnh để sự kiên nhẫn của bạn là lựa chọn chủ động chứ không phải sự chịu đựng thiệt thòi."
      ]
    },
    "affirmations": [
      "Mình được phép tạm dừng một nhịp để nhìn mọi thứ từ góc độ sáng tỏ và dịu dàng hơn.",
      "Khoảng chững lại hôm nay giúp mình giữ sức và chuẩn bị chín chắn hơn cho bước tiếp theo."
    ],
    "prohibitedClaims": [
      "kêu gọi cam chịu hoàn cảnh nguy hại",
      "khẳng định bế tắc vĩnh viễn không lối thoát"
    ]
  },
  {
    "id": "major-13-death",
    "number": 13,
    "nameVi": "Sự Chuyển Chương",
    "nameEn": "Death",
    "symbolicLine": "Khép lại một chương cũ • Chuyển giao tự nhiên • Nhường chỗ cho nhịp mới",
    "semanticThemes": [
      "change",
      "release",
      "acceptance",
      "courage"
    ],
    "fallbackMotif": "dawn-horizon",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d7/RWS_Tarot_13_Death.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_13_Death.jpg",
      "fallbackSymbol": "🌅",
      "altVi": "Lá bài XIII - Sự Chuyển Chương (Death): Biểu tượng thuần túy về việc khép lại một giai đoạn cũ để mở ra mặt trời bình minh phía chân trời"
    },
    "core": {
      "light": [
        "Khép lại nhẹ nhàng một thói quen hoặc giai đoạn không còn phù hợp",
        "Đón nhận quá trình chuyển tiếp trưởng thành tự nhiên",
        "Tạo khoảng trống thoáng đãng cho chặng sống mới"
      ],
      "shadow": [
        "Níu giữ quá chặt cách làm cũ dù đã hết phù hợp",
        "Sợ cảm giác trống trải lúc giao thời giữa hai giai đoạn",
        "Vội cắt đứt bốc đồng thay vì khép lại có suy xét"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Trong ngôn ngữ biểu tượng Tarot, lá bài này không bao giờ nói về sự mất mát thể chất, mà đại diện cho việc khép lại một kiểu tương tác cũ không còn lành mạnh để mối quan hệ hoặc chính bạn bước sang trang trưởng thành hơn.",
          "Đôi khi điều cần khép lại chính là một kỳ vọng cũ hoặc cách giận hờn quen thuộc đã không còn phù hợp với hai người hiện tại."
        ],
        "questions": [
          "Kiểu giao tiếp hay thói quen phản ứng cũ nào trong kết nối này đã đến lúc nên được khép lại?",
          "Điều gì mới mẻ, chân thành hơn có thể nảy nở nếu bạn buông bớt nỗi vướng bận từ một chuyện đã qua?"
        ],
        "actions": [
          "Viết ra một khuôn mẫu giao tiếp cũ không còn hiệu quả mà bạn muốn chủ động dừng lặp lại từ tuần này.",
          "Dành vài phút ghi nhận bài học trưởng thành từ chặng đường tình cảm vừa qua bằng thái độ trân trọng."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, Sự Chuyển Chương tượng trưng cho dấu mốc chuyển giao tự nhiên: một dự án hoàn tất, một phương thức làm việc cũ cần đổi mới, hoặc nhận thức rằng bạn đã lớn vượt khỏi chiếc khuôn cũ.",
          "Mọi sự chuyển tiếp bền vững đều đi qua việc dọn dẹp gọn gàng phần việc hiện tại thay vì quyết định bốc đồng."
        ],
        "questions": [
          "Cách làm việc hay vai trò cũ nào đã hoàn thành sứ mệnh của nó trong hành trình nghề nghiệp của bạn?",
          "Nếu khép lại một đầu việc kém hiệu quả, bạn sẽ có thêm không gian cho hướng phát triển nào phù hợp hơn?"
        ],
        "actions": [
          "Rà soát và đóng gói gọn gàng một đầu việc tồn đọng hoặc bỏ bớt một quy trình rườm rà không còn tác dụng.",
          "Liệt kê những hành trang kỹ năng quý giá bạn giữ lại được khi chuẩn bị bước sang giai đoạn công việc mới."
        ]
      },
      "study": {
        "reflection": [
          "Với việc học, lá bài này khuyến khích bạn mạnh dạn thay đổi một thói quen học vẹt hoặc lịch ôn tập thiếu hiệu quả đã làm bạn mệt mỏi bấy lâu.",
          "Khép lại một học kỳ cũ hay một cách học chưa hợp chính là lúc bạn bước sang phương pháp trưởng thành, chủ động hơn."
        ],
        "questions": [
          "Thói quen ôn tập cũ nào đang ngốn nhiều thời gian nhưng không giúp bạn hiểu sâu hơn?",
          "Sau khi khép lại đợt kiểm tra hay chương học vừa rồi, bạn muốn làm mới cách học ở điểm nhỏ nào?"
        ],
        "actions": [
          "Dọn gọn lại bàn học, cất bớt giấy nháp cũ đã qua sử dụng để tạo không gian thoáng đãng cho chặng ôn mới.",
          "Thay thế một thói quen thức khuya kém hiệu quả bằng khung giờ ôn bài tỉnh táo hơn vào ban ngày."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, biểu tượng Sự Chuyển Chương nhắc về những cột mốc trưởng thành tự nhiên khi vai trò của các thành viên thay đổi theo năm tháng.",
          "Buông bớt hình ảnh cũ kỹ về nhau giúp mọi người nhìn thấy con người trưởng thành hiện tại rõ hơn."
        ],
        "questions": [
          "Vai trò cũ nào trong gia đình nay đã đến lúc chuyển sang sự đối thoại trưởng thành, bình đẳng hơn?",
          "Chuyện buồn cũ nào trong nhà bạn có thể chọn khép lại trong lòng để không mang mãi vào cuộc sống hôm nay?"
        ],
        "actions": [
          "Dọn dẹp một góc đồ đạc cũ không còn dùng tới trong phòng như một hành động làm mới không gian sống.",
          "Tập phản hồi với người thân từ vị thế người trưởng thành điềm tĩnh hiện tại thay vì thói quen ngày nhỏ."
        ]
      },
      "finance": {
        "reflection": [
          "Về nguồn lực, lá bài này gợi ý chấm dứt những khoản chi rò rỉ theo thói quen cũ không còn mang lại giá trị thiết thực cho đời sống hiện tại.",
          "Tinh giản những gánh nặng tiêu dùng không cần thiết sẽ mở ra khoảng thở tài chính lành mạnh hơn."
        ],
        "questions": [
          "Thói quen chi tiêu cũ nào không còn phù hợp với mục tiêu sống hiện tại của bạn nữa?",
          "Khoản chi định kỳ không cần thiết nào nếu khép lại hôm nay sẽ giúp ngân sách tháng tới nhẹ hơn?"
        ],
        "actions": [
          "Kiểm tra và dừng một khoản chi tiêu theo thói quen cũ không còn phục vụ nhu cầu thực tế của bạn.",
          "Sắp xếp lại danh mục ưu tiên ngân sách phù hợp với giai đoạn sống mới một cách thận trọng."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Về giá trị bản thân, lá bài này là lời mời buông bỏ một nhãn dán tự ti cũ kỹ mà bạn từng gắn lên mình từ nhiều năm trước.",
          "Phiên bản hiện tại của bạn có quyền bước tiếp mà không cần mãi đóng vai con người rụt rè của quá khứ."
        ],
        "questions": [
          "Định kiến cũ nào về bản thân đã hết hạn sử dụng nhưng bạn vẫn quen miệng tự nhắc lại?",
          "Nếu xem hôm nay là chương mới của sự tự trọng, bạn muốn để lại thói quen tự trách nào ở chương cũ?"
        ],
        "actions": [
          "Viết ra giấy một câu tự ti cũ bạn không muốn mang theo nữa, gạch nhẹ qua và viết bên cạnh một góc nhìn thực tế mới.",
          "Ghi nhận sự trưởng thành rõ rệt của bạn hôm nay so với chính mình của vài năm trước."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Giữa cảm giác chênh vênh giao mùa, mặt trời mọc ở đường chân trời trên lá bài nhắc rằng mọi sự khép lại lành mạnh đều đi liền với bình minh của chặng mới.",
          "Khoảng trống giữa chương cũ và chương mới tuy hơi lạ lẫm nhưng là phần chuyển tiếp hết sức tự nhiên."
        ],
        "questions": [
          "Điều gì thuộc về giai đoạn cũ đã thực sự hoàn tất mà bạn có thể trân trọng nói lời cảm ơn rồi bước tiếp?",
          "Khoảng trống mới mở ra lúc này cho phép bạn gieo xuống ưu tiên lành mạnh nào?"
        ],
        "actions": [
          "Viết hai mục ngắn: 'Điều mình trân trọng khép lại' và 'Nhịp sống mới mình muốn chào đón từng bước'.",
          "Thực hiện một việc dọn dẹp nhỏ quanh không gian cá nhân để cảm nhận sự chuyển dịch rõ ràng, sáng sủa."
        ]
      },
      "general": {
        "reflection": [
          "Được hiểu hoàn toàn theo nghĩa biểu tượng chuyển tiếp, lá bài Sự Chuyển Chương nói về việc khép lại những gì không còn vừa vặn để nhường chỗ cho sự đổi mới lành mạnh.",
          "Giống như cây trút lá khô để giữ nhựa sống, biết buông bớt điều quá tải là một năng lực tự chăm sóc rất thiết thực."
        ],
        "questions": [
          "Thói quen hay gánh nặng không cần thiết nào bạn đã sẵn sàng khép lại để ngày mai nhẹ nhõm hơn?",
          "Ánh bình minh nhỏ nào đang dần mở ra khi bạn thôi níu giữ kịch bản cũ?"
        ],
        "actions": [
          "Chọn một việc tồn đọng nhỏ để hoàn tất dứt điểm hoặc chính thức gạch bỏ nếu không còn cần thiết.",
          "Dọn gọn ngăn kéo, màn hình máy tính hoặc góc bàn làm việc trong 10 phút tối nay."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Một giai đoạn, thói quen hoặc cách tiếp cận cũ đang đi tới điểm khép lại tự nhiên để chuẩn bị chuyển sang chương mới.",
        "Cảm giác lưu luyến xen lẫn nhu cầu đổi mới đang hiện diện trong khoảng giao thời này."
      ],
      "perspective": [
        "Hãy nhìn sự thay đổi hiện tại như một bước chuyển chương tự nhiên của sự trưởng thành, không phải sự mất mát bi quan.",
        "Khi bạn nhẹ nhàng buông điều không còn vừa vặn, khoảng trống cho hướng đi phù hợp hơn mới có chỗ xuất hiện."
      ],
      "nextStep": [
        "Hãy khép lại gọn gàng một thói quen cũ không còn hữu ích và dọn khoảng trống thực tế cho nhịp sống mới.",
        "Trân trọng bài học của chặng đường cũ rồi cho phép mình bước tiếp từng bước vừa sức."
      ]
    },
    "affirmations": [
      "Mình có thể khép lại nhẹ nhàng những điều không còn phù hợp để đón nhận chặng trưởng thành mới.",
      "Mỗi sự chuyển giao lành mạnh đều mở ra khoảng thở thoáng đãng hơn cho hiện tại của mình."
    ],
    "prohibitedClaims": [
      "dự đoán cái chết nghĩa đen dưới mọi hình thức",
      "dự đoán bệnh tật, tai nạn hay tang tóc"
    ]
  },
  {
    "id": "major-14-temperance",
    "number": 14,
    "nameVi": "Sự Điều Hòa",
    "nameEn": "Temperance",
    "symbolicLine": "Nhịp độ cân bằng • Dung hòa vừa phải • Kiên nhẫn pha trộn từng chút",
    "semanticThemes": [
      "patience",
      "rest",
      "acceptance",
      "boundaries"
    ],
    "fallbackMotif": "flowing-vessels",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f8/RWS_Tarot_14_Temperance.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_14_Temperance.jpg",
      "fallbackSymbol": "≈",
      "altVi": "Lá bài XIV - Sự Điều Hòa (Temperance): Biểu tượng của dòng nước luân chuyển êm đềm, sự tiết độ vừa vặn và cân bằng nhịp sống"
    },
    "core": {
      "light": [
        "Tìm được điểm cân bằng vừa vặn thay vì rơi vào hai thái cực",
        "Kiên nhẫn điều chỉnh từng chút một để mọi thứ hòa hợp",
        "Giữ nhịp sống ôn hòa, bền sức"
      ],
      "shadow": [
        "Rơi vào kiểu làm việc 'hoặc tất cả hoặc không gì cả'",
        "Nôn nóng muốn thấy sự cân bằng ngay sau một ngày",
        "Né tránh điều chỉnh thực tế dưới danh nghĩa dĩ hòa vi quý"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Trong mối quan hệ, Sự Điều Hòa gợi nhắc về nghệ thuật lắng nghe và dung hòa nhịp sống của hai cá nhân khác nhau mà không ai phải đánh mất mình.",
          "Những kết nối êm ấm thường lớn lên nhờ sự điều chỉnh từng chút một qua thái độ ôn hòa thay vì những tối hậu thư cực đoan."
        ],
        "questions": [
          "Điểm dung hòa hợp lý nào có thể đáp ứng phần cốt lõi của cả bạn lẫn người đối diện?",
          "Bạn có đang nhìn mối quan hệ theo lối trắng - đen cực đoan chỉ vì một vài khác biệt nhỏ không?"
        ],
        "actions": [
          "Đề xuất một phương án trung gian vừa sức cho cả hai khi bàn về lịch hẹn hoặc thói quen chung.",
          "Giữ nhịp trò chuyện chậm rãi, tránh kết luận bằng những từ tuyệt đối như 'lúc nào cũng' hay 'không bao giờ'."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, lá bài này cảnh báo nhẹ về thói quen dồn sức quá mức rồi lại kiệt quệ hoàn toàn; nhịp độ đều đặn vừa phải mới là chìa khóa đi đường dài.",
          "Sự phối hợp hài hòa giữa các kỹ năng khác nhau của bạn đang dần tạo nên lợi thế riêng rất đáng quý."
        ],
        "questions": [
          "Nhịp làm việc hiện tại của bạn có đang nghiêng hẳn về một thái cực căng thẳng thiếu nghỉ ngơi không?",
          "Bạn có thể điều chỉnh lại tỷ lệ giữa thời gian họp hành, thực thi và nghỉ phục hồi như thế nào cho cân đối hơn?"
        ],
        "actions": [
          "Xen kẽ một khoảng nghỉ ngắn 5-10 phút giữa hai đầu việc nặng thay vì ngồi liền mạch nhiều giờ.",
          "Giảm bớt một mục tiêu quá tham vọng trong ngày về mức cân đối với quỹ sức lực thực tế."
        ]
      },
      "study": {
        "reflection": [
          "Với học tập, Sự Điều Hòa là lời khuyên chia đều lượng ôn bài vừa phải mỗi ngày thay vì thức trắng đêm dồn ép sát ngày thi.",
          "Kết hợp linh hoạt giữa đọc lý thuyết, làm bài tập và nghỉ ngơi giúp trí nhớ bền vững hơn nhiều."
        ],
        "questions": [
          "Bạn có thể pha trộn phiên ôn bài khô khan với cách ghi chép sáng tạo hoặc nghỉ ngắn để bớt ngán không?",
          "Mức thời lượng học mỗi ngày bao nhiêu là vừa sức để bạn duy trì đều đặn cả tuần không đuối?"
        ],
        "actions": [
          "Thiết lập một phiên học vừa phải kết hợp cả đọc hiểu và vận dụng ngắn thay vì chỉ đọc một chiều.",
          "Đảm bảo giờ nghỉ ngơi tối nay cân xứng với thời gian bạn đã tập trung căng não ban ngày."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, Sự Điều Hòa mang lại không khí ôn nhu, biết lắng nghe để dung hòa khoảng cách góc nhìn giữa các thế hệ.",
          "Giữ khoảng cách vừa đủ — đủ gần để ấm áp, đủ thoáng để tôn trọng đời sống riêng — giúp tình thân dễ chịu lâu dài."
        ],
        "questions": [
          "Độ gần gũi và khoảng không gian riêng tư như thế nào trong sinh hoạt gia đình giúp bạn thấy cân bằng nhất?",
          "Câu nói dịu dàng, chừng mực nào có thể làm dịu bầu không khí đang hơi căng trong nhà?"
        ],
        "actions": [
          "Cân đối lại thời gian dành cho việc chung của gia đình và giờ nghỉ ngơi cá nhân trong tuần này.",
          "Chọn lời lẽ ôn hòa, điềm đạm khi đóng góp ý kiến với người thân."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, đây là lá bài của sự chừng mực khôn ngoan: không thắt lưng buộc bụng đến mức khổ sở nhưng cũng không vung tay quá trán.",
          "Sự cân đối bền vững giữa chi tiêu hiện tại và dự phòng tương lai mang lại sự an tâm êm ả."
        ],
        "questions": [
          "Cách chi tiêu của bạn gần đây có đang dao động giữa lúc quá dè sẻn và lúc mua bù theo cảm xúc không?",
          "Tỷ lệ phân bổ nào giữa sinh hoạt thiết yếu, niềm vui nhỏ và tích lũy khiến bạn thấy thoải mái nhất?"
        ],
        "actions": [
          "Điều chỉnh lại một khoản chi đang hơi quá tay về mức trung bình hợp lý mà vẫn đáp ứng đủ nhu cầu.",
          "Tránh các quyết định tài chính cực đoan; ưu tiên sự ổn định từng bước."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Với giá trị bản thân, Sự Điều Hòa giúp bạn rời khỏi tư duy 'hoặc phải hoàn hảo 100%, hoặc là thất bại'.",
          "Con người trưởng thành nào cũng là sự pha trộn tự nhiên giữa những điểm mạnh đã chín và những điểm đang học hỏi thêm."
        ],
        "questions": [
          "Ở lĩnh vực nào bạn đang áp tiêu chuẩn 'tất cả hoặc không gì cả' lên chính mình?",
          "Cuộc sống tuần này sẽ nhẹ đi ra sao nếu bạn cho phép mình hướng tới sự 'hài hòa vừa đủ'?"
        ],
        "actions": [
          "Khi nhận ra mình đang nghĩ theo hai cực trắng - đen, hãy tập tìm thêm một phương án trung dung ở giữa.",
          "Dành sự quan tâm đồng đều cho cả công việc, cơ thể và một chút niềm vui tinh thần hôm nay."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Trong lúc chưa rõ phương hướng, Sự Điều Hòa khuyên bạn thử nghiệm từng điều chỉnh nhỏ êm ái thay vì lật tung mọi thứ trong một ngày.",
          "Giống như người pha nước ấm từng chút một để thử nhiệt độ, sự kiên nhẫn tinh chỉnh dần sẽ đưa bạn tới điểm vừa vặn."
        ],
        "questions": [
          "Thay vì phải chọn dứt khoát một cú nhảy lớn ngay lúc này, có bước chuyển tiếp pha trộn từng phần nào khả thi không?",
          "Điều chỉnh nhỏ 10% nào trong nhịp sống hiện tại có thể giúp bạn thấy dễ thở hơn ngay tuần này?"
        ],
        "actions": [
          "Thử nghiệm một thay đổi nhỏ ở quy mô từng phần trước khi quyết định thay đổi toàn diện.",
          "Giữ nhịp sinh hoạt điều độ hôm nay để hệ thần kinh có nền tảng bình ổn khi suy xét."
        ]
      },
      "general": {
        "reflection": [
          "Lá bài Sự Điều Hòa đem tới cảm giác dịu mát của sự quân bình, tiết độ và kiên nhẫn hòa hợp các mảng màu trong cuộc sống.",
          "Không cần vội vã cực đoan; những bước tinh chỉnh nhẹ nhàng mỗi ngày tạo nên sự bền vững sâu sắc nhất."
        ],
        "questions": [
          "Hai mảng nào trong cuộc sống của bạn tuần này đang cần được cân đối lại thời gian cho hài hòa hơn?",
          "Điều gì giúp bạn tìm lại điểm cân bằng êm dịu khi một ngày bắt đầu trôi quá nhanh?"
        ],
        "actions": [
          "Uống nước chậm rãi, giãn nhẹ vai cổ và kiểm tra lại xem lịch trình chiều tối có đang quá tải không.",
          "Bớt đi một chút vội vàng ở việc đang làm để giữ nhịp độ khoan thai, chắc chắn."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Nhu cầu tìm lại sự cân bằng giữa các trách nhiệm hoặc điều chỉnh lại nhịp sống đang nghiêng lệch đang tác động rõ đến bạn.",
        "Tình huống hiện tại cần sự kiên nhẫn tinh chỉnh từng chút hơn là những giải pháp cực đoan gấp gáp."
      ],
      "perspective": [
        "Hãy thử nhìn vấn đề ngoài hai thái cực trắng - đen để tìm thấy khoảng dung hòa vừa sức ở giữa.",
        "Sự điều độ bền bỉ từng ngày sẽ đưa bạn đi xa và êm ái hơn những đợt gắng sức quá đà."
      ],
      "nextStep": [
        "Hãy điều chỉnh lại lịch trình hôm nay về mức cân bằng hơn giữa làm việc tập trung và nghỉ ngơi hồi phục.",
        "Chọn bước chuyển tiếp từng phần, ôn hòa và kiên nhẫn quan sát phản hồi thực tế."
      ]
    },
    "affirmations": [
      "Mình chọn nhịp độ điều độ, vừa sức thay vì tự đẩy bản thân vào hai thái cực quá tải.",
      "Mình kiên nhẫn điều chỉnh từng chút một để cuộc sống hài hòa và dễ thở hơn."
    ],
    "prohibitedClaims": [
      "tuyên bố chữa lành y khoa thần kỳ",
      "khuyên ngừng phác đồ chuyên môn để tự cân bằng"
    ]
  },
  {
    "id": "major-15-devil",
    "number": 15,
    "nameVi": "Những Ràng Buộc",
    "nameEn": "The Devil",
    "symbolicLine": "Thói quen lặp lại • Áp lực vô hình • Nhận diện nút thắt để tự cởi mở",
    "semanticThemes": [
      "boundaries",
      "release",
      "clarity",
      "self-trust"
    ],
    "fallbackMotif": "untied-knot",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/5/55/RWS_Tarot_15_Devil.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_15_Devil.jpg",
      "fallbackSymbol": "⛓",
      "altVi": "Lá bài XV - Những Ràng Buộc (The Devil): Biểu tượng tâm lý về những thói quen không còn có lợi, áp lực tự ràng buộc và khả năng nhận diện để nới lỏng"
    },
    "core": {
      "light": [
        "Nhận diện trung thực một thói quen hoặc áp lực đang làm hao hụt sự tự chủ",
        "Thấy ra vòng dây thực chất lỏng hơn nỗi sợ tưởng tượng",
        "Thiết lập lại ranh giới bảo vệ năng lượng"
      ],
      "shadow": [
        "Bị cuốn vào vòng lặp trì hoãn, lướt màn hình quá khuya hoặc tự ép quá mức",
        "Cảm thấy mình không còn lựa chọn nào trước áp lực bên ngoài",
        "Bám giữ một khuôn mẫu quen thuộc dù biết nó gây mệt mỏi"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Được hiểu hoàn toàn như một biểu tượng phản tư đời thường, lá bài Những Ràng Buộc mời bạn nhìn lại những khuôn mẫu phụ thuộc cảm xúc, sự cả nể quá mức hoặc vòng lặp tranh cãi cũ đang làm hai bên mệt mỏi.",
          "Chi tiết đáng suy ngẫm nhất của biểu tượng này là vòng dây quanh cổ thực ra khá lỏng: khi nhận diện rõ ranh giới, bạn vẫn có quyền bước lùi ra khỏi kiểu tương tác gây kiệt sức."
        ],
        "questions": [
          "Thói quen chiều lòng hay lo sợ mất kết nối nào đang khiến bạn đánh mất khoảng thở tự chủ trong mối quan hệ?",
          "Ranh giới lành mạnh nào nếu được đặt lại rõ ràng sẽ giúp bạn bớt cảm giác ngột ngạt?"
        ],
        "actions": [
          "Gọi tên trung thực một kiểu phản ứng lặp đi lặp lại làm bạn mệt trong kết nối và chọn tạm dừng không bước vào vòng lặp đó hôm nay.",
          "Thực hành giữ một khoảng thời gian sinh hoạt độc lập lành mạnh của riêng bạn trong tuần này."
        ]
      },
      "career": {
        "reflection": [
          "Trong công việc, lá bài này tượng trưng cho áp lực làm việc quá tải triền miên, nỗi sợ bị đánh giá khiến bạn không dám ngắt nghỉ, hoặc cảm giác mắc kẹt trong thói quen cầu toàn tiêu hao.",
          "Nhận ra đâu là nghĩa vụ thực tế và đâu là 'sợi dây tự trói' từ nỗi sợ thất bại sẽ trả lại cho bạn quyền chủ động."
        ],
        "questions": [
          "Áp lực công việc nào bạn đang gánh thực chất đến từ thói quen không dám nói rõ giới hạn khối lượng việc?",
          "Thói quen xao nhãng hay làm việc quá giờ nào đang âm thầm lấy mất sự tỉnh táo của bạn mỗi tối?"
        ],
        "actions": [
          "Đặt một giới hạn rõ ràng cho giờ kết thúc công việc tối nay để ngắt vòng lặp kiểm tra tin nhắn liên tục.",
          "Ghi ra một cam kết công việc đang quá sức và lên phương án trao đổi lại tiến độ thực tế hơn."
        ]
      },
      "study": {
        "reflection": [
          "Ở việc học, Những Ràng Buộc thường phản chiếu vòng xoáy 'căng thẳng -> lướt điện thoại né tránh -> lại càng căng thẳng tự trách'.",
          "Không cần tự mắng mình nặng nề; chỉ cần nhận ra cơ chế xao nhãng ấy bằng con mắt tỉnh táo và thay đổi một mắt xích nhỏ trong môi trường học."
        ],
        "questions": [
          "Yếu tố gây xao nhãng quen thuộc nào hay kéo bạn rời khỏi bàn học nhất mỗi khi gặp bài khó?",
          "Nỗi sợ điểm kém có đang trói chặt tâm trí khiến bạn khó bắt đầu ôn tập tự nhiên không?"
        ],
        "actions": [
          "Đặt điện thoại ở phòng khác hoặc sang chế độ máy bay trong đúng 25 phút ôn tập ngắn.",
          "Thay vì tự trách vì đã lỡ xao nhãng buổi sáng, hãy nhẹ nhàng mở lại một mục nhỏ ngay bây giờ."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, lá bài này gợi soi chiếu những sợi dây cảm giác tội lỗi vô hình hoặc thói quen nhận hết trách nhiệm cảm xúc thay người khác.",
          "Thiết lập ranh giới lành mạnh không làm vơi đi tình thương, mà ngăn sự mệt mỏi tích tụ thành bức bối."
        ],
        "questions": [
          "Cảm giác áy náy vô lý nào hay khiến bạn không dám bảo vệ nhu cầu nghỉ ngơi chính đáng của mình ở nhà?",
          "Kịch bản cãi vã quen thuộc nào trong nhà bạn có thể chủ động bước ra ngoài không tham gia?"
        ],
        "actions": [
          "Nhận diện khi nào bạn sắp gật đầu chỉ vì sợ người nhà phật ý, và xin phép suy nghĩ thêm trước khi nhận lời.",
          "Viết câu nhắc riêng: 'Giữ ranh giới lành mạnh giúp mình quan tâm gia đình bền lâu và chân thành hơn.'"
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Những Ràng Buộc phản chiếu áp lực chạy theo tiêu dùng bề nổi, mua sắm bốc đồng để giải khuây hoặc nỗi lo tiền bạc chiếm trọn tâm trí.",
          "Nhìn thẳng vào thói quen tiêu dùng bằng thái độ bình tĩnh, không phán xét là bước đầu tiên để cởi nút thắt."
        ],
        "questions": [
          "Món đồ hay thói quen chi tiêu nào đang khiến bạn tốn kém lặp đi lặp lại chỉ để xoa dịu căng thẳng tạm thời?",
          "Áp lực phải bằng bạn bằng bè về vật chất có đang lấy đi sự thanh thản thực chất của bạn không?"
        ],
        "actions": [
          "Gỡ bớt thông báo khuyến mãi hoặc thẻ thanh toán lưu sẵn trên ứng dụng mua sắm hay gây chi tiêu ngẫu hứng.",
          "Ghi lại cảm xúc xuất hiện ngay trước lúc bạn muốn mua sắm ngoài kế hoạch để hiểu rõ nhu cầu thật của mình."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Với giá trị bản thân, lá bài này chỉ ra những câu tự phán xét khắc nghiệt hoặc sự so sánh độc hại trên mạng đang trói buộc niềm tự tin của bạn.",
          "Bạn luôn có quyền tháo nhẹ chiếc vòng so sánh ấy xuống để trở về đời sống thực của mình."
        ],
        "questions": [
          "Thói quen tự so sánh hay tự chê bai lặp đi lặp lại nào đang tiêu hao nhiều năng lượng nhất của bạn?",
          "Bạn sẽ cảm thấy nhẹ nhõm đến mức nào nếu ngừng theo dõi một nguồn nội dung thường làm bạn thấy tự ti?"
        ],
        "actions": [
          "Ẩn hoặc ngừng theo dõi các trang mạng xã hội thường khơi gợi cảm giác so sánh áp lực không lành mạnh.",
          "Thay thế một thói quen thức khuya lướt màn hình tối nay bằng 15 phút nghỉ mắt yên tĩnh."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Khi lo âu về tương lai, tâm trí đôi khi mắc vào vòng lặp suy nghĩ quẩn quanh về kịch bản xấu nhất như thể mình hoàn toàn bó tay.",
          "Nhận ra đó chỉ là vòng lặp lo âu của suy nghĩ — chứ không phải sự thật tất yếu — giúp bạn tìm lại lối mở tự chủ."
        ],
        "questions": [
          "Suy nghĩ lo âu lặp đi lặp lại nào đang giữ chân bạn đứng yên tại chỗ mấy ngày nay?",
          "Một quyền lựa chọn nhỏ nào thực ra vẫn đang nằm sẵn trong tay bạn ngay lúc này?"
        ],
        "actions": [
          "Viết luồng suy nghĩ quẩn quanh ra giấy để đưa nó ra khỏi đầu, rồi khoanh tròn đúng một bước nhỏ bạn tự chủ được.",
          "Đứng dậy vươn vai, rửa mặt bằng nước mát để ngắt nhịp suy nghĩ lặp lại quá lâu."
        ]
      },
      "general": {
        "reflection": [
          "Không mang bất kỳ hàm ý siêu nhiên hay trừng phạt nào, lá bài Những Ràng Buộc đơn giản là tấm gương giúp bạn nhận diện những thói quen chưa lành mạnh hoặc áp lực vô hình đang lấy bớt tự do tinh thần của bạn.",
          "Thấy rõ nút thắt bằng sự trung thực dịu dàng đã là một nửa chặng đường tháo gỡ."
        ],
        "questions": [
          "Thói quen tự động nào trong sinh hoạt hàng ngày đang khiến bạn thấy hao năng lượng hơn là hồi phục?",
          "Đâu là một mắt xích nhỏ bạn có thể nới lỏng ngay hôm nay để cảm thấy tự chủ hơn?"
        ],
        "actions": [
          "Chọn một thói quen gây mệt mỏi nhỏ — như xem điện thoại ngay trước khi ngủ — và thử ngắt nó trong tối nay.",
          "Nhắc mình rằng bạn luôn có quyền điều chỉnh lại ranh giới và thói quen từng chút một mỗi ngày."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Một thói quen lặp lại gây hao sức, sự cầu toàn quá mức hoặc cảm giác bị ràng buộc bởi áp lực vô hình đang ảnh hưởng tới bạn.",
        "Có thể bạn đang cảm thấy hơi chật chội trong một vòng lặp quen thuộc và cần nhìn lại các ranh giới cá nhân."
      ],
      "perspective": [
        "Hãy thử quan sát xem sợi dây áp lực hiện tại đến từ giới hạn khách quan thật sự hay từ thói quen cả nể và nỗi sợ cũ.",
        "Nhận diện trung thực một thói quen không còn có lợi mà không tự mắng nhiếc bản thân chính là điểm khởi đầu của sự tự chủ."
      ],
      "nextStep": [
        "Hãy nới lỏng một mắt xích nhỏ trong vòng lặp gây mệt mỏi hôm nay bằng việc đặt lại ranh giới thời gian hoặc thiết bị.",
        "Chọn lấy lại quyền chủ động ở một thói quen sinh hoạt nhỏ nằm trọn trong tầm tay bạn."
      ]
    },
    "affirmations": [
      "Mình có thể nhận diện những thói quen gây mệt mỏi và nhẹ nhàng lấy lại quyền tự chủ từng bước nhỏ.",
      "Mình được phép đặt ranh giới lành mạnh trước những áp lực làm cạn kiệt năng lượng."
    ],
    "prohibitedClaims": [
      "mô tả quỷ ám, tà thuật, nghiệp chướng hay sự trừng phạt siêu nhiên",
      "chẩn đoán chứng nghiện bệnh lý"
    ]
  },
  {
    "id": "major-16-tower",
    "number": 16,
    "nameVi": "Sự Lung Lay Nền Cũ",
    "nameEn": "The Tower",
    "symbolicLine": "Thay đổi bất ngờ • Nhận ra nền tảng chưa vững • Xây lại trên sự chân thật",
    "semanticThemes": [
      "change",
      "clarity",
      "release",
      "courage"
    ],
    "fallbackMotif": "open-sky-tower",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/5/53/RWS_Tarot_16_Tower.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_16_Tower.jpg",
      "fallbackSymbol": "⚡",
      "altVi": "Lá bài XVI - Sự Lung Lay Nền Cũ (The Tower): Biểu tượng của khoảnh khắc nhận ra giả định cũ không còn vững và cơ hội xây dựng lại thực chất hơn"
    },
    "core": {
      "light": [
        "Nhìn rõ một giả định hoặc cách sắp xếp cũ vốn đã thiếu bền vững",
        "Giải tỏa áp lực tích tụ từ việc cố chống đỡ vẻ ngoài",
        "Cơ hội sắp xếp lại nền tảng chân thật, gọn nhẹ hơn"
      ],
      "shadow": [
        "Choáng ngợp ban đầu khi kế hoạch đổi khác ngoài dự tính",
        "Cố chắp vá lại một cấu trúc đã quá chênh vênh",
        "Tự trách mình gay gắt khi kỳ vọng cũ không diễn ra như ý"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Theo hướng tiếp cận biểu tượng an toàn, lá bài này không báo trước biến cố nguy hại, mà phản ánh khoảnh khắc một hiểu lầm hoặc kỳ vọng thiếu thực tế được bộc lộ rõ để hai bên thôi gồng giữ bề mặt.",
          "Khi lớp vỏ ngại ngần rạn ra, sự trung thực thực chất lại có cơ hội xuất hiện để bạn nhìn rõ mối quan hệ cần điều gì vững chãi hơn."
        ],
        "questions": [
          "Giả định thiếu thực tế nào về mối quan hệ gần đây vừa được thực tế làm cho sáng tỏ hơn?",
          "Nếu xây dựng lại cách giao tiếp từ nền móng chân thật và vừa sức nhất, bạn muốn đặt viên gạch nào đầu tiên?"
        ],
        "actions": [
          "Dành thời gian bình tĩnh ghi nhận thực tế đúng như nó đang diễn ra thay vì cố tô hồng hay bi kịch hóa.",
          "Tạm hoãn những cuộc đối thoại nảy lửa; chờ tâm trí lắng dịu rồi mới bàn về nguyên tắc thực tế tiếp theo."
        ]
      },
      "career": {
        "reflection": [
          "Trong công việc, Sự Lung Lay Nền Cũ thường đại diện cho một thay đổi kế hoạch đột ngột hoặc khoảnh khắc bạn nhận ra cách vận hành cũ đang quá tải, không thể kéo dài mãi.",
          "Sự xáo trộn lịch trình ban đầu tuy gây bất ngờ nhưng đồng thời chỉ rõ khâu nào đang yếu để bạn tổ chức lại bền vững hơn."
        ],
        "questions": [
          "Sự thay đổi kế hoạch hay trục trặc vừa qua giúp bạn nhìn thấy lỗ hổng nào trong quy trình làm việc trước đó?",
          "Phần nền tảng kỹ năng cốt lõi nào của bạn vẫn hoàn toàn vững vàng dù kế hoạch bên ngoài thay đổi?"
        ],
        "actions": [
          "Hít thở chậm, liệt kê 3 việc thực tế cần ưu tiên xử lý trước nhất khi kế hoạch có thay đổi đột xuất.",
          "Loại bỏ những phần việc hình thức rườm rà để tập trung giữ vững phần cốt lõi quan trọng nhất."
        ]
      },
      "study": {
        "reflection": [
          "Ở việc học, lá bài này giống như khoảnh khắc một bài kiểm tra thử chỉ ra lỗ hổng kiến thức nền mà trước đó bạn tưởng mình đã nắm chắc.",
          "Phát hiện ra nền móng chưa chắc ngay lúc ôn luyện thực ra là điều rất may mắn để kịp củng cố lại từ gốc."
        ],
        "questions": [
          "Khái niệm gốc nào vừa lộ ra là chưa vững và cần được bạn đắp lại nền tảng thay vì xây chồng kiến thức khó lên trên?",
          "Kế hoạch ôn tập quá dày nào cần được tháo dỡ bớt để thiết kế lại cho thực tế hơn?"
        ],
        "actions": [
          "Quay lại ôn chắc phần kiến thức căn bản nhất của chủ đề đang bị hổng trong 25 phút hôm nay.",
          "Thiết kế lại lịch ôn tập đơn giản, thực chất hơn nếu lịch cũ đang bị vỡ trận."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, đôi khi một cuộc trao đổi thẳng thắn bất ngờ lại làm vỡ ra những áp lực âm ỉ được giấu kín lâu ngày.",
          "Dù ban đầu hơi ngỡ ngàng, việc nhìn thẳng vào nhu cầu thực tế của các thành viên giúp gia đình điều chỉnh lại cách đồng hành lành mạnh hơn."
        ],
        "questions": [
          "Kỳ vọng gồng gánh quá sức nào trong nhà đang báo hiệu rằng cần được sắp xếp lại thực tế hơn?",
          "Điều gì giúp bạn giữ được chỗ đứng bình tĩnh để làm điểm tựa khi mọi người xung quanh bối rối trước thay đổi?"
        ],
        "actions": [
          "Ưu tiên giữ sự bình tĩnh và an toàn cảm xúc cơ bản trước khi bàn chi tiết cách sắp xếp lại việc chung.",
          "Lắng nghe thực tế khó khăn đang diễn ra mà không vội tìm người để đổ lỗi."
        ]
      },
      "finance": {
        "reflection": [
          "Về nguồn lực, lá bài này nhắc về việc xem xét lại những giả định tài chính thiếu chắc chắn hoặc thói quen chi tiêu không có khoảng đệm dự phòng.",
          "Nhận ra sớm một điểm chưa bền vững trong ngân sách luôn tốt hơn là tiếp tục duy trì vẻ ổn định bề ngoài."
        ],
        "questions": [
          "Khoản chi hoặc kế hoạch nguồn lực nào hiện đang dựa trên giả định quá lạc quan cần được tính toán lại thận trọng hơn?",
          "Bước củng cố nền móng an toàn nào bạn có thể bắt đầu ngay ở quy mô nhỏ?"
        ],
        "actions": [
          "Rà soát lại các khoản chi thiết yếu nhất để lập một phương án ngân sách gọn gàng, thực tế.",
          "Tránh hoàn toàn các quyết định tài chính vội vã trong lúc tâm trạng đang xáo trộn vì thay đổi bất ngờ."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Với giá trị bản thân, đôi khi một kế hoạch không thành lại giúp tháo bỏ chiếc mặt nạ 'mình phải luôn hoàn hảo mới đáng quý'.",
          "Khi hình mẫu cầu toàn rạn vỡ, bạn khám phá ra con người thật của mình vẫn kiên cường và đáng trân trọng ngay trên mặt đất bình dị."
        ],
        "questions": [
          "Tiêu chuẩn cầu toàn cứng nhắc nào từng làm bạn mệt mỏi nay bạn không cần phải cố chống đỡ nữa?",
          "Sau một lần mọi việc không như ý, phẩm chất thực chất nào vẫn còn nguyên vẹn nơi bạn?"
        ],
        "actions": [
          "Viết lời nhắc từ tốn: 'Một kế hoạch chưa thành công chỉ là dữ kiện công việc, không phải sự sụp đổ giá trị của mình.'",
          "Cho phép mình nghỉ ngơi ổn định lại nhịp sinh hoạt cơ bản sau một tuần nhiều việc phát sinh."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Khi kế hoạch quen thuộc bất ngờ đổi hướng, cảm giác hẫng nhẹ ban đầu là hoàn toàn dễ hiểu.",
          "Biểu tượng này gợi ý rằng thay vì tốn sức dựng lại y nguyên tòa tháp chênh vênh cũ, bạn có thể bình tĩnh đặt lại những viên gạch thấp mà chắc chắn hơn."
        ],
        "questions": [
          "Trong sự thay đổi ngoài dự kiến này, điều gì thực sự là phần cốt lõi cần giữ và điều gì chỉ là hình thức cũ có thể bỏ qua?",
          "Viên gạch nhỏ, chắc chắn đầu tiên bạn có thể đặt xuống hôm nay để ổn định lại nhịp ngày là gì?"
        ],
        "actions": [
          "Thu hẹp sự chú ý về những nhu cầu cơ bản, thiết thực nhất trong 24 giờ tới để lấy lại cảm giác vững chân.",
          "Ghi lại một điều sáng tỏ thực tế mà bạn chỉ vừa nhận ra sau khi kế hoạch cũ thay đổi."
        ]
      },
      "general": {
        "reflection": [
          "Lá bài Sự Lung Lay Nền Cũ mang ý nghĩa biểu tượng về việc nhìn lại những cấu trúc hay giả định thiếu bền vững để sắp xếp lại cuộc sống trên nền tảng chân thật, vừa sức hơn.",
          "Bầu trời sau cơn mưa rào đổi gió thường quang đãng và bớt ngột ngạt hơn trước."
        ],
        "questions": [
          "Kế hoạch hay kỳ vọng nào đang tỏ ra quá chênh vênh và cần được đơn giản hóa lại ngay lúc này?",
          "Sự trung thực nào với hoàn cảnh hiện tại sẽ giúp lòng bạn nhẹ bớt áp lực chống đỡ?"
        ],
        "actions": [
          "Đơn giản hóa lịch trình hôm nay, lược bỏ các mục tiêu phụ để ưu tiên sự ổn định và tỉnh táo.",
          "Dành vài phút hít thở chậm và sắp xếp lại thứ tự việc cần làm trên mặt đất thực tế."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Một thay đổi ngoài dự kiến hoặc sự nhận ra rằng cách sắp xếp cũ không còn vững chãi đang tác động tới tâm trí bạn.",
        "Áp lực từ việc cố duy trì một kỳ vọng quá căng đang cần được tháo gỡ để trở về thực tế vừa sức hơn."
      ],
      "perspective": [
        "Hãy nhìn sự xáo trộn kế hoạch như tín hiệu giúp bạn nhận diện sớm phần nền móng chưa chắc chắn để điều chỉnh kịp thời.",
        "Xây dựng lại từ những viên gạch nhỏ, trung thực và gọn nhẹ sẽ bền vững hơn cố chắp vá lịch trình quá tải."
      ],
      "nextStep": [
        "Hãy ưu tiên ổn định lại nhịp sinh hoạt cơ bản và đơn giản hóa kế hoạch về những việc thiết thực, chắc chắn nhất.",
        "Dừng việc tự trách vì kế hoạch đổi hướng; hãy bình tĩnh kiểm kê những nguồn lực thực tế đang có sẵn."
      ]
    },
    "affirmations": [
      "Khi kế hoạch thay đổi, mình vẫn có thể bình tĩnh đứng vững và sắp xếp lại từ những điều thiết thực nhất.",
      "Mình chọn xây dựng nhịp sống trên nền tảng chân thật và vừa sức thay vì cố gồng giữ vẻ hoàn hảo."
    ],
    "prohibitedClaims": [
      "tiên đoán tai họa, thiên tai, tai nạn hay tổn hại thể chất",
      "đe dọa sụp đổ cuộc sống"
    ]
  },
  {
    "id": "major-17-star",
    "number": 17,
    "nameVi": "Ánh Sao Hy Vọng",
    "nameEn": "The Star",
    "symbolicLine": "Khoảng dịu lành • Niềm tin điềm đạm • Hồi phục năng lượng trong trẻo",
    "semanticThemes": [
      "rest",
      "self-trust",
      "acceptance",
      "clarity"
    ],
    "fallbackMotif": "eight-point-star",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/d/db/RWS_Tarot_17_Star.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_17_Star.jpg",
      "fallbackSymbol": "✧",
      "altVi": "Lá bài XVII - Ánh Sao Hy Vọng (The Star): Biểu tượng của bầu trời đêm thanh tĩnh, sự dịu lại sau biến động và niềm hy vọng thực tế"
    },
    "core": {
      "light": [
        "Cảm giác nhẹ nhõm, lắng dịu dần sau một chặng căng thẳng",
        "Giữ niềm hy vọng điềm đạm gắn liền với từng bước nhỏ",
        "Chân thật, không cần gồng lên phòng vệ"
      ],
      "shadow": [
        "Mơ mộng quá xa rời các bước thực hành hàng ngày",
        "Ngại tin rằng mình xứng đáng có những ngày bình yên",
        "Quên giữ ranh giới khi chia sẻ năng lượng quá hào phóng"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Trong kết nối, Ánh Sao Hy Vọng mang đến bầu không khí dịu lành của sự cởi mở chân thành, không cần đóng kịch hay gồng cứng trước nhau.",
          "Sau những hiểu lầm hay căng thẳng, một chút thiện chí nhẹ nhàng có thể giúp không gian giữa hai người thông thoáng trở lại."
        ],
        "questions": [
          "Điều gì giúp bạn cảm thấy bình yên và không cần phòng thủ khi trò chuyện cùng người thương quý?",
          "Một hy vọng thực tế, giản dị nào về cách đồng hành sắp tới mà bạn muốn nuôi dưỡng?"
        ],
        "actions": [
          "Gửi một lời chia sẻ ấm áp, không mang theo kỳ vọng ép buộc phản hồi tức khắc.",
          "Cho phép câu chuyện giữa hai người có một khoảng thở nhẹ nhàng thay vì xoáy mãi vào điểm căng thẳng."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, lá bài này gợi lại nguồn cảm hứng trong trẻo và ý nghĩa dài hạn phía sau những đầu việc thường nhật.",
          "Nếu vừa đi qua một giai đoạn áp lực dồn dập, đây là lời nhắc cho phép bản thân hồi phục lại sự hứng khởi từng chút một."
        ],
        "questions": [
          "Điểm sáng ý nghĩa nào trong công việc hoặc định hướng nghề nghiệp vẫn khiến mắt bạn ánh lên sự quan tâm?",
          "Làm sao để bạn bảo vệ ngọn lửa hứng thú đó bằng một nhịp làm việc vừa sức hơn?"
        ],
        "actions": [
          "Ghi lại một khoảnh khắc công việc từng khiến bạn thấy có ý nghĩa để nhắc lại lý do mình bắt đầu.",
          "Dành 15 phút phác thảo nhẹ nhàng một ý tưởng bạn thật sự yêu thích mà chưa vội tự phê bình."
        ]
      },
      "study": {
        "reflection": [
          "Với việc học, Ánh Sao Hy Vọng làm dịu đi áp lực thi cử nghẹt thở và nhắc bạn rằng mỗi ngày hiểu thêm một chút đã là tiến trình đáng trân trọng.",
          "Tâm trí thông thoáng, bình tĩnh tiếp thu bài hiệu quả hơn tâm trí hoảng hốt rất nhiều."
        ],
        "questions": [
          "Mục tiêu học tập dài hạn nào đang là ngôi sao định hướng giúp bạn kiên trì qua những bài tập khô khan?",
          "Bạn có thể tự khích lệ mình bằng lời nói dịu dàng nào trước khi mở vở hôm nay?"
        ],
        "actions": [
          "Bắt đầu buổi học bằng việc đọc lại một phần bạn đã nắm vững để tạo đà tâm lý tích cực, bình tĩnh.",
          "Nghỉ mắt nhìn ra bầu trời hoặc khoảng xa vài phút để giải tỏa áp lực thị giác và tâm trí."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, lá bài này mang sắc thái bao dung, dịu lại sau những ngày bận rộn hoặc va chạm lời nói.",
          "Không cần mọi chuyện hoàn hảo ngay; chỉ một buổi tối yên ả bên nhau cũng đủ tiếp thêm hơi ấm."
        ],
        "questions": [
          "Khoảnh khắc bình yên nhỏ bé nào trong gia đình mà bạn muốn gìn giữ và nhân lên thêm?",
          "Sự dịu dàng nào từ phía bạn hôm nay có thể làm nhẹ bầu không khí chung?"
        ],
        "actions": [
          "Mang một chút không khí nhẹ nhàng vào nhà qua một lời hỏi thăm ân cần hoặc việc nhỏ chu đáo.",
          "Cho phép bản thân nghỉ ngơi thư thả trong không gian gia đình mà không mang theo lo âu công việc."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Ánh Sao Hy Vọng khích lệ niềm tin điềm tĩnh rằng bạn có thể từng bước sắp xếp lại nguồn lực ổn định hơn qua thời gian.",
          "Hy vọng lành mạnh ở đây đi liền với kế hoạch thực tế đều đặn, không phải sự trông chờ phép màu may rủi."
        ],
        "questions": [
          "Mục tiêu tài chính vừa sức nào trong 3-6 tháng tới mang lại cho bạn cảm giác an tâm và hướng tới?",
          "Khoản đầu tư nhỏ nào cho kiến thức hoặc sức khỏe đang mang lại giá trị lâu dài cho bạn?"
        ],
        "actions": [
          "Đặt một mục tiêu tiết kiệm nhỏ, hoàn toàn khả thi trong tuần này để nuôi dưỡng cảm giác tiến bộ đều đặn.",
          "Ghi nhận những gì bạn vẫn đang thu xếp ổn thỏa thay vì chỉ nhìn vào con số còn thiếu."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Về giá trị bản thân, hình ảnh dòng nước trong lành trên lá bài nhắc bạn trút bớt lớp bụi tự trách để thấy lại thiện chí và sự tử tế vốn có nơi mình.",
          "Bạn xứng đáng có những khoảng thời gian bình tâm và hy vọng nhẹ nhàng cho tương lai."
        ],
        "questions": [
          "Phẩm chất trong sáng, chân thành nào ở bản thân mà bạn vẫn giữ được qua nhiều thử thách?",
          "Điều gì giúp bạn tin tưởng trở lại vào khả năng tự chăm sóc và bước tiếp của chính mình?"
        ],
        "actions": [
          "Viết ba điều bạn trân trọng ở sự chân thành và bền bỉ của chính mình vào sổ tay.",
          "Dành một buổi tối nhẹ nhàng làm điều giúp tâm hồn bạn thấy thư thái, tươi mới trở lại."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Ngôi sao đêm không biến bầu trời thành ban ngày rực rỡ ngay lập tức, nhưng ánh sáng dịu của nó giúp người đi đường biết mình không lạc hướng.",
          "Giữa lúc chưa rõ hết mọi chuyện, giữ một niềm tin bình thản vào khả năng xoay xở từng bước của mình là điểm tựa rất quý."
        ],
        "questions": [
          "Đâu là 'ngôi sao định hướng' giản dị nhất giúp bạn giữ lòng ấm áp trong giai đoạn chưa rõ hết câu trả lời này?",
          "Tín hiệu tích cực nhỏ nào gần đây cho thấy mọi việc đang dần lắng dịu hơn trước?"
        ],
        "actions": [
          "Chọn một hy vọng thực tế, gần gũi và gắn nó với một hành động nhỏ 10 phút trong ngày mai.",
          "Hít thở sâu và thả lỏng đôi vai trước khi đi ngủ, tạm gác việc giải mã toàn bộ tương lai lại."
        ]
      },
      "general": {
        "reflection": [
          "Lá bài Ánh Sao Hy Vọng như một ngụm nước mát lành giữa hành trình: mời bạn thở phào nhẹ nhõm, làm dịu nhịp tim và nuôi dưỡng niềm hy vọng có căn cứ thực tế.",
          "Sự hồi phục êm đềm hôm nay chính là nền tảng cho sự sáng suốt ngày mai."
        ],
        "questions": [
          "Điều nhỏ bé nào trong cuộc sống hiện tại đang mang lại cho bạn cảm giác trong lành và hy vọng?",
          "Hôm nay bạn có thể làm gì để tiếp thêm chút năng lượng êm dịu cho chính mình?"
        ],
        "actions": [
          "Uống một cốc nước lọc mát lành, duỗi nhẹ cơ thể và dành 5 phút tận hưởng khoảng lặng yên bình.",
          "Ghi lại một điều tốt đẹp nhỏ đã diễn ra trong ngày dù rất giản dị."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Bạn đang bước vào hoặc đang rất cần một khoảng lắng dịu để hồi phục tinh thần sau những căng thẳng vừa qua.",
        "Một niềm hy vọng nhẹ nhàng hoặc mong muốn tìm lại ý nghĩa trong trẻo đang nâng đỡ bạn."
      ],
      "perspective": [
        "Hãy cho phép mình tin tưởng điềm đạm vào tiến trình hồi phục và trưởng thành từng bước nhỏ mà không cần vội vã.",
        "Sự chân thật và nhịp nghỉ ngơi êm dịu lúc này sẽ mang lại độ sáng tỏ tự nhiên."
      ],
      "nextStep": [
        "Hãy ưu tiên một hành động làm dịu và hồi phục năng lượng, kết hợp với một bước nhỏ hướng về điều bạn trân quý.",
        "Giữ niềm lạc quan thực tế: vừa nuôi dưỡng hy vọng, vừa bước đi đều đặn trên mặt đất."
      ]
    },
    "affirmations": [
      "Mình cho phép bản thân hồi phục nhẹ nhàng và giữ niềm tin điềm tĩnh vào từng bước nhỏ phía trước.",
      "Ngay giữa đêm yên, mình vẫn có thể tìm thấy hướng đi vừa sức và ấm áp."
    ],
    "prohibitedClaims": [
      "hứa hẹn phép màu tự động giải quyết mọi khó khăn",
      "cam đoan chữa khỏi trầm cảm hay lo âu lâm sàng"
    ]
  },
  {
    "id": "major-18-moon",
    "number": 18,
    "nameVi": "Ánh Trăng Mờ Sương",
    "nameEn": "The Moon",
    "symbolicLine": "Thông tin chưa rõ hết • Cảm xúc nhạy cảm • Chờ ánh sáng thực tế kiểm chứng",
    "semanticThemes": [
      "clarity",
      "patience",
      "acceptance",
      "self-trust"
    ],
    "fallbackMotif": "moon-reflection",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7f/RWS_Tarot_18_Moon.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_18_Moon.jpg",
      "fallbackSymbol": "☾",
      "altVi": "Lá bài XVIII - Ánh Trăng Mờ Sương (The Moon): Biểu tượng của con đường dưới ánh trăng mờ, nhắc phân biệt bóng sương lo âu với sự thật kiểm chứng"
    },
    "core": {
      "light": [
        "Thừa nhận dịu dàng rằng hiện tại thông tin chưa đủ sáng tỏ hết",
        "Nhận biết khi nào nỗi lo đang phóng đại cái bóng trong đêm mờ",
        "Đi từng bước chậm và kiểm chứng dữ kiện thực tế"
      ],
      "shadow": [
        "Suy diễn từ chi tiết mơ hồ thành kịch bản đáng sợ nhất",
        "Đưa ra quyết định lớn khi tâm trạng đang chao đảo lúc khuya muộn",
        "Nhầm lẫn cảm giác bất an nhất thời với sự thật khách quan"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Được diễn giải hoàn toàn an toàn, lá bài Ánh Trăng Mờ Sương không bao giờ khẳng định sự lừa dối như sự thật; nó chỉ phản ánh trạng thái thông tin chưa rõ ràng khiến tâm trí dễ tự thêu dệt nỗi lo.",
          "Dưới ánh trăng mờ, một chiếc bóng cây cũng dễ trông giống chướng ngại lớn; hỏi lại trực tiếp, nhẹ nhàng luôn tốt hơn tự đoán một mình."
        ],
        "questions": [
          "Điều đang làm bạn băn khoăn trong mối quan hệ đến từ sự việc cụ thể đã xác thực hay từ việc đoán ý qua tin nhắn ngắn?",
          "Câu hỏi bình tĩnh, rõ ràng nào có thể giúp hai bên làm sáng tỏ hiểu lầm thay vì âm thầm suy diễn?"
        ],
        "actions": [
          "Tránh kết luận vội vàng về ý định của người khác khi bạn chưa trao đổi trực tiếp trong lúc cả hai bình tĩnh.",
          "Viết tách riêng 'Điều người ấy thực sự nói/làm' và 'Điều mình đang tự lo sợ thêm' để bớt rối lòng."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, lá bài này xuất hiện khi bối cảnh dự án, thông báo hoặc định hướng còn nhiều điểm chưa rõ nét gây cảm giác bồn chồn.",
          "Khi bức tranh thông tin còn thiếu mảnh ghép, bước khôn ngoan nhất là đặt câu hỏi xác minh từng phần thay vì lo xa."
        ],
        "questions": [
          "Thông tin công việc cụ thể nào hiện vẫn đang mơ hồ và cần được hỏi lại bằng văn bản rõ ràng?",
          "Cảm giác bất an lúc này có bị khuếch đại bởi sự thiếu ngủ hoặc làm việc quá muộn không?"
        ],
        "actions": [
          "Ghi danh sách các điểm chưa rõ trong yêu cầu công việc để xác nhận lại với người phụ trách vào giờ làm việc.",
          "Không đưa ra quyết định nghỉ việc hay thay đổi lớn chỉ dựa trên tin đồn hành lang chưa kiểm chứng."
        ]
      },
      "study": {
        "reflection": [
          "Với việc học, Ánh Trăng Mờ Sương giống cảm giác mơ hồ khi đọc một chương phức tạp lúc đầu óc đã thấm mệt hoặc lo âu trước phòng thi.",
          "Khi bật đèn sáng bằng cách chia nhỏ từng khái niệm và xem ví dụ cụ thể, màn sương khó hiểu sẽ tan dần."
        ],
        "questions": [
          "Nỗi sợ đề thi hiện tại đang lớn hơn thực tế ở điểm nào do bạn chưa khoanh vùng rõ trọng tâm?",
          "Khung giờ ban ngày tỉnh táo nào sẽ giúp bạn đọc lại phần bài rối rắm này sáng sủa hơn lúc đêm khuya?"
        ],
        "actions": [
          "Gấp vở đi ngủ nếu đã khuya và tâm trí đang rối; hẹn xem lại phần bài đó dưới ánh sáng tỉnh táo sáng mai.",
          "Khoanh tròn chính xác thuật ngữ hoặc bước giải đang gây mơ hồ để tra cứu từng điểm một."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, đôi khi những nỗi lo không nói thành lời khiến các thành viên hiểu chệch ý tốt của nhau.",
          "Giữ sự điềm tĩnh và hỏi rõ nhu cầu thực tế giúp cả nhà tránh được những lo lắng dây chuyền không đáng có."
        ],
        "questions": [
          "Có sự hiểu nhầm ngầm nào trong nhà chỉ vì mỗi người tự đoán ý nhau mà chưa hỏi thẳng nhẹ nhàng không?",
          "Làm sao để bạn trấn an cảm xúc của chính mình trước khi lắng nghe nỗi lo của người thân?"
        ],
        "actions": [
          "Hỏi lại rõ ràng, ân cần để xác nhận đúng ý người thân thay vì suy luận qua thái độ thoáng qua.",
          "Giữ không gian buổi tối yên dịu, tránh bàn những chủ đề dễ gây lo âu sát giờ đi ngủ."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Ánh Trăng Mờ Sương là lời nhắc cực kỳ thiết thực: không tham gia hay chi tiền vào bất kỳ điều gì mà bạn còn thấy mập mờ, chưa hiểu rõ cơ chế và chi phí thực.",
          "Chờ cho mọi con số sáng tỏ dưới ánh sáng ban ngày luôn giúp bảo vệ nguồn lực an toàn."
        ],
        "questions": [
          "Điểm nào trong khoản chi hay đề xuất tài chính này vẫn còn mập mờ, thiếu con số cụ thể?",
          "Nỗi lo tiền bạc mơ hồ có giảm bớt nếu bạn ngồi ghi rõ các con số thực tế ra giấy không?"
        ],
        "actions": [
          "Tạm dừng mọi giao dịch mà thông tin chi phí, điều khoản chưa hoàn toàn minh bạch, dễ hiểu.",
          "Viết con số thu - chi thực tế ra giấy thay vì nhẩm tính mơ hồ trong đầu gây lo lắng."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Về giá trị bản thân, lá bài này nhắc rằng vào những ngày thiếu ngủ hoặc nhạy cảm, tâm trí rất dễ phủ một lớp sương bi quan lên những việc bạn vốn đang làm ổn.",
          "Cảm xúc chùng xuống buổi tối không phải là thước đo chính xác toàn bộ năng lực của bạn."
        ],
        "questions": [
          "Cảm giác tự nghi ngờ hôm nay có liên quan tới việc cơ thể đang mệt mỏi, thiếu nghỉ ngơi không?",
          "Bằng chứng thực tế nào trong quá khứ nhắc bạn rằng nỗi sợ hiện tại đang phóng đại hơn sự thật?"
        ],
        "actions": [
          "Nhắc mình câu nói giản dị: 'Cảm giác lo âu là có thật, nhưng kịch bản bi quan nó vẽ ra chưa chắc là sự thật.'",
          "Ưu tiên một giấc ngủ đủ giấc tối nay trước khi tự đánh giá bản thân hay tương lai."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Trên lá bài, con đường nhỏ vẫn tiếp tục vươn tới phía xa dù đi qua vùng trăng mờ: bạn chỉ cần bước chậm, nhìn kỹ từng mét đường thực tế thay vì đòi trời phải sáng rực ngay lập tức.",
          "Chờ thêm thông tin xác thực là cách ứng xử thông thái nhất trong sương mù."
        ],
        "questions": [
          "Đâu là phần sự thật chắc chắn bạn có thể chạm tay kiểm chứng, và đâu là cái bóng do trí tưởng tượng vẽ thêm?",
          "Điều gì giúp bạn giữ đôi chân vững trên thực tại tối nay thay vì trôi theo dòng suy diễn?"
        ],
        "actions": [
          "Tạm hoãn mọi kết luận lớn cho tới khi thu thập thêm được dữ kiện thực tế vào ban ngày.",
          "Làm một việc gắn với giác quan thực tại — uống nước ấm, gấp quần áo, viết tay — để kéo tâm trí về hiện tại."
        ]
      },
      "general": {
        "reflection": [
          "Biểu tượng Ánh Trăng Mờ Sương mời bạn dịu dàng với những ngày cảm xúc nhạy cảm và thông tin chưa rõ hết, đồng thời giữ thói quen kiểm chứng thực tế bình tĩnh.",
          "Không cần vội tin ngay mọi kịch bản lo âu nảy ra lúc tâm trí đang mỏi."
        ],
        "questions": [
          "Chuyện gì đang làm bạn băn khoăn mà thực ra chỉ cần hỏi lại rõ ràng hoặc chờ thêm vài ngày sẽ sáng tỏ?",
          "Bạn có đang suy nghĩ chuyện hệ trọng vào lúc cơ thể đã quá khuya và mệt không?"
        ],
        "actions": [
          "Tránh ra quyết định quan trọng sau 10 giờ tối; hãy ghi chú lại và xem xét vào buổi sáng tỉnh táo.",
          "Kiểm chứng lại một thông tin đang gây lo lắng bằng nguồn thực tế rõ ràng."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Tình huống hiện tại còn những điểm thông tin chưa rõ hết, hoặc cảm xúc nhạy cảm đang khiến mọi thứ trông mông lung hơn thực tế.",
        "Có thể tâm trí bạn đang hơi mỏi vì cố đoán trước những điều chưa đủ dữ kiện."
      ],
      "perspective": [
        "Hãy phân biệt nhẹ nhàng giữa cảm giác lo lắng nhất thời và các dữ kiện thực tế đã được kiểm chứng.",
        "Chấp nhận đi chậm từng bước nhỏ và chờ thêm ánh sáng thông tin rõ ràng sẽ giúp bạn tránh suy diễn quá đà."
      ],
      "nextStep": [
        "Hãy xác minh thông tin trực tiếp, rõ ràng vào lúc tỉnh táo và tránh kết luận vội vàng khi đang mệt.",
        "Chăm sóc giấc ngủ và neo tâm trí vào những dữ kiện thực tế chắc chắn trước mắt."
      ]
    },
    "affirmations": [
      "Mình có thể lắng nghe cảm xúc một cách dịu dàng mà không coi mọi nỗi lo mơ hồ là sự thật tất yếu.",
      "Khi thông tin chưa rõ hết, mình chọn bước chậm và kiểm chứng thực tế bình tĩnh."
    ],
    "prohibitedClaims": [
      "khẳng định bị phản bội hay lừa gạt như sự thật",
      "chẩn đoán rối loạn tâm thần hay hoang tưởng"
    ]
  },
  {
    "id": "major-19-sun",
    "number": 19,
    "nameVi": "Ánh Dương Sáng Tỏ",
    "nameEn": "The Sun",
    "symbolicLine": "Sự sáng tỏ giản dị • Năng lượng ấm áp • Niềm vui từ điều chân thật",
    "semanticThemes": [
      "clarity",
      "courage",
      "connection",
      "self-trust"
    ],
    "fallbackMotif": "warm-radiance",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/1/17/RWS_Tarot_19_Sun.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_19_Sun.jpg",
      "fallbackSymbol": "☼",
      "altVi": "Lá bài XIX - Ánh Dương Sáng Tỏ (The Sun): Biểu tượng của ánh sáng rõ ràng, sự giản dị chân thành và sinh lực ấm áp đời thường"
    },
    "core": {
      "light": [
        "Nhìn nhận vấn đề sáng rõ, giản dị không phức tạp hóa",
        "Đón nhận niềm vui đời thường một cách trọn vẹn",
        "Giao tiếp cởi mở, ấm áp và minh bạch"
      ],
      "shadow": [
        "Cố tỏ ra vui vẻ tích cực độc hại để che giấu lúc mệt",
        "Chủ quan bỏ qua chi tiết nhỏ cần lưu ý",
        "Ngại tận hưởng khoảnh khắc tốt đẹp vì lo xa"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Trong mối quan hệ, Ánh Dương Sáng Tỏ mang lại tinh thần cởi mở, minh bạch và giản dị: bớt đi những phép thử ngầm để nhường chỗ cho sự chia sẻ thẳng thắn, ấm áp.",
          "Niềm vui cùng nhau ở những khoảnh khắc rất đời thường là chất keo bền chặt tự nhiên."
        ],
        "questions": [
          "Câu chuyện giữa hai người sẽ đơn giản đi biết mấy nếu được nói ra trực tiếp dưới ánh sáng thiện chí?",
          "Khoảnh khắc vui vẻ, tự nhiên gần đây nhất trong kết nối của bạn là gì?"
        ],
        "actions": [
          "Bày tỏ trực tiếp, rõ ràng một lời khen hoặc sự trân trọng tới người đồng hành hôm nay.",
          "Rủ người thân thương cùng chia sẻ một hoạt động giản dị ngoài trời hoặc bữa ăn nhẹ nhàng."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, lá bài này gợi ý làm đơn giản và minh bạch hóa vấn đề đang bị nghĩ quá phức tạp, đồng thời ghi nhận xứng đáng những bước tiến bạn đã đạt được.",
          "Chia sẻ rõ tiến độ và kết quả một cách tự tin, khiêm tốn giúp sự hợp tác thông suốt hơn."
        ],
        "questions": [
          "Giải pháp trực diện, đơn giản nhất cho đầu việc hiện tại là gì nếu không tự làm phức tạp thêm?",
          "Thành quả công việc nhỏ nào gần đây bạn đã làm tốt mà chưa kịp dừng lại tự mỉm cười ghi nhận?"
        ],
        "actions": [
          "Trình bày ý tưởng hoặc câu hỏi công việc một cách ngắn gọn, sáng sủa, đi thẳng vào trọng tâm.",
          "Ghi lại 2 kết quả cụ thể bạn đã hoàn thành tốt trong tháng này để củng cố sự tự tin thực chất."
        ]
      },
      "study": {
        "reflection": [
          "Với học tập, Ánh Dương Sáng Tỏ là khoảnh khắc hiểu rõ bản chất vấn đề đến mức có thể giải thích lại thật giản dị.",
          "Học dưới không gian đủ ánh sáng và giữ tinh thần tích cực vừa phải giúp đầu óc linh hoạt hơn nhiều."
        ],
        "questions": [
          "Nếu giải thích bài học hôm nay cho một học sinh nhỏ tuổi hiểu được, ý cốt lõi nhất là gì?",
          "Phần môn học nào bạn thực sự nắm khá vững và có thể lấy làm điểm tựa tinh thần?"
        ],
        "actions": [
          "Mở rèm đón ánh sáng tự nhiên hoặc bật đủ đèn sáng cho góc bàn học của bạn.",
          "Tóm tắt lại kiến thức đang học thành 3 gạch đầu dòng sáng sủa, ngắn gọn nhất."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, lá bài này gợi nhắc hơi ấm của sự hiện diện giản dị, tiếng cười đời thường và sự rõ ràng không úp mở.",
          "Đôi khi một buổi sáng cuối tuần nắng ấm trò chuyện nhẹ nhàng tháo gỡ được nhiều khoảng cách hơn những cuộc bàn luận căng thẳng."
        ],
        "questions": [
          "Điều giản dị nào thường mang lại tiếng cười và sự dễ chịu cho không khí gia đình bạn?",
          "Bạn có thể mang sự rõ ràng, ấm áp nào vào cuộc trò chuyện hôm nay với người nhà?"
        ],
        "actions": [
          "Chia sẻ một tin vui nhỏ hoặc câu chuyện đời thường tích cực cùng người thân trong ngày.",
          "Giữ lời nói sáng rõ, thiện chí, không nói bóng gió khi trao đổi việc chung trong nhà."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Ánh Dương Sáng Tỏ đại diện cho sổ sách minh bạch, rõ ràng từng con số và niềm vui biết trân trọng những tiện nghi giản dị đang có.",
          "Khi mọi khoản thu chi được đưa ra ánh sáng rõ ràng, nỗi sợ mơ hồ tự khắc giảm đi nhiều."
        ],
        "questions": [
          "Việc nhìn rõ con số thực tế giúp bạn thấy yên tâm hơn ở điểm nào so với việc né tránh kiểm tra?",
          "Niềm vui lành mạnh, không tốn kém nào đang làm giàu thêm chất lượng ngày sống của bạn?"
        ],
        "actions": [
          "Kiểm tra nhanh và ghi rõ ràng bảng thu chi hiện tại ở nơi dễ nhìn, minh bạch.",
          "Tận hưởng một hoạt động miễn phí giàu năng lượng như tắm nắng sớm, dạo công viên hoặc vận động nhẹ."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Về giá trị bản thân, lá bài này mời bạn bước ra khỏi góc tự ti khép kín để đứng dưới ánh sáng tự nhiên với đúng con người thật của mình.",
          "Bạn không cần cố gồng tỏ ra lúc nào cũng rạng rỡ, nhưng bạn hoàn toàn được phép tận hưởng niềm vui khi có điều tốt lành đến."
        ],
        "questions": [
          "Bạn có hay ngại đón nhận lời khen chân thành hoặc tự làm nhỏ đi nỗ lực thực chất của mình không?",
          "Khi cho phép mình sống tự nhiên, điểm ấm áp dễ mến nào ở bạn thường tỏa ra rõ nhất?"
        ],
        "actions": [
          "Khi nhận được một lời cảm ơn hay ghi nhận hôm nay, hãy mỉm cười đáp 'Cảm ơn bạn' trọn vẹn thay vì phủ nhận.",
          "Dành 10 phút tiếp xúc ánh sáng ban ngày và vận động nhẹ để đánh thức sinh lực cơ thể."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Giữa lúc băn khoăn, Ánh Dương Sáng Tỏ gợi ý quay về phương án giản dị, minh bạch và ít vòng vo nhất.",
          "Nhiều khi câu trả lời hợp lý không nằm ở tầng phân tích rắc rối thứ mười, mà nằm ngay ở điều cơ bản đã rõ ràng từ đầu."
        ],
        "questions": [
          "Nếu gạt bớt những suy tính quá phức tạp, điều hiển nhiên rõ ràng nhất trước mắt bạn lúc này là gì?",
          "Phương án nào mang lại cảm giác quang minh, nhẹ lòng và ít phải giấu giếm gồng ép nhất?"
        ],
        "actions": [
          "Viết câu hỏi đang phân vân thành đúng một câu ngắn gọn nhất để thấy rõ trọng tâm.",
          "Chọn bước hành động minh bạch, đơn giản nhất có thể thực hiện ngay trong ban ngày."
        ]
      },
      "general": {
        "reflection": [
          "Lá bài Ánh Dương Sáng Tỏ mang đến nguồn ấm áp giản dị, khuyến khích sự minh bạch, chân thành và trân trọng những điều sáng lành đang hiện hữu.",
          "Đơn giản hóa suy nghĩ giúp ngày hôm nay thoáng đãng hơn rất nhiều."
        ],
        "questions": [
          "Khoảnh khắc ấm áp, rõ ràng nào trong ngày hôm nay bạn có thể dừng lại vài giây để cảm nhận trọn vẹn?",
          "Chuyện gì bạn đang vô tình làm phức tạp hóa trong khi có thể giải quyết giản dị hơn?"
        ],
        "actions": [
          "Ra ngoài đón chút nắng ấm hoặc mở thoáng cửa sổ cho không khí lưu thông trong phòng.",
          "Viết lại ba điều giản dị đang diễn ra suôn sẻ trong cuộc sống hiện tại của bạn."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Sự việc đang dần bước ra vùng sáng rõ hơn, hoặc bạn đang cần sự giản dị, minh bạch để xua bớt rối rắm.",
        "Nguồn năng lượng ấm áp, chân thành đang sẵn có quanh bạn nếu bạn không tự phức tạp hóa vấn đề."
      ],
      "perspective": [
        "Hãy thử nhìn câu chuyện theo hướng đơn giản, trực diện và ghi nhận những điểm sáng thực tế đã làm được.",
        "Sự rõ ràng chân thật — không tô vẽ cũng không bi quan hóa — sẽ giúp bạn nhẹ lòng nhất."
      ],
      "nextStep": [
        "Hãy chọn hành động minh bạch, giản dị nhất và cho phép bản thân đón nhận niềm vui đời thường hôm nay.",
        "Đưa vấn đề ra ánh sáng trao đổi thẳng thắn, thiện chí thay vì giữ trong bóng tối suy đoán."
      ]
    },
    "affirmations": [
      "Mình chọn sự giản dị, minh bạch và đón nhận những niềm vui bình dị trong ngày hôm nay.",
      "Mình được phép ghi nhận những bước tiến thực chất của bản thân bằng niềm tự hào ấm áp."
    ],
    "prohibitedClaims": [
      "đảm bảo thành công hoàn hảo không có rủi ro",
      "ép buộc tích cực độc hại phủ nhận nỗi buồn thật"
    ]
  },
  {
    "id": "major-20-judgement",
    "number": 20,
    "nameVi": "Tiếng Gọi Thức Tỉnh",
    "nameEn": "Judgement",
    "symbolicLine": "Nhìn lại chặng đường • Tha thứ cho quá khứ • Đáp lại điều thật sự có ý nghĩa",
    "semanticThemes": [
      "clarity",
      "acceptance",
      "release",
      "direction"
    ],
    "fallbackMotif": "awakening-bell",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/d/dd/RWS_Tarot_20_Judgement.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_20_Judgement.jpg",
      "fallbackSymbol": "🔔",
      "altVi": "Lá bài XX - Tiếng Gọi Thức Tỉnh (Judgement): Biểu tượng của sự tổng kết tỉnh thức, tự tha thứ cho chuyện cũ và bước sang định hướng ý nghĩa"
    },
    "core": {
      "light": [
        "Tổng kết bài học quá khứ bằng sự bao dung thay vì tự dằn vặt",
        "Nhận ra tiếng gọi rõ ràng về điều thực sự quan trọng với mình",
        "Sẵn sàng khép lại sự chần chừ để làm mới bản thân"
      ],
      "shadow": [
        "Tự phán xét nặng nề về những lựa chọn cũ khi chưa đủ kinh nghiệm",
        "Sợ ánh nhìn đánh giá của người ngoài hơn tiếng nói lương tâm mình",
        "Nghe thấy điều cần đổi thay nhưng cứ khất lần mãi"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Trong mối quan hệ, Tiếng Gọi Thức Tỉnh mời bạn nhìn lại toàn bộ chặng đường vừa qua bằng sự trung thực trưởng thành: rút ra bài học rõ ràng và buông bớt sự đay nghiến chuyện cũ.",
          "Khi thôi phán xét lỗi lầm nhỏ đã qua, bạn sẽ thấy rõ điều mối quan hệ này thực sự cần ở chặng tiếp theo."
        ],
        "questions": [
          "Sau tất cả những gì đã trải qua, nhận thức chín chắn nhất của bạn về nhu cầu kết nối hiện tại là gì?",
          "Có chuyện cũ nào cần được thực sự khép lại bằng sự tha thứ hoặc một cuộc nói chuyện rõ ràng để không nhắc đi nhắc lại nữa?"
        ],
        "actions": [
          "Ghi lại bài học sâu sắc nhất bạn hiểu thêm về cách yêu thương và tôn trọng nhau, rồi chọn không đào xới lại chuyện đã giải quyết.",
          "Chủ động mở lời chân thành nếu có một lời xin lỗi hoặc lời làm rõ văn minh bạn muốn hoàn tất."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, lá bài này gắn liền với thời điểm tổng kết chặng đường và lắng nghe xem định hướng nào thực sự đánh thức cảm giác có ý nghĩa trong bạn.",
          "Mọi thử nghiệm nghề nghiệp trước đây — dù thuận lợi hay vấp váp — đều góp dữ kiện quý cho bước định hướng trưởng thành hôm nay."
        ],
        "questions": [
          "Phần công việc nào khiến bạn cảm thấy mình đang đóng góp giá trị thực sự có ý nghĩa?",
          "Nếu ngừng tự trách về một ngã rẽ nghề nghiệp cũ, bạn thấy kinh nghiệm đó đang hỗ trợ gì cho hiện tại?"
        ],
        "actions": [
          "Viết bản tổng kết ngắn 3 điều bạn làm tốt nhất và muốn phát huy nhiều hơn trong chặng công việc tới.",
          "Thực hiện một bước chuẩn bị cụ thể cho hướng đi nghề nghiệp mà bạn đã trăn trở từ lâu."
        ]
      },
      "study": {
        "reflection": [
          "Với học tập, Tiếng Gọi Thức Tỉnh là lúc nhìn lại cả quá trình ôn luyện để đánh giá tổng thể thay vì hoảng hốt vì một chi tiết lẻ.",
          "Tha thứ cho những buổi lỡ trì hoãn hôm qua là cách nhanh nhất để bạn tỉnh táo bắt tay học tốt ngay từ hôm nay."
        ],
        "questions": [
          "Nhìn lại cả quá trình vừa qua, bạn đã trưởng thành hơn ở kỹ năng tự học nào?",
          "Mục tiêu thực chất nào phía sau kỳ thi hay khóa học này đang gọi bạn quay lại tập trung?"
        ],
        "actions": [
          "Khép lại sự tiếc nuối về những ngày chưa học được nhiều và lập kế hoạch thực tế từ đúng thời điểm hiện tại.",
          "Tổng hợp lại các trọng tâm lớn nhất của môn học để nắm bức tranh toàn cảnh trước khi đi vào chi tiết."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, lá bài này gợi mở sự bao dung với những thiếu sót con người của cả người thân lẫn chính bạn trong quá khứ.",
          "Hiểu rằng ở thời điểm cũ mỗi người chỉ hành xử theo giới hạn hiểu biết lúc ấy sẽ giúp lòng bạn nhẹ đi nhiều."
        ],
        "questions": [
          "Sự tự tha thứ hoặc thông cảm nào sẽ giúp bạn bước ra khỏi một nỗi ấm ức gia đình kéo dài?",
          "Cách hiện diện trưởng thành nào của bạn hôm nay phản ánh đúng con người bạn muốn trở thành?"
        ],
        "actions": [
          "Tách con người hiện tại của bạn ra khỏi những lời nhận xét cũ kỹ từ thuở thiếu thời.",
          "Chọn một hành động tử tế, rõ ràng phản ánh giá trị trưởng thành của bạn trong gia đình tuần này."
        ]
      },
      "finance": {
        "reflection": [
          "Về tài chính, Tiếng Gọi Thức Tỉnh mời bạn rà soát lại các quyết định chi tiêu cũ như bài học kinh nghiệm thực tế chứ không phải bản án tự dằn vặt.",
          "Tỉnh táo nhìn lại giúp bạn sắp xếp lại ưu tiên nguồn lực cho chặng mới lành mạnh hơn."
        ],
        "questions": [
          "Bài học quản lý nguồn lực thực tế nhất bạn rút ra từ năm vừa qua là gì?",
          "Thay đổi thói quen tài chính nào lúc này sẽ giúp bạn cảm thấy nhẹ nhõm và chủ động hơn?"
        ],
        "actions": [
          "Ghi lại một bài học chi tiêu thực tế từ thời gian qua và chuyển thành một quy tắc nhỏ dễ nhớ cho tháng này.",
          "Dành 15 phút rà soát tổng thể các cam kết tài chính hiện tại để chủ động kế hoạch sắp tới."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Trái với chữ 'phán xét' bề mặt, thông điệp sâu nhất của lá bài này với giá trị bản thân là sự tự giải phóng khỏi tòa án nội tâm khắt khe.",
          "Bạn có quyền tha thứ cho phiên bản chưa biết hết mọi chuyện của mình ngày trước và ngẩng đầu đi tiếp."
        ],
        "questions": [
          "Chuyện cũ nào bạn vẫn đang tự dằn vặt dù thực tế bạn đã rút ra bài học từ lâu rồi?",
          "Tiếng nói chân thật nào bên trong đang mời bạn sống gần hơn với điều mình trân quý?"
        ],
        "actions": [
          "Viết một lời tự tha thứ ngắn gọn cho một thiếu sót cũ: 'Lúc đó mình đã làm theo mức hiểu biết khi ấy; giờ mình đã học được cách tốt hơn.'",
          "Lắng nghe và ghi lại một mong muốn lành mạnh mà bạn từng gạt qua vì sợ người ngoài chê cười."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Khi đứng trước bước ngoặt, Tiếng Gọi Thức Tỉnh giúp làm lắng tiếng ồn phán xét xung quanh để bạn nghe rõ điều gì thực sự quan trọng với hành trình riêng của mình.",
          "Nhìn lại chặng đường đã đi qua thường cho thấy một sợi chỉ nhất quán về điều bạn thật sự quan tâm."
        ],
        "questions": [
          "Nếu nhìn lại từ khoảng cách 3 năm tới, điều gì trong tình huống hiện tại mới thực sự đáng để bạn bận tâm?",
          "Đâu là giá trị cốt lõi đang lên tiếng rõ nhất khi bạn gạt bớt nỗi sợ ánh nhìn người ngoài?"
        ],
        "actions": [
          "Viết ra 3 dấu mốc quan trọng đã qua và tìm điểm chung xem điều gì luôn mang lại cảm giác sống có ý nghĩa cho bạn.",
          "Thực hiện một bước nhỏ đáp lại ưu tiên thật sự của bạn trong tuần này."
        ]
      },
      "general": {
        "reflection": [
          "Biểu tượng Tiếng Gọi Thức Tỉnh như tiếng chuông trong trẻo buổi sớm: mời bạn khép lại sự tự trách cũ, nhìn nhận bài học bằng lòng bao dung và bước tiếp tỉnh thức.",
          "Mỗi ngày mới đều cho phép bạn chọn lại cách sống gần hơn với giá trị của mình."
        ],
        "questions": [
          "Điều gì trong cuộc sống gần đây đang nhắc bạn thức tỉnh khỏi thói quen sống tự động vội vã?",
          "Bài học trưởng thành nào thời gian qua bạn cảm thấy biết ơn vì đã nhận ra?"
        ],
        "actions": [
          "Dành 10 phút nhìn lại tuần qua với hai câu hỏi: 'Điều gì có ý nghĩa?' và 'Điều gì mình sẵn sàng buông lại phía sau?'.",
          "Bắt đầu một việc nhỏ có ý nghĩa mà bạn đã tự nhủ 'để hôm khác' nhiều lần."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Bạn đang ở thời điểm nhìn lại, tổng kết một chặng đường cũ hoặc nghe thấy nhu cầu đổi mới định hướng sống có ý nghĩa hơn.",
        "Áp lực tự phán xét về chuyện đã qua có thể đang cần được chuyển hóa thành bài học bao dung."
      ],
      "perspective": [
        "Hãy thay sự tự trách khắt khe bằng việc rút ra bài học thực tế và cho phép bản thân khép lại quá khứ.",
        "Lắng nghe điều thật sự có ý nghĩa với bạn lúc này quan trọng hơn chạy theo lời bàn tán bên ngoài."
      ],
      "nextStep": [
        "Hãy tổng kết ngắn bài học từ giai đoạn vừa qua, tự tha thứ cho thiếu sót cũ và bước một bước nhỏ theo hướng bạn trân trọng.",
        "Đáp lại ưu tiên quan trọng đang lên tiếng trong lòng bằng một hành động cụ thể, vừa sức."
      ]
    },
    "affirmations": [
      "Mình tha thứ cho những bước vụng về cũ và mang theo bài học trưởng thành để đi tiếp.",
      "Mình có quyền lắng nghe điều thật sự có ý nghĩa với cuộc sống riêng của mình."
    ],
    "prohibitedClaims": [
      "tuyên bố phán xét đạo đức siêu nhiên",
      "khẳng định sứ mệnh định mệnh bắt buộc từ bỏ trách nhiệm thực tế"
    ]
  },
  {
    "id": "major-21-world",
    "number": 21,
    "nameVi": "Sự Trọn Vẹn",
    "nameEn": "The World",
    "symbolicLine": "Hoàn tất một chu kỳ • Tích hợp bài học • Trân trọng chặng đường đã đi",
    "semanticThemes": [
      "acceptance",
      "self-trust",
      "connection",
      "release"
    ],
    "fallbackMotif": "laurel-wreath",
    "image": {
      "remoteUrl": "https://upload.wikimedia.org/wikipedia/commons/f/ff/RWS_Tarot_21_World.jpg",
      "attribution": "Pamela Colman Smith (1909), Rider–Waite Tarot — Public Domain, Wikimedia Commons",
      "sourcePage": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_21_World.jpg",
      "fallbackSymbol": "◯",
      "altVi": "Lá bài XXI - Sự Trọn Vẹn (The World): Biểu tượng của vòng nguyệt quế khép tròn một chặng hành trình và sự hòa hợp các mảnh ghép trải nghiệm"
    },
    "core": {
      "light": [
        "Hoàn tất gọn gàng một chặng đường và ghi nhận quãng xa mình đã đi",
        "Tích hợp cả niềm vui lẫn thử thách thành sự trưởng thành trọn vẹn",
        "Cảm giác hài hòa với vị trí hiện tại trước khi mở chu kỳ mới"
      ],
      "shadow": [
        "Vội lao ngay sang mục tiêu tiếp theo mà quên dừng lại ghi nhận",
        "Ngại khép lại bước cuối cùng vì cầu toàn chi tiết nhỏ",
        "Nghĩ rằng trọn vẹn nghĩa là không bao giờ còn biến động mới"
      ]
    },
    "contexts": {
      "relationship": {
        "reflection": [
          "Trong kết nối, Sự Trọn Vẹn gợi nhắc cảm giác bình an khi hai người tôn trọng sự độc lập hoàn chỉnh của nhau thay vì đòi hỏi nửa kia phải lấp đầy mọi khoảng trống.",
          "Nếu một giai đoạn trong mối quan hệ vừa đi qua thử thách, đây là lúc ghi nhận sự trưởng thành chung mà cả hai đã vun đắp."
        ],
        "questions": [
          "Điều gì giúp bạn cảm thấy tự mình vốn đã là một con người trọn vẹn khi bước vào sự đồng hành cùng người khác?",
          "Chặng đường vừa qua trong các mối quan hệ đã giúp bức tranh hiểu mình của bạn đầy đặn thêm như thế nào?"
        ],
        "actions": [
          "Dành lời cảm ơn chân thành cho một người đồng hành hoặc bạn bè đã đi cùng bạn qua chặng vừa rồi.",
          "Nuôi dưỡng một niềm vui cá nhân độc lập để giữ sự cân bằng lành mạnh trong mối quan hệ."
        ]
      },
      "career": {
        "reflection": [
          "Ở công việc, lá bài cuối của bộ Ẩn Chính mời bạn hoàn tất những mảnh ghép cuối cùng của một đầu việc đang dang dở và dừng lại ghi nhận thành quả thực tế.",
          "Bạn đã tích lũy được nhiều mảnh ghép kỹ năng đa dạng để tạo nên bức tranh năng lực vững vàng hơn trước."
        ],
        "questions": [
          "Đầu việc nào đã đi được 90% quãng đường và chỉ cần một nhịp hoàn thiện gọn gàng nữa để khép lại trọn vẹn?",
          "Nhìn lại 1 năm qua, những mảnh ghép kinh nghiệm tưởng rời rạc đang kết nối hỗ trợ nhau như thế nào?"
        ],
        "actions": [
          "Hoàn thiện nốt khâu cuối cùng của một công việc đang gần xong thay vì mở thêm việc mới cùng lúc.",
          "Dành vài phút lưu trữ gọn gàng sản phẩm hoặc ghi nhận cột mốc công việc vừa hoàn thành."
        ]
      },
      "study": {
        "reflection": [
          "Với học tập, Sự Trọn Vẹn đại diện cho việc xâu chuỗi các chương lẻ thành bức tranh tổng thể mạch lạc.",
          "Đừng quên tự thưởng cho mình một khoảng nghỉ xứng đáng mỗi khi khép lại trọn vẹn một chặng ôn luyện."
        ],
        "questions": [
          "Các chủ đề bạn đã học gần đây kết nối với nhau thành bức tranh tổng quát như thế nào?",
          "Bạn đã cho phép mình mỉm cười ghi nhận chặng ôn tập vừa hoàn tất chưa hay lập tức tự tạo áp lực mới?"
        ],
        "actions": [
          "Vẽ một sơ đồ tổng kết ngắn kết nối các phần chính của môn học trên một trang giấy.",
          "Tự dành tặng bản thân một buổi nghỉ ngơi trọn vẹn sau khi hoàn thành mục tiêu học tập đã đề ra."
        ]
      },
      "family": {
        "reflection": [
          "Trong gia đình, lá bài này gợi cảm giác ấm áp của sự chấp nhận thực tế: không gia đình nào hoàn hảo như tranh vẽ, nhưng sự thấu hiểu giúp bức tranh chung vẫn trọn vẹn theo cách riêng.",
          "Giữ được cả biên giới cá nhân lành mạnh lẫn sự gắn bó thân tình là dấu mốc trưởng thành đáng quý."
        ],
        "questions": [
          "Điều bình dị nào trong gia đình hiện tại khiến bạn thấy biết ơn khi nhìn bằng đôi mắt bao dung?",
          "Bạn đã dung hòa tốt hơn giữa cuộc sống riêng và tình thân ở điểm nào so với trước kia?"
        ],
        "actions": [
          "Hiện diện trọn vẹn trong một bữa ăn hoặc cuộc trò chuyện ngắn cùng gia đình mà không vướng bận việc khác.",
          "Chấp nhận nhẹ nhàng một nét khác biệt tính cách nhỏ của người thân như một phần tự nhiên của bức tranh chung."
        ]
      },
      "finance": {
        "reflection": [
          "Về nguồn lực, Sự Trọn Vẹn nhắc về cảm giác biết đủ lành mạnh và việc khép gọn các khoản tồn đọng nhỏ để bức tranh tài chính ngăn nắp.",
          "Khi biết trân trọng những gì mình đã tự tay gây dựng được, bạn sẽ hoạch định chặng tiếp theo bằng sự điềm đạm thay vì thiếu thốn lo âu."
        ],
        "questions": [
          "Thành quả tự lập nào về đời sống vật chất hiện tại mà phiên bản của bạn vài năm trước từng rất mong ước?",
          "Khoản thanh toán hay ghi chép nhỏ nào cần hoàn tất để tháng này khép lại gọn gàng?"
        ],
        "actions": [
          "Thanh toán hoặc đối soát dứt điểm một hóa đơn, khoản chi nhỏ còn tồn đọng trong tuần.",
          "Viết ra ba điều đủ đầy thực tế trong đời sống hiện tại mà bạn đang thụ hưởng mỗi ngày."
        ]
      },
      "selfWorth": {
        "reflection": [
          "Về giá trị bản thân, Sự Trọn Vẹn khẳng định dịu dàng rằng bạn không phải một dự án lỗi cần sửa chữa mãi mới được phép sống bình yên.",
          "Ngay trong lúc vẫn đang học hỏi thêm mỗi ngày, con người bạn hôm nay đã có sự trọn vẹn đáng trân trọng của riêng chặng này."
        ],
        "questions": [
          "Nếu ngừng đợi 'đến khi đạt được X mình mới thấy đủ tốt', hôm nay bạn có thể trân trọng bản thân ở điều gì?",
          "Cả những vết xước trải nghiệm lẫn những thành công nhỏ đã hợp lại tạo nên sự chín chắn nào nơi bạn?"
        ],
        "actions": [
          "Nhìn lại hành trình 12 tháng qua và viết lời cảm ơn chân thành dành cho sức bền của chính mình.",
          "Cho phép mình khép lại ngày hôm nay với cảm giác 'như vậy là vừa đủ cho một ngày cố gắng'."
        ]
      },
      "uncertainty": {
        "reflection": [
          "Ngay cả khi chu kỳ mới phía trước chưa mở hết, Sự Trọn Vẹn mời bạn dừng lại hoàn tất chu đáo những gì đang thuộc về chặng hiện tại.",
          "Khép gọn từng vòng việc nhỏ tạo nên cảm giác vững tâm tự nhiên trước khi bước sang vòng mới."
        ],
        "questions": [
          "Vòng tròn công việc hay cảm xúc nào ở hiện tại bạn có thể khép lại gọn gàng trước khi lo chuyện chặng sau?",
          "Nhìn rộng ra toàn cảnh đời sống lúc này, những mảng nào vẫn đang nâng đỡ bạn rất ổn định?"
        ],
        "actions": [
          "Chọn một việc nhỏ đang làm dở dang và hoàn tất trọn vẹn từ đầu tới cuối trong hôm nay.",
          "Dành 5 phút cuối ngày thở chậm và ghi nhận những điều đã êm xuôi trước khi nghỉ ngơi."
        ]
      },
      "general": {
        "reflection": [
          "Lá bài Sự Trọn Vẹn khép lại 22 biểu tượng bằng lời nhắc trân trọng quãng đường bạn đã đi qua, hoàn tất nhẹ nhàng việc trước mắt và đón nhận bản thân như một chỉnh thể đang trưởng thành.",
          "Sự trọn vẹn đời thường nằm ở cảm giác hiện diện đủ đầy ngay trong khoảnh khắc này."
        ],
        "questions": [
          "Chặng đường vừa qua đáng để bạn dừng lại ghi nhận và mỉm cười tự hào ở điểm nào?",
          "Mảnh ghép nhỏ nào nếu hoàn tất nốt hôm nay sẽ giúp lòng bạn thấy gọn gàng, thanh thản?"
        ],
        "actions": [
          "Hoàn thành dứt điểm một việc nhỏ đang dang dở rồi dành thời gian nghỉ ngơi trọn vẹn không vướng bận.",
          "Viết một câu tổng kết ấm áp cho ngày hôm nay để khép lại khoảng lặng của riêng bạn."
        ]
      }
    },
    "positionMeanings": {
      "influence": [
        "Một chu kỳ trải nghiệm hoặc đầu việc quan trọng đang tiến gần điểm hoàn tất và tích hợp bài học.",
        "Bạn đã đi được một quãng xa hơn bạn nghĩ và đang cần dừng lại ghi nhận bức tranh toàn cảnh."
      ],
      "perspective": [
        "Hãy nhìn cả thuận lợi lẫn vấp váp vừa qua như những mảnh ghép hợp lại làm nên sự vững vàng hiện tại của bạn.",
        "Sự trọn vẹn không đòi hỏi hoàn hảo tuyệt đối, mà nằm ở việc biết đủ và khép gọn từng chặng vừa sức."
      ],
      "nextStep": [
        "Hãy hoàn tất gọn gàng phần việc cuối đang dang dở và dành cho bản thân một nhịp ghi nhận xứng đáng.",
        "Tích hợp bài học đã qua vào hiện tại rồi thong thả mở trang mới khi đã nghỉ ngơi đủ."
      ]
    },
    "affirmations": [
      "Mình trân trọng quãng đường đã đi qua và ghi nhận sự trưởng thành của bản thân ở hiện tại.",
      "Mình có thể khép lại từng chặng nhỏ một cách gọn gàng, bình tâm mà không đòi hỏi sự hoàn hảo tuyệt đối."
    ],
    "prohibitedClaims": [
      "tuyên bố kết thúc mọi thử thách cuộc đời mãi mãi",
      "hứa hẹn viên mãn tuyệt đối không cần nỗ lực"
    ]
  }
];
  return { TAROT_CARDS };
});
