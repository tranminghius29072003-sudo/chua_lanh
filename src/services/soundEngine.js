(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.soundEngine = factory();
  }
})(typeof globalThis === "object" ? globalThis : window, function () {
  "use strict";

  function encodeWavBase64(samples, sampleRate) {
    const numSamples = samples.length;
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    function writeStr(offset, str) {
      for (let i = 0; i < str.length; i += 1) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    }

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, numSamples * 2, true);

    for (let i = 0; i < numSamples; i += 1) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }

    const bytes = new Uint8Array(buffer);
    let binary = "";
    const chunkSize = 4096;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    if (typeof btoa === "function") {
      return "data:audio/wav;base64," + btoa(binary);
    }
    if (typeof Buffer === "function") {
      return "data:audio/wav;base64," + Buffer.from(bytes).toString("base64");
    }
    return "";
  }

  function synthesizeToneUri(freqs, durationSec, peakAmp) {
    const sampleRate = 11025;
    const total = Math.floor(sampleRate * durationSec);
    const samples = new Float32Array(total);
    for (let i = 0; i < total; i += 1) {
      const t = i / sampleRate;
      const fade = Math.sin((Math.PI * i) / total);
      let val = 0;
      for (let f = 0; f < freqs.length; f += 1) {
        val += Math.sin(2 * Math.PI * freqs[f] * t);
      }
      samples[i] = (val / freqs.length) * fade * peakAmp;
    }
    return encodeWavBase64(samples, sampleRate);
  }

  function synthesizeSoftRainUri(durationSec, peakAmp) {
    const sampleRate = 11025;
    const total = Math.floor(sampleRate * durationSec);
    const samples = new Float32Array(total);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let seed = 13379;
    for (let i = 0; i < total; i += 1) {
      seed = (seed * 16807) % 2147483647;
      const white = (seed / 1073741823.5) - 1;
      b0 = 0.96 * b0 + white * 0.04;
      b1 = 0.90 * b1 + b0 * 0.10;
      b2 = 0.85 * b2 + b1 * 0.15;
      const loopSeam = Math.min(1, i / 1400, (total - i) / 1400);
      samples[i] = b2 * 3.2 * loopSeam * peakAmp;
    }
    return encodeWavBase64(samples, sampleRate);
  }

  // V5.0 Warm Fireplace Crackle Layer
  function synthesizeFireplaceUri(durationSec, peakAmp) {
    const sampleRate = 11025;
    const total = Math.floor(sampleRate * durationSec);
    const samples = new Float32Array(total);
    let rumble = 0;
    let seed = 7919;
    for (let i = 0; i < total; i += 1) {
      seed = (seed * 48271) % 2147483647;
      const rnd = (seed / 1073741823.5) - 1;
      rumble = 0.985 * rumble + rnd * 0.015;
      const pop = (seed % 997 === 0) ? 0.55 : 0;
      const loopSeam = Math.min(1, i / 1200, (total - i) / 1200);
      samples[i] = (rumble * 3.8 + pop * rnd) * loopSeam * peakAmp;
    }
    return encodeWavBase64(samples, sampleRate);
  }

  // V5.0 Tactile Paper Card Riffle Shuffle SFX
  function synthesizeRiffleUri() {
    const sampleRate = 11025;
    const total = Math.floor(sampleRate * 0.45);
    const samples = new Float32Array(total);
    let seed = 24681;
    for (let i = 0; i < total; i += 1) {
      seed = (seed * 16807) % 2147483647;
      const noise = (seed / 1073741823.5) - 1;
      const grain = Math.sin((i / sampleRate) * Math.PI * 26) > 0.65 ? 1 : 0.08;
      const env = Math.sin((Math.PI * i) / total);
      samples[i] = noise * grain * env * 0.28;
    }
    return encodeWavBase64(samples, sampleRate);
  }

  function createSoundEngine(customAudioFactory) {
    let enabled = false;
    let unlocked = false;
    let unlockBound = false;
    let currentMode = "celestial";
    let volumeScale = 0.65;
    let multiMixActive = false;
    let lastErrorVi = "";

    const layerMix = {
      celestial: 0.6,
      rain: 0.0,
      fire: 0.0,
      drone: 0.0
    };

    const baseVolumes = {
      celestial: 0.22,
      rain: 0.28,
      fire: 0.25,
      drone: 0.24,
      card: 0.24,
      chime: 0.26,
      riffle: 0.26
    };

    const tracks = {
      celestial: null,
      rain: null,
      fire: null,
      drone: null,
      card: null,
      chime: null,
      riffle: null
    };

    function getTargetVol(key) {
      return Math.min(1, Math.max(0.02, (baseVolumes[key] || 0.2) * volumeScale));
    }

    function makeAudio(uri, loopFlag, vol) {
      try {
        if (typeof customAudioFactory === "function") {
          return customAudioFactory(uri, loopFlag, vol);
        }
        if (typeof Audio === "function") {
          const a = new Audio(uri);
          a.preload = "auto";
          a.loop = Boolean(loopFlag);
          a.volume = vol;
          return a;
        }
      } catch (_err) {
        lastErrorVi = "Âm thanh nền không khả dụng trên trình duyệt này.";
      }
      return null;
    }

    function ensureTracksCreated() {
      if (!tracks.celestial) {
        tracks.celestial = makeAudio(synthesizeToneUri([261.63, 329.63, 392.0, 523.25], 3.4, 0.34), true, getTargetVol("celestial"));
        tracks.rain = makeAudio(synthesizeSoftRainUri(3.2, 0.42), true, getTargetVol("rain"));
        tracks.fire = makeAudio(synthesizeFireplaceUri(3.0, 0.36), true, getTargetVol("fire"));
        tracks.drone = makeAudio(synthesizeToneUri([110.0, 164.81, 220.0], 3.6, 0.38), true, getTargetVol("drone"));
        tracks.card = makeAudio(synthesizeToneUri([392.0, 523.25], 0.52, 0.32), false, getTargetVol("card"));
        tracks.chime = makeAudio(synthesizeToneUri([440.0, 554.37, 659.25], 1.1, 0.34), false, getTargetVol("chime"));
        tracks.riffle = makeAudio(synthesizeRiffleUri(), false, getTargetVol("riffle"));
      }
    }

    function unlockSingleAudio(audioEl, targetVol) {
      if (!audioEl) return Promise.resolve();
      try {
        audioEl.volume = 0;
        const playPromise = audioEl.play();
        const finalize = function () {
          try {
            audioEl.pause();
            audioEl.currentTime = 0;
            audioEl.volume = targetVol;
          } catch (_innerErr) {}
        };
        if (playPromise && typeof playPromise.then === "function") {
          return playPromise.then(finalize).catch(function () {
            finalize();
          });
        }
        finalize();
      } catch (_err) {
        try {
          audioEl.volume = targetVol;
        } catch (_e2) {}
      }
      return Promise.resolve();
    }

    function applyAmbientPlayback() {
      if (!enabled) return;
      if (multiMixActive) {
        ["celestial", "rain", "fire", "drone"].forEach(function (k) {
          const t = tracks[k];
          if (!t) return;
          const lv = layerMix[k] || 0;
          if (lv > 0.02) {
            t.volume = Math.min(1, Math.max(0.02, lv * 0.45 * volumeScale));
            safePlay(t);
          } else {
            try { t.pause(); } catch (_e) {}
          }
        });
      } else {
        stopAmbientLoops();
        if (tracks[currentMode]) {
          tracks[currentMode].volume = getTargetVol(currentMode);
          safePlay(tracks[currentMode]);
        }
      }
    }

    function unlockAudio() {
      if (unlocked) return Promise.resolve(true);
      ensureTracksCreated();
      return Promise.all([
        unlockSingleAudio(tracks.celestial, getTargetVol("celestial")),
        unlockSingleAudio(tracks.rain, getTargetVol("rain")),
        unlockSingleAudio(tracks.fire, getTargetVol("fire")),
        unlockSingleAudio(tracks.drone, getTargetVol("drone")),
        unlockSingleAudio(tracks.card, getTargetVol("card")),
        unlockSingleAudio(tracks.chime, getTargetVol("chime")),
        unlockSingleAudio(tracks.riffle, getTargetVol("riffle"))
      ]).then(function () {
        unlocked = true;
        applyAmbientPlayback();
        return true;
      });
    }

    function safePlay(audioEl) {
      if (!enabled || !audioEl) return Promise.resolve(false);
      try {
        const p = audioEl.play();
        if (p && typeof p.catch === "function") {
          return p.then(function () { return true; }).catch(function () { return false; });
        }
        return Promise.resolve(true);
      } catch (_err) {
        return Promise.resolve(false);
      }
    }

    function stopAmbientLoops() {
      ["celestial", "rain", "fire", "drone"].forEach(function (k) {
        if (tracks[k]) {
          try { tracks[k].pause(); } catch (_e) {}
        }
      });
    }

    function bindFirstGestureUnlock(docObj) {
      const targetDoc = docObj || (typeof document === "object" ? document : null);
      if (!targetDoc || unlockBound) return;
      unlockBound = true;
      const onFirstGesture = function () {
        targetDoc.removeEventListener("click", onFirstGesture);
        targetDoc.removeEventListener("touchstart", onFirstGesture);
        unlockAudio();
      };
      targetDoc.addEventListener("click", onFirstGesture, { once: true, passive: true });
      targetDoc.addEventListener("touchstart", onFirstGesture, { once: true, passive: true });
    }

    function setEnabled(nextState) {
      enabled = Boolean(nextState);
      ensureTracksCreated();
      if (enabled) {
        if (!unlocked) {
          unlockAudio();
        } else {
          applyAmbientPlayback();
        }
      } else {
        Object.keys(tracks).forEach(function (k) {
          if (tracks[k]) {
            try {
              tracks[k].pause();
              if (k === "card" || k === "chime" || k === "riffle") tracks[k].currentTime = 0;
            } catch (_e) {}
          }
        });
      }
      return enabled;
    }

    function setMode(modeId) {
      if (modeId !== "celestial" && modeId !== "rain" && modeId !== "drone") return currentMode;
      multiMixActive = false;
      currentMode = modeId;
      ensureTracksCreated();
      if (enabled) applyAmbientPlayback();
      return currentMode;
    }

    function setLayerVolume(layerId, ratioVal) {
      if (!Object.prototype.hasOwnProperty.call(layerMix, layerId)) return layerMix;
      const clean = Math.min(1, Math.max(0, Number(ratioVal) || 0));
      layerMix[layerId] = clean;
      multiMixActive = true;
      ensureTracksCreated();
      if (!enabled && clean > 0) {
        setEnabled(true);
      } else if (enabled) {
        applyAmbientPlayback();
      }
      return Object.assign({}, layerMix);
    }

    function getLayerVolumes() {
      return Object.assign({}, layerMix);
    }

    function setVolumeScale(val) {
      const num = Number(val);
      if (Number.isFinite(num)) {
        volumeScale = Math.min(1, Math.max(0.1, num));
      }
      if (multiMixActive && enabled) {
        applyAmbientPlayback();
      } else {
        Object.keys(tracks).forEach(function (k) {
          if (tracks[k]) {
            try { tracks[k].volume = getTargetVol(k); } catch (_e) {}
          }
        });
      }
      return volumeScale;
    }

    function playCardCue() {
      if (!enabled) return Promise.resolve(false);
      ensureTracksCreated();
      if (tracks.card) {
        try { tracks.card.currentTime = 0; } catch (_e) {}
        return safePlay(tracks.card);
      }
      return Promise.resolve(false);
    }

    function playMessageCue() {
      if (!enabled) return Promise.resolve(false);
      ensureTracksCreated();
      if (tracks.chime) {
        try { tracks.chime.currentTime = 0; } catch (_e) {}
        return safePlay(tracks.chime);
      }
      return Promise.resolve(false);
    }

    function playShuffleRiffle() {
      if (!enabled) return Promise.resolve(false);
      ensureTracksCreated();
      if (tracks.riffle) {
        try { tracks.riffle.currentTime = 0; } catch (_e) {}
        return safePlay(tracks.riffle);
      }
      return Promise.resolve(false);
    }

    return {
      bindFirstGestureUnlock: bindFirstGestureUnlock,
      unlockAudio: unlockAudio,
      setEnabled: setEnabled,
      isEnabled: function () { return enabled; },
      isUnlocked: function () { return unlocked; },
      getMode: function () { return currentMode; },
      setMode: setMode,
      setLayerVolume: setLayerVolume,
      getLayerVolumes: getLayerVolumes,
      isMultiMixActive: function () { return multiMixActive; },
      getVolumeScale: function () { return volumeScale; },
      setVolumeScale: setVolumeScale,
      playCardCue: playCardCue,
      playMessageCue: playMessageCue,
      playShuffleRiffle: playShuffleRiffle,
      getLastErrorVi: function () { return lastErrorVi; }
    };
  }

  function createHapticController() {
    let enabled = false;

    function isReducedMotion() {
      try {
        if (typeof window === "object" && window && typeof window.matchMedia === "function") {
          return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        }
      } catch (_e) {}
      return false;
    }

    function pulse(durationMs) {
      if (!enabled || isReducedMotion()) return false;
      try {
        if (typeof navigator === "object" && navigator && typeof navigator.vibrate === "function") {
          navigator.vibrate(Math.min(35, Math.max(8, Number(durationMs) || 14)));
          return true;
        }
      } catch (_e) {}
      return false;
    }

    return {
      setEnabled: function (val) {
        enabled = Boolean(val);
        return enabled;
      },
      isEnabled: function () { return enabled; },
      pulseCardSelect: function () { return pulse(12); },
      pulseFinalReveal: function () { return pulse(24); }
    };
  }

  return {
    createSoundEngine: createSoundEngine,
    createHapticController: createHapticController
  };
});
