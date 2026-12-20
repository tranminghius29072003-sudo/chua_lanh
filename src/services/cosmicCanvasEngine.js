(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.cosmicCanvasEngine = factory();
  }
})(typeof globalThis === "object" ? globalThis : window, function () {
  "use strict";

  const THEME_PALETTES = Object.freeze({
    rose: {
      stars: ["#ffd1e3", "#f7abc7", "#fff0f6", "#e5b8ff"],
      shooting: "rgba(255, 196, 218, 0.88)",
      ripple: "rgba(247, 171, 199, 0.55)",
      foil0: "#582c61",
      foil1: "#f7abc7"
    },
    obsidian: {
      stars: ["#67c3e8", "#9ec5df", "#eaf1f8", "#5ec49f"],
      shooting: "rgba(103, 195, 232, 0.9)",
      ripple: "rgba(103, 195, 232, 0.55)",
      foil0: "#14273d",
      foil1: "#67c3e8"
    },
    night: {
      stars: ["#dec082", "#f4eee1", "#c9c0e8", "#ebd29d"],
      shooting: "rgba(235, 210, 157, 0.88)",
      ripple: "rgba(222, 192, 130, 0.52)",
      foil0: "#262850",
      foil1: "#dec082"
    },
    dawn: {
      stars: ["#b88b44", "#9b7230", "#7f5a20", "#c7a46b"],
      shooting: "rgba(127, 90, 32, 0.55)",
      ripple: "rgba(127, 90, 32, 0.42)",
      foil0: "#d6c3a3",
      foil1: "#8f6829"
    }
  });

  function isReducedMotionPreferred() {
    try {
      if (typeof window === "object" && window && typeof window.matchMedia === "function") {
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      }
    } catch (_e) {}
    return false;
  }

  function createCosmicCanvasEngine() {
    let canvasEl = null;
    let ctx = null;
    let rafId = null;
    let enabled = true;
    let currentTheme = "night";
    let width = 0;
    let height = 0;
    let dpr = 1;

    const stars = [];
    const trailParticles = [];
    const burstParticles = [];
    const fireflies = [];
    const ripples = [];
    let portalFramesLeft = 0;
    let shootingStar = null;
    let frameTick = 0;
    let listenersBound = false;

    function getPalette() {
      return THEME_PALETTES[currentTheme] || THEME_PALETTES.night;
    }

    function seedStars() {
      stars.length = 0;
      const count = Math.min(72, Math.max(28, Math.floor((width * height) / 21000)));
      const pal = getPalette();
      for (let i = 0; i < count; i += 1) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + Math.random() * 1.65,
          alphaBase: 0.2 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          speed: 0.012 + Math.random() * 0.024,
          driftY: -0.05 - Math.random() * 0.12,
          color: pal.stars[i % pal.stars.length]
        });
      }
    }

    function resizeCanvas() {
      if (!canvasEl || typeof window !== "object") return;
      width = Math.max(320, window.innerWidth || 1024);
      height = Math.max(480, window.innerHeight || 768);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvasEl.width = Math.floor(width * dpr);
      canvasEl.height = Math.floor(height * dpr);
      canvasEl.style.width = width + "px";
      canvasEl.style.height = height + "px";
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      seedStars();
    }

    function spawnShootingStar() {
      if (shootingStar || width < 300) return;
      const startX = Math.random() * width * 0.75 + width * 0.1;
      const startY = Math.random() * height * 0.35;
      const angle = (Math.PI / 6) + Math.random() * (Math.PI / 8);
      const speed = 7 + Math.random() * 4;
      shootingStar = {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 68 + Math.random() * 45,
        life: 0,
        maxLife: 42 + Math.floor(Math.random() * 20)
      };
    }

    function spawnPointerTrail(clientX, clientY) {
      if (!enabled || isReducedMotionPreferred() || trailParticles.length > 48) return;
      const pal = getPalette();
      for (let i = 0; i < 2; i += 1) {
        trailParticles.push({
          x: clientX + (Math.random() - 0.5) * 8,
          y: clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.4 - Math.random() * 0.8,
          r: 1.2 + Math.random() * 1.8,
          life: 1,
          decay: 0.032 + Math.random() * 0.02,
          color: pal.stars[Math.floor(Math.random() * pal.stars.length)]
        });
      }
    }

    function triggerBurst(originX, originY, countOverride) {
      if (!enabled || isReducedMotionPreferred() || !width) return;
      const cx = typeof originX === "number" ? originX : width * 0.5;
      const cy = typeof originY === "number" ? originY : height * 0.45;
      const count = countOverride || 44;
      const pal = getPalette();
      for (let i = 0; i < count; i += 1) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
        const spd = 1.4 + Math.random() * 4.6;
        burstParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.6,
          r: 1.6 + Math.random() * 2.6,
          life: 1,
          decay: 0.016 + Math.random() * 0.014,
          color: pal.stars[i % pal.stars.length]
        });
      }
    }

    // V5.0 Anim 3: Interactive Moonlight Water Ripple
    function spawnWaterRipple(clientX, clientY) {
      if (!enabled || isReducedMotionPreferred() || ripples.length > 12) return;
      const rx = typeof clientX === "number" ? clientX : width * 0.5;
      const ry = typeof clientY === "number" ? clientY : height * 0.55;
      ripples.push({ x: rx, y: ry, r: 6, maxR: 115, alpha: 0.72 });
      ripples.push({ x: rx, y: ry, r: 1, maxR: 78, alpha: 0.52 });
    }

    // V5.0 Anim 4: Text-to-Fireflies Disintegration Swarm
    function triggerFireflySwarm(rectObj) {
      if (!enabled || isReducedMotionPreferred() || !width) return;
      const bx = rectObj && typeof rectObj.left === "number" ? rectObj.left : width * 0.25;
      const by = rectObj && typeof rectObj.top === "number" ? rectObj.top : height * 0.45;
      const bw = rectObj && rectObj.width ? rectObj.width : width * 0.5;
      const bh = rectObj && rectObj.height ? rectObj.height : 110;
      const pal = getPalette();
      for (let i = 0; i < 68; i += 1) {
        fireflies.push({
          x: bx + Math.random() * bw,
          y: by + Math.random() * bh,
          vy: -1.1 - Math.random() * 2.1,
          swayAmp: 0.6 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          r: 1.8 + Math.random() * 2.4,
          life: 1,
          decay: 0.011 + Math.random() * 0.009,
          color: pal.stars[i % pal.stars.length]
        });
      }
    }

    // V5.0 Anim 8: Constellation Portal Flash on Card Reveal
    function triggerConstellationPortal() {
      if (!enabled || isReducedMotionPreferred()) return;
      portalFramesLeft = 48;
    }

    function stopLoop() {
      if (rafId !== null && typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(rafId);
      }
      rafId = null;
    }

    function stepFrame() {
      rafId = null;
      if (!enabled || !ctx || !canvasEl || isReducedMotionPreferred()) {
        if (ctx && canvasEl) ctx.clearRect(0, 0, width, height);
        return;
      }
      if (typeof document === "object" && document.hidden) {
        rafId = requestAnimationFrame(stepFrame);
        return;
      }

      frameTick += 1;
      ctx.clearRect(0, 0, width, height);
      const pal = getPalette();

      // 1. Twinkling Stars
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.phase += s.speed;
        s.y += s.driftY;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
        const alpha = Math.max(0.06, Math.min(0.92, s.alphaBase + Math.sin(s.phase) * 0.22));
        ctx.globalAlpha = currentTheme === "dawn" ? alpha * 0.45 : alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Constellation Portal Lines
      if (portalFramesLeft > 0 && stars.length >= 10) {
        const pAlpha = (portalFramesLeft / 48) * 0.45;
        ctx.save();
        ctx.globalAlpha = pAlpha;
        ctx.strokeStyle = pal.foil1;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (let c = 0; c < 9; c += 1) {
          const sA = stars[c];
          const sB = stars[c + 1];
          ctx.moveTo(sA.x, sA.y);
          ctx.lineTo(sB.x, sB.y);
        }
        ctx.stroke();
        ctx.restore();
        portalFramesLeft -= 1;
      }

      // 3. Shooting Star (bright, vivid, frequent when enabled)
      if (!shootingStar && frameTick % 110 === 20) {
        spawnShootingStar();
      }
      if (shootingStar) {
        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.life += 1;
        const progress = shootingStar.life / shootingStar.maxLife;
        const opacity = progress < 0.25 ? progress / 0.25 : Math.max(0, 1 - (progress - 0.25) / 0.75);

        ctx.save();
        ctx.globalAlpha = Math.min(1, opacity * 1.15);
        ctx.shadowColor = pal.shooting;
        ctx.shadowBlur = 12;
        const grad = ctx.createLinearGradient(
          shootingStar.x,
          shootingStar.y,
          shootingStar.x - shootingStar.vx * 12,
          shootingStar.y - shootingStar.vy * 12
        );
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.25, pal.shooting);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(
          shootingStar.x - (shootingStar.vx / 6.5) * shootingStar.len,
          shootingStar.y - (shootingStar.vy / 6.5) * shootingStar.len
        );
        ctx.stroke();

        // Bright meteor head spark
        ctx.fillStyle = "#fffdf5";
        ctx.beginPath();
        ctx.arc(shootingStar.x, shootingStar.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (shootingStar.life >= shootingStar.maxLife || shootingStar.x > width + 100 || shootingStar.y > height + 100) {
          shootingStar = null;
        }
      }

      // 4. Water Ripples
      for (let rp = ripples.length - 1; rp >= 0; rp -= 1) {
        const ring = ripples[rp];
        ring.r += 2.2;
        ring.alpha *= 0.96;
        if (ring.r >= ring.maxR || ring.alpha <= 0.02) {
          ripples.splice(rp, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = ring.alpha;
        ctx.strokeStyle = pal.ripple;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(ring.x, ring.y, ring.r, ring.r * 0.58, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Pointer Stardust Trail
      for (let t = trailParticles.length - 1; t >= 0; t -= 1) {
        const p = trailParticles[t];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) {
          trailParticles.splice(t, 1);
          continue;
        }
        ctx.globalAlpha = p.life * 0.75;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Firefly Swarm (Text Disintegration)
      for (let f = fireflies.length - 1; f >= 0; f -= 1) {
        const ff = fireflies[f];
        ff.phase += 0.09;
        ff.x += Math.sin(ff.phase) * ff.swayAmp;
        ff.y += ff.vy;
        ff.life -= ff.decay;
        if (ff.life <= 0) {
          fireflies.splice(f, 1);
          continue;
        }
        ctx.globalAlpha = ff.life;
        ctx.fillStyle = ff.color;
        ctx.beginPath();
        ctx.arc(ff.x, ff.y, ff.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 7. Celebration Stardust Bursts
      for (let b = burstParticles.length - 1; b >= 0; b -= 1) {
        const bp = burstParticles[b];
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.vx *= 0.985;
        bp.vy = bp.vy * 0.985 + 0.03;
        bp.life -= bp.decay;
        if (bp.life <= 0) {
          burstParticles.splice(b, 1);
          continue;
        }
        ctx.globalAlpha = bp.life;
        ctx.fillStyle = bp.color;
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, bp.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (typeof requestAnimationFrame === "function") {
        rafId = requestAnimationFrame(stepFrame);
      }
    }

    let userForcedMotion = false;

    function startLoop() {
      stopLoop();
      if (!enabled || (!userForcedMotion && isReducedMotionPreferred()) || typeof requestAnimationFrame !== "function") return;
      rafId = requestAnimationFrame(stepFrame);
    }

    function mount(targetParent, themeId) {
      if (typeof document !== "object" || !targetParent) return null;
      currentTheme = themeId || currentTheme;
      if (!canvasEl) {
        canvasEl = document.createElement("canvas");
        canvasEl.id = "cosmic-bg-canvas";
        canvasEl.className = "cosmic-bg-canvas no-pdf";
        canvasEl.setAttribute("aria-hidden", "true");
        try {
          ctx = canvasEl.getContext("2d");
        } catch (_e) {
          ctx = null;
        }
      }
      if (canvasEl.parentNode !== targetParent) {
        targetParent.appendChild(canvasEl);
      }
      resizeCanvas();

      if (!listenersBound && typeof window === "object") {
        listenersBound = true;
        window.addEventListener("resize", function () {
          resizeCanvas();
        });
        window.addEventListener("pointermove", function (ev) {
          if (ev && typeof ev.clientX === "number") {
            spawnPointerTrail(ev.clientX, ev.clientY);
          }
        }, { passive: true });
      }

      startLoop();
      return canvasEl;
    }

    function setTheme(themeId) {
      if (currentTheme === themeId) return;
      currentTheme = themeId || "night";
      const pal = getPalette();
      for (let i = 0; i < stars.length; i += 1) {
        stars[i].color = pal.stars[i % pal.stars.length];
      }
    }

    function setEnabled(flag) {
      enabled = Boolean(flag);
      if (!enabled) {
        stopLoop();
        if (ctx && canvasEl) ctx.clearRect(0, 0, width, height);
      } else {
        userForcedMotion = true;
        shootingStar = null;
        spawnShootingStar();
        startLoop();
      }
      return enabled;
    }

    function isEnabled() {
      return enabled;
    }

    // V5.0 Anim 1: Interactive Scratch-to-Reveal Astral Foil Canvas Helper
    function bindScratchFoil(scratchCanvas, themeId, onComplete) {
      if (!scratchCanvas || typeof scratchCanvas.getContext !== "function") return;
      const sCtx = scratchCanvas.getContext("2d");
      if (!sCtx) return;
      const w = scratchCanvas.width || 480;
      const h = scratchCanvas.height || 130;
      const pal = THEME_PALETTES[themeId] || THEME_PALETTES.night;

      const grad = sCtx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, pal.foil0);
      grad.addColorStop(0.5, pal.foil1);
      grad.addColorStop(1, pal.foil0);
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, w, h);

      sCtx.fillStyle = "rgba(255,255,255,0.92)";
      sCtx.font = "600 16px sans-serif";
      sCtx.textAlign = "center";
      sCtx.fillText("✨ Dùng ngón tay hoặc chuột cào nhẹ lớp nhũ sao để mở lời nhắn ✨", w / 2, h / 2 + 6);

      let scratching = false;
      let strokes = 0;
      let finished = false;

      function scratchAt(ev) {
        if (finished) return;
        const rect = scratchCanvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = ((ev.clientX - rect.left) / rect.width) * w;
        const y = ((ev.clientY - rect.top) / rect.height) * h;
        sCtx.globalCompositeOperation = "destination-out";
        sCtx.beginPath();
        sCtx.arc(x, y, 26, 0, Math.PI * 2);
        sCtx.fill();
        strokes += 1;
        if (strokes >= 16) {
          finished = true;
          triggerBurst(ev.clientX, ev.clientY, 36);
          if (typeof onComplete === "function") onComplete();
        }
      }

      scratchCanvas.addEventListener("pointerdown", function (ev) {
        scratching = true;
        scratchAt(ev);
      });
      scratchCanvas.addEventListener("pointermove", function (ev) {
        if (scratching) scratchAt(ev);
      });
      scratchCanvas.addEventListener("pointerup", function () {
        scratching = false;
      });
      scratchCanvas.addEventListener("pointerleave", function () {
        scratching = false;
      });
    }

    return {
      mount: mount,
      setTheme: setTheme,
      setEnabled: setEnabled,
      isEnabled: isEnabled,
      triggerBurst: triggerBurst,
      spawnWaterRipple: spawnWaterRipple,
      triggerFireflySwarm: triggerFireflySwarm,
      triggerConstellationPortal: triggerConstellationPortal,
      bindScratchFoil: bindScratchFoil,
      spawnShootingStar: spawnShootingStar
    };
  }

  return {
    createCosmicCanvasEngine: createCosmicCanvasEngine
  };
});
