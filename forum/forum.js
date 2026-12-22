(function () {
  "use strict";

  const STORAGE_KEY = "vttl_forum_threads_v7";

  const SEED_THREADS = [
    {
      id: "th-seed-1",
      category: "Chữa lành",
      author: "Góc Bình An",
      title: "Hôm nay bạn có điều gì muốn thả nhẹ xuống không?",
      content: "Nếu cả tuần qua bạn đã cố gắng quá nhiều, hãy để lại 1 dòng ở đây nhé. Đôi khi chỉ cần gọi tên cảm xúc ra là lòng đã nhẹ đi một nửa rồi 🌿",
      createdAtIso: "2026-12-20T08:00:00Z",
      likes: 12,
      replies: [
        { author: "Minh", text: "Mình đang hơi áp lực chuyện công việc cuối năm, cảm ơn góc nhỏ ấm áp này.", createdAtIso: "2026-12-20T09:15:00Z" }
      ]
    },
    {
      id: "th-seed-2",
      category: "Tử Vi",
      author: "Người tìm hiểu",
      title: "Mọi người cảm nhận thế nào về hạn Toán Tận & Địa Võng?",
      content: "Mình thấy nhiều sách nói hạn Toán Tận chủ hao tài nhưng thực tế nếu mình chủ động quản lý chi tiêu và học thêm kỹ năng mới thì lại rất ổn. Anh chị em có kinh nghiệm chia sẻ thêm với mình nhé!",
      createdAtIso: "2026-12-19T14:30:00Z",
      likes: 8,
      replies: [
        { author: "Admin", text: "Đúng rồi bạn ơi, biết hạn là để chủ động quản trị rủi ro và giữ tâm thế tỉnh táo chứ không phải để lo sợ nha ✨", createdAtIso: "2026-12-19T16:00:00Z" }
      ]
    }
  ];

  function getEndpoint() {
    const url = (typeof window !== "undefined" && window.VTTL_CLOUD_ENDPOINT) || "";
    return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/.test(String(url).trim())
      ? String(url).trim()
      : "";
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_e) { return []; }
  }

  function saveLocal(list) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (_e) {}
  }

  let threads = SEED_THREADS.slice();
  let activeCat = "Tất cả";
  const openReplies = new Set(["th-seed-1"]);
  const likedIds = new Set(JSON.parse(localStorage.getItem("vttl_forum_likes_v7") || "[]"));
  const pinnedIds = new Set(JSON.parse(localStorage.getItem("vttl_forum_pins_v13") || "[]"));

  function getAuthUser() {
    try { return JSON.parse(localStorage.getItem("vttl_auth_user_v3") || "null"); } catch (_e) { return null; }
  }
  function isAdmin() {
    const u = getAuthUser();
    return Boolean(u && u.role === "admin");
  }

  function mergeThreads(incoming) {
    const map = new Map();
    incoming.concat(SEED_THREADS).forEach(function (t) {
      if (t && t.id && !map.has(t.id)) {
        t.replies = Array.isArray(t.replies) ? t.replies : [];
        map.set(t.id, t);
      }
    });
    threads = Array.from(map.values()).sort(function (a, b) {
      const pa = pinnedIds.has(a.id) ? 1 : 0;
      const pb = pinnedIds.has(b.id) ? 1 : 0;
      if (pa !== pb) return pb - pa;
      return String(b.createdAtIso || "").localeCompare(String(a.createdAtIso || ""));
    });
  }

  async function syncFromCloud() {
    mergeThreads(loadLocal());
    renderChips();
    renderList();

    const url = getEndpoint();
    if (!url) return;
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "listForumThreads" })
      });
      const data = await resp.json();
      if (data && data.ok && Array.isArray(data.threads)) {
        mergeThreads(data.threads.concat(loadLocal()));
        renderChips();
        renderList();
      }
    } catch (_err) {}
  }

  function renderChips() {
    const cats = ["Tất cả", "Chữa lành", "Tử Vi", "Bát Tự", "Tarot", "Thần Số Học", "Kinh Dịch", "Hỏi đáp"];
    const el = document.getElementById("fm-chips");
    el.innerHTML = cats.map(function (c) {
      return '<button type="button" class="fm-chip' + (c === activeCat ? " active" : "") + '" data-cat="' + escapeHtml(c) + '">' + escapeHtml(c) + "</button>";
    }).join("");
    el.querySelectorAll(".fm-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-cat");
        renderChips();
        renderList();
      });
    });
  }

  function renderList() {
    const listEl = document.getElementById("fm-list");
    const q = (document.getElementById("fm-search").value || "").trim().toLowerCase();
    const filtered = threads.filter(function (t) {
      if (activeCat !== "Tất cả" && t.category !== activeCat) return false;
      if (!q) return true;
      return (t.title + " " + t.content + " " + t.author + " " + t.category).toLowerCase().includes(q);
    });
    if (!filtered.length) {
      listEl.innerHTML = '<div class="fm-card" style="text-align:center;color:#9ba8bf;">Chưa có chủ đề nào trong mục này. Hãy là người mở lời đầu tiên nhé!</div>';
      return;
    }
    const adminFlag = isAdmin();
    listEl.innerHTML = filtered.map(function (t, i) {
      const isLiked = likedIds.has(t.id);
      const isPinned = pinnedIds.has(t.id);
      const showRep = openReplies.has(t.id);
      const repliesHtml = (t.replies || []).map(function (r) {
        return '<div class="fm-reply"><div class="fm-reply-head">' + escapeHtml(r.author || "Ẩn danh") + ' · ' + (r.createdAtIso ? new Date(r.createdAtIso).toLocaleString("vi-VN") : "") + '</div><div>' + escapeHtml(r.text) + '</div></div>';
      }).join("");
      return [
        '<article class="fm-card" style="animation-delay:' + (i * 0.03) + 's;' + (isPinned ? 'border-color:rgba(228,185,108,0.65);' : '') + '">',
        '  <div class="fm-card-head">',
        '    <div style="display:flex;gap:6px;align-items:center;">' + (isPinned ? '<span class="fm-badge" style="background:rgba(228,185,108,0.2);color:#f6e0b5;border-color:rgba(228,185,108,0.5);">📌 Đã ghim</span>' : '') + '<span class="fm-badge">' + escapeHtml(t.category || "Chữa lành") + '</span></div>',
        '    <span class="fm-meta">' + escapeHtml(t.author || "Ẩn danh") + ' · ' + (t.createdAtIso ? new Date(t.createdAtIso).toLocaleString("vi-VN") : "") + '</span>',
        '  </div>',
        '  <h3 class="fm-card-title">' + escapeHtml(t.title) + '</h3>',
        '  <p class="fm-card-body">' + escapeHtml(t.content) + '</p>',
        '  <div class="fm-actions">',
        '    <button type="button" class="fm-action-btn fm-like-btn' + (isLiked ? " liked" : "") + '" data-id="' + escapeHtml(t.id) + '">🤍 <span>' + (t.likes || 0) + '</span> Gửi năng lượng</button>',
        '    <button type="button" class="fm-action-btn fm-toggle-rep" data-id="' + escapeHtml(t.id) + '">💬 ' + (t.replies ? t.replies.length : 0) + ' Bình luận</button>',
        adminFlag ? ('    <button type="button" class="fm-action-btn fm-pin-btn" data-id="' + escapeHtml(t.id) + '">' + (isPinned ? "Bỏ ghim" : "📌 Ghim") + '</button>') : '',
        adminFlag ? ('    <button type="button" class="fm-action-btn fm-del-btn" data-id="' + escapeHtml(t.id) + '" style="color:#ffb3b3;border-color:rgba(242,116,116,0.4);">🗑️ Xóa</button>') : '',
        '  </div>',
        showRep ? (
          '<div class="fm-replies">' + repliesHtml +
          '<form class="fm-reply-form" data-id="' + escapeHtml(t.id) + '">' +
          '  <input class="fm-input" name="author" placeholder="Tên bạn">' +
          '  <input class="fm-input" name="text" required placeholder="Viết bình luận chữa lành / trao đổi...">' +
          '  <button type="submit" class="fm-btn fm-btn-gold">Gửi</button>' +
          '</form></div>'
        ) : "",
        '</article>'
      ].join("");
    }).join("");

    listEl.querySelectorAll(".fm-like-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-id");
        const item = threads.find(function (x) { return x.id === id; });
        if (!item) return;
        if (likedIds.has(id)) {
          likedIds.delete(id);
          item.likes = Math.max(0, (item.likes || 1) - 1);
        } else {
          likedIds.add(id);
          item.likes = (item.likes || 0) + 1;
        }
        localStorage.setItem("vttl_forum_likes_v7", JSON.stringify(Array.from(likedIds)));
        saveLocal(threads.filter(function (t) { return !String(t.id).startsWith("th-seed-"); }));
        renderList();
      });
    });

    listEl.querySelectorAll(".fm-toggle-rep").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-id");
        if (openReplies.has(id)) openReplies.delete(id);
        else openReplies.add(id);
        renderList();
      });
    });

    listEl.querySelectorAll(".fm-pin-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-id");
        if (pinnedIds.has(id)) pinnedIds.delete(id); else pinnedIds.add(id);
        localStorage.setItem("vttl_forum_pins_v13", JSON.stringify(Array.from(pinnedIds)));
        mergeThreads(threads);
        renderList();
      });
    });

    listEl.querySelectorAll(".fm-del-btn").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        const id = btn.getAttribute("data-id");
        if (!window.confirm("Bạn chắc chắn muốn xóa bài viết này khỏi Forum?")) return;
        threads = threads.filter(function (x) { return x.id !== id; });
        saveLocal(threads.filter(function (t) { return !String(t.id).startsWith("th-seed-"); }));
        renderList();
        const u = getAuthUser();
        const url = getEndpoint();
        if (url && u && u.role === "admin") {
          fetch(url, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "adminDeleteForumThread", identifier: u.identifierKey, pinHash: u.pinHash, threadId: id })
          }).catch(function () {});
        }
      });
    });

    listEl.querySelectorAll(".fm-reply-form").forEach(function (form) {
      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        const id = form.getAttribute("data-id");
        const fd = new FormData(form);
        const reply = {
          author: String(fd.get("author") || "").trim() || "Ẩn danh",
          text: String(fd.get("text") || "").trim(),
          createdAtIso: new Date().toISOString()
        };
        if (!reply.text) return;
        const item = threads.find(function (x) { return x.id === id; });
        if (item) {
          item.replies = item.replies || [];
          item.replies.push(reply);
          saveLocal(threads.filter(function (t) { return !String(t.id).startsWith("th-seed-"); }));
          renderList();
        }
        const url = getEndpoint();
        if (url) {
          fetch(url, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "addForumReply", threadId: id, reply: reply })
          }).catch(function () {});
        }
      });
    });
  }

  function init() {
    document.getElementById("fm-search").addEventListener("input", renderList);

    const user = (function () {
      try { return JSON.parse(localStorage.getItem("vttl_auth_user_v3") || "null"); } catch (_e) { return null; }
    })();
    if (user && user.displayName) {
      document.getElementById("fm-author").value = user.displayName;
    }

    document.getElementById("fm-post-form").addEventListener("submit", async function (e) {
      e.preventDefault();
      const statusEl = document.getElementById("fm-status");
      const thread = {
        id: "th-" + Date.now().toString(36),
        author: document.getElementById("fm-author").value.trim() || "Ẩn danh",
        category: document.getElementById("fm-cat").value,
        title: document.getElementById("fm-title").value.trim(),
        content: document.getElementById("fm-content").value.trim(),
        createdAtIso: new Date().toISOString(),
        likes: 1,
        replies: []
      };
      if (!thread.title || !thread.content) return;

      const locals = loadLocal();
      locals.unshift(thread);
      saveLocal(locals);
      mergeThreads(locals);
      openReplies.add(thread.id);
      renderList();

      document.getElementById("fm-title").value = "";
      document.getElementById("fm-content").value = "";
      statusEl.textContent = "✨ Đã đăng bài chia sẻ lên Forum!";

      const url = getEndpoint();
      if (url) {
        try {
          await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "createForumThread", thread: thread })
          });
        } catch (_err) {}
      }
    });

    syncFromCloud();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
