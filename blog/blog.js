(function () {
  "use strict";

  const STORAGE_KEY = "vttl_blog_posts_v7";

  const SEED_POSTS = [
    {
      id: "seed-1",
      date: "2026-12-20",
      category: "Chữa lành",
      energyTag: "Tĩnh Tâm • Buông Nhẹ",
      readTime: "3 phút đọc",
      title: "Học Cách Ngừng Tự Khắt Khe Với Chính Mình Khi Năm Cũ Dần Khép Lại",
      excerpt: "Cuối năm thường khiến chúng ta nhìn lại những điều chưa trọn vẹn. Nhưng bạn đã đi xa hơn rất nhiều so với những gì tâm trí mệt mỏi đang kể.",
      sections: [
        {
          heading: "VÌ SAO CUỐI NĂM DỄ KÍCH HOẠT SỰ TỰ TRÁCH?",
          content: "Khi đứng trước ranh giới chuyển giao của năm cũ sang năm mới, tâm trí có xu hướng **so sánh kỳ vọng ban đầu với thực tế hiện tại**. Điều này vô tình che lấp đi hàng trăm nỗ lực âm thầm mà bạn đã bền bỉ đi qua mỗi ngày."
        },
        {
          heading: "BA BƯỚC ÔM ẤP LẠI BẢN THÂN TỐI NAY",
          content: "1. Viết ra **3 điều nhỏ** bạn đã làm được trong năm qua dù chẳng ai vỗ tay.\n2. Tha thứ cho 1 phiên bản còn vụng về của chính mình — *lúc ấy bạn đã làm tốt nhất trong giới hạn năng lượng của bạn rồi*.\n3. Cho phép bản thân được ngủ sớm hơn 30 phút và tắt bớt những so sánh không cần thiết."
        }
      ],
      affirmation: "Mình đang đi đúng nhịp độ của riêng mình. Mỗi hơi thở êm là một khởi đầu dịu dàng mới."
    },
    {
      id: "seed-2",
      date: "2026-12-19",
      category: "Tử Vi",
      energyTag: "Bản Lĩnh • Chuyển Hóa",
      readTime: "4 phút đọc",
      title: "Sát Phá Tham Không Đáng Sợ: Nghệ Thuật Chuyển Hóa Bão Giông Thành Bản Lĩnh",
      excerpt: "Trong Tử Vi Đẩu Số, bộ ba Thất Sát – Phá Quân – Tham Lang thường gắn với biến động. Nhưng chính biến động lại là lò luyện nên những người tiên phong.",
      sections: [
        {
          heading: "BẢN CHẤT CỦA NĂNG LƯỢNG SÁT – PHÁ – THAM",
          content: "**Thất Sát** mang sự quyết đoán độc lập, **Phá Quân** phá bỏ khuôn cũ để tái sinh, còn **Tham Lang** là khát vọng trải nghiệm và kết nối. Khi đi cùng nhau, chúng tạo ra sức bật hành động cực lớn."
        },
        {
          heading: "CHÌA KHÓA GIỮ CÂN BẰNG TRONG ĐỜI SỐNG THỰC TẾ",
          content: "Thay vì chống lại sự thay đổi, người mang cách cục này nên rèn *kỷ luật tài chính* và giữ một không gian tĩnh tâm mỗi tuần. Khi nội tâm vững, mọi biến động bên ngoài đều hóa thành bàn đạp."
        }
      ],
      affirmation: "Sức mạnh thật sự của mình không nằm ở việc tránh né sóng gió, mà ở sự bình tĩnh ngay giữa cơn sóng."
    },
    {
      id: "seed-3",
      date: "2026-12-18",
      category: "Tarot",
      energyTag: "Nhận Thức • Ranh Giới",
      readTime: "3 phút đọc",
      title: "Bài Học Từ Lá The Hermit: Im Lặng Không Phải Là Cô Độc",
      excerpt: "Có những giai đoạn vũ trụ kéo chúng ta lùi lại khỏi đám đông không phải để bỏ rơi, mà để ngọn đèn bên trong đủ sáng soi rõ con đường kế tiếp.",
      sections: [
        {
          heading: "KHI NÀO BẠN CẦN NĂNG LƯỢNG THE HERMIT?",
          content: "Khi bạn hỏi ý kiến quá nhiều người nhưng vẫn thấy **rối bời hơn**. Đó là tín hiệu cho thấy câu trả lời không nằm ngoài kia — nó đang chờ bạn *ngồi yên đủ lâu để lắng nghe chính mình*."
        },
        {
          heading: "GỢI Ý THỰC HÀNH 10 PHÚT",
          content: "Tắt thông báo điện thoại, pha một ly trà ấm và trả lời thật lòng câu hỏi: **Nếu không sợ ai đánh giá, bước tiếp theo mình muốn chọn là gì?**"
        }
      ],
      affirmation: "Trong sự tĩnh lặng, mình tìm thấy sự sáng tỏ dịu dàng nhất."
    }
  ];

  function getEndpoint() {
    const url = (typeof window !== "undefined" && window.VTTL_CLOUD_ENDPOINT) || "";
    return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/.test(String(url).trim())
      ? String(url).trim()
      : "";
  }

  function getAuthUser() {
    try {
      const raw = localStorage.getItem("vttl_auth_user_v3");
      return raw ? JSON.parse(raw) : null;
    } catch (_e) {
      return null;
    }
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMd(s) {
    let out = escapeHtml(s);
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong style='color:#fff3d1;'>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em style='color:#c9d6f5;'>$1</em>");
    out = out.replace(/\n/g, "<br>");
    return out;
  }

  function loadLocalPosts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed) && parsed.length) return parsed;
    } catch (_e) {}
    return [];
  }

  function saveLocalPosts(posts) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch (_e) {}
  }

  let allPosts = SEED_POSTS.slice();
  let activeCat = "Tất cả";

  function mergePosts(incoming) {
    const map = new Map();
    incoming.concat(SEED_POSTS).forEach(function (p) {
      if (p && p.id && !map.has(p.id)) map.set(p.id, p);
    });
    allPosts = Array.from(map.values()).sort(function (a, b) {
      return String(b.date || "").localeCompare(String(a.date || ""));
    });
  }

  async function fetchCloudPosts() {
    mergePosts(loadLocalPosts());
    renderChips();
    renderGrid();

    const url = getEndpoint();
    if (!url) return;
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "listBlogPosts" })
      });
      const data = await resp.json();
      if (data && data.ok && Array.isArray(data.posts)) {
        mergePosts(data.posts.concat(loadLocalPosts()));
        renderChips();
        renderGrid();
      }
    } catch (_err) {}
  }

  function renderChips() {
    const el = document.getElementById("bl-chips");
    if (!el) return;
    const cats = ["Tất cả"].concat(Array.from(new Set(allPosts.map(function (p) { return p.category || "Chữa lành"; }))));
    el.innerHTML = cats.map(function (c) {
      return '<button type="button" class="bl-chip' + (c === activeCat ? " active" : "") + '" data-cat="' + escapeHtml(c) + '">' + escapeHtml(c) + "</button>";
    }).join("");
    el.querySelectorAll(".bl-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-cat");
        renderChips();
        renderGrid();
      });
    });
  }

  function renderArticleHtml(post) {
    const secs = (post.sections || []).map(function (sec) {
      return '<div class="bl-article-sec"><h3>' + escapeHtml(String(sec.heading || "").toUpperCase()) + '</h3><div>' + formatMd(sec.content || "") + "</div></div>";
    }).join("");
    return [
      post.energyTag ? '<div class="bl-badge" style="margin-bottom:10px;">✦ ' + escapeHtml(post.energyTag) + "</div>" : "",
      '<h2 class="bl-article-title">' + escapeHtml(String(post.title || "").toUpperCase()) + "</h2>",
      post.excerpt ? '<div class="bl-article-lead">' + formatMd(post.excerpt) + "</div>" : "",
      secs,
      post.affirmation ? '<blockquote class="bl-affirmation">“' + formatMd(post.affirmation) + '”</blockquote>' : ""
    ].join("");
  }

  function openReader(post) {
    const overlay = document.getElementById("bl-reader-overlay");
    document.getElementById("bl-reader-meta").textContent = (post.category || "Blog") + " • " + (post.date || "") + (post.readTime ? " • " + post.readTime : "");
    document.getElementById("bl-reader-body").innerHTML = renderArticleHtml(post);
    overlay.classList.add("open");
  }

  function renderGrid() {
    const grid = document.getElementById("bl-grid");
    const q = (document.getElementById("bl-search").value || "").trim().toLowerCase();
    const filtered = allPosts.filter(function (p) {
      if (activeCat !== "Tất cả" && p.category !== activeCat) return false;
      if (!q) return true;
      return (p.title + " " + p.excerpt + " " + p.category + " " + (p.energyTag || "")).toLowerCase().includes(q);
    });
    if (!filtered.length) {
      grid.innerHTML = '<div class="bl-notice" style="grid-column:1/-1;">Chưa có bài viết nào khớp với bộ lọc hiện tại.</div>';
      return;
    }
    grid.innerHTML = filtered.map(function (p, i) {
      return [
        '<article class="bl-card" data-id="' + escapeHtml(p.id) + '" style="animation-delay:' + (i * 0.04) + 's">',
        '  <div>',
        '    <div class="bl-card-top">',
        '      <span class="bl-badge">' + escapeHtml(p.category || "Chữa lành") + '</span>',
        '      <span class="bl-date">' + escapeHtml(p.date || "") + '</span>',
        '    </div>',
        '    <h2 class="bl-card-title">' + escapeHtml(p.title) + '</h2>',
        '    <p class="bl-card-excerpt">' + escapeHtml(p.excerpt) + '</p>',
        '  </div>',
        '  <div class="bl-card-foot">',
        '    <span>' + escapeHtml(p.readTime || "3 phút đọc") + '</span>',
        '    <strong>Đọc bài →</strong>',
        '  </div>',
        '</article>'
      ].join("");
    }).join("");

    grid.querySelectorAll(".bl-card").forEach(function (card) {
      card.addEventListener("click", function () {
        const id = card.getAttribute("data-id");
        const found = allPosts.find(function (x) { return x.id === id; });
        if (found) openReader(found);
      });
    });
  }

  function buildBlogPrompt() {
    const dateVal = document.getElementById("bl-gen-date").value || new Date().toISOString().slice(0, 10);
    const cat = document.getElementById("bl-gen-cat").value || "Chữa lành";
    const topic = document.getElementById("bl-gen-topic").value.trim() || "Thông điệp chữa lành & chiêm nghiệm năng lượng ngày " + dateVal;
    return [
      "Bạn là biên tập viên cao cấp về Chữa Lành & Huyền Học Đông – Tây (giọng văn sâu sắc, ấm áp, tinh tế, thực tế, không mê tín).",
      "Dựa trên kho tài liệu trong NotebookLM này, hãy viết 1 BÀI BLOG ĐĂNG HẰNG NGÀY cho ngày " + dateVal + ".",
      "- Chuyên mục: " + cat,
      "- Chủ đề trọng tâm: " + topic,
      "",
      "YÊU CẦU ĐẦU RA (BẮT BUỘC CHỈ TRẢ VỀ DUY NHẤT 1 KHỐI JSON HỢP LỆ, dùng **in đậm** và *in nghiêng* trong nội dung):",
      "{",
      '  "date": "' + dateVal + '",',
      '  "category": "' + cat + '",',
      '  "energyTag": "2-3 từ khóa năng lượng (VD: Tĩnh Tâm • Khai Mở)",',
      '  "readTime": "3 phút đọc",',
      '  "title": "TIÊU ĐỀ BÀI BLOG VIẾT HOA THU HÚT & SÂU SẮC",',
      '  "excerpt": "Đoạn mở đầu ngắn 1-2 câu chạm cảm xúc để hiện ngoài thẻ bài.",',
      '  "sections": [',
      '    { "heading": "TIÊU ĐỀ MỤC 1 VIẾT HOA", "content": "Nội dung phân tích sâu, có thể dùng **in đậm** và *in nghiêng*..." },',
      '    { "heading": "TIÊU ĐỀ MỤC 2 VIẾT HOA", "content": "Góc nhìn ứng dụng thực tế vào cuộc sống..." },',
      '    { "heading": "TIÊU ĐỀ MỤC 3 VIẾT HOA", "content": "Bài thực hành nhỏ dịu dàng cho hôm nay..." }',
      "  ],",
      '  "affirmation": "Một câu khẳng định chữa lành ngắn gọn để người đọc mang theo suốt ngày."',
      "}"
    ].join("\n");
  }

  function parseBlogJson(raw) {
    let clean = String(raw || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    const s = clean.indexOf("{"), e = clean.lastIndexOf("}");
    if (s >= 0 && e > s) clean = clean.slice(s, e + 1);
    const data = JSON.parse(clean);
    if (!data || !data.title || !Array.isArray(data.sections)) {
      throw new Error("Thiếu trường title hoặc sections");
    }
    return data;
  }

  function init() {
    document.getElementById("bl-gen-date").value = new Date().toISOString().slice(0, 10);
    document.getElementById("bl-search").addEventListener("input", renderGrid);

    document.getElementById("bl-reader-close").addEventListener("click", function () {
      document.getElementById("bl-reader-overlay").classList.remove("open");
    });
    document.getElementById("bl-reader-overlay").addEventListener("click", function (e) {
      if (e.target.id === "bl-reader-overlay") e.target.classList.remove("open");
    });

    const adminOverlay = document.getElementById("bl-admin-overlay");
    const openAdminBtn = document.getElementById("bl-open-admin-btn");
    const fb = document.getElementById("bl-admin-feedback");

    // Hide Admin button for non-admins (still keep accessible if they sign in as admin)
    const user = getAuthUser();
    if (!user || user.role !== "admin") {
      openAdminBtn.style.display = "none";
    }

    openAdminBtn.addEventListener("click", function () {
      adminOverlay.classList.add("open");
    });
    document.getElementById("bl-admin-close").addEventListener("click", function () {
      adminOverlay.classList.remove("open");
    });
    adminOverlay.addEventListener("click", function (e) {
      if (e.target === adminOverlay) adminOverlay.classList.remove("open");
    });

    document.getElementById("bl-copy-prompt-btn").addEventListener("click", function () {
      const prompt = buildBlogPrompt();
      navigator.clipboard.writeText(prompt).then(function () {
        fb.innerHTML = '<div class="bl-toast">📋 Đã copy Prompt chuẩn NotebookLM! Hãy dán vào NotebookLM, sau đó copy JSON dán lại vào ô bên dưới.</div>';
      }).catch(function () {
        fb.innerHTML = '<div class="bl-toast err">Không copy tự động được, hãy kiểm tra quyền clipboard.</div>';
      });
    });

    document.getElementById("bl-preview-json-btn").addEventListener("click", function () {
      try {
        const post = parseBlogJson(document.getElementById("bl-json-input").value);
        fb.innerHTML = '<div style="margin-top:14px;padding:18px;border-radius:14px;border:1px solid rgba(223,170,91,0.35);background:rgba(10,16,29,0.85);">' + renderArticleHtml(post) + "</div>";
      } catch (err) {
        fb.innerHTML = '<div class="bl-toast err">JSON chưa đúng định dạng: ' + escapeHtml(err.message) + "</div>";
      }
    });

    document.getElementById("bl-publish-btn").addEventListener("click", async function () {
      try {
        const post = parseBlogJson(document.getElementById("bl-json-input").value);
        post.id = "blog-" + Date.now().toString(36);
        post.date = post.date || document.getElementById("bl-gen-date").value || new Date().toISOString().slice(0, 10);
        post.category = post.category || document.getElementById("bl-gen-cat").value || "Chữa lành";

        const locals = loadLocalPosts();
        locals.unshift(post);
        saveLocalPosts(locals);
        mergePosts(locals);
        renderChips();
        renderGrid();

        const u = getAuthUser();
        const url = getEndpoint();
        let synced = false;
        if (url && u && u.role === "admin") {
          const resp = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              action: "createBlogPost",
              identifier: u.identifierKey,
              pinHash: u.pinHash,
              post: post
            })
          });
          const data = await resp.json();
          synced = Boolean(data && data.ok);
        }
        fb.innerHTML = '<div class="bl-toast">' + (synced
          ? "🚀 Đã đăng bài blog lên Google Sheet & hiển thị cho tất cả mọi người!"
          : "✨ Đã đăng bài blog trên thiết bị (sẽ đồng bộ toàn web khi cập nhật Code.gs mới).") + "</div>";
        document.getElementById("bl-json-input").value = "";
      } catch (err) {
        fb.innerHTML = '<div class="bl-toast err">Không thể đăng bài: ' + escapeHtml(err.message) + "</div>";
      }
    });

    fetchCloudPosts();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
