(function () {
  "use strict";
  if (window.__vttlAmbientInit) return;
  window.__vttlAmbientInit = true;

  const SOUNDS = [
    { id: "rain", icon: "🌧️", name: "Mưa Đêm Ấm (Offline)", desc: "Tiếng mưa dịu nhẹ tần số trầm, không chói tai" },
    { id: "ocean", icon: "🌊", name: "Sóng Biển Dịu (Offline)", desc: "Nhịp sóng chậm 10 giây giúp điều hòa hơi thở" },
    { id: "bowl", icon: "🔔", name: "Chuông Xoay 432Hz (Offline)", desc: "Âm vang nhẹ êm giúp tĩnh tâm, tập trung" }
  ];

  const YT_PRESETS = [
    { label: "🌙 Lofi 1 A.M Tĩnh Lặng", id: "lTRiuFIWV54" },
    { label: "🎹 Nhạc Thiền & Piano Thư Giãn", id: "1ZYbU82GVz4" },
    { label: "🌧️ Tiếng Mưa & Sóng Dịu", id: "mPZkdNFkNps" }
  ];

  const PREF_KEY = "vttl_ambient_pref_v11";
  let ctx = null;
  let masterGain = null;
  let activeNodes = [];
  let activeTimers = [];
  let currentSoundId = null;
  let isPlaying = false;
  let volume = 0.38;
  let activeYtId = "";
  let savedYtUrl = "";

  try {
    const saved = JSON.parse(localStorage.getItem(PREF_KEY) || "null");
    if (saved && typeof saved.volume === "number") volume = Math.min(1, Math.max(0.05, saved.volume));
    if (saved && typeof saved.savedYtUrl === "string") savedYtUrl = saved.savedYtUrl;
  } catch (_e) {}

  function savePref() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({ soundId: currentSoundId, volume: volume, savedYtUrl: savedYtUrl }));
    } catch (_e) {}
  }

  function extractYouTubeId(rawUrl) {
    const str = String(rawUrl || "").trim();
    if (!str) return "";
    if (/^[A-Za-z0-9_-]{11}$/.test(str)) return str;
    const patterns = [
      /[?&]v=([A-Za-z0-9_-]{11})/,
      /youtu\.be\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/embed\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/live\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/
    ];
    for (let i = 0; i < patterns.length; i++) {
      const m = str.match(patterns[i]);
      if (m && m[1]) return m[1];
    }
    return "";
  }

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume().catch(function () {});
    return ctx;
  }

  function createWarmNoiseBuffer(audioCtx, type) {
    const bufferSize = audioCtx.sampleRate * 5;
    const buffer = audioCtx.createBuffer(2, bufferSize, audioCtx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        if (type === "brown") {
          data[i] = (lastOut + 0.015 * white) / 1.015;
          lastOut = data[i];
          data[i] *= 2.8;
        } else {
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
          b6 = white * 0.115926;
        }
      }
    }
    return buffer;
  }

  function stopCurrentNodes() {
    activeTimers.forEach(function (t) { clearInterval(t); });
    activeTimers = [];
    activeNodes.forEach(function (n) {
      try {
        if (typeof n.stop === "function") n.stop();
        if (typeof n.disconnect === "function") n.disconnect();
      } catch (_e) {}
    });
    activeNodes = [];
  }

  function startSound(soundId) {
    const audioCtx = ensureContext();
    if (!audioCtx || !masterGain) return;
    stopCurrentNodes();
    activeYtId = ""; // Dừng YouTube nếu chuyển sang âm nền offline

    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.01, volume), now + 1.2);

    if (soundId === "rain") {
      // 2-layer soft filtered pink+brown rain (much warmer, less harsh)
      const src = audioCtx.createBufferSource();
      src.buffer = createWarmNoiseBuffer(audioCtx, "pink");
      src.loop = true;
      const lp = audioCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 920;
      const hp = audioCtx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 140;
      const g = audioCtx.createGain();
      g.gain.value = 0.85;
      src.connect(lp); lp.connect(hp); hp.connect(g); g.connect(masterGain);
      src.start();
      activeNodes.push(src, lp, hp, g);

      const sub = audioCtx.createBufferSource();
      sub.buffer = createWarmNoiseBuffer(audioCtx, "brown");
      sub.loop = true;
      const lp2 = audioCtx.createBiquadFilter();
      lp2.type = "lowpass";
      lp2.frequency.value = 320;
      const g2 = audioCtx.createGain();
      g2.gain.value = 0.35;
      sub.connect(lp2); lp2.connect(g2); g2.connect(masterGain);
      sub.start();
      activeNodes.push(sub, lp2, g2);
    } else if (soundId === "ocean") {
      const src = audioCtx.createBufferSource();
      src.buffer = createWarmNoiseBuffer(audioCtx, "brown");
      src.loop = true;
      const lp = audioCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 380;
      const waveGain = audioCtx.createGain();
      waveGain.gain.value = 0.42;
      const lfo = audioCtx.createOscillator();
      const lfoDepth = audioCtx.createGain();
      lfo.type = "sine";
      lfo.frequency.value = 0.095;
      lfoDepth.gain.value = 0.28;
      const filterLfo = audioCtx.createGain();
      filterLfo.gain.value = 210;
      lfo.connect(lfoDepth); lfoDepth.connect(waveGain.gain);
      lfo.connect(filterLfo); filterLfo.connect(lp.frequency);
      src.connect(lp); lp.connect(waveGain); waveGain.connect(masterGain);
      src.start(); lfo.start();
      activeNodes.push(src, lp, waveGain, lfo, lfoDepth, filterLfo);
    } else if (soundId === "bowl") {
      const freqs = [216, 432, 648];
      const gains = [0.18, 0.24, 0.08];
      freqs.forEach(function (f, i) {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        g.gain.value = gains[i];
        const lfo = audioCtx.createOscillator();
        const lfoG = audioCtx.createGain();
        lfo.frequency.value = 0.12 + i * 0.03;
        lfoG.gain.value = gains[i] * 0.32;
        lfo.connect(lfoG); lfoG.connect(g.gain);
        osc.connect(g); g.connect(masterGain);
        osc.start(); lfo.start();
        activeNodes.push(osc, g, lfo, lfoG);
      });
    }

    currentSoundId = soundId;
    isPlaying = true;
    savePref();
  }

  function stopSound() {
    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      setTimeout(function () { if (!isPlaying) stopCurrentNodes(); }, 380);
    } else {
      stopCurrentNodes();
    }
    isPlaying = false;
    activeYtId = "";
  }

  function injectStyles() {
    if (document.getElementById("vttl-ambient-css")) return;
    const st = document.createElement("style");
    st.id = "vttl-ambient-css";
    st.textContent = [
      ".vttl-amb-fab{position:fixed;left:18px;bottom:20px;z-index:940;display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border-radius:999px;border:1px solid rgba(124,196,232,0.45);background:linear-gradient(135deg,rgba(15,24,44,0.96),rgba(10,16,30,0.97));color:#dbeafe;font-family:'Plus Jakarta Sans','Be Vietnam Pro',system-ui,sans-serif;font-size:0.84rem;font-weight:600;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,0.45);transition:transform 0.18s ease,border-color 0.18s ease;}",
      ".vttl-amb-fab:hover{transform:translateY(-2px);border-color:#dfaa5b;color:#f5dcb0;}",
      ".vttl-amb-fab.playing{border-color:#52d19c;color:#bdf7d9;box-shadow:0 10px 28px rgba(0,0,0,0.45),0 0 18px rgba(82,209,156,0.28);}",
      ".vttl-amb-dot{width:8px;height:8px;border-radius:50%;background:#7cc4e8;}",
      ".vttl-amb-fab.playing .vttl-amb-dot{background:#52d19c;animation:vttlPulseDot 1.6s ease-in-out infinite;}",
      "@keyframes vttlPulseDot{0%,100%{transform:scale(1);opacity:1;}50%{transform:scale(1.45);opacity:0.55;}}",
      ".vttl-amb-panel{position:fixed;left:18px;bottom:70px;z-index:960;width:356px;max-width:calc(100vw - 32px);max-height:78vh;overflow-y:auto;padding:16px;border-radius:18px;background:linear-gradient(165deg,rgba(19,29,51,0.98),rgba(10,16,29,0.99));border:1px solid rgba(223,170,91,0.38);box-shadow:0 22px 54px rgba(0,0,0,0.68);color:#f2ece1;font-family:'Plus Jakarta Sans','Be Vietnam Pro',system-ui,sans-serif;display:none;animation:vttlAmbUp 0.22s cubic-bezier(0.16,1,0.3,1);}",
      ".vttl-amb-panel.open{display:block;}",
      "@keyframes vttlAmbUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}",
      ".vttl-amb-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;}",
      ".vttl-amb-title{margin:0;font-size:0.94rem;font-weight:700;color:#f5dcb0;}",
      ".vttl-amb-sec-lbl{font-size:0.72rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#7cc4e8;margin:10px 0 6px;}",
      ".vttl-yt-row{display:flex;gap:6px;margin-bottom:8px;}",
      ".vttl-yt-inp{flex:1;min-width:0;padding:8px 10px;border-radius:10px;border:1px solid #2c3f63;background:#0a101d;color:#f2ece1;font-size:0.82rem;}",
      ".vttl-yt-inp:focus{outline:none;border-color:#dfaa5b;}",
      ".vttl-yt-btn{padding:8px 12px;border-radius:10px;border:none;background:linear-gradient(135deg,#f3d28f,#d4a959);color:#14182a;font-size:0.8rem;font-weight:700;cursor:pointer;white-space:nowrap;}",
      ".vttl-yt-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;}",
      ".vttl-yt-chip{padding:4px 9px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.05);color:#cbd5e8;font-size:0.74rem;cursor:pointer;}",
      ".vttl-yt-chip:hover{border-color:#dfaa5b;color:#f5dcb0;}",
      ".vttl-yt-frame{width:100%;height:175px;border:none;border-radius:12px;margin-bottom:10px;background:#000;}",
      ".vttl-amb-list{display:grid;gap:6px;margin-bottom:10px;}",
      ".vttl-amb-item{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;border:1px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.03);color:#e6ebf8;text-align:left;cursor:pointer;transition:all 0.16s ease;}",
      ".vttl-amb-item:hover{border-color:rgba(223,170,91,0.5);background:rgba(255,255,255,0.06);}",
      ".vttl-amb-item.active{border-color:#52d19c;background:rgba(82,209,156,0.14);color:#d1fae5;}",
      ".vttl-amb-vol{display:flex;align-items:center;gap:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.1);font-size:0.78rem;color:#9ba8bf;}",
      ".vttl-amb-vol input{flex:1;accent-color:#dfaa5b;cursor:pointer;}",
      "@media (max-width:640px){.vttl-amb-fab{left:12px;bottom:14px;padding:9px 12px;font-size:0.78rem;}.vttl-amb-panel{left:12px;bottom:60px;}}"
    ].join("");
    document.head.appendChild(st);
  }

  function initUI() {
    injectStyles();

    const fab = document.createElement("button");
    fab.type = "button";
    fab.className = "vttl-amb-fab";
    fab.setAttribute("aria-label", "Mở nhạc thư giãn & YouTube");
    fab.innerHTML = '<span class="vttl-amb-dot"></span><span>🎧</span><span id="vttl-amb-fab-label">Nhạc &amp; YouTube</span>';
    document.body.appendChild(fab);

    const panel = document.createElement("div");
    panel.className = "vttl-amb-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Không gian âm thanh và nhạc YouTube");
    document.body.appendChild(panel);

    function renderPanel() {
      const fabLabel = fab.querySelector("#vttl-amb-fab-label");
      const activeObj = SOUNDS.find(function (s) { return s.id === currentSoundId; });
      if (activeYtId) {
        fab.classList.add("playing");
        fabLabel.textContent = "Đang phát YouTube";
      } else if (isPlaying && activeObj) {
        fab.classList.add("playing");
        fabLabel.textContent = activeObj.name.replace(" (Offline)", "");
      } else {
        fab.classList.remove("playing");
        fabLabel.textContent = "Nhạc & YouTube";
      }

      panel.innerHTML = [
        '<div class="vttl-amb-head">',
        '  <h3 class="vttl-amb-title">🎧 Nhạc Thư Giãn &amp; YouTube</h3>',
        '  <div style="display:flex;gap:6px;">',
        (isPlaying || activeYtId) ? '<button type="button" id="vttl-amb-stop" style="padding:3px 9px;border-radius:999px;border:1px solid rgba(242,116,116,0.4);background:rgba(242,116,116,0.14);color:#ffb3b3;font-size:0.74rem;cursor:pointer;">Tắt hết</button>' : '',
        '    <button type="button" id="vttl-amb-close" style="background:none;border:none;color:#9ba8bf;font-size:1rem;cursor:pointer;">✕</button>',
        '  </div>',
        '</div>',
        '<div class="vttl-amb-sec-lbl">▶️ Nhúng link YouTube nhạc thật (khuyên dùng)</div>',
        '<div class="vttl-yt-row">',
        '  <input class="vttl-yt-inp" id="vttl-yt-url" placeholder="Dán link YouTube (lofi, piano, mưa rơi)..." value="' + savedYtUrl.replace(/"/g, "&quot;") + '">',
        '  <button type="button" class="vttl-yt-btn" id="vttl-yt-play">Phát</button>',
        '</div>',
        '<div class="vttl-yt-chips">' +
          YT_PRESETS.map(function (p) {
            return '<button type="button" class="vttl-yt-chip" data-ytid="' + p.id + '">' + p.label + '</button>';
          }).join("") +
        '</div>',
        '<div id="vttl-yt-err" style="font-size:0.76rem;color:#f27474;margin-bottom:6px;"></div>',
        activeYtId
          ? ('<iframe class="vttl-yt-frame" src="https://www.youtube.com/embed/' + activeYtId + '?autoplay=1&rel=0" allow="autoplay; encrypted-media" allowfullscreen title="Trình phát nhạc YouTube"></iframe>')
          : '',
        '<div class="vttl-amb-sec-lbl">🌿 Hoặc âm nền nhẹ không cần YouTube</div>',
        '<div class="vttl-amb-list">',
        SOUNDS.map(function (s) {
          const on = isPlaying && currentSoundId === s.id;
          return '<button type="button" class="vttl-amb-item' + (on ? " active" : "") + '" data-sid="' + s.id + '">' +
            '<span style="font-size:1.2rem;">' + s.icon + '</span>' +
            '<span style="flex:1;"><strong style="display:block;font-size:0.82rem;">' + s.name + '</strong>' +
            '<span style="display:block;font-size:0.71rem;color:#9ba8bf;">' + s.desc + '</span></span>' +
            '<span style="font-size:0.76rem;font-weight:700;color:' + (on ? "#52d19c" : "#dfaa5b") + ';">' + (on ? "Đang phát" : "▶") + '</span>' +
            '</button>';
        }).join(""),
        '</div>',
        '<div class="vttl-amb-vol">',
        '  <span>🔈 Âm nền</span>',
        '  <input type="range" id="vttl-amb-range" min="5" max="100" value="' + Math.round(volume * 100) + '">',
        '  <span id="vttl-amb-pct">' + Math.round(volume * 100) + '%</span>',
        '</div>'
      ].join("");

      panel.querySelector("#vttl-amb-close").addEventListener("click", function () {
        panel.classList.remove("open");
      });

      const stopBtn = panel.querySelector("#vttl-amb-stop");
      if (stopBtn) {
        stopBtn.addEventListener("click", function () {
          stopSound();
          renderPanel();
        });
      }

      panel.querySelector("#vttl-yt-play").addEventListener("click", function () {
        const raw = panel.querySelector("#vttl-yt-url").value.trim();
        const vid = extractYouTubeId(raw);
        const errEl = panel.querySelector("#vttl-yt-err");
        if (!vid) {
          errEl.textContent = "Link YouTube chưa hợp lệ. Hãy dán link dạng youtube.com/watch?v=... hoặc youtu.be/...";
          return;
        }
        stopSound();
        savedYtUrl = raw;
        activeYtId = vid;
        savePref();
        renderPanel();
      });

      panel.querySelectorAll(".vttl-yt-chip").forEach(function (ch) {
        ch.addEventListener("click", function () {
          stopSound();
          activeYtId = ch.getAttribute("data-ytid");
          savedYtUrl = "https://www.youtube.com/watch?v=" + activeYtId;
          savePref();
          renderPanel();
        });
      });

      panel.querySelectorAll(".vttl-amb-item").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const sid = btn.getAttribute("data-sid");
          if (isPlaying && currentSoundId === sid) {
            stopSound();
          } else {
            startSound(sid);
          }
          renderPanel();
        });
      });

      const range = panel.querySelector("#vttl-amb-range");
      const pct = panel.querySelector("#vttl-amb-pct");
      range.addEventListener("input", function () {
        volume = Number(range.value) / 100;
        pct.textContent = range.value + "%";
        if (ctx && masterGain && isPlaying) {
          masterGain.gain.setTargetAtTime(Math.max(0.01, volume), ctx.currentTime, 0.08);
        }
        savePref();
      });
    }

    fab.addEventListener("click", function () {
      panel.classList.toggle("open");
      renderPanel();
    });

    window.VTTL_OPEN_AMBIENT = function () {
      panel.classList.add("open");
      renderPanel();
    };

    renderPanel();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUI);
  } else {
    initUI();
  }
})();
