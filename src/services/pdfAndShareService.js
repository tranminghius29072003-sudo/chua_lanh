(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.pdfAndShareService = factory();
  }
})(typeof globalThis === "object" ? globalThis : window, function () {
  "use strict";

  function waitMs(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  function waitForAllTarotImages(containerEl, timeoutMs) {
    if (!containerEl || typeof containerEl.querySelectorAll !== "function") {
      return Promise.resolve();
    }
    const imgs = Array.from(containerEl.querySelectorAll("img"));
    if (imgs.length === 0) return Promise.resolve();

    const maxWait = typeof timeoutMs === "number" ? timeoutMs : 3500;

    const perImagePromises = imgs.map(function (img) {
      if (img.complete) {
        return Promise.resolve();
      }
      return new Promise(function (resolve) {
        let settled = false;
        const done = function () {
          if (settled) return;
          settled = true;
          img.removeEventListener("load", done);
          img.removeEventListener("error", done);
          resolve();
        };
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
        setTimeout(done, maxWait);
      });
    });

    return Promise.all(perImagePromises).then(function () {
      return true;
    });
  }

  async function exportReadingToPdf(options) {
    const opts = options || {};
    const captureEl = opts.captureElement;
    const cardContainer = opts.cardContainerElement;
    const html2pdfFn = opts.html2pdfFn || (typeof window === "object" && window ? window.html2pdf : null);
    const filename = opts.filename || "vu-tru-tra-loi-phan-tu.pdf";
    const reflowDelayMs = typeof opts.reflowDelayMs === "number" ? Math.max(500, opts.reflowDelayMs) : 550;

    if (!captureEl || !cardContainer) {
      return {
        ok: false,
        messageVi: "PDF chưa thể tạo lúc này. Nội dung của bạn vẫn còn ở đây."
      };
    }

    const originalCardClassName = cardContainer.className;
    const originalCaptureClassName = captureEl.className;
    const originalCssText = cardContainer.style ? cardContainer.style.cssText : "";
    const originalStylesSnapshot = {
      overflowX: cardContainer.style ? cardContainer.style.overflowX : "",
      overflow: cardContainer.style ? cardContainer.style.overflow : "",
      display: cardContainer.style ? cardContainer.style.display : "",
      flexWrap: cardContainer.style ? cardContainer.style.flexWrap : "",
      gridTemplateColumns: cardContainer.style ? cardContainer.style.gridTemplateColumns : "",
      justifyContent: cardContainer.style ? cardContainer.style.justifyContent : "",
      alignItems: cardContainer.style ? cardContainer.style.alignItems : "",
      gap: cardContainer.style ? cardContainer.style.gap : ""
    };

    try {
      captureEl.classList.add("pdf-export-sheet-active");
      cardContainer.classList.remove("overflow-x-auto", "cards-mobile-carousel");
      cardContainer.classList.add("pdf-cards-grid-capture");
      if (cardContainer.style) {
        cardContainer.style.overflowX = "visible";
        cardContainer.style.overflow = "visible";
        cardContainer.style.display = "grid";
        cardContainer.style.gridTemplateColumns = "repeat(3, minmax(0, 1fr))";
        cardContainer.style.flexWrap = "wrap";
        cardContainer.style.justifyContent = "center";
        cardContainer.style.alignItems = "stretch";
        cardContainer.style.gap = "14px";
      }

      await waitMs(reflowDelayMs);
      await waitForAllTarotImages(captureEl, 3500);

      if (typeof html2pdfFn !== "function") {
        throw new Error("html2pdf library unavailable");
      }

      const pdfConfig = {
        margin: [10, 10, 12, 10],
        filename: filename,
        image: { type: "jpeg", quality: 0.95 },
        html2canvas: {
          useCORS: true,
          allowTaint: false,
          scale: 2,
          scrollY: 0
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait"
        },
        pagebreak: {
          mode: ["css", "legacy"]
        }
      };

      await html2pdfFn().set(pdfConfig).from(captureEl).save();

      return {
        ok: true,
        messageVi: "Đã tải bản PDF phản tư về thiết bị của bạn."
      };
    } catch (_err) {
      return {
        ok: false,
        messageVi: "PDF chưa thể tạo lúc này. Nội dung của bạn vẫn còn ở đây."
      };
    } finally {
      captureEl.className = originalCaptureClassName;
      cardContainer.className = originalCardClassName;
      if (cardContainer.style) {
        cardContainer.style.cssText = originalCssText;
        cardContainer.style.overflowX = originalStylesSnapshot.overflowX;
        cardContainer.style.overflow = originalStylesSnapshot.overflow;
        cardContainer.style.display = originalStylesSnapshot.display;
        cardContainer.style.flexWrap = originalStylesSnapshot.flexWrap;
        cardContainer.style.gridTemplateColumns = originalStylesSnapshot.gridTemplateColumns;
        cardContainer.style.justifyContent = originalStylesSnapshot.justifyContent;
        cardContainer.style.alignItems = originalStylesSnapshot.alignItems;
        cardContainer.style.gap = originalStylesSnapshot.gap;
      }
    }
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    const words = String(text || "").split(/\s+/).filter(Boolean);
    const lines = [];
    let current = "";
    for (let i = 0; i < words.length; i += 1) {
      const test = current ? current + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  const CARD_PALETTES = Object.freeze({
    rose: {
      bg0: "#26152b",
      bg1: "#44224b",
      glow: "rgba(247, 171, 199, 0.22)",
      frame: "rgba(245, 172, 198, 0.52)",
      accent: "#f7b2cc",
      primary: "#fff5f9",
      muted: "#e2bfd0",
      headerMark: "✿  VŨ TRỤ TRẢ LỜI  ✿"
    },
    obsidian: {
      bg0: "#070b12",
      bg1: "#132236",
      glow: "rgba(103, 195, 232, 0.2)",
      frame: "rgba(107, 197, 232, 0.48)",
      accent: "#6bc5e8",
      primary: "#eaf1f8",
      muted: "#96a8be",
      headerMark: "❖  VŨ TRỤ TRẢ LỜI  ❖"
    },
    dawn: {
      bg0: "#f7f1e5",
      bg1: "#e9dec9",
      glow: "rgba(127, 90, 32, 0.14)",
      frame: "rgba(138, 104, 52, 0.42)",
      accent: "#805b24",
      primary: "#24283b",
      muted: "#565b73",
      headerMark: "☀  VŨ TRỤ TRẢ LỜI  ☀"
    },
    night: {
      bg0: "#0c1124",
      bg1: "#1b2142",
      glow: "rgba(222, 192, 130, 0.2)",
      frame: "rgba(218, 185, 120, 0.45)",
      accent: "#dfbe7d",
      primary: "#f5efe2",
      muted: "#b8bdd4",
      headerMark: "✦  VŨ TRỤ TRẢ LỜI  ✦"
    }
  });

  function drawCelestialBackdrop(ctx, w, h, pal) {
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, pal.bg0);
    bgGrad.addColorStop(1, pal.bg1);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const radGrad = ctx.createRadialGradient(w / 2, h * 0.36, 40, w / 2, h * 0.36, w * 0.55);
    radGrad.addColorStop(0, pal.glow);
    radGrad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle ornamental stars
    ctx.fillStyle = pal.accent;
    const pts = [[130, 140], [940, 165], [160, h - 180], [920, h - 195], [540, 108]];
    for (let i = 0; i < pts.length; i += 1) {
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.arc(pts[i][0], pts[i][1], 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = pal.frame;
    ctx.lineWidth = 3;
    ctx.strokeRect(52, 52, w - 104, h - 104);
    ctx.lineWidth = 1;
    ctx.strokeRect(68, 68, w - 136, h - 136);
  }

  function renderPrivacySafeShareCard(reading, themeId, formatId) {
    if (typeof document !== "object" || !document || !reading || reading.mode !== "reflection") {
      return "";
    }
    const fmt = formatId || "portrait";
    const w = 1080;
    const h = fmt === "story" ? 1920 : (fmt === "square" ? 1080 : 1350);

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";

    const pal = CARD_PALETTES[themeId] || CARD_PALETTES.night;
    drawCelestialBackdrop(ctx, w, h, pal);

    let y = fmt === "story" ? 230 : (fmt === "square" ? 145 : 165);

    ctx.textAlign = "center";
    ctx.fillStyle = pal.accent;
    ctx.font = "600 30px Georgia, serif";
    ctx.fillText(pal.headerMark, w / 2, y);

    y += 42;
    ctx.fillStyle = pal.muted;
    ctx.font = "400 21px sans-serif";
    ctx.fillText("Tarot • Reflection • Sanctuary", w / 2, y);

    y += fmt === "story" ? 115 : 82;
    const cardNames = (reading.cards || [])
      .map(function (c) {
        return c.nameVi;
      })
      .join("   •   ");

    ctx.fillStyle = pal.accent;
    ctx.font = "700 30px Georgia, serif";
    const cardLines = wrapCanvasLines(ctx, cardNames, 840);
    for (let i = 0; i < cardLines.length; i += 1) {
      ctx.fillText(cardLines[i], w / 2, y);
      y += 42;
    }

    y += 28;
    ctx.beginPath();
    ctx.moveTo(310, y);
    ctx.lineTo(770, y);
    ctx.strokeStyle = pal.frame;
    ctx.stroke();

    y += fmt === "story" ? 110 : 74;
    ctx.fillStyle = pal.muted;
    ctx.font = "600 21px sans-serif";
    ctx.fillText("CÂU NHẮC NHẸ HÔM NAY", w / 2, y);

    y += 62;
    ctx.fillStyle = pal.primary;
    ctx.font = fmt === "square" ? "italic 34px Georgia, serif" : "italic 40px Georgia, serif";
    const affLines = wrapCanvasLines(ctx, "“" + reading.affirmation + "”", 820);
    for (let i = 0; i < affLines.length; i += 1) {
      ctx.fillText(affLines[i], w / 2, y);
      y += fmt === "square" ? 48 : 56;
    }

    y += fmt === "story" ? 105 : 58;
    ctx.fillStyle = pal.muted;
    ctx.font = "600 21px sans-serif";
    ctx.fillText("THÔNG ĐIỆP ĐỂ SUY NGẪM", w / 2, y);

    y += 50;
    ctx.fillStyle = pal.primary;
    ctx.font = fmt === "square" ? "400 26px sans-serif" : "400 30px sans-serif";
    const msgText = reading.universeMessage ? reading.universeMessage.text : "";
    const msgLines = wrapCanvasLines(ctx, msgText, 820);
    for (let i = 0; i < msgLines.length; i += 1) {
      ctx.fillText(msgLines[i], w / 2, y);
      y += fmt === "square" ? 40 : 46;
    }

    ctx.fillStyle = pal.muted;
    ctx.font = "400 20px sans-serif";
    ctx.fillText("Vũ Trụ Trả Lời • Trải nghiệm tự phản tư biểu tượng ẩn danh", w / 2, h - 108);

    return canvas.toDataURL("image/png");
  }

  // V4.0 VIP PRO: Render Viral Birth/Quiz Archetype Share Card PNG
  function renderArchetypeShareCard(primaryCard, secondaryCard, subtitleBadgeVi, themeId) {
    if (typeof document !== "object" || !document || !primaryCard) return "";
    const w = 1080;
    const h = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";

    const pal = CARD_PALETTES[themeId] || CARD_PALETTES.rose;
    drawCelestialBackdrop(ctx, w, h, pal);

    ctx.textAlign = "center";
    ctx.fillStyle = pal.accent;
    ctx.font = "600 28px Georgia, serif";
    ctx.fillText(pal.headerMark, w / 2, 150);

    ctx.fillStyle = pal.muted;
    ctx.font = "600 22px sans-serif";
    ctx.fillText(String(subtitleBadgeVi || "BẢN ĐỒ NGUYÊN MẪU BIỂU TƯỢNG"), w / 2, 200);

    // Center Emblem Circle
    ctx.beginPath();
    ctx.arc(w / 2, 355, 86, 0, Math.PI * 2);
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = pal.accent;
    ctx.font = "64px sans-serif";
    const sym = (primaryCard.image && primaryCard.image.fallbackSymbol) || "✦";
    ctx.fillText(sym, w / 2, 378);

    ctx.fillStyle = pal.primary;
    ctx.font = "700 46px Georgia, serif";
    ctx.fillText(primaryCard.nameVi, w / 2, 520);

    ctx.fillStyle = pal.accent;
    ctx.font = "italic 28px Georgia, serif";
    ctx.fillText(primaryCard.nameEn, w / 2, 566);

    let y = 640;
    ctx.fillStyle = pal.primary;
    ctx.font = "400 29px sans-serif";
    const symLines = wrapCanvasLines(ctx, primaryCard.symbolicLine || "", 820);
    for (let i = 0; i < symLines.length; i += 1) {
      ctx.fillText(symLines[i], w / 2, y);
      y += 44;
    }

    if (secondaryCard) {
      y += 42;
      ctx.fillStyle = pal.muted;
      ctx.font = "600 22px sans-serif";
      ctx.fillText("BIỂU TƯỢNG ĐỒNG HÀNH BỔ TRỢ", w / 2, y);
      y += 46;
      ctx.fillStyle = pal.accent;
      ctx.font = "700 32px Georgia, serif";
      ctx.fillText(secondaryCard.nameVi + " (" + secondaryCard.nameEn + ")", w / 2, y);
    }

    const aff = primaryCard.affirmations && primaryCard.affirmations[0] ? primaryCard.affirmations[0] : "";
    if (aff) {
      y += 74;
      ctx.fillStyle = pal.primary;
      ctx.font = "italic 34px Georgia, serif";
      const affLines = wrapCanvasLines(ctx, "“" + aff + "”", 800);
      for (let j = 0; j < affLines.length; j += 1) {
        ctx.fillText(affLines[j], w / 2, y);
        y += 48;
      }
    }

    ctx.fillStyle = pal.muted;
    ctx.font = "400 20px sans-serif";
    ctx.fillText("Khám phá biểu tượng phản tư cá nhân tại Vũ Trụ Trả Lời", w / 2, 1235);

    return canvas.toDataURL("image/png");
  }


  function renderDuoShareCard(duoObj, themeId) {
    if (typeof document !== "object" || !document || !duoObj || !duoObj.cardA || !duoObj.cardB) return "";
    const w = 1080;
    const h = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    const pal = CARD_PALETTES[themeId] || CARD_PALETTES.rose;
    drawCelestialBackdrop(ctx, w, h, pal);

    ctx.textAlign = "center";
    ctx.fillStyle = pal.accent;
    ctx.font = "600 28px Georgia, serif";
    ctx.fillText(pal.headerMark, w / 2, 150);

    ctx.fillStyle = pal.muted;
    ctx.font = "600 22px sans-serif";
    ctx.fillText("TRẢI BÀI ĐÔI · TẦN SỐ ĐỒNG ĐIỆU", w / 2, 200);

    ctx.fillStyle = pal.primary;
    ctx.font = "700 40px Georgia, serif";
    ctx.fillText(duoObj.personA + "  ✦  " + duoObj.personB, w / 2, 295);

    ctx.fillStyle = pal.accent;
    ctx.font = "700 32px Georgia, serif";
    ctx.fillText(duoObj.cardA.nameVi + "   &   " + duoObj.cardB.nameVi, w / 2, 375);

    ctx.fillStyle = pal.muted;
    ctx.font = "600 24px sans-serif";
    ctx.fillText(duoObj.harmonyBadgeVi, w / 2, 435);

    let y = 525;
    ctx.fillStyle = pal.primary;
    ctx.font = "400 28px sans-serif";
    const lines = wrapCanvasLines(ctx, duoObj.resonanceTextVi, 820);
    for (let i = 0; i < lines.length; i += 1) {
      ctx.fillText(lines[i], w / 2, y);
      y += 44;
    }

    y += 46;
    ctx.fillStyle = pal.accent;
    ctx.font = "italic 30px Georgia, serif";
    const actLines = wrapCanvasLines(ctx, duoObj.sharedActivityVi, 800);
    for (let j = 0; j < actLines.length; j += 1) {
      ctx.fillText(actLines[j], w / 2, y);
      y += 44;
    }

    ctx.fillStyle = pal.muted;
    ctx.font = "400 20px sans-serif";
    ctx.fillText("Vũ Trụ Trả Lời • Lăng kính thấu hiểu & đồng điệu", w / 2, 1235);
    return canvas.toDataURL("image/png");
  }

  function renderWrappedShareCard(wrappedStats, themeId) {
    if (typeof document !== "object" || !document || !wrappedStats) return "";
    const w = 1080;
    const h = 1920;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    const pal = CARD_PALETTES[themeId] || CARD_PALETTES.rose;
    drawCelestialBackdrop(ctx, w, h, pal);

    ctx.textAlign = "center";
    ctx.fillStyle = pal.accent;
    ctx.font = "600 32px Georgia, serif";
    ctx.fillText(pal.headerMark, w / 2, 210);

    ctx.fillStyle = pal.muted;
    ctx.font = "700 24px sans-serif";
    ctx.fillText("TỔNG KẾT HÀNH TRÌNH NỘI TÂM · WRAPPED", w / 2, 268);

    ctx.fillStyle = pal.primary;
    ctx.font = "700 54px Georgia, serif";
    ctx.fillText(wrappedStats.personaTitleVi || "Tâm Hồn Tinh Tú", w / 2, 410);

    const kpis = [
      ["LÁ BÀI ĐÃ MỞ KHÓA", wrappedStats.unlockedCount + " / 22 Major Arcana"],
      ["BIỂU TƯỢNG ĐỒNG HÀNH", wrappedStats.topCardNameVi || "Ánh Sao Hy Vọng"],
      ["NGÔI SAO & ĐÈN ƯỚC NGUYỆN", String(wrappedStats.lightTokens) + " ánh sáng tích lũy"],
      ["NHỊP TĨNH TÂM & CHECK-IN", String(wrappedStats.mindfulMoments) + " khoảnh khắc dừng lại"]
    ];

    let y = 580;
    for (let i = 0; i < kpis.length; i += 1) {
      ctx.fillStyle = pal.muted;
      ctx.font = "600 22px sans-serif";
      ctx.fillText(kpis[i][0], w / 2, y);
      y += 54;
      ctx.fillStyle = pal.accent;
      ctx.font = "700 40px Georgia, serif";
      ctx.fillText(kpis[i][1], w / 2, y);
      y += 125;
    }

    ctx.fillStyle = pal.primary;
    ctx.font = "italic 36px Georgia, serif";
    const mantraLines = wrapCanvasLines(ctx, "“" + (wrappedStats.closingMantraVi || "Cảm ơn bạn đã kiên nhẫn đi cùng chính mình.") + "”", 820);
    y += 40;
    for (let m = 0; m < mantraLines.length; m += 1) {
      ctx.fillText(mantraLines[m], w / 2, y);
      y += 52;
    }

    ctx.fillStyle = pal.muted;
    ctx.font = "400 22px sans-serif";
    ctx.fillText("Khám phá bản tổng kết của bạn tại Vũ Trụ Trả Lời", w / 2, 1790);
    return canvas.toDataURL("image/png");
  }

  function downloadTextFile(filename, content) {
    try {
      if (typeof document !== "object" || typeof Blob !== "function" || typeof URL !== "object") {
        return false;
      }
      const blob = new Blob([String(content || "")], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename || "ghi-chu-phan-tu.txt";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1500);
      return true;
    } catch (_e) {
      return false;
    }
  }

  return {
    exportReadingToPdf: exportReadingToPdf,
    waitForAllTarotImages: waitForAllTarotImages,
    renderPrivacySafeShareCard: renderPrivacySafeShareCard,
    renderArchetypeShareCard: renderArchetypeShareCard,
    renderDuoShareCard: renderDuoShareCard,
    renderWrappedShareCard: renderWrappedShareCard,
    downloadTextFile: downloadTextFile
  };
});
