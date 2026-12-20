(function () {
  "use strict";
  if (window.__vttlAmbientInit) return;
  window.__vttlAmbientInit = true;

  const SOUNDS = [
    { id: "rain", icon: "🌧️", name: "Mưa Đêm Rả Rích", desc: "Tiếng mưa rơi êm dịu giúp buông nhẹ suy nghĩ" },
    { id: "ocean", icon: "🌊", name: "Sóng Biển Chậm Nhịp", desc: "Nhịp sóng 9 giây hòa cùng hơi thở sâu" },
    { id: "bowl", icon: "🔔", name: "Chuông Xoay 432Hz", desc: "Âm vang chuông Tây Tạng tĩnh tâm an lành" },
    { id: "forest", icon: "🌲", name: "Gió Rừng & Suối Nhỏ", desc: "Gió nhẹ qua tán lá và dòng nước chảy hiền hòa" },
    { id: "solfeggio", icon: "🌌", name: "Thiền Định 528Hz", desc: "Tần số chữa lành sâu giúp thả lỏng thần kinh" }
  ];

  const PREF_KEY = "vttl_ambient_pref_v9";
  let ctx = null;
  let masterGain = null;
  let activeNodes = [];
  let activeTimers = [];
  let currentSoundId = null;
  let isPlaying = false;
  let volume = 0.45;

  try {
    const saved = JSON.parse(localStorage.getItem(PREF_KEY) || "null");
    if (saved && typeof saved.volume === "number") volume = Math.min(1, Math.max(0.05, saved.volume));
  } catch (_e) {}

  function savePref() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({ soundId: currentSoundId, volume: volume }));
    } catch (_e) {}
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
    if (ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function createNoiseBuffer(audioCtx, type) {
    const bufferSize = audioCtx.sampleRate * 4;
    const buffer = audioCtx.createBuffer(2, bufferSize, audioCtx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        if (type === "brown") {
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 3.2;
        } else {
          // Pink noise (warm, natural)
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055;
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

    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.01, volume), now + 1.0);

    if (soundId === "rain") {
      const src = audioCtx.createBufferSource();
      src.buffer = createNoiseBuffer(audioCtx, "pink");
      src.loop = true;

      const lp = audioCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1400;

      const hp = audioCtx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 180;

      const rainGain = audioCtx.createGain();
      rainGain.gain.value = 0.85;

      src.connect(lp);
      lp.connect(hp);
      hp.connect(rainGain);
      rainGain.connect(masterGain);
      src.start();
      activeNodes.push(src, lp, hp, rainGain);

      // Gentle soft raindrops
      const dropTimer = setInterval(function () {
        if (!isPlaying || currentSoundId !== "rain" || !ctx) return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const t = ctx.currentTime;
        osc.type = "sine";
        osc.frequency.setValueAtTime(750 + Math.random() * 650, t);
        osc.frequency.exponentialRampToValueAtTime(280, t + 0.09);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.035, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
        osc.connect(g);
        g.connect(masterGain);
        osc.start(t);
        osc.stop(t + 0.12);
      }, 650);
      activeTimers.push(dropTimer);
    } else if (soundId === "ocean") {
      const src = audioCtx.createBufferSource();
      src.buffer = createNoiseBuffer(audioCtx, "brown");
      src.loop = true;

      const lp = audioCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 480;

      const waveGain = audioCtx.createGain();
      waveGain.gain.value = 0.45;

      // Slow ocean swell LFO (~9 seconds per wave)
      const lfo = audioCtx.createOscillator();
      const lfoDepth = audioCtx.createGain();
      lfo.type = "sine";
      lfo.frequency.value = 0.11;
      lfoDepth.gain.value = 0.32;

      const filterLfo = audioCtx.createGain();
      filterLfo.gain.value = 260;

      lfo.connect(lfoDepth);
      lfoDepth.connect(waveGain.gain);
      lfo.connect(filterLfo);
      filterLfo.connect(lp.frequency);

      src.connect(lp);
      lp.connect(waveGain);
      waveGain.connect(masterGain);
      src.start();
      lfo.start();
      activeNodes.push(src, lp, waveGain, lfo, lfoDepth, filterLfo);
    } else if (soundId === "bowl") {
      const freqs = [216, 432, 648, 864];
      const gains = [0.22, 0.32, 0.11, 0.05];
      freqs.forEach(function (f, i) {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        g.gain.value = gains[i];

        const lfo = audioCtx.createOscillator();
        const lfoG = audioCtx.createGain();
        lfo.frequency.value = 0.15 + i * 0.04;
        lfoG.gain.value = gains[i] * 0.38;
        lfo.connect(lfoG);
        lfoG.connect(g.gain);

        osc.connect(g);
        g.connect(masterGain);
        osc.start();
        lfo.start();
        activeNodes.push(osc, g, lfo, lfoG);
      });

      // Gentle bell chime every 6.5s
      const chime = function () {
        if (!isPlaying || currentSoundId !== "bowl" || !ctx) return;
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 432;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.24, t + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 5.2);
        osc.connect(g);
        g.connect(masterGain);
        osc.start(t);
        osc.stop(t + 5.4);
      };
      chime();
      activeTimers.push(setInterval(chime, 6500));
    } else if (soundId === "forest") {
      // Soft breeze
      const src = audioCtx.createBufferSource();
      src.buffer = createNoiseBuffer(audioCtx, "pink");
      src.loop = true;

      const bp = audioCtx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 620;
      bp.Q.value = 1.4;

      const lfo = audioCtx.createOscillator();
      const lfoG = audioCtx.createGain();
      lfo.frequency.value = 0.14;
      lfoG.gain.value = 280;
      lfo.connect(lfoG);
      lfoG.connect(bp.frequency);

      const windG = audioCtx.createGain();
      windG.gain.value = 0.65;

      src.connect(bp);
      bp.connect(windG);
      windG.connect(masterGain);
      src.start();
      lfo.start();
      activeNodes.push(src, bp, lfo, lfoG, windG);

      // Brook babble layer
      const brook = audioCtx.createBufferSource();
      brook.buffer = createNoiseBuffer(audioCtx, "pink");
      brook.loop = true;
      const brookFilter = audioCtx.createBiquadFilter();
      brookFilter.type = "bandpass";
      brookFilter.frequency.value = 1850;
      brookFilter.Q.value = 2.2;
      const brookGain = audioCtx.createGain();
      brookGain.gain.value = 0.22;
      brook.connect(brookFilter);
      brookFilter.connect(brookGain);
      brookGain.connect(masterGain);
      brook.start();
      activeNodes.push(brook, brookFilter, brookGain);
    } else if (soundId === "solfeggio") {
      // 528Hz Solfeggio Healing Drone with warm 264Hz + 396Hz pad
      const chord = [
        { f: 264, g: 0.26 },
        { f: 396, g: 0.14 },
        { f: 528, g: 0.24 },
        { f: 530, g: 0.09 } // gentle 2Hz calming theta beat
      ];
      chord.forEach(function (note) {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = note.f;
        g.gain.value = note.g;
        osc.connect(g);
        g.connect(masterGain);
        osc.start();
        activeNodes.push(osc, g);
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
      setTimeout(function () {
        if (!isPlaying) stopCurrentNodes();
      }, 380);
    } else {
      stopCurrentNodes();
    }
    isPlaying = false;
  }

  function injectStyles() {
    if (document.getElementById("vttl-ambient-css")) return;
    const st = document.createElement("style");
    st.id = "vttl-ambient-css";
    st.textContent = [
      ".vttl-amb-fab{position:fixed;left:18px;bottom:20px;z-index:940;display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border-radius:999px;border:1px solid rgba(124,196,232,0.45);background:linear-gradient(135deg,rgba(15,24,44,0.95),rgba(10,16,30,0.96));color:#dbeafe;font-family:'Plus Jakarta Sans','Be Vietnam Pro',system-ui,sans-serif;font-size:0.84rem;font-weight:600;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,0.45);transition:transform 0.18s ease,border-color 0.18s ease;}",
      ".vttl-amb-fab:hover{transform:translateY(-2px);border-color:#dfaa5b;color:#f5dcb0;}",
      ".vttl-amb-fab.playing{border-color:#52d19c;color:#bdf7d9;box-shadow:0 10px 28px rgba(0,0,0,0.45),0 0 18px rgba(82,209,156,0.28);}",
      ".vttl-amb-dot{width:8px;height:8px;border-radius:50%;background:#7cc4e8;}",
      ".vttl-amb-fab.playing .vttl-amb-dot{background:#52d19c;animation:vttlPulseDot 1.6s ease-in-out infinite;}",
      "@keyframes vttlPulseDot{0%,100%{transform:scale(1);opacity:1;}50%{transform:scale(1.45);opacity:0.55;}}",
      ".vttl-amb-panel{position:fixed;left:18px;bottom:70px;z-index:960;width:320px;max-width:calc(100vw - 36px);padding:16px;border-radius:18px;background:linear-gradient(165deg,rgba(19,29,51,0.98),rgba(10,16,29,0.98));border:1px solid rgba(223,170,91,0.38);box-shadow:0 22px 54px rgba(0,0,0,0.65);color:#f2ece1;font-family:'Plus Jakarta Sans','Be Vietnam Pro',system-ui,sans-serif;display:none;animation:vttlAmbUp 0.22s cubic-bezier(0.16,1,0.3,1);}",
      ".vttl-amb-panel.open{display:block;}",
      "@keyframes vttlAmbUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}",
      ".vttl-amb-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;}",
      ".vttl-amb-title{margin:0;font-size:0.94rem;font-weight:700;color:#f5dcb0;}",
      ".vttl-amb-list{display:grid;gap:7px;margin-bottom:12px;}",
      ".vttl-amb-item{display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:12px;border:1px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.03);color:#e6ebf8;text-align:left;cursor:pointer;transition:all 0.16s ease;}",
      ".vttl-amb-item:hover{border-color:rgba(223,170,91,0.5);background:rgba(255,255,255,0.06);}",
      ".vttl-amb-item.active{border-color:#52d19c;background:rgba(82,209,156,0.14);color:#d1fae5;}",
      ".vttl-amb-vol{display:flex;align-items:center;gap:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.1);font-size:0.8rem;color:#9ba8bf;}",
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
    fab.setAttribute("aria-label", "Mở bộ âm thanh thư giãn");
    fab.innerHTML = '<span class="vttl-amb-dot"></span><span>🎧</span><span id="vttl-amb-fab-label">Âm Thanh Thư Giãn</span>';
    document.body.appendChild(fab);

    const panel = document.createElement("div");
    panel.className = "vttl-amb-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Chọn âm thanh thư giãn tâm trí");
    document.body.appendChild(panel);

    function renderPanel() {
      const fabLabel = fab.querySelector("#vttl-amb-fab-label");
      const activeObj = SOUNDS.find(function (s) { return s.id === currentSoundId; });
      if (isPlaying && activeObj) {
        fab.classList.add("playing");
        fabLabel.textContent = activeObj.name;
      } else {
        fab.classList.remove("playing");
        fabLabel.textContent = "Âm Thanh Thư Giãn";
      }

      panel.innerHTML = [
        '<div class="vttl-amb-head">',
        '  <h3 class="vttl-amb-title">🎧 Âm Thanh Chữa Lành Tâm Trí</h3>',
        '  <div style="display:flex;gap:6px;">',
        isPlaying ? '<button type="button" id="vttl-amb-stop" style="padding:3px 9px;border-radius:999px;border:1px solid rgba(242,116,116,0.4);background:rgba(242,116,116,0.14);color:#ffb3b3;font-size:0.74rem;cursor:pointer;">Tắt</button>' : '',
        '    <button type="button" id="vttl-amb-close" style="background:none;border:none;color:#9ba8bf;font-size:1rem;cursor:pointer;">✕</button>',
        '  </div>',
        '</div>',
        '<div class="vttl-amb-list">',
        SOUNDS.map(function (s) {
          const on = isPlaying && currentSoundId === s.id;
          return '<button type="button" class="vttl-amb-item' + (on ? " active" : "") + '" data-sid="' + s.id + '">' +
            '<span style="font-size:1.25rem;">' + s.icon + '</span>' +
            '<span style="flex:1;"><strong style="display:block;font-size:0.84rem;">' + s.name + '</strong>' +
            '<span style="display:block;font-size:0.72rem;color:#9ba8bf;">' + s.desc + '</span></span>' +
            '<span style="font-size:0.78rem;font-weight:700;color:' + (on ? "#52d19c" : "#dfaa5b") + ';">' + (on ? "Đang phát" : "▶") + '</span>' +
            '</button>';
        }).join(""),
        '</div>',
        '<div class="vttl-amb-vol">',
        '  <span>🔈 Âm lượng</span>',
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
