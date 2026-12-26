(function (root) {
  "use strict";

  function initPrivateReadingUI() {
    const svc = root.VTTL && root.VTTL.privateReadingService;
    const storageFactory = root.VTTL && root.VTTL.storageService;
    if (!svc) return;

    const storage = storageFactory && typeof storageFactory.createStorageService === "function"
      ? storageFactory.createStorageService()
      : null;

    function getCurrentUser() {
      if (storage && typeof storage.getAuthUser === "function") {
        return storage.getAuthUser();
      }
      try {
        const raw = localStorage.getItem("vttl_auth_user_v3");
        return raw ? JSON.parse(raw) : null;
      } catch (_e) {
        return null;
      }
    }

    // Floating Action Button
    const fab = document.createElement("button");
    fab.type = "button";
    fab.className = "pr-fab";
    fab.innerHTML = "<span>🌙</span><span>Luận Giải Riêng Tư</span>";
    document.body.appendChild(fab);

    // Modal Overlay
    const overlay = document.createElement("div");
    overlay.className = "pr-overlay";
    overlay.innerHTML = [
      "<div class='pr-modal' role='dialog' aria-modal='true' aria-label='Góc Luận Giải Riêng Tư'>",
      "  <div class='pr-header'>",
      "    <h2 class='pr-header-title'>✦ Góc Luận Giải Riêng Tư (1-1)</h2>",
      "    <button type='button' class='pr-close-btn' aria-label='Đóng'>✕</button>",
      "  </div>",
      "  <div class='pr-tabs' id='pr-tabs-bar'></div>",
      "  <div class='pr-body' id='pr-modal-body'></div>",
      "</div>"
    ].join("");
    document.body.appendChild(overlay);

    const tabsBar = overlay.querySelector("#pr-tabs-bar");
    const modalBody = overlay.querySelector("#pr-modal-body");
    const closeBtn = overlay.querySelector(".pr-close-btn");

    let activeTab = "create";
    let selectedRitualId = svc.HEALING_RITUALS[0].id;
    let statusMessage = "";

    function openModal() {
      overlay.classList.add("open");
      render();
    }

    function closeModal() {
      overlay.classList.remove("open");
    }

    fab.addEventListener("click", openModal);
    window.VTTL_OPEN_PRIVATE_READING = openModal;
    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal();
    });

    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
      }
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      return Promise.resolve();
    }

    function renderTabs(user) {
      const isAdmin = Boolean(user && user.role === "admin");
      const tabs = [
        { id: "create", label: "📝 Tạo Yêu Cầu Mới" },
        { id: "inbox", label: "🔒 Hộp Thư Của Tôi" },
        { id: "healing", label: "🎧 Chữa Lành 60 Giây" }
      ];
      if (isAdmin) {
        tabs.push({ id: "admin", label: "👑 Admin NotebookLM" });
      }
      if (!isAdmin && activeTab === "admin") activeTab = "create";

      tabsBar.innerHTML = tabs.map(function (t) {
        return "<button type='button' class='pr-tab-btn" + (activeTab === t.id ? " active" : "") + "' data-tab='" + t.id + "'>" + t.label + "</button>";
      }).join("");

      tabsBar.querySelectorAll(".pr-tab-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeTab = btn.getAttribute("data-tab");
          statusMessage = "";
          render();
        });
      });
    }

    function renderCreateTab(user) {
      if (!user) {
        modalBody.innerHTML = [
          "<div class='pr-notice'>",
          "  <strong>🔒 Không gian hoàn toàn riêng tư &amp; miễn phí:</strong> Yêu cầu luận giải hữu duyên và câu trả lời chỉ hiển thị duy nhất trong tài khoản của bạn.<br>",
          "  Hãy đăng nhập (hoặc tạo tài khoản mới trong 10 giây) để gửi câu hỏi cho Vũ Trụ nhé!",
          "  <div style='margin-top:12px;'><button type='button' class='pr-btn pr-btn-primary' id='pr-goto-login-btn'>🔑 Đóng &amp; Mở Mục Đăng Nhập Ngay</button></div>",
          "</div>"
        ].join("");
        const loginBtn = modalBody.querySelector("#pr-goto-login-btn");
        if (loginBtn) {
          loginBtn.addEventListener("click", function () {
            closeModal();
            const authBtn = document.querySelector("[data-action='open-auth'], .vttl-auth-btn");
            if (authBtn) authBtn.click();
          });
        }
        return;
      }

      const disciplineOpts = svc.DISCIPLINES.map(function (d) {
        return "<option value='" + d.id + "'>" + d.icon + " " + d.label + "</option>";
      }).join("");

      const birthTimeOpts = svc.BIRTH_TIME_OPTIONS.map(function (t) {
        return "<option value='" + t + "'>" + t + "</option>";
      }).join("");

      const prefillEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(user.identifierKey || ""))
        ? String(user.identifierKey || "")
        : "";

      modalBody.innerHTML = [
        "<div class='pr-notice'>",
        "  🔒 Đang đăng nhập với tài khoản: <strong>" + (user.displayName || user.identifierKey) + "</strong>. Mọi thông tin và bài luận giải đều được bảo mật riêng tư — chỉ duy nhất bạn xem được.",
        "</div>",
        "<form id='pr-create-form'>",
        "  <div class='pr-notice' style='background:rgba(228,185,108,0.12);border-color:rgba(228,185,108,0.45);color:#f6e0b5;'>",
        "    ⚠️ <strong>Lưu ý quan trọng để luận giải chính xác:</strong> Vui lòng điền <strong>đầy đủ tất cả các trường</strong> bên dưới (Họ tên, Email nhận thông báo, Ngày – Giờ – Nơi sinh, Bộ môn và đủ 3 câu hỏi cụ thể). <strong>Nếu điền thiếu thông tin (đặc biệt là giờ sinh hoặc câu hỏi), kết quả luận giải sẽ chỉ mang tính tương đối.</strong>",
        "  </div>",
        "  <div class='pr-grid'>",
        "    <div class='pr-field'>",
        "      <label>Họ tên / Biệt danh *</label>",
        "      <input class='pr-input' name='fullName' required placeholder='VD: Nguyễn Minh Anh' value='" + (user.displayName || "").replace(/'/g, "&#39;") + "'>",
        "    </div>",
        "    <div class='pr-field'>",
        "      <label>Email nhận thông báo khi có kết quả *</label>",
        "      <input class='pr-input' type='email' name='notifyEmail' required placeholder='VD: ban@gmail.com' value='" + prefillEmail.replace(/'/g, "&#39;") + "'>",
        "    </div>",
        "    <div class='pr-field'>",
        "      <label>Ngày/Tháng/Năm sinh (Dương lịch) *</label>",
        "      <input class='pr-input' name='ageOrDob' required placeholder='VD: 15/06/2000 (Dương lịch)'>",
        "    </div>",
        "    <div class='pr-field'>",
        "      <label>Giới tính *</label>",
        "      <select class='pr-select' name='gender' required>",
        "        <option value='Nữ'>Nữ</option>",
        "        <option value='Nam'>Nam</option>",
        "        <option value='Khác'>Khác / Không tiện chia sẻ</option>",
        "      </select>",
        "    </div>",
        "    <div class='pr-field'>",
        "      <label>Nơi sinh (Tỉnh / Thành phố) *</label>",
        "      <input class='pr-input' name='birthPlace' required placeholder='VD: TP. Hồ Chí Minh'>",
        "    </div>",
        "    <div class='pr-field'>",
        "      <label>Giờ sinh *</label>",
        "      <select class='pr-select' name='birthTime' required>" + birthTimeOpts + "</select>",
        "    </div>",
        "    <div class='pr-field' style='grid-column:1/-1;'>",
        "      <label>Bộ môn muốn xem *</label>",
        "      <select class='pr-select' name='discipline' required>" + disciplineOpts + "</select>",
        "    </div>",
        "  </div>",
        "  <div class='pr-field'>",
        "    <label>Câu hỏi cụ thể 1 *</label>",
        "    <input class='pr-input' name='q1' required placeholder='VD: Giai đoạn 6 tháng tới công việc / học tập của mình có chuyển biến gì?'>",
        "  </div>",
        "  <div class='pr-field'>",
        "    <label>Câu hỏi cụ thể 2 *</label>",
        "    <input class='pr-input' name='q2' required placeholder='VD: Về tình cảm & các mối quan hệ, mình cần lưu ý điều gì?'>",
        "  </div>",
        "  <div class='pr-field'>",
        "    <label>Câu hỏi cụ thể 3 *</label>",
        "    <input class='pr-input' name='q3' required placeholder='VD: Điều gì giúp mình cân bằng và chữa lành năng lượng tốt nhất lúc này?'>",
        "  </div>",
        "  <div class='pr-field'>",
        "    <label>Bối cảnh ngắn gọn (giúp bài luận sát thực tế hơn)</label>",
        "    <textarea class='pr-textarea' name='contextNote' rows='2' placeholder='Chia sẻ thêm một chút điều đang khiến bạn bận tâm...'></textarea>",
        "  </div>",
        "  <div style='display:flex;flex-wrap:wrap;gap:10px;align-items:center;'>",
        "    <button type='submit' class='pr-btn pr-btn-primary'>✦ Gửi Yêu Cầu Luận Giải Riêng Tư</button>",
        "    <button type='button' class='pr-btn pr-btn-secondary' onclick='if(window.VTTL_OPEN_SUPPORT) window.VTTL_OPEN_SUPPORT();'>☕ Ủng Hộ Tác Giả (Tùy Tâm)</button>",
        "  </div>",
        "  <div id='pr-create-status'></div>",
        "</form>"
      ].join("");

      const form = modalBody.querySelector("#pr-create-form");
      const statusEl = modalBody.querySelector("#pr-create-status");
      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        const fd = new FormData(form);
        const notifyEmail = String(fd.get("notifyEmail") || "").trim();
        const rawNote = String(fd.get("contextNote") || "").trim();
        const res = await svc.createRequest(user, {
          fullName: fd.get("fullName"),
          ageOrDob: fd.get("ageOrDob"),
          gender: fd.get("gender"),
          birthPlace: fd.get("birthPlace"),
          birthTime: fd.get("birthTime"),
          discipline: fd.get("discipline"),
          requestType: "huu_duyen_free",
          q1: fd.get("q1"),
          q2: fd.get("q2"),
          q3: fd.get("q3"),
          contextNote: "[HỮU DUYÊN FREE] " + (notifyEmail ? ("[Email nhận KQ: " + notifyEmail + "] ") : "") + rawNote
        });
        statusEl.innerHTML = "<div class='pr-toast'>" + res.messageVi + (res.ok && notifyEmail ? " Khi có kết quả, hệ thống sẽ gửi email báo về <strong>" + notifyEmail + "</strong> nhé!" : "") + "</div>";
        if (res.ok) {
          form.reset();
        }
      });
    }

    async function renderInboxTab(user) {
      if (!user) {
        modalBody.innerHTML = "<div class='pr-notice'>🔒 Vui lòng đăng nhập tài khoản của bạn để xem Hộp Thư Luận Giải Riêng Tư.</div>";
        return;
      }
      modalBody.innerHTML = "<p class='pr-muted'>Đang tải hộp thư riêng tư của bạn...</p>";
      const list = await svc.listMyRequests(user);
      if (!list.length) {
        modalBody.innerHTML = "<div class='pr-notice'>Bạn chưa có yêu cầu luận giải nào. Hãy sang tab <strong>📝 Tạo Yêu Cầu Mới</strong> để gửi câu hỏi cho Vũ Trụ nhé!</div>";
        return;
      }

      modalBody.innerHTML = list.map(function (req) {
        const isAnswered = req.status === "answered" && req.responseJson;
        const badge = isAnswered
          ? "<span class='pr-badge pr-badge-answered'>✦ Đã có bài luận giải</span>"
          : "<span class='pr-badge pr-badge-pending'>⏳ Đang chờ luận giải</span>";
        const dateStr = req.createdAtIso ? new Date(req.createdAtIso).toLocaleString("vi-VN") : "";
        return [
          "<div class='pr-card'>",
          "  <div class='pr-card-head'>",
          "    <div><strong>" + svc.getDisciplineLabel(req.discipline) + "</strong> • <span class='pr-muted'>" + dateStr + "</span></div>",
          "    " + badge,
          "  </div>",
          "  <div class='pr-muted'>Người hỏi: " + req.fullName + " (" + req.ageOrDob + " • " + req.birthTime + ")</div>",
          isAnswered
            ? svc.renderFormattedReadingHtml(req.responseJson)
            : "<p class='pr-muted' style='margin-top:10px;'>Yêu cầu của bạn đang được giữ riêng tư và chờ phản hồi. Khi có kết quả, bài luận giải định dạng đẹp sẽ xuất hiện ngay tại đây.</p>",
          "</div>"
        ].join("");
      }).join("");
    }

    function renderHealingTab() {
      const current = svc.HEALING_RITUALS.find(function (r) { return r.id === selectedRitualId; }) || svc.HEALING_RITUALS[0];
      const chips = svc.HEALING_RITUALS.map(function (r) {
        return "<button type='button' class='pr-ritual-chip" + (r.id === current.id ? " active" : "") + "' data-ritual='" + r.id + "'>" + r.icon + " " + r.label + "</button>";
      }).join("");

      modalBody.innerHTML = [
        "<div class='pr-notice'>🌿 Chọn trạng thái năng lượng hiện tại của bạn để nhận một <strong>Nghi Thức Chữa Lành 60 Giây</strong> dịu dàng ngay lúc này.</div>",
        "<div class='pr-ritual-grid'>" + chips + "</div>",
        "<div class='pr-formatted-doc'>",
        "  <div class='pr-energy-pill'>" + current.icon + " " + current.label.toUpperCase() + "</div>",
        "  <blockquote class='pr-affirmation'>“" + current.affirmation + "”</blockquote>",
        "  <div class='pr-section' style='margin-top:16px;'>",
        "    <h3 class='pr-sec-heading'>NHỊP THỞ ĐIỀU HÒA</h3>",
        "    <div class='pr-sec-body'>" + current.breath + "</div>",
        "  </div>",
        "  <div class='pr-healing-box'>",
        "    <div class='pr-box-label'>✨ HÀNH ĐỘNG NHỎ 60 GIÂY</div>",
        "    <div class='pr-sec-body'>" + current.microAction + "</div>",
        "  </div>",
        "  <button type='button' class='pr-btn pr-btn-primary' id='pr-save-star-btn'>⭐ Lưu lời khẳng định này vào Lọ Sao Biết Ơn</button>",
        "  <div id='pr-ritual-toast'></div>",
        "</div>"
      ].join("");

      modalBody.querySelectorAll(".pr-ritual-chip").forEach(function (btn) {
        btn.addEventListener("click", function () {
          selectedRitualId = btn.getAttribute("data-ritual");
          renderHealingTab();
        });
      });

      const saveBtn = modalBody.querySelector("#pr-save-star-btn");
      saveBtn.addEventListener("click", function () {
        if (storage && typeof storage.addGratitudeStar === "function") {
          storage.addGratitudeStar("[" + current.label + "] " + current.affirmation);
        }
        modalBody.querySelector("#pr-ritual-toast").innerHTML = "<div class='pr-toast'>⭐ Đã thả lời khẳng định vào Lọ Sao Biết Ơn của bạn!</div>";
      });
    }

    async function renderAdminTab(user) {
      modalBody.innerHTML = "<p class='pr-muted'>Đang tải danh sách yêu cầu từ thành viên...</p>";
      const list = await svc.listAllRequestsForAdmin(user);
      if (!list.length) {
        modalBody.innerHTML = "<div class='pr-notice'>Chưa có yêu cầu luận giải nào từ thành viên. Bạn có thể tự tạo 1 yêu cầu mẫu ở tab <strong>📝 Tạo Yêu Cầu Mới</strong> để test quy trình NotebookLM ngay!</div>";
        return;
      }

      const pendingCount = list.filter(function (x) { return x.status !== "answered"; }).length;
      modalBody.innerHTML = [
        "<div class='pr-notice' style='display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;'>",
        "  <span><strong>👑 Admin NotebookLM (" + pendingCount + " chờ / " + list.length + " tổng):</strong> (1) Copy Prompt → (2) Dán NotebookLM → (3) Dán JSON trả lời → Lưu &amp; Gửi Riêng Tư.</span>",
        "  <button type='button' class='pr-btn pr-btn-secondary' id='pr-admin-refresh-btn' style='padding:6px 12px;font-size:0.78rem;'>🔄 Làm mới</button>",
        "</div>",
        list.map(function (req) {
          const isAnswered = req.status === "answered";
          const badge = isAnswered
            ? "<span class='pr-badge pr-badge-answered'>Đã trả lời</span>"
            : "<span class='pr-badge pr-badge-pending'>Chờ xử lý</span>";
          const existingJson = req.responseJson ? JSON.stringify(req.responseJson, null, 2) : "";
          return [
            "<div class='pr-card' data-req-id='" + req.id + "'>",
            "  <div class='pr-card-head'>",
            "    <div><strong>" + req.fullName + "</strong> (" + req.userDisplayName + ") • " + svc.getDisciplineLabel(req.discipline) + "</div>",
            "    " + badge,
            "  </div>",
            "  <div class='pr-muted' style='margin-bottom:8px;'>Sinh: " + req.ageOrDob + " • " + req.gender + " • " + req.birthTime + " • " + (req.birthPlace || "—") + "</div>",
            "  <div class='pr-muted' style='margin-bottom:10px;'>1) " + (req.questions[0] || "—") + "<br>2) " + (req.questions[1] || "—") + "<br>3) " + (req.questions[2] || "—") + "</div>",
            "  <div style='display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;'>",
            "    <button type='button' class='pr-btn pr-btn-secondary pr-copy-prompt-btn' data-id='" + req.id + "'>📋 Copy Prompt cho NotebookLM</button>",
            "    <button type='button' class='pr-btn pr-btn-secondary pr-preview-json-btn' data-id='" + req.id + "'>👁️ Xem trước định dạng</button>",
            "    <button type='button' class='pr-btn pr-btn-primary pr-save-json-btn' data-id='" + req.id + "'>✨ Lưu &amp; Gửi Riêng Tư</button>",
            "  </div>",
            "  <textarea class='pr-textarea pr-json-input' data-id='" + req.id + "' rows='5' placeholder='Dán JSON kết quả từ NotebookLM vào đây...'>" + existingJson.replace(/</g, "&lt;") + "</textarea>",
            "  <div class='pr-admin-feedback' data-id='" + req.id + "'></div>",
            "</div>"
          ].join("");
        }).join("")
      ].join("");

      const refreshBtn = modalBody.querySelector("#pr-admin-refresh-btn");
      if (refreshBtn) {
        refreshBtn.addEventListener("click", function () { renderAdminTab(user); });
      }

      modalBody.querySelectorAll(".pr-copy-prompt-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const id = btn.getAttribute("data-id");
          const req = list.find(function (x) { return x.id === id; });
          if (!req) return;
          const promptText = svc.buildNotebookLmPrompt(req);
          copyText(promptText).then(function () {
            const fb = modalBody.querySelector(".pr-admin-feedback[data-id='" + id + "']");
            fb.innerHTML = "<div class='pr-toast'>📋 Đã copy Prompt chuẩn NotebookLM! Hãy dán trực tiếp vào NotebookLM của bạn nhé.</div>";
          });
        });
      });

      modalBody.querySelectorAll(".pr-preview-json-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const id = btn.getAttribute("data-id");
          const ta = modalBody.querySelector(".pr-json-input[data-id='" + id + "']");
          const fb = modalBody.querySelector(".pr-admin-feedback[data-id='" + id + "']");
          const parsed = svc.parseNotebookLmJson(ta.value);
          if (!parsed.ok) {
            fb.innerHTML = "<div class='pr-notice'>" + parsed.error + "</div>";
            return;
          }
          fb.innerHTML = svc.renderFormattedReadingHtml(parsed.data);
        });
      });

      modalBody.querySelectorAll(".pr-save-json-btn").forEach(function (btn) {
        btn.addEventListener("click", async function () {
          const id = btn.getAttribute("data-id");
          const ta = modalBody.querySelector(".pr-json-input[data-id='" + id + "']");
          const fb = modalBody.querySelector(".pr-admin-feedback[data-id='" + id + "']");
          const res = await svc.submitAdminResponse(user, id, ta.value);
          fb.innerHTML = "<div class='pr-toast'>" + res.messageVi + "</div>";
          if (res.ok) {
            setTimeout(function () { renderAdminTab(user); }, 900);
          }
        });
      });
    }

    function render() {
      const user = getCurrentUser();
      renderTabs(user);
      if (activeTab === "create") {
        renderCreateTab(user);
      } else if (activeTab === "inbox") {
        renderInboxTab(user);
      } else if (activeTab === "healing") {
        renderHealingTab();
      } else if (activeTab === "admin") {
        renderAdminTab(user);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPrivateReadingUI);
  } else {
    initPrivateReadingUI();
  }
})(typeof globalThis === "object" ? globalThis : window);
