(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(
      require("../contracts"),
      require("../data/tarotCards"),
      require("../data/universeMessages"),
      require("../data/ultimateContent"),
      require("../engine/normalizer"),
      require("../engine/safetyEngine"),
      require("../engine/intentClassifier"),
      require("../engine/randomEngine"),
      require("../engine/reflectionComposer"),
      require("../engine/recommendationEngine"),
      require("../engine/validator"),
      require("../services/soundEngine"),
      require("../services/cosmicCanvasEngine"),
      require("../services/storageService"),
      require("../services/cloudWorkspaceService"),
      require("../services/pdfAndShareService")
    );
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.app = factory(
      root.VTTL.contracts,
      root.VTTL.tarotCards,
      root.VTTL.universeMessages,
      root.VTTL.ultimateContent,
      root.VTTL.normalizer,
      root.VTTL.safetyEngine,
      root.VTTL.intentClassifier,
      root.VTTL.randomEngine,
      root.VTTL.reflectionComposer,
      root.VTTL.recommendationEngine,
      root.VTTL.validator,
      root.VTTL.soundEngine,
      root.VTTL.cosmicCanvasEngine,
      root.VTTL.storageService,
      root.VTTL.cloudWorkspaceService,
      root.VTTL.pdfAndShareService
    );
  }
})(typeof globalThis === "object" ? globalThis : window, function (
  contracts,
  tarotData,
  messageData,
  ultimateContent,
  normalizer,
  safetyEngine,
  intentClassifier,
  randomEngine,
  reflectionComposer,
  recommendationEngine,
  validator,
  soundModule,
  cosmicModule,
  storageModule,
  cloudModule,
  pdfShareModule
) {
  "use strict";

  function dom(tag, attrs, children) {
    const el = document.createElement(tag);
    if (attrs && typeof attrs === "object") {
      const keys = Object.keys(attrs);
      for (let i = 0; i < keys.length; i += 1) {
        const k = keys[i];
        const v = attrs[k];
        if (v === null || v === false) continue;
        if (k === "className") {
          el.className = String(v);
        } else if (k === "text") {
          el.textContent = String(v);
        } else if (k === "value") {
          el.value = String(v);
        } else if (k.indexOf("on") === 0 && typeof v === "function") {
          el.addEventListener(k.slice(2).toLowerCase(), v);
        } else if (v === true) {
          el.setAttribute(k, "");
        } else {
          el.setAttribute(k, String(v));
        }
      }
    }
    if (Array.isArray(children)) {
      for (let c = 0; c < children.length; c += 1) {
        appendChildSafe(el, children[c]);
      }
    } else if (children !== null && typeof children !== "boolean") {
      appendChildSafe(el, children);
    }
    return el;
  }

  function appendChildSafe(parent, child) {
    if (child === null || child === false) return;
    if (Array.isArray(child)) {
      for (let i = 0; i < child.length; i += 1) {
        appendChildSafe(parent, child[i]);
      }
      return;
    }
    if (typeof child === "string" || typeof child === "number") {
      parent.appendChild(document.createTextNode(String(child)));
    } else if (child && typeof child.nodeType === "number") {
      parent.appendChild(child);
    }
  }

  function clearChildren(el) {
    if (!el) return;
    while (el.firstChild) {
      el.removeChild(el.firstChild);
    }
  }

  function prefersReducedMotion() {
    try {
      if (typeof window === "object" && window && typeof window.matchMedia === "function") {
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      }
    } catch (_e) {
      // Ignore
    }
    return false;
  }

  function copyTextSafe(text) {
    if (typeof navigator === "object" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }).catch(function () {
        return fallbackCopyText(text);
      });
    }
    return Promise.resolve(fallbackCopyText(text));
  }

  function fallbackCopyText(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = String(text || "");
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.appendChild(ta);
      document.body.removeChild(ta);
      return Boolean(ok);
    } catch (_e) {
      return false;
    }
  }

  function formatDateVi(isoStr) {
    try {
      const d = isoStr ? new Date(isoStr) : new Date();
      return d.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (_e) {
      return "";
    }
  }

  function initApp(mountRoot) {
    const rootEl = mountRoot || document.getElementById("app-root");
    if (!rootEl) return null;

    const deck = tarotData.TAROT_CARDS;
    const messages = messageData.UNIVERSE_MESSAGES;

    const dbValidation = validator.validateDatabases(deck, messages);

    const storage = storageModule.createStorageService();
    const cloud = cloudModule.createCloudWorkspaceService(storage);
    const sound = soundModule.createSoundEngine();
    const cosmicFx = (cosmicModule && typeof cosmicModule.createCosmicCanvasEngine === "function") ? cosmicModule.createCosmicCanvasEngine() : { mount: function () {}, setTheme: function () {}, setEnabled: function () {}, isEnabled: function () { return false; }, burstAt: function () {}, spawnWaterRipple: function () {}, triggerFireflySwarm: function () {}, triggerConstellationPortal: function () {}, bindCardTilt: function () {}, bindScratchFoil: function () {} };
    const haptics = soundModule.createHapticController();

    sound.bindFirstGestureUnlock(document);
    storage.recordLocalEvent("app_started");

    const initialTheme = storage.getTheme();
    const initialTone =
      contracts.THEMES_UI[initialTheme] && contracts.THEMES_UI[initialTheme].recommendedTone
        ? contracts.THEMES_UI[initialTheme].recommendedTone
        : "gentle";

    const state = {
      // Screens: "intro" | "checkin" | "breathing" | "selection" | "reveal" | "journal" | "safety" | "daily" | "compendium" | "worry" | "starJar"
      screen: "intro",
      theme: initialTheme,
      isBusy: false,
      mindInput: "",
      wishInput: "",
      emotionChipId: "",
      intentionChipId: "",
      showCustomIntention: false,
      tone: initialTone,
      energyScore: 3,
      spreadId: "classic",
      fanShuffling: false,
      selectionMode: "fan",
      shuffledDeck: [],
      manualSelectedIds: [],
      drawnCards: [],
      revealedCount: 0,
      readingResult: null,
      safetyResult: null,
      universeRevealed: false,
      universeRolling: false,
      selectedActionIndex: -1,
      actionCommitmentText: "",
      actionMarkedDone: false,
      activeJournalPromptIdx: 0,
      journalText: "",
      closingWord: "",
      pdfDisplayName: "",
      pdfExporting: false,
      feedbackChoice: "",
      feedbackDetail: "",
      brokenImageIds: {},

      // V2 VIP PRO Feature States
      dailyCard: null,
      dailyTopic: "general",
      compendiumSearch: "",
      compendiumThemeFilter: "all",
      worryInput: "",
      worryReleasing: false,
      worryComfortMsg: "",
      worryReleasedCount: 0,
      sessionStars: contracts.SAMPLE_GRATITUDE_STARS.slice(),
      starInput: "",
      pickedStarText: "",

      // V3 Sanctuary, Recommendations & Cloud Workspace States
      recEmotionId: "neutral",
      recTopicId: "general",
      recEnergyScore: 3,
      moodCheckChipId: "calm_chip",
      moodCheckEnergy: 3,
      moodCheckNote: "",
      authTab: "login",
      authIdentifier: "",
      authPin: "",
      authDisplayName: "",
      authAdminKey: "",
      authBusy: false,
      adminRefreshBusy: false,
      syncBusy: false,
      driveExportBusy: false,
      showAuthPin: false,

      // Modals: null | "howItWorks" | "library" | "about" | "confirmClearHistory" | "shareCard" | "cardDetail" | "soundMixer" | "auth"
      modal: null,
      detailCardId: "",
      detailContextTopic: "general",
      aboutTab: "how",
      libraryTab: "readings",
      // V4.0 Ultra VIP Pro States
      lanternAuraId: "peace",
      lanternInput: "",
      lanternJustLaunched: false,
      sessionLanterns: (contracts.SAMPLE_SKY_LANTERNS || []).slice(),
      archTab: "birth",
      birthDay: "29",
      birthMonth: "07",
      birthYear: "2003",
      archResultPrimary: null,
      archResultSecondary: null,
      archResultBadge: "",
      quizAnswers: {},
      focusPresetId: "calm5",
      focusRemainingSec: 300,
      focusTotalSec: 300,
      focusRunning: false,
      focusCompletedCount: 0,
      capsuleTitle: "",
      capsuleMessage: "",
      capsuleUnlockDays: 7,
      expandedCapsuleIds: {},
      shareFormat: "story",
      shareStyleTheme: "auto",
      shareModeType: "reading",

      // V5.0 Ultimate Astral States
      cardSkinId: typeof storage.getSelectedSkinId === "function" ? storage.getSelectedSkinId() : "skin_celestial_gold",
      duoNameA: "",
      duoNameB: "",
      duoResult: null,
      giftSender: "",
      giftRecipient: "",
      giftCardNum: 17,
      giftNote: "",
      giftGeneratedUrl: "",
      receivedGift: null,
      giftEnvelopeOpened: false,
      dreamSearch: "",
      dreamCategory: "all",
      dreamNoteInput: "",
      activeQuestId: "quest_calm_night",
      sosCheckedSteps: {},
      sosPocketIdx: 0,
      compassOptA: "",
      compassOptB: "",
      compassAngle: 0,
      compassGuide: null,
      wrappedSlideIdx: 0,
      waxJustStamped: false,

      shareCardDataUrl: "",
      toastText: ""
    };

    const activeTimers = [];
    let toastTimer = null;
    let focusIntervalId = null;

    function stopFocusTimer() {
      if (focusIntervalId !== null) {
        clearInterval(focusIntervalId);
        focusIntervalId = null;
      }
      state.focusRunning = false;
    }

    function addTimer(fn, delay) {
      const id = setTimeout(function () {
        const idx = activeTimers.indexOf(id);
        if (idx >= 0) activeTimers.splice(idx, 1);
        fn();
      }, delay);
      activeTimers.push(id);
      return id;
    }

    let activeBreathInterval = null;

    function clearAllTimers() {
      while (activeTimers.length > 0) {
        clearTimeout(activeTimers.pop());
      }
      if (activeBreathInterval) {
        clearInterval(activeBreathInterval);
        activeBreathInterval = null;
      }
    }

    function applyThemeToDom() {
      state.theme = "night";
      document.documentElement.setAttribute("data-theme", "night");
      cosmicFx.setTheme("night");
    }

    function selectThemeEdition(themeId) {
      const saved = storage.setTheme(themeId);
      state.theme = saved;
      const meta = contracts.THEMES_UI[saved];
      if (meta && meta.recommendedTone) {
        state.tone = meta.recommendedTone;
      }
      if (saved === "obsidian") {
        sound.setMode("drone");
      } else if (saved === "rose") {
        sound.setMode("celestial");
      }
      applyThemeToDom();
      render();
      announce("Đã chuyển sang phong cách " + (meta ? meta.labelVi : saved), false);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        document.body.classList.add("page-hidden");
      } else {
        document.body.classList.remove("page-hidden");
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && state.modal) {
        state.modal = null;
        render();
      }
    });

    const liveRegionEl = dom("div", {
      id: "aria-live-announcer",
      className: "skip-link",
      "aria-live": "polite",
      "aria-atomic": "true"
    });
    document.body.appendChild(liveRegionEl);

    function announce(msgVi, showToastFlag) {
      liveRegionEl.textContent = "";
      setTimeout(function () {
        liveRegionEl.textContent = String(msgVi || "");
      }, 20);

      if (showToastFlag) {
        state.toastText = String(msgVi || "");
        if (toastTimer) clearTimeout(toastTimer);
        renderToastOnly();
        toastTimer = setTimeout(function () {
          state.toastText = "";
          renderToastOnly();
        }, 4200);
      }
    }

    let toastContainerEl = null;
    function renderToastOnly() {
      if (!toastContainerEl) return;
      clearChildren(toastContainerEl);
      if (state.toastText) {
        toastContainerEl.appendChild(
          dom("div", { className: "status-toast", role: "status" }, state.toastText)
        );
      }
    }

    function computeJourneyPoints() {
      const sum = storage.getLocalSummary();
      const qCount = Object.keys(storage.getQuestChecks()).length;
      const lanCount = storage.getSkyLanterns().length;
      return (sum.unlockedCount || 0) + (sum.moodCount || 0) + (sum.starCount || 0) + qCount + lanCount;
    }

    function getActiveCardSkin() {
      const found = ultimateContent.CARD_BACK_SKINS.find(function (sk) {
        return sk.id === state.cardSkinId;
      });
      return found || ultimateContent.CARD_BACK_SKINS[0];
    }

    function currentCardBackSymbol() {
      const skin = getActiveCardSkin();
      if (skin && skin.id !== "default") return skin.symbol;
      const m = contracts.THEMES_UI[state.theme];
      return m && m.cardBackSymbol ? m.cardBackSymbol : "✦";
    }

    function openCardZoomModal(cardId, defaultTopic) {
      state.detailCardId = cardId;
      state.detailContextTopic = defaultTopic || (state.readingResult && state.readingResult.intent ? state.readingResult.intent.topic : "general");
      state.modal = "cardDetail";
      render();
    }

    function resetSessionForNewReading(targetScreen) {
      clearAllTimers();
      state.isBusy = false;
      state.mindInput = "";
      state.wishInput = "";
      state.emotionChipId = "";
      state.intentionChipId = "";
      state.showCustomIntention = false;
      state.manualSelectedIds = [];
      state.shuffledDeck = randomEngine.shuffleArray(deck);
      state.drawnCards = [];
      state.revealedCount = 0;
      state.readingResult = null;
      state.safetyResult = null;
      state.universeRevealed = false;
      state.universeRolling = false;
      state.selectedActionIndex = -1;
      state.actionCommitmentText = "";
      state.actionMarkedDone = false;
      state.activeJournalPromptIdx = 0;
      state.journalText = "";
      state.closingWord = "";
      state.pdfDisplayName = "";
      state.pdfExporting = false;
      state.screen = targetScreen || "checkin";
      document.body.classList.remove("ritual-dimmed");
      render();
      window.scrollTo(0, 0);
    }

    function buildUncroppedArtworkBox(cardObj, extraClass) {
      const cid = cardObj.id;
      const imgUrl = cardObj.imageUrl || (cardObj.image && cardObj.image.remoteUrl) || "";
      const altVi = cardObj.altVi || (cardObj.image && cardObj.image.altVi) || (cardObj.nameVi + " - " + cardObj.nameEn);
      const fbSymbol = cardObj.fallbackSymbol || (cardObj.image && cardObj.image.fallbackSymbol) || "✦";
      const isBroken = Boolean(state.brokenImageIds[cid]);
      const roman = contracts.toRoman(cardObj.number);

      const fallbackNode = dom("div", { className: "tarot-fallback-art" }, [
        dom("span", { className: "fallback-roman", text: "ARCANA " + roman }),
        dom("div", { className: "fallback-emblem-ring", "aria-hidden": "true", text: fbSymbol }),
        dom("div", {}, [
          dom("div", { className: "fallback-card-title", text: cardObj.nameVi }),
          dom("div", { className: "card-en-sub", text: cardObj.nameEn })
        ])
      ]);

      const container = dom("div", { className: extraClass || "card-face-front" }, [fallbackNode]);

      if (!isBroken && imgUrl) {
        const imgEl = dom("img", {
          className: "tarot-artwork-img",
          alt: altVi,
          crossorigin: "anonymous",
          loading: "eager"
        });
        const handleImgError = function () {
          if (imgEl.parentNode) {
            imgEl.parentNode.removeChild(imgEl);
          }
          if (!state.brokenImageIds[cid]) {
            state.brokenImageIds[cid] = true;
            announce("Có vẻ hình ảnh chưa tải được. Bạn vẫn có thể tiếp tục trải bài.", true);
          }
        };
        imgEl.addEventListener("load", function () {
          imgEl.classList.add("loaded");
        }, { once: true });
        imgEl.addEventListener("error", handleImgError, { once: true });
        container.appendChild(imgEl);
        imgEl.src = imgUrl;
        if (imgEl.complete && imgEl.naturalWidth === 0) {
          handleImgError();
        } else if (imgEl.complete && imgEl.naturalWidth > 0) {
          imgEl.classList.add("loaded");
        }
      }
      return container;
    }

    function buildTarotCardVisual(cardObj, isRevealed, posLabelVi) {
      const isBroken = Boolean(state.brokenImageIds[cardObj.id]);
      const roman = contracts.toRoman(cardObj.number);
      const backSym = currentCardBackSymbol();

      const frontFace = buildUncroppedArtworkBox(cardObj, "card-face-front");
      if (isRevealed) {
        frontFace.addEventListener("click", function () {
          openCardZoomModal(cardObj.id);
        });
      }

      const activeSkin = getActiveCardSkin();
      const customBackStyle = activeSkin.id !== "default" ? ("background:" + activeSkin.gradient + ";border-color:" + activeSkin.borderHex + ";") : "";
      const backFace = dom("div", { className: "card-face-back", style: customBackStyle, "aria-hidden": "true" }, [
        dom("div", { className: "card-back-frame" }, [
          dom("span", { style: "font-size:1.85rem;", text: backSym }),
          dom("span", { style: "font-size:0.74rem;letter-spacing:0.16em;text-transform:uppercase;", text: "Vũ Trụ Trả Lời" })
        ])
      ]);

      const slotClasses = "tarot-card-slot " + (isRevealed ? "revealed holo-interactive" : "back") + (isBroken ? " image-error" : "");
      const glareEl = isRevealed ? dom("div", { className: "holo-foil-glare no-pdf", "aria-hidden": "true" }) : null;

      const slotEl = dom("article", { className: slotClasses }, [
        glareEl,
        dom("div", { className: "card-pos-badge", text: posLabelVi }),
        dom("div", { className: "card-stage-3d" }, [
          dom("div", { className: "card-flipper" }, [frontFace, backFace])
        ]),
        isRevealed
          ? dom("div", { className: "card-caption-box" }, [
              dom("h3", { className: "card-num-name", text: roman + " · " + cardObj.nameVi }),
              dom("p", { className: "card-en-sub", text: cardObj.nameEn }),
              cardObj.symbolicLine ? dom("p", { className: "card-symbolic-line", text: cardObj.symbolicLine }) : null,
              dom("button", {
                type: "button",
                className: "card-zoom-btn no-pdf",
                onClick: function () {
                  openCardZoomModal(cardObj.id);
                }
              }, "🔍 Xem trọn lá & giải mã")
            ])
          : dom("div", { className: "card-caption-box" }, [
              dom("p", { className: "card-en-sub", text: "Đang chờ mở biểu tượng..." })
            ])
      ]);
      if (isRevealed && !prefersReducedMotion()) {
        slotEl.addEventListener("pointermove", function (ev) {
          const rect = slotEl.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const px = (ev.clientX - rect.left) / rect.width;
          const py = (ev.clientY - rect.top) / rect.height;
          const tiltY = ((px - 0.5) * 14).toFixed(2);
          const tiltX = ((0.5 - py) * 14).toFixed(2);
          slotEl.style.setProperty("--tilt-x", tiltX + "deg");
          slotEl.style.setProperty("--tilt-y", tiltY + "deg");
          slotEl.style.setProperty("--glare-x", Math.round(px * 100) + "%");
          slotEl.style.setProperty("--glare-y", Math.round(py * 100) + "%");
          slotEl.style.setProperty("--glare-opacity", "0.88");
        });
        slotEl.addEventListener("pointerleave", function () {
          slotEl.style.setProperty("--tilt-x", "0deg");
          slotEl.style.setProperty("--tilt-y", "0deg");
          slotEl.style.setProperty("--glare-opacity", "0");
        });
      }
      return slotEl;
    }

    function getActiveSpreadMeta() {
      return contracts.SPREAD_LAYOUTS.find(function (s) {
        return s.id === state.spreadId;
      }) || contracts.SPREAD_LAYOUTS[0];
    }

    function refreshShareCardPreview() {
      const chosenTheme = state.shareStyleTheme === "auto" ? state.theme : state.shareStyleTheme;
      if (state.shareModeType === "duo" && state.duoResult) {
        state.shareCardDataUrl = pdfShareModule.renderDuoShareCard(state.duoResult, chosenTheme);
      } else if (state.shareModeType === "wrapped") {
        state.shareCardDataUrl = pdfShareModule.renderWrappedShareCard(buildWrappedSummaryData(), chosenTheme);
      } else if (state.shareModeType === "archetype" && state.archResultPrimary) {
        state.shareCardDataUrl = pdfShareModule.renderArchetypeShareCard(
          state.archResultPrimary,
          state.archResultSecondary,
          state.archResultBadge,
          chosenTheme
        );
      } else if (state.readingResult) {
        state.shareCardDataUrl = pdfShareModule.renderPrivacySafeShareCard(
          state.readingResult,
          chosenTheme,
          state.shareFormat
        );
      }
    }

    function drawDailyOneCard() {
      const picked = deck[randomEngine.secureRandomIndex(deck.length)];
      state.dailyCard = picked;
      state.screen = "daily";
      sound.playCardCue();
      haptics.pulseCardSelect();
      storage.recordUnlockedCards([picked]);
      storage.recordLocalEvent("daily_card_drawn");
      render();
      window.scrollTo(0, 0);
      announce("Đã rút lá bài hôm nay: " + picked.nameVi, false);
    }

    function finalizeReadingFromCards(threeCards) {
      if (state.isBusy) return;
      state.isBusy = true;

      try {
        const safetyCheck = safetyEngine.evaluateSafety(state.mindInput, state.wishInput);
        if (safetyCheck.triggered) {
          state.safetyResult = safetyEngine.createSafetyResponse();
          state.readingResult = null;
          state.drawnCards = [];
          state.isBusy = false;
          state.screen = "safety";
          render();
          announce("Đã chuyển sang chế độ hỗ trợ an toàn khẩn cấp.", false);
          return;
        }

        const classified = intentClassifier.classifyIntent(state.mindInput, state.wishInput, {
          emotionChipId: state.emotionChipId,
          intentionChipId: state.intentionChipId
        });
        const highStakes = safetyEngine.detectHighStakes(state.mindInput, state.wishInput);

        const composed = reflectionComposer.composeReading({
          intent: classified,
          cards: threeCards,
          universeMessages: messages,
          highStakes: highStakes,
          tone: state.tone
        });

        const check = validator.validateReadingResult(composed);
        if (!check.valid) {
          throw new Error("Validation check failed");
        }

        const spreadMeta = getActiveSpreadMeta();
        if (spreadMeta && Array.isArray(spreadMeta.positions) && composed.cards.length === 3) {
          for (let sp = 0; sp < 3; sp += 1) {
            composed.cards[sp].positionLabelVi = spreadMeta.positions[sp];
          }
        }

        state.drawnCards = threeCards;
        state.readingResult = composed;
        state.revealedCount = 0;
        state.universeRevealed = false;
        state.recEmotionId = classified.emotion || "neutral";
        state.recTopicId = classified.topic || "general";
        state.recEnergyScore = state.energyScore || 3;
        state.screen = "reveal";
        cosmicFx.triggerConstellationPortal();
        storage.recordUnlockedCards(threeCards);
        storage.recordLocalEvent("reading_completed");

        if (prefersReducedMotion()) {
          state.revealedCount = 3;
          state.isBusy = false;
          render();
          announce("Ba biểu tượng Tarot đã sẵn sàng để bạn xem xét.", false);
        } else {
          document.body.classList.add("ritual-dimmed");
          render();
          addTimer(function () {
            state.revealedCount = 1;
            sound.playCardCue();
            render();
            announce("Lá thứ nhất: " + composed.cards[0].positionLabelVi + " - " + composed.cards[0].nameVi, false);
          }, 420);

          addTimer(function () {
            state.revealedCount = 2;
            sound.playCardCue();
            render();
            announce("Lá thứ hai: " + composed.cards[1].positionLabelVi + " - " + composed.cards[1].nameVi, false);
          }, 1250);

          addTimer(function () {
            state.revealedCount = 3;
            state.isBusy = false;
            sound.playCardCue();
            haptics.pulseFinalReveal();
            cosmicFx.triggerBurst();
            render();
            announce("Lá thứ ba: " + composed.cards[2].positionLabelVi + " - " + composed.cards[2].nameVi + ". Bạn có thể bấm Tiếp tục.", false);
          }, 2100);
        }
      } catch (_err) {
        state.isBusy = false;
        announce("Có lỗi nhỏ khi chuẩn bị trải bài. Vui lòng thử lại nhẹ nhàng.", true);
        render();
      }
    }

    // =========================================================
    // HEADER & INTRO
    // =========================================================

    function renderHeader() {
      const summary = storage.getLocalSummary();
      const curThemeMeta = contracts.THEMES_UI[state.theme] || contracts.THEMES_UI.night;

      return dom("header", { className: "top-nav" }, [
        dom("div", { className: "top-nav-inner" }, [
          dom("button", {
            type: "button",
            className: "brand-btn",
            "aria-label": "Về màn hình mở đầu Vũ Trụ Trả Lời",
            onClick: function () {
              if (state.isBusy) return;
              clearAllTimers();
              document.body.classList.remove("ritual-dimmed");
              state.screen = "intro";
              render();
            }
          }, [
            dom("span", { className: "brand-emblem", "aria-hidden": "true", text: curThemeMeta.icon }),
            dom("span", { className: "brand-title", text: "VŨ TRỤ TRẢ LỜI" })
          ]),

          dom("nav", { className: "nav-actions", "aria-label": "Tùy chỉnh trải nghiệm" }, [
            dom("button", {
              type: "button",
              id: "btn-theme-toggle",
              className: "nav-pill-btn",
              "aria-pressed": String(state.theme !== "night"),
              onClick: function () {
                const order = contracts.THEME_ORDER;
                const nextIdx = (order.indexOf(state.theme) + 1) % order.length;
                selectThemeEdition(order[nextIdx]);
              }
            }, [
              dom("span", { "aria-hidden": "true", text: curThemeMeta.icon }),
              dom("span", { text: curThemeMeta.shortVi })
            ]),

            dom("button", {
              type: "button",
              id: "btn-open-library",
              className: "nav-pill-btn",
              onClick: function () {
                state.modal = "library";
                render();
              }
            }, [
              dom("span", { text: "Góc riêng của mình" }),
              summary.enabled ? dom("span", { className: "badge-count", text: String(summary.readingCount) }) : null
            ])
          ])
        ])
      ]);
    }

    function renderSanctuaryDock() {
      if (state.screen === "safety") return null;
      const curUser = storage.getAuthUser();
      const isAdmin = Boolean(curUser && curUser.role === "admin");
      const activeTabs = isAdmin
        ? contracts.NAV_TABS.concat([{ id: "admin", icon: "👑", labelVi: "Quản trị", matchScreens: ["admin"] }])
        : contracts.NAV_TABS;

      return dom("div", { className: "sanctuary-dock-wrap no-pdf" }, [
        dom("nav", { className: "sanctuary-dock" + (isAdmin ? " has-admin" : ""), "aria-label": "Điều hướng không gian V3" },
          activeTabs.map(function (tab) {
            const isCurrent = tab.matchScreens.indexOf(state.screen) >= 0;
            return dom("button", {
              type: "button",
              id: "dock-tab-" + tab.id,
              className: "dock-tab-btn",
              "aria-current": isCurrent ? "page" : false,
              onClick: function () {
                if (state.isBusy) return;
                clearAllTimers();
                document.body.classList.remove("ritual-dimmed");
                if (tab.id === "checkin" && state.readingResult && (state.screen === "reveal" || state.screen === "journal")) {
                  // Keep current reading view when tapping Trải bài while already on it
                } else {
                  state.screen = tab.id;
                }
                render();
                window.scrollTo(0, 0);
              }
            }, [
              dom("span", { className: "dock-tab-icon", "aria-hidden": "true", text: tab.icon }),
              dom("span", { className: "dock-tab-label", text: tab.labelVi })
            ]);
          })
        )
      ]);
    }

    function renderRitualStepper(stepNum) {
      const steps = [
        [1, "1 · Lắng nghe"],
        [2, "2 · Nhịp thở"],
        [3, "3 · Rút bài"],
        [4, "4 · Phản tư"]
      ];
      return dom("div", { className: "ritual-stepper no-pdf", "aria-label": "Tiến trình trải bài" },
        steps.map(function (st) {
          const cls = st[0] === stepNum ? "stepper-item active" : (st[0] < stepNum ? "stepper-item done" : "stepper-item");
          return dom("div", { className: cls }, [
            dom("span", { text: st[0] < stepNum ? "✓ " + st[1] : st[1] })
          ]);
        })
      );
    }

    function renderIntroScreen() {
      const localSummary = storage.getLocalSummary();
      const curMeta = contracts.THEMES_UI[state.theme] || contracts.THEMES_UI.night;
      const timeSlot = recommendationEngine.detectTimeSlot(new Date());
      const backSym = currentCardBackSymbol();

      const splitHero = dom("section", { className: "hero-split-stage", "aria-labelledby": "intro-hero-heading" }, [
        dom("div", {}, [
          (function () {
            const moon = ultimateContent.computeLiveMoonPhase(new Date());
            return dom("div", { className: "moon-candle-bar" }, [
              dom("div", { className: "time-greeting-pill", style: "margin-bottom:0;" }, [
                dom("span", { "aria-hidden": "true", text: timeSlot.icon }),
                dom("span", { text: timeSlot.greetingVi })
              ]),
              dom("button", {
                type: "button",
                id: "btn-live-moon-pill",
                className: "live-moon-pill",
                onClick: function () {
                  announce(moon.icon + " " + moon.nameVi + " (Độ sáng " + moon.illuminationPct + "%): " + moon.ritualVi, true);
                }
              }, [
                dom("span", { text: moon.icon + " " + moon.nameVi + " · " + moon.illuminationPct + "%" })
              ]),
              dom("span", { className: "candle-flame-widget", "aria-hidden": "true" }, [
                dom("span", { className: "candle-flame-dot" }),
                dom("span", { text: sound.isEnabled() ? "Nến âm cảnh đang cháy" : "Ánh nến tĩnh tâm" })
              ])
            ]);
          })(),
          dom("h1", { id: "intro-hero-heading", className: "hero-title-shimmer", text: "VŨ TRỤ TRẢ LỜI" }),
          dom("p", {
            className: "hero-support-line",
            style: "margin-bottom:10px;",
            text: "“Không phải lời tiên tri. Chỉ là một khoảng lặng để nhìn mọi thứ rõ hơn.”"
          }),
          dom("p", {
            className: "muted-note",
            style: "max-width:540px;margin-bottom:10px;",
            text: curMeta.taglineVi
          }),

          dom("div", { className: "persona-pill-bar", role: "group", "aria-label": "Chọn phiên bản phong cách giao diện" },
            contracts.THEME_ORDER.map(function (tid) {
              const tMeta = contracts.THEMES_UI[tid];
              const active = state.theme === tid;
              return dom("button", {
                type: "button",
                id: "btn-persona-" + tid,
                className: "persona-seg-btn",
                "aria-pressed": String(active),
                onClick: function () {
                  selectThemeEdition(tid);
                }
              }, [
                dom("span", { "aria-hidden": "true", text: tMeta.icon }),
                dom("span", { text: tMeta.shortVi })
              ]);
            })
          ),

          localSummary.user
            ? dom("div", { className: "return-welcome-box", style: "margin:6px 0 14px;padding:10px 14px;" }, [
                dom("span", { style: "font-weight:600;color:var(--color-gold);", text: "✦ Xin chào " + localSummary.user.displayName + " · " }),
                dom("span", { className: "muted-note", text: "Đã mở khóa " + localSummary.unlockedCount + "/22 lá Major Arcana" })
              ])
            : null,

          dom("div", { className: "btn-row", style: "margin-top:10px;" }, [
            dom("button", {
              type: "button",
              id: "btn-start-ritual",
              className: "btn btn-primary",
              onClick: function () {
                if (state.isBusy) return;
                state.screen = "checkin";
                render();
                window.scrollTo(0, 0);
              }
            }, "✦ Trải bài 3 lá chiều sâu"),

            dom("button", {
              type: "button",
              id: "btn-quick-daily-pull",
              className: "btn btn-secondary",
              onClick: function () {
                if (state.isBusy) return;
                drawDailyOneCard();
              }
            }, "✨ Rút nhanh 1 lá"),

            dom("button", {
              type: "button",
              id: "btn-open-recommendations-hero",
              className: "btn btn-ghost",
              onClick: function () {
                if (state.isBusy) return;
                state.screen = "recommendations";
                render();
                window.scrollTo(0, 0);
              }
            }, "🧭 Gợi ý hôm nay"),

            dom("button", {
              type: "button",
              id: "btn-open-sanctuary-hero",
              className: "btn btn-ghost",
              onClick: function () {
                if (state.isBusy) return;
                state.screen = "sanctuary";
                render();
                window.scrollTo(0, 0);
              }
            }, localSummary.user ? ("📊 Hành trình của " + localSummary.user.displayName) : "📊 Hành trình cá nhân")
          ]),

          dom("div", { style: "margin-top:14px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;" }, [
            dom("span", { style: "font-size:0.8rem;color:var(--color-mist);", text: contracts.SHORT_DISCLAIMER }),
            dom("button", {
              type: "button",
              id: "btn-how-it-works",
              className: "footer-link-btn",
              style: "font-size:0.8rem;",
              onClick: function () {
                state.modal = "howItWorks";
                render();
              }
            }, "Cách hoạt động →")
          ])
        ]),

        dom("div", {
          className: "astral-altar-showcase",
          role: "button",
          tabIndex: "0",
          "aria-label": "Chạm vào bộ ba lá bài để bắt đầu trải bài",
          onClick: function () {
            if (state.isBusy) return;
            state.screen = "checkin";
            render();
            window.scrollTo(0, 0);
          }
        }, [
          dom("div", { className: "astral-halo-ring", "aria-hidden": "true" }),
          dom("div", { className: "astral-halo-ring inner", "aria-hidden": "true" }),
          dom("div", { className: "floating-trio-wrap", "aria-hidden": "true" }, [
            dom("div", { className: "trio-mini-card left" }, [
              dom("span", { style: "font-size:0.65rem;letter-spacing:0.14em;", text: "ARCANA" }),
              dom("span", { style: "font-size:1.7rem;", text: backSym }),
              dom("span", { style: "font-size:0.62rem;opacity:0.75;", text: "ẢNH HƯỞNG" })
            ]),
            dom("div", { className: "trio-mini-card center" }, [
              dom("span", { style: "font-size:0.68rem;letter-spacing:0.18em;", text: "VŨ TRỤ" }),
              dom("span", { style: "font-size:2.1rem;", text: curMeta.icon }),
              dom("span", { style: "font-size:0.65rem;letter-spacing:0.12em;", text: "SOI CHIẾU" })
            ]),
            dom("div", { className: "trio-mini-card right" }, [
              dom("span", { style: "font-size:0.65rem;letter-spacing:0.14em;", text: "ARCANA" }),
              dom("span", { style: "font-size:1.7rem;", text: backSym }),
              dom("span", { style: "font-size:0.62rem;opacity:0.75;", text: "BƯỚC TIẾP" })
            ])
          ]),
          dom("span", { className: "altar-caption-pill", text: "🌙 Bàn xòe quạt 22 lá 3D · Chạm để mở" })
        ])
      ]);

      const bentoHub = dom("section", { "aria-label": "Các góc nghi thức nhanh" }, [
        dom("div", { className: "bento-hub-grid" }, [
          dom("button", {
            type: "button",
            id: "hub-btn-duo",
            className: "bento-feature-tile",
            onClick: function () {
              state.screen = "duo";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "💑" }),
              dom("h2", { className: "hub-title", text: "Trải Bài Đôi Đồng Điệu" }),
              dom("p", { className: "muted-note", text: "Soi chiếu tần số kết nối, sự bù đắp góc nhìn giữa 2 người và xuất thẻ ảnh đôi đăng Threads." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Rút bài đôi →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-gift",
            className: "bento-feature-tile",
            onClick: function () {
              state.receivedGift = null;
              state.screen = "gift";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "💌" }),
              dom("h2", { className: "hub-title", text: "Thiệp 3D Tặng Lá Bài" }),
              dom("p", { className: "muted-note", text: "Niêm phong phong bì 3D mang tên bạn bè kèm lá bài bình an gửi qua Zalo, Messenger, Threads." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Tạo thiệp 3D →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-wrapped",
            className: "bento-feature-tile",
            onClick: function () {
              state.wrappedSlideIdx = 0;
              state.screen = "wrapped";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "🎵" }),
              dom("h2", { className: "hub-title", text: "Wrapped Nội Tâm (Story)" }),
              dom("p", { className: "muted-note", text: "Tổng kết hành trình, khí chất đại diện và tải poster 9:16 kiểu Spotify Wrapped khoe mạng xã hội." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Mở Wrapped →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-dreams",
            className: "bento-feature-tile",
            onClick: function () {
              state.screen = "dreams";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "🌙" }),
              dom("h2", { className: "hub-title", text: "Giải Mã Giấc Mơ & Sổ Tay" }),
              dom("p", { className: "muted-note", text: "Tra cứu 30+ biểu tượng giấc mơ thường gặp dưới lăng kính tâm lý nhẹ nhàng và lưu sổ sáng." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Tra cứu giấc mơ →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-quests",
            className: "bento-feature-tile",
            onClick: function () {
              state.screen = "quests";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "🌿" }),
              dom("h2", { className: "hub-title", text: "Thử Thách 7 Ngày Dịu Dàng" }),
              dom("p", { className: "muted-note", text: "Lộ trình 3 phút/ngày giúp hạ nhiệt overthinking trước giờ ngủ và lấy lại đà tập trung." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Bắt đầu hành trình →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-compass",
            className: "bento-feature-tile",
            onClick: function () {
              state.screen = "compass";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "🧭" }),
              dom("h2", { className: "hub-title", text: "La Bàn Quyết Định Nhỏ" }),
              dom("p", { className: "muted-note", text: "Xoay kim la bàn sao kết hợp câu hỏi lắng nghe phản xạ trực giác khi phân vân chuyện nhỏ." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Xoay la bàn →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-sos",
            className: "bento-feature-tile",
            onClick: function () {
              state.sosCheckedSteps = {};
              state.screen = "sosGrounding";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "🆘" }),
              dom("h2", { className: "hub-title", text: "Tiếp Đất 5-4-3-2-1 Cấp Tốc" }),
              dom("p", { className: "muted-note", text: "Hộp thẻ vỗ về khẩn cấp kéo tâm trí về thực tại an toàn khi bồn chồn trước phòng thi hay mất ngủ." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Mở thẻ vỗ về →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-archetype",
            className: "bento-feature-tile",
            onClick: function () {
              state.screen = "archetype";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "🧬" }),
              dom("h2", { className: "hub-title", text: "Lá Bài Ngày Sinh & Nguyên Mẫu" }),
              dom("p", { className: "muted-note", text: "Giải mã cặp lá Tarot biểu tượng theo ngày sinh hoặc trắc nghiệm 4 chạm kèm xuất ảnh đăng Threads." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Giải mã bản thân →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-lanterns",
            className: "bento-feature-tile",
            onClick: function () {
              state.lanternJustLaunched = false;
              state.screen = "lanterns";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "🏮" }),
              dom("h2", { className: "hub-title", text: "Đèn Trời Ước Nguyện 3D" }),
              dom("p", { className: "muted-note", text: "Thả ngọn đèn hoa đăng mang điều ước lành lên bầu trời sao và nhận câu chú Manifestation." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Thả đèn ước nguyện →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-focus",
            className: "bento-feature-tile",
            onClick: function () {
              state.screen = "focusSanctuary";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "⏳" }),
              dom("h2", { className: "hub-title", text: "Phòng Thiền & Tập Trung" }),
              dom("p", { className: "muted-note", text: "Đồng hồ cát tĩnh tâm 5–25 phút kết hợp mưa đêm, chuông gió để học tập và viết sổ tay." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Bật đồng hồ tĩnh tâm →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-daily",
            className: "bento-feature-tile",
            onClick: function () { drawDailyOneCard(); }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "✨" }),
              dom("h2", { className: "hub-title", text: "Một Lá Hôm Nay" }),
              dom("p", { className: "muted-note", text: "Rút nhanh 1 lá trong 30 giây để nhận điểm tựa nhẹ nhàng trong ngày." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Rút 1 lá ngay →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-worry",
            className: "bento-feature-tile",
            onClick: function () {
              state.worryComfortMsg = "";
              state.screen = "worry";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "🍃" }),
              dom("h2", { className: "hub-title", text: "Thả Nhẹ Nỗi Lo" }),
              dom("p", { className: "muted-note", text: "Viết điều nặng lòng ra giấy nháp và nhìn nó hóa thành bụi sao tan biến." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Buông nhẹ suy nghĩ →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-starjar",
            className: "bento-feature-tile",
            onClick: function () {
              state.screen = "starJar";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "🌟" }),
              dom("h2", { className: "hub-title", text: "Hũ Sao Biết Ơn" }),
              dom("p", { className: "muted-note", text: "Cất giữ những niềm vui nhỏ mỗi ngày và lắc nhẹ hũ sao khi cần sưởi ấm." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Mở hũ sao →" })
          ]),

          dom("button", {
            type: "button",
            id: "hub-btn-compendium",
            className: "bento-feature-tile",
            onClick: function () {
              state.screen = "compendium";
              render();
              window.scrollTo(0, 0);
            }
          }, [
            dom("div", {}, [
              dom("span", { className: "hub-icon-badge", "aria-hidden": "true", style: "margin-bottom:10px;", text: "📖" }),
              dom("h2", { className: "hub-title", text: "Thư Viện 22 Lá" }),
              dom("p", { className: "muted-note", text: "Ngắm trọn tranh gốc năm 1909 và tra cứu ý nghĩa trên cả 8 khía cạnh sống." })
            ]),
            dom("span", { className: "bento-tile-arrow", text: "Khám phá 22 lá →" })
          ])
        ])
      ]);

      return dom("div", {}, [splitHero, bentoHub]);
    }


    // =========================================================
    // V3 SCREEN: PERSONALIZED RECOMMENDATIONS HUB (ZERO-AI)
    // =========================================================
    function renderRecommendationsScreen() {
      const rec = recommendationEngine.buildPersonalizedRecommendations({
        emotionId: state.recEmotionId,
        topicId: state.recTopicId,
        energyScore: state.recEnergyScore,
        themeId: state.theme,
        savedReadings: storage.getSavedReadings(),
        moodLogs: storage.getMoodLogs(),
        unlockedCardIds: storage.getUnlockedCardIds()
      }, deck);

      const compCard = rec.companionCard;
      const compRoman = compCard ? contracts.toRoman(compCard.number) : "";

      return dom("div", {}, [
        dom("section", { className: "ritual-panel", "aria-labelledby": "rec-hub-heading" }, [
          dom("p", { className: "eyebrow", text: rec.timeSlot.icon + " " + rec.timeSlot.labelVi + " · Bộ quy tắc gợi ý cục bộ (Zero-AI)" }),
          dom("h1", { id: "rec-hub-heading", className: "section-heading", text: rec.timeSlot.greetingVi + " — Gợi ý thực hành dành riêng cho nhịp điệu của bạn" }),
          dom("p", { className: "muted-note", style: "margin-bottom:16px;", text: rec.timeSlot.ritualHint }),

          dom("div", { className: "field-block", style: "margin-bottom:14px;" }, [
            dom("p", { className: "field-label", text: "1. Chạm chọn sắc thái cảm xúc hiện tại:" }),
            dom("div", { className: "chip-group" },
              contracts.EMOTION_IDS.map(function (eid) {
                const active = state.recEmotionId === eid;
                return dom("button", {
                  type: "button",
                  className: "chip-btn",
                  "aria-pressed": String(active),
                  onClick: function () {
                    state.recEmotionId = eid;
                    render();
                  }
                }, contracts.EMOTION_LABELS_VI[eid]);
              })
            )
          ]),

          dom("div", { className: "field-block", style: "margin-bottom:14px;" }, [
            dom("p", { className: "field-label", text: "2. Chọn mức năng lượng cơ thể & tâm trí (1–5):" }),
            dom("div", { className: "energy-selector-grid" },
              contracts.ENERGY_LEVELS.map(function (el) {
                const active = state.recEnergyScore === el.score;
                return dom("button", {
                  type: "button",
                  className: "energy-card-btn",
                  "aria-pressed": String(active),
                  onClick: function () {
                    state.recEnergyScore = el.score;
                    state.energyScore = el.score;
                    render();
                  }
                }, [
                  dom("span", { style: "font-size:1.2rem;", text: el.icon }),
                  dom("span", { className: "energy-card-title", text: el.score + "/5 · " + el.labelVi })
                ]);
              })
            )
          ]),

          dom("div", { className: "field-block", style: "margin-bottom:6px;" }, [
            dom("p", { className: "field-label", text: "3. Khía cạnh bạn đang để tâm nhất:" }),
            dom("div", { className: "chip-group" },
              contracts.TOPIC_IDS.map(function (tid) {
                const active = state.recTopicId === tid;
                return dom("button", {
                  type: "button",
                  className: "chip-btn",
                  "aria-pressed": String(active),
                  onClick: function () {
                    state.recTopicId = tid;
                    render();
                  }
                }, contracts.TOPIC_LABELS_VI[tid]);
              })
            )
          ])
        ]),

        dom("div", { className: "rec-bento-grid" }, [
          dom("article", { className: "rec-card highlight full-span" }, [
            dom("div", {}, [
              dom("p", { className: "eyebrow", text: "🌿 " + rec.practice.badgeVi }),
              dom("h2", { className: "section-heading", style: "font-size:1.45rem;", text: rec.practice.titleVi }),
              dom("p", { className: "muted-note", style: "margin-bottom:8px;", text: rec.topicMicroGuideVi }),
              dom("ul", { className: "rec-step-list" },
                rec.practice.stepsVi.map(function (st) {
                  return dom("li", {}, st);
                })
              )
            ]),
            dom("div", { className: "btn-row", style: "margin-top:8px;" }, [
              dom("button", {
                type: "button",
                id: "btn-rec-primary-action",
                className: "btn btn-primary",
                onClick: function () {
                  state.screen = rec.practice.targetScreen;
                  render();
                  window.scrollTo(0, 0);
                }
              }, rec.practice.ctaLabelVi)
            ])
          ]),

          dom("article", { className: "rec-card" }, [
            dom("div", {}, [
              dom("p", { className: "eyebrow", text: "🎧 Âm cảnh & Nhịp thở đồng điệu" }),
              dom("h3", { className: "hub-title", text: rec.soundPairing.labelVi }),
              dom("p", { className: "muted-note", text: rec.soundPairing.reasonVi })
            ]),
            dom("div", { className: "btn-row", style: "margin-top:6px;" }, [
              dom("button", {
                type: "button",
                id: "btn-apply-rec-sound",
                className: "btn btn-secondary",
                onClick: function () {
                  sound.setMode(rec.soundPairing.modeId);
                  sound.setEnabled(true);
                  render();
                  announce("Đã bật âm cảnh: " + rec.soundPairing.labelVi, true);
                }
              }, sound.isEnabled() && sound.getMode() === rec.soundPairing.modeId ? "♪ Đang phát tổ hợp này" : "▶ Bật ngay âm cảnh này")
            ])
          ]),

          dom("article", { className: "rec-card" }, [
            dom("div", {}, [
              dom("p", { className: "eyebrow", text: "✍️ Câu hỏi mở lời theo khung giờ" }),
              dom("h3", { className: "hub-title", text: "Gợi ý viết 3 dòng cho " + rec.timeSlot.labelVi.toLowerCase() }),
              dom("p", { className: "journal-p", style: "font-size:1rem;font-style:italic;margin-bottom:0;", text: "“" + rec.timeSlot.journalPrompt + "”" })
            ]),
            dom("div", { className: "btn-row", style: "margin-top:6px;" }, [
              dom("button", {
                type: "button",
                id: "btn-use-rec-prompt",
                className: "btn btn-secondary",
                onClick: function () {
                  state.wishInput = rec.timeSlot.journalPrompt;
                  state.screen = "checkin";
                  render();
                  window.scrollTo(0, 0);
                }
              }, "Đưa câu hỏi này vào lượt trải bài")
            ])
          ]),

          compCard
            ? dom("article", { className: "rec-card full-span" }, [
                dom("div", { className: "rec-companion-flex" }, [
                  dom("div", { className: "compendium-thumb-box", style: "max-width:118px;margin:0 auto;" }, [
                    buildUncroppedArtworkBox(compCard, "card-face-front")
                  ]),
                  dom("div", {}, [
                    dom("p", { className: "eyebrow", text: "🃏 Biểu tượng Tarot đồng hành gợi mở" }),
                    dom("h3", { className: "hub-title", text: compRoman + " · " + compCard.nameVi + " (" + compCard.nameEn + ")" }),
                    dom("p", { className: "muted-note", style: "margin-bottom:10px;", text: rec.companionReasonVi }),
                    dom("button", {
                      type: "button",
                      id: "btn-view-companion-card",
                      className: "btn btn-secondary",
                      onClick: function () {
                        openCardZoomModal(compCard.id, state.recTopicId);
                      }
                    }, "🔍 Xem chi tiết lá bài đồng hành")
                  ])
                ])
              ])
            : null,

          dom("article", { className: "rec-card full-span" }, [
            dom("div", {}, [
              dom("p", { className: "eyebrow", text: "📈 Tổng hợp nhịp điệu từ dữ liệu của bạn" }),
              dom("h3", { className: "hub-title", text: rec.historyInsight.headlineVi }),
              dom("p", { className: "muted-note", text: rec.historyInsight.summaryVi })
            ]),
            dom("div", { className: "btn-row", style: "margin-top:6px;" }, [
              dom("button", {
                type: "button",
                className: "btn btn-ghost",
                onClick: function () {
                  state.screen = "sanctuary";
                  render();
                  window.scrollTo(0, 0);
                }
              }, "📊 Xem biểu đồ cảm xúc & Hồ sơ cá nhân")
            ])
          ])
        ])
      ]);
    }

    // =========================================================
    // V3 SCREEN: PERSONAL SANCTUARY DASHBOARD (AUTH, MOOD CHART, PASSPORT, WORKSPACE)
    // =========================================================
    function buildMoodWaveSvgNode(logs) {
      const chronological = logs.slice(0, 14).reverse();
      const svgNs = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNs, "svg");
      svg.setAttribute("viewBox", "0 0 600 180");
      svg.setAttribute("class", "mood-chart-svg");
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", "Biểu đồ xu hướng điểm bình tâm và mức năng lượng qua " + chronological.length + " lần check-in");

      for (let g = 1; g <= 5; g += 1) {
        const y = 155 - ((g - 1) / 4) * 125;
        const line = document.createElementNS(svgNs, "line");
        line.setAttribute("x1", "36");
        line.setAttribute("x2", "582");
        line.setAttribute("y1", String(y));
        line.setAttribute("y2", String(y));
        line.setAttribute("stroke", "rgba(201,192,232,0.16)");
        line.setAttribute("stroke-dasharray", "3 3");
        svg.appendChild(line);

        const lbl = document.createElementNS(svgNs, "text");
        lbl.setAttribute("x", "12");
        lbl.setAttribute("y", String(y + 4));
        lbl.setAttribute("fill", "currentColor");
        lbl.setAttribute("font-size", "11");
        lbl.setAttribute("opacity", "0.65");
        lbl.textContent = String(g);
        svg.appendChild(lbl);
      }

      const stepX = chronological.length > 1 ? 530 / (chronological.length - 1) : 0;
      const moodPts = [];
      const energyPts = [];

      chronological.forEach(function (entry, idx) {
        const x = chronological.length === 1 ? 309 : Math.round(44 + idx * stepX);
        const mY = Math.round(155 - ((Number(entry.moodScore || 3) - 1) / 4) * 125);
        const eY = Math.round(155 - ((Number(entry.energyScore || 3) - 1) / 4) * 125);
        moodPts.push(x + "," + mY);
        energyPts.push(x + "," + eY);
      });

      if (chronological.length > 1) {
        const mPoly = document.createElementNS(svgNs, "polyline");
        mPoly.setAttribute("fill", "none");
        mPoly.setAttribute("stroke", "var(--color-gold)");
        mPoly.setAttribute("stroke-width", "3");
        mPoly.setAttribute("stroke-linecap", "round");
        mPoly.setAttribute("stroke-linejoin", "round");
        mPoly.setAttribute("points", moodPts.join(" "));
        svg.appendChild(mPoly);

        const ePoly = document.createElementNS(svgNs, "polyline");
        ePoly.setAttribute("fill", "none");
        ePoly.setAttribute("stroke", "var(--color-success)");
        ePoly.setAttribute("stroke-width", "2.5");
        ePoly.setAttribute("stroke-dasharray", "5 3");
        ePoly.setAttribute("stroke-linecap", "round");
        ePoly.setAttribute("points", energyPts.join(" "));
        svg.appendChild(ePoly);
      }

      chronological.forEach(function (entry, idx) {
        const x = chronological.length === 1 ? 309 : Math.round(44 + idx * stepX);
        const mY = Math.round(155 - ((Number(entry.moodScore || 3) - 1) / 4) * 125);
        const eY = Math.round(155 - ((Number(entry.energyScore || 3) - 1) / 4) * 125);

        const c1 = document.createElementNS(svgNs, "circle");
        c1.setAttribute("cx", String(x));
        c1.setAttribute("cy", String(mY));
        c1.setAttribute("r", "5");
        c1.setAttribute("fill", "var(--color-gold)");
        svg.appendChild(c1);

        const c2 = document.createElementNS(svgNs, "circle");
        c2.setAttribute("cx", String(x));
        c2.setAttribute("cy", String(eY));
        c2.setAttribute("r", "4");
        c2.setAttribute("fill", "var(--color-success)");
        svg.appendChild(c2);
      });

      return svg;
    }

    function renderSanctuaryScreen() {
      const summary = storage.getLocalSummary();
      const user = summary.user;
      const wsCfg = storage.getWorkspaceConfig();
      const moodLogs = storage.getMoodLogs();
      const unlockedMap = storage.getUnlockedCardsMap();
      const unlockedCount = Object.keys(unlockedMap).length;
      const initials = user && user.displayName
        ? user.displayName.trim().split(/\s+/).map(function (w) { return w.charAt(0).toUpperCase(); }).slice(0, 2).join("")
        : "✦";

      const accountPanel = dom("section", { className: "ritual-panel", "aria-labelledby": "sanctuary-heading" }, [
        dom("div", { className: "profile-hero-row" }, [
          dom("div", { className: "avatar-monogram", "aria-hidden": "true", text: initials }),
          dom("div", {}, [
            dom("p", { className: "eyebrow", style: "margin-bottom:4px;", text: user ? "Tài khoản hành trình cá nhân" : "Không gian hành trình nội tâm" }),
            dom("h1", { id: "sanctuary-heading", className: "section-heading", style: "margin-bottom:4px;", text: user ? ("Xin chào, " + user.displayName) : "Lưu giữ nhịp điệu & bộ sưu tập của riêng bạn" }),
            dom("p", {
              className: "muted-note",
              text: user
                ? (user.identifierKey + (wsCfg.lastSyncedAtIso ? (" • Đã đồng bộ lúc " + formatDateVi(wsCfg.lastSyncedAtIso)) : " • Đã kích hoạt lưu trữ cá nhân"))
                : "Đăng nhập nhanh chỉ với Email/SĐT và Mã PIN riêng để lưu lịch sử trải bài, theo dõi biểu đồ cảm xúc và mở khóa đủ 22 lá bài."
            })
          ])
        ]),

        dom("div", { className: "sanctuary-kpi-grid" }, [
          dom("div", { className: "kpi-glass-card" }, [
            dom("span", { className: "kpi-value", text: String(summary.readingCount) }),
            dom("span", { className: "kpi-label", text: "Lượt trải bài đã lưu" })
          ]),
          dom("div", { className: "kpi-glass-card" }, [
            dom("span", { className: "kpi-value", text: String(moodLogs.length) }),
            dom("span", { className: "kpi-label", text: "Lần check-in cảm xúc" })
          ]),
          dom("div", { className: "kpi-glass-card" }, [
            dom("span", { className: "kpi-value", text: String(summary.starCount) }),
            dom("span", { className: "kpi-label", text: "Ngôi sao biết ơn" })
          ]),
          dom("div", { className: "kpi-glass-card" }, [
            dom("span", { className: "kpi-value", text: unlockedCount + " / 22" }),
            dom("span", { className: "kpi-label", text: "Lá Major Arcana mở khóa" })
          ])
        ]),

        dom("div", { className: "btn-row" }, [
          !user
            ? dom("button", {
                type: "button",
                id: "btn-sanctuary-open-auth",
                className: "btn btn-primary",
                onClick: function () {
                  state.modal = "auth";
                  render();
                }
              }, "✨ Đăng nhập / Tạo tài khoản")
            : dom("button", {
                type: "button",
                id: "btn-sync-workspace-now",
                className: "btn btn-primary",
                disabled: state.syncBusy,
                onClick: async function () {
                  state.syncBusy = true;
                  render();
                  const out = await cloud.syncWorkspaceNow(state.tone);
                  state.syncBusy = false;
                  render();
                  announce(out.messageVi, true);
                }
              }, state.syncBusy ? "Đang đồng bộ..." : "🔄 Đồng bộ dữ liệu tài khoản"),

          dom("button", {
            type: "button",
            id: "btn-export-summary-drive",
            className: "btn btn-secondary",
            disabled: state.driveExportBusy,
            onClick: async function () {
              const latestReading = storage.getSavedReadings()[0] || null;
              state.driveExportBusy = true;
              render();
              const out = await cloud.exportReadingSnapshotToDrive(latestReading, "Tổng hợp " + moodLogs.length + " lần check-in cảm xúc và " + unlockedCount + "/22 lá bài đã mở khóa.");
              state.driveExportBusy = false;
              if (out.htmlContent) {
                pdfShareModule.downloadTextFile(out.fileName, out.htmlContent);
              }
              render();
              announce(out.messageVi, true);
            }
          }, state.driveExportBusy ? "Đang tạo tệp..." : "📥 Tải bản lưu sổ tay (.html)"),

          user
            ? dom("button", {
                type: "button",
                id: "btn-logout-account",
                className: "btn btn-ghost",
                onClick: function () {
                  storage.clearAuthUser();
                  render();
                  announce("Đã đăng xuất khỏi phiên tài khoản trên thiết bị.", true);
                }
              }, "Đăng xuất")
            : null
        ])
      ]);

      const moodTrackerPanel = dom("section", { className: "ritual-panel", "aria-labelledby": "mood-chart-heading" }, [
        dom("p", { className: "eyebrow", text: "📈 Nhịp điệu cảm xúc & năng lượng" }),
        dom("h2", { id: "mood-chart-heading", className: "section-heading", text: "Check-in nhanh & Biểu đồ sóng nội tâm" }),
        dom("p", { className: "muted-note", text: "Ghi lại trạng thái của bạn trong 10 giây để quan sát sự chuyển dịch tự nhiên qua từng ngày:" }),

        dom("div", { className: "chip-group", role: "group", "aria-label": "Chọn cảm xúc check-in" },
          contracts.CHECKIN_EMOTION_CHIPS.map(function (ch) {
            const active = state.moodCheckChipId === ch.id;
            return dom("button", {
              type: "button",
              className: "chip-btn",
              "aria-pressed": String(active),
              onClick: function () {
                state.moodCheckChipId = ch.id;
                render();
              }
            }, ch.labelVi);
          })
        ),

        dom("div", { className: "energy-selector-grid" },
          contracts.ENERGY_LEVELS.map(function (el) {
            const active = state.moodCheckEnergy === el.score;
            return dom("button", {
              type: "button",
              className: "energy-card-btn",
              "aria-pressed": String(active),
              onClick: function () {
                state.moodCheckEnergy = el.score;
                render();
              }
            }, [
              dom("span", { text: el.icon + " Mức " + el.score + "/5" }),
              dom("span", { className: "energy-card-sub", text: el.labelVi })
            ]);
          })
        ),

        dom("div", { className: "field-block", style: "margin-bottom:12px;" }, [
          dom("input", {
            id: "mood-checkin-note-input",
            type: "text",
            className: "calm-input",
            maxlength: "220",
            placeholder: "Ghi chú ngắn 1 dòng cho hôm nay (tùy chọn)...",
            value: state.moodCheckNote,
            onInput: function (ev) {
              state.moodCheckNote = ev.target.value;
            }
          })
        ]),

        dom("div", { className: "btn-row", style: "margin-top:0;margin-bottom:18px;" }, [
          dom("button", {
            type: "button",
            id: "btn-save-mood-checkin",
            className: "btn btn-primary",
            onClick: function () {
              const safetyCheck = safetyEngine.evaluateSafety(state.moodCheckNote, "");
              if (safetyCheck.triggered) {
                state.moodCheckNote = "";
                state.safetyResult = safetyEngine.createSafetyResponse();
                state.screen = "safety";
                render();
                return;
              }
              const chip = contracts.CHECKIN_EMOTION_CHIPS.find(function (c) {
                return c.id === state.moodCheckChipId;
              }) || contracts.CHECKIN_EMOTION_CHIPS[0];

              storage.saveMoodLog({
                moodKey: chip.emotionId,
                moodLabelVi: chip.labelVi,
                moodScore: chip.moodScore || 3,
                energyScore: state.moodCheckEnergy,
                note: state.moodCheckNote
              });
              state.moodCheckNote = "";
              sound.playCardCue();
              render();
              announce("Đã ghi nhận nhịp cảm xúc hôm nay vào biểu đồ!", true);
              if (storage.getAuthUser() && cloud.isCloudBridgeConfigured()) {
                cloud.syncWorkspaceNow(state.tone).catch(function () {});
              }
            }
          }, "+ Ghi nhận nhịp cảm xúc hôm nay")
        ]),

        moodLogs.length === 0
          ? dom("div", { className: "disclaimer-banner" }, "Biểu đồ sóng đang chờ lần ghi nhận đầu tiên của bạn (chúng tôi không hiển thị dữ liệu mẫu giả tạo để giữ trọn tính chân thực cho hành trình cá nhân của bạn).")
          : dom("div", {}, [
              dom("div", { className: "mood-chart-container" }, [buildMoodWaveSvgNode(moodLogs)]),
              dom("div", { className: "chart-legend-row" }, [
                dom("span", { className: "legend-swatch" }, [
                  dom("span", { className: "legend-dot", style: "background:var(--color-gold);" }),
                  dom("span", { text: "Điểm bình tâm (1–5)" })
                ]),
                dom("span", { className: "legend-swatch" }, [
                  dom("span", { className: "legend-dot", style: "background:var(--color-success);" }),
                  dom("span", { text: "Mức năng lượng (1–5)" })
                ])
              ])
            ])
      ]);

      const passportPanel = dom("section", { className: "ritual-panel", "aria-labelledby": "passport-heading" }, [
        dom("p", { className: "eyebrow", text: "🗂️ Bộ sưu tập biểu tượng cá nhân" }),
        dom("h2", { id: "passport-heading", className: "section-heading", text: "Sổ Thông Hành 22 Lá Major Arcana (" + unlockedCount + "/22)" }),
        dom("p", { className: "muted-note", text: "Mỗi lá bài bạn rút qua trải bài 1 lá hoặc 3 lá sẽ tự động sáng lên tại đây cùng số lần bạn đã bắt gặp biểu tượng đó." }),

        dom("div", { className: "passport-grid" },
          deck.map(function (card) {
            const count = Number(unlockedMap[card.id] || 0);
            const isUnlocked = count > 0;
            const roman = contracts.toRoman(card.number);

            if (isUnlocked) {
              return dom("button", {
                type: "button",
                className: "passport-tile unlocked",
                onClick: function () {
                  openCardZoomModal(card.id, "general");
                }
              }, [
                dom("span", { className: "passport-count-badge", text: "×" + count }),
                buildUncroppedArtworkBox(card, "compendium-thumb-box"),
                dom("div", { style: "font-family:var(--font-serif);font-weight:700;font-size:0.9rem;", text: roman + " · " + card.nameVi })
              ]);
            }

            return dom("div", { className: "passport-tile locked" }, [
              dom("div", { className: "passport-locked-box", "aria-hidden": "true" }, [
                dom("span", { text: currentCardBackSymbol() }),
                dom("span", { style: "font-size:0.72rem;margin-top:4px;", text: roman })
              ]),
              dom("div", { style: "font-size:0.78rem;color:var(--color-mist);", text: "Chưa mở khóa" })
            ]);
          })
        )
      ]);

      const capsules = storage.getTimeCapsules();
      const nowMs = Date.now();

      const capsulePanel = dom("section", { className: "ritual-panel", "aria-labelledby": "capsule-heading" }, [
        dom("p", { className: "eyebrow", text: "🔏 Viên nang thời gian nội tâm" }),
        dom("h2", { id: "capsule-heading", className: "section-heading", text: "Hộp Thư Gửi Tôi Của Tương Lai (" + capsules.length + ")" }),
        dom("p", {
          className: "muted-note",
          style: "margin-bottom:14px;",
          text: "Viết một lời nhắn dịu dàng gửi cho chính bạn của vài tuần tới. Lá thư sẽ được niêm phong sáp vàng cho tới ngày mở khóa."
        }),

        dom("div", { className: "field-block", style: "margin-bottom:12px;" }, [
          dom("label", { htmlFor: "capsule-title-input", className: "field-label", text: "Tiêu đề lá thư:" }),
          dom("input", {
            id: "capsule-title-input",
            type: "text",
            className: "calm-input",
            maxlength: "100",
            placeholder: "Ví dụ: Gửi mình của tháng sau khi đã đi qua kỳ thi này...",
            value: state.capsuleTitle,
            onInput: function (ev) { state.capsuleTitle = ev.target.value; }
          })
        ]),

        dom("div", { className: "field-block", style: "margin-bottom:12px;" }, [
          dom("label", { htmlFor: "capsule-msg-textarea", className: "field-label", text: "Lời nhắn bạn muốn niêm phong:" }),
          dom("textarea", {
            id: "capsule-msg-textarea",
            className: "calm-textarea",
            rows: "3",
            maxlength: "1200",
            placeholder: "Hôm nay mình đang hơi hồi hộp, nhưng mình tin lúc đọc lại dòng này bạn đã trưởng thành hơn rất nhiều...",
            onInput: function (ev) { state.capsuleMessage = ev.target.value; }
          }, state.capsuleMessage)
        ]),

        dom("div", { className: "chip-group", role: "group", "aria-label": "Thời điểm mở niêm phong" },
          [
            [0, "Mở bất cứ khi nào cần"],
            [7, "Niêm phong 7 ngày"],
            [30, "Niêm phong 30 ngày"]
          ].map(function (pair) {
            const active = state.capsuleUnlockDays === pair[0];
            return dom("button", {
              type: "button",
              className: "chip-btn",
              "aria-pressed": String(active),
              onClick: function () {
                state.capsuleUnlockDays = pair[0];
                render();
              }
            }, pair[1]);
          })
        ),

        dom("div", { className: "btn-row", style: "margin-top:8px;" }, [
          dom("button", {
            type: "button",
            id: "btn-seal-capsule",
            className: "btn btn-primary",
            onClick: function () {
              if (!state.capsuleMessage.trim()) {
                announce("Bạn hãy viết vài dòng lời nhắn trước khi niêm phong nhé.", true);
                return;
              }
              const safetyCheck = safetyEngine.evaluateSafety(state.capsuleMessage, state.capsuleTitle);
              if (safetyCheck.triggered) {
                state.capsuleMessage = "";
                state.safetyResult = safetyEngine.createSafetyResponse();
                state.screen = "safety";
                render();
                return;
              }
              storage.saveTimeCapsule(state.capsuleTitle, state.capsuleMessage, state.capsuleUnlockDays);
              state.capsuleTitle = "";
              state.capsuleMessage = "";
              state.waxJustStamped = true;
              sound.playMessageCue();
              haptics.pulseFinalReveal();
              cosmicFx.triggerBurst();
              render();
              announce("🔏 Đã niêm phong lá thư gửi tương lai!", true);
            }
          }, "🔏 Niêm phong lá thư")
        ]),

        capsules.length > 0
          ? dom("div", { className: "capsule-grid" },
              capsules.map(function (cap) {
                const unlockMs = new Date(cap.unlockAtIso).getTime();
                const isReady = unlockMs <= nowMs || Boolean(state.expandedCapsuleIds[cap.id]);
                return dom("article", { className: "capsule-card" }, [
                  dom("span", {
                    className: "wax-seal-pill" + (state.waxJustStamped ? " wax-stamp-burst" : ""),
                    text: isReady ? "🔓 Đã mở niêm phong" : ("🔏 Mở ngày " + formatDateVi(cap.unlockAtIso))
                  }),
                  dom("h3", { className: "hub-title", style: "font-size:1.1rem;margin:2px 0;", text: cap.title }),
                  isReady
                    ? dom("p", { className: "muted-note", style: "white-space:pre-wrap;", text: cap.message })
                    : dom("div", {}, [
                        dom("p", { className: "muted-note", text: "Lá thư đang được giữ kín để tạo bất ngờ dịu dàng cho bạn vào ngày hẹn." }),
                        dom("button", {
                          type: "button",
                          className: "footer-link-btn",
                          style: "font-size:0.82rem;margin-top:4px;",
                          onClick: function () {
                            state.expandedCapsuleIds[cap.id] = true;
                            render();
                          }
                        }, "Mở xem sớm ngay lúc này →")
                      ])
                ]);
              })
            )
          : null
      ]);

      const jPoints = computeJourneyPoints();
      const badgeStats = {
        unlockedCount: unlockedCount,
        moodCount: moodLogs.length,
        starCount: summary.starCount,
        lanternCount: storage.getSkyLanterns().length,
        focusCount: state.focusCompletedCount + (storage.getLocalEventsSnapshot().focus_completed || 0),
        questDoneCount: Object.keys(storage.getQuestChecks()).length
      };

      const mosaicAndBadgesPanel = dom("section", { className: "ritual-panel", "aria-labelledby": "mosaic-heading" }, [
        dom("p", { className: "eyebrow", text: "🌌 Tranh khảm cảm xúc & Huy hiệu chòm sao" }),
        dom("h2", { id: "mosaic-heading", className: "section-heading", text: "Bức Tranh Ngọc Cảm Xúc & Huy Hiệu Hành Trình (" + jPoints + " điểm tinh tú)" }),
        dom("p", {
          className: "muted-note",
          text: "Cơ chế Khiên Nghỉ Phép Dịu Dàng luôn bật: hành trình của bạn chỉ cộng dồn ánh sáng, không bao giờ phạt mất chuỗi khi bạn bận."
        }),

        dom("div", { className: "mosaic-pixels-grid", "aria-label": "Bảng ngọc màu cảm xúc 28 ô gần nhất" },
          Array.from({ length: 28 }).map(function (_unused, idx) {
            const logItem = moodLogs[27 - idx];
            const lv = logItem ? Math.min(5, Math.max(1, Number(logItem.moodScore || 3))) : 0;
            return dom("div", {
              className: "mosaic-gem" + (lv > 0 ? (" lv-" + lv) : ""),
              title: logItem ? (formatDateVi(logItem.loggedAtIso) + ": " + logItem.moodLabelVi) : "Chưa ghi nhận"
            });
          })
        ),

        dom("div", { className: "sanctuary-kpi-grid", style: "margin-top:16px;margin-bottom:0;" },
          ultimateContent.CONSTELLATION_BADGES.map(function (bd) {
            const earned = bd.check(badgeStats);
            return dom("div", {
              className: "kpi-glass-card",
              style: earned ? "border-color:var(--color-gold);" : "opacity:0.5;"
            }, [
              dom("span", { style: "font-size:1.5rem;", text: earned ? bd.icon : "🔒" }),
              dom("strong", { style: "font-size:0.9rem;color:var(--color-cream);", text: bd.titleVi }),
              dom("span", { className: "muted-note", style: "font-size:0.76rem;", text: bd.descVi })
            ]);
          })
        )
      ]);

      const skinsVaultPanel = dom("section", { className: "ritual-panel", "aria-labelledby": "skins-heading" }, [
        dom("p", { className: "eyebrow", text: "🎴 Tủ kính trưng bày lưng bài sưu tầm" }),
        dom("h2", { id: "skins-heading", className: "section-heading", text: "8 Mẫu Mặt Lưng Bài Cực Phẩm (Mở khóa miễn phí)" }),
        dom("p", { className: "muted-note", text: "Điểm hành trình hiện tại của bạn: " + jPoints + " điểm (tăng lên tự nhiên mỗi khi bạn rút bài, check-in, thả sao hoặc làm thử thách 7 ngày). Bạn cũng có thể bấm chọn dùng thử ngay mọi mẫu!" }),

        dom("div", { className: "skin-grid" },
          ultimateContent.CARD_BACK_SKINS.map(function (sk) {
            const active = state.cardSkinId === sk.id;
            const unlockedByPts = jPoints >= sk.minPoints;
            return dom("button", {
              type: "button",
              id: "btn-skin-" + sk.id,
              className: "skin-card-btn",
              "aria-pressed": String(active),
              onClick: function () {
                state.cardSkinId = storage.setSelectedSkinId(sk.id);
                sound.playCardCue();
                render();
                announce("Đã trang bị mặt lưng bài: " + sk.nameVi, true);
              }
            }, [
              dom("div", {
                className: "skin-mini-preview",
                style: "background:" + sk.gradient + ";border:1.5px solid " + sk.borderHex + ";color:" + sk.borderHex + ";"
              }, sk.symbol),
              dom("strong", { style: "font-size:0.86rem;", text: sk.nameVi }),
              dom("span", {
                className: "muted-note",
                style: "font-size:0.74rem;",
                text: active ? "✓ Đang trang bị" : (unlockedByPts ? "Đã mở khóa" : (sk.reqLabelVi + " · Chạm thử"))
              })
            ]);
          })
        )
      ]);

      return dom("div", {}, [accountPanel, moodTrackerPanel, mosaicAndBadgesPanel, skinsVaultPanel, capsulePanel, passportPanel]);
    }

    // =========================================================
    // V3.6 SCREEN: PRIVATE ADMIN COCKPIT (ONLY FOR VERIFIED ADMIN EMAILS)
    // =========================================================
    function renderAdminScreen() {
      const user = storage.getAuthUser();
      if (!user || user.role !== "admin") {
        return renderIntroScreen();
      }
      const ov = cloud.getAdminOverviewSnapshot();

      return dom("div", {}, [
        dom("section", { className: "ritual-panel", "aria-labelledby": "admin-cockpit-heading" }, [
          dom("div", { style: "display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:10px;" }, [
            dom("span", { className: "admin-crown-badge", text: "👑 QUYỀN QUẢN TRỊ VIÊN CHỦ WEB" }),
            dom("span", {
              className: "muted-note",
              style: "font-size:0.84rem;",
              text: cloud.isCloudBridgeConfigured() ? "🟢 Đã kết nối cầu nối Google Apps Script" : "🟡 Chế độ xem trước (Chưa gắn link /exec vào cloudConfig.js)"
            })
          ]),
          dom("h1", { id: "admin-cockpit-heading", className: "section-heading", text: "Bảng Điều Khiển Hệ Thống · " + user.displayName }),
          dom("p", {
            className: "muted-note",
            text: "Trang quản trị này hoàn toàn vô hình với người dùng thông thường — chỉ hiển thị khi bạn đăng nhập bằng email quản trị viên đã xác thực."
          }),

          dom("div", { className: "sanctuary-kpi-grid" }, [
            dom("div", { className: "kpi-glass-card" }, [
              dom("span", { className: "kpi-value", text: String(ov.totalUsers || 0) }),
              dom("span", { className: "kpi-label", text: "Tổng tài khoản đăng ký" })
            ]),
            dom("div", { className: "kpi-glass-card" }, [
              dom("span", { className: "kpi-value", text: String(ov.totalReadings || 0) }),
              dom("span", { className: "kpi-label", text: "Tổng lượt trải bài đã lưu" })
            ]),
            dom("div", { className: "kpi-glass-card" }, [
              dom("span", { className: "kpi-value", text: String(ov.totalMoodLogs || 0) }),
              dom("span", { className: "kpi-label", text: "Tổng check-in cảm xúc" })
            ]),
            dom("div", { className: "kpi-glass-card" }, [
              dom("span", { className: "kpi-value", text: String(ov.totalStars || 0) }),
              dom("span", { className: "kpi-label", text: "Tổng ngôi sao biết ơn" })
            ])
          ]),

          dom("div", { className: "btn-row" }, [
            dom("button", {
              type: "button",
              id: "btn-refresh-admin-overview",
              className: "btn btn-primary",
              disabled: state.adminRefreshBusy,
              onClick: async function () {
                state.adminRefreshBusy = true;
                render();
                const out = await cloud.refreshAdminOverview();
                state.adminRefreshBusy = false;
                render();
                announce(out.messageVi, true);
              }
            }, state.adminRefreshBusy ? "Đang tải số liệu..." : "🔄 Làm mới số liệu từ Google Sheets"),

            dom("button", {
              type: "button",
              className: "btn btn-secondary",
              onClick: function () {
                state.screen = "sanctuary";
                render();
              }
            }, "📊 Về Hành trình cá nhân")
          ]),

          ov.workspaceLinks
            ? dom("div", { style: "margin-top:20px;" }, [
                dom("p", { className: "field-sub", style: "margin-bottom:8px;", text: "Lối tắt quản trị Google Workspace riêng của bạn (do máy chủ cấp sau khi xác thực):" }),
                dom("div", { className: "workspace-links-grid" }, [
                  dom("a", { href: ov.workspaceLinks.spreadsheetUrl, target: "_blank", rel: "noopener noreferrer", className: "workspace-link-card" }, [
                    dom("strong", { style: "color:var(--color-gold);font-size:0.9rem;", text: "📊 Mở Google Sheets DB ↗" }),
                    dom("span", { className: "muted-note", style: "font-size:0.8rem;", text: "Xem toàn bộ bảng Users, Readings, MoodLogs" })
                  ]),
                  dom("a", { href: ov.workspaceLinks.rootFolderUrl, target: "_blank", rel: "noopener noreferrer", className: "workspace-link-card" }, [
                    dom("strong", { style: "color:var(--color-gold);font-size:0.9rem;", text: "🗂️ Mở Thư mục Gốc Drive ↗" }),
                    dom("span", { className: "muted-note", style: "font-size:0.8rem;", text: "Quản lý tài nguyên đám mây dự án" })
                  ]),
                  dom("a", { href: ov.workspaceLinks.exportsFolderUrl, target: "_blank", rel: "noopener noreferrer", className: "workspace-link-card" }, [
                    dom("strong", { style: "color:var(--color-gold);font-size:0.9rem;", text: "📄 Mở Kho Nhật Ký Lưu Trữ ↗" }),
                    dom("span", { className: "muted-note", style: "font-size:0.8rem;", text: ov.totalDriveArchives + " bản lưu sổ tay HTML" })
                  ])
                ])
              ])
            : null
        ]),

        dom("section", { className: "ritual-panel", "aria-labelledby": "admin-users-heading" }, [
          dom("p", { className: "eyebrow", text: "👥 Thành viên mới nhất" }),
          dom("h2", { id: "admin-users-heading", className: "section-heading", text: "Danh sách tài khoản gần đây" }),
          (!ov.recentUsers || ov.recentUsers.length === 0)
            ? dom("p", { className: "muted-note", text: "Chưa có dữ liệu thành viên nào." })
            : dom("div", { className: "admin-table-wrap" }, [
                dom("table", { className: "admin-data-table" }, [
                  dom("thead", {}, [
                    dom("tr", {}, [
                      dom("th", { text: "Tên hiển thị" }),
                      dom("th", { text: "Email / SĐT" }),
                      dom("th", { text: "Vai trò" }),
                      dom("th", { text: "Giao diện" }),
                      dom("th", { text: "Đồng bộ gần nhất" })
                    ])
                  ]),
                  dom("tbody", {},
                    ov.recentUsers.map(function (uItem) {
                      return dom("tr", {}, [
                        dom("td", { text: uItem.displayName || "—" }),
                        dom("td", { text: uItem.identifier || "—" }),
                        dom("td", { text: uItem.role || "Thành viên" }),
                        dom("td", { text: uItem.theme || "night" }),
                        dom("td", { text: uItem.lastSyncAt ? formatDateVi(uItem.lastSyncAt) : "—" })
                      ]);
                    })
                  )
                ])
              ])
        ]),

        dom("section", { className: "ritual-panel", "aria-labelledby": "admin-readings-heading" }, [
          dom("p", { className: "eyebrow", text: "🃏 Hoạt động trải bài gần đây" }),
          dom("h2", { id: "admin-readings-heading", className: "section-heading", text: "Các lượt đồng bộ trải bài mới nhất" }),
          (!ov.recentReadings || ov.recentReadings.length === 0)
            ? dom("p", { className: "muted-note", text: "Chưa có lượt trải bài nào được đồng bộ." })
            : dom("div", { className: "admin-table-wrap" }, [
                dom("table", { className: "admin-data-table" }, [
                  dom("thead", {}, [
                    dom("tr", {}, [
                      dom("th", { text: "Thành viên" }),
                      dom("th", { text: "Loại" }),
                      dom("th", { text: "Chủ đề" }),
                      dom("th", { text: "Lá bài đã rút" }),
                      dom("th", { text: "Thời gian" })
                    ])
                  ]),
                  dom("tbody", {},
                    ov.recentReadings.map(function (rItem) {
                      return dom("tr", {}, [
                        dom("td", { text: rItem.displayName || "—" }),
                        dom("td", { text: rItem.spreadMode || "3-Card" }),
                        dom("td", { text: contracts.TOPIC_LABELS_VI[rItem.topic] || rItem.topic || "—" }),
                        dom("td", { text: rItem.cardsSummary || "—" }),
                        dom("td", { text: rItem.createdAt ? formatDateVi(rItem.createdAt) : "—" })
                      ]);
                    })
                  )
                ])
              ])
        ])
      ]);
    }




    // =========================================================
    // V5.0 ULTIMATE SCREENS (DUO, 3D GIFT, WRAPPED, DREAMS, QUESTS, COMPASS, SOS)
    // =========================================================
    function buildWrappedSummaryData() {
      const sum = storage.getLocalSummary();
      const unlockedMap = storage.getUnlockedCardsMap();
      let topCardId = "";
      let topDraws = 0;
      Object.keys(unlockedMap).forEach(function (cid) {
        if (Number(unlockedMap[cid] || 0) > topDraws) {
          topDraws = Number(unlockedMap[cid] || 0);
          topCardId = cid;
        }
      });
      const topCard = deck.find(function (c) { return c.id === topCardId; }) || deck[17];
      const themeMeta = contracts.THEMES_UI[state.theme] || contracts.THEMES_UI.night;
      const lanternsCount = storage.getSkyLanterns().length;
      const questCount = Object.keys(storage.getQuestChecks()).length;

      return {
        personaTitleVi: "Khí Chất " + themeMeta.shortVi,
        unlockedCount: sum.unlockedCount || 0,
        topCardNameVi: topCard ? topCard.nameVi : "Ánh Sao Hy Vọng",
        topCardEn: topCard ? topCard.nameEn : "The Star",
        lightTokens: (sum.starCount || 0) + lanternsCount + 3,
        mindfulMoments: (sum.readingCount || 0) + (sum.moodCount || 0) + questCount + state.focusCompletedCount + 1,
        closingMantraVi: topCard && topCard.affirmations ? topCard.affirmations[0] : "Cảm ơn bạn đã dành cho mình những khoảng lặng thật dịu dàng."
      };
    }

    function renderDuoScreen() {
      const res = state.duoResult;
      return dom("div", { className: "screen-enter" }, [
        dom("section", { className: "ritual-panel", "aria-labelledby": "duo-heading" }, [
          dom("p", { className: "eyebrow", text: "💑 Trải bài đôi · Thấu hiểu & Đồng điệu" }),
          dom("h1", { id: "duo-heading", className: "section-heading", text: "Tần Số Đồng Điệu Giữa Hai Tâm Hồn" }),
          dom("p", {
            className: "muted-note",
            style: "margin-bottom:16px;",
            text: "Nhập tên gọi thân mật của bạn và một người bạn / người thương để rút cặp lá bài phản chiếu điểm chạm đồng điệu, cách lắng nghe nhau và tải thẻ ảnh đôi đăng Story."
          }),
          dom("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-bottom:16px;" }, [
            dom("div", {}, [
              dom("label", { htmlFor: "duo-name-a", className: "field-label", text: "Tên của bạn:" }),
              dom("input", {
                id: "duo-name-a",
                type: "text",
                className: "calm-input",
                maxlength: "40",
                placeholder: "Ví dụ: Minh Hiếu",
                value: state.duoNameA,
                onInput: function (ev) { state.duoNameA = ev.target.value; }
              })
            ]),
            dom("div", {}, [
              dom("label", { htmlFor: "duo-name-b", className: "field-label", text: "Tên người đồng hành:" }),
              dom("input", {
                id: "duo-name-b",
                type: "text",
                className: "calm-input",
                maxlength: "40",
                placeholder: "Ví dụ: Mây Nhỏ",
                value: state.duoNameB,
                onInput: function (ev) { state.duoNameB = ev.target.value; }
              })
            ])
          ]),
          dom("div", { className: "btn-row" }, [
            dom("button", {
              type: "button",
              id: "btn-draw-duo-cards",
              className: "btn btn-primary",
              onClick: function () {
                const pair = randomEngine.drawUniqueCards(deck, 2);
                state.duoResult = ultimateContent.composeDuoCompatibility(pair[0], pair[1], state.duoNameA, state.duoNameB);
                storage.recordUnlockedCards(pair);
                sound.playCardCue();
                cosmicFx.triggerConstellationPortal();
                cosmicFx.triggerBurst();
                render();
                announce("Đã mở cặp lá đồng điệu: " + pair[0].nameVi + " & " + pair[1].nameVi, true);
              }
            }, "✨ Rút cặp lá Tần Số Đồng Điệu")
          ])
        ]),

        res
          ? dom("section", { className: "ritual-panel ink-bloom-reveal" }, [
              dom("p", { className: "eyebrow", text: "✦ " + res.harmonyBadgeVi }),
              dom("h2", { className: "section-heading", text: res.personA + "  ✦  " + res.personB }),
              dom("div", { className: "cards-mobile-carousel overflow-x-auto", style: "grid-template-columns:repeat(2,minmax(0,280px));justify-content:center;" }, [
                buildTarotCardVisual({
                  id: res.cardA.id, number: res.cardA.number, nameVi: res.cardA.nameVi, nameEn: res.cardA.nameEn,
                  symbolicLine: res.cardA.symbolicLine, imageUrl: res.cardA.image.remoteUrl, altVi: res.cardA.image.altVi, fallbackSymbol: res.cardA.image.fallbackSymbol
                }, true, "Năng lượng của " + res.personA),
                buildTarotCardVisual({
                  id: res.cardB.id, number: res.cardB.number, nameVi: res.cardB.nameVi, nameEn: res.cardB.nameEn,
                  symbolicLine: res.cardB.symbolicLine, imageUrl: res.cardB.image.remoteUrl, altVi: res.cardB.image.altVi, fallbackSymbol: res.cardB.image.fallbackSymbol
                }, true, "Năng lượng của " + res.personB)
              ]),
              dom("div", { className: "card-journal-entry", style: "margin-top:16px;" }, [
                dom("p", { className: "journal-p", text: res.resonanceTextVi }),
                dom("p", { style: "color:var(--color-gold);font-weight:600;margin-bottom:8px;", text: res.bridgeAdviceVi }),
                dom("p", { className: "muted-note", text: res.sharedActivityVi })
              ]),
              dom("div", { className: "btn-row" }, [
                dom("button", {
                  type: "button",
                  id: "btn-share-duo-card",
                  className: "btn btn-primary",
                  onClick: function () {
                    state.shareModeType = "duo";
                    refreshShareCardPreview();
                    state.modal = "shareCard";
                    render();
                  }
                }, "🎨 Xuất Thẻ Ảnh Đôi Đăng Threads (.png)")
              ])
            ])
          : null
      ]);
    }

    function renderGiftScreen() {
      if (state.receivedGift) {
        const g = state.receivedGift;
        const gCard = deck.find(function (c) { return c.number === g.cardNumber; }) || deck[17];
        return dom("section", { className: "ritual-panel screen-enter" }, [
          dom("p", { className: "eyebrow", style: "text-align:center;", text: "💌 Món quà tinh thần gửi riêng cho bạn" }),
          !state.giftEnvelopeOpened
            ? dom("div", { className: "gift-envelope-stage" }, [
                dom("h1", { className: "section-heading", text: "Thân gửi " + g.recipientName }),
                dom("p", { className: "muted-note", text: g.senderName + " vừa niêm phong một lá bài vỗ về gửi tặng riêng bạn." }),
                dom("button", {
                  type: "button",
                  id: "btn-open-gift-seal",
                  className: "wax-seal-medallion",
                  "aria-label": "Chạm mở dấu sáp phong bì",
                  onClick: function () {
                    state.giftEnvelopeOpened = true;
                    sound.playMessageCue();
                    haptics.pulseFinalReveal();
                    cosmicFx.triggerBurst();
                    render();
                  }
                }, "✦"),
                dom("p", { style: "color:var(--color-gold);font-weight:600;font-size:0.9rem;", text: "Chạm vào dấu sáp vàng để mở phong bì" })
              ])
            : dom("div", { className: "ink-bloom-reveal" }, [
                dom("h2", { className: "section-heading", style: "text-align:center;", text: g.senderName + " gửi tặng " + g.recipientName + " lá bài " + gCard.nameVi }),
                dom("div", { style: "max-width:276px;margin:16px auto;" }, [
                  buildTarotCardVisual({
                    id: gCard.id, number: gCard.number, nameVi: gCard.nameVi, nameEn: gCard.nameEn,
                    symbolicLine: gCard.symbolicLine, imageUrl: gCard.image.remoteUrl, altVi: gCard.image.altVi, fallbackSymbol: gCard.image.fallbackSymbol
                  }, true, "Lá bài bình an dành tặng bạn")
                ]),
                dom("div", { className: "affirmation-banner" }, [
                  dom("p", { className: "eyebrow", text: "Lời nhắn từ " + g.senderName }),
                  dom("p", { className: "affirmation-text", style: "margin-bottom:0;", text: "“" + g.noteText + "”" })
                ]),
                dom("div", { className: "btn-row", style: "justify-content:center;" }, [
                  dom("button", {
                    type: "button",
                    className: "btn btn-primary",
                    onClick: function () {
                      state.receivedGift = null;
                      state.giftEnvelopeOpened = false;
                      try { history.replaceState(null, "", window.location.pathname); } catch (_e) {}
                      state.screen = "intro";
                      render();
                    }
                  }, "✦ Khám phá Vũ Trụ Trả Lời"),
                  dom("button", {
                    type: "button",
                    className: "btn btn-secondary",
                    onClick: function () {
                      state.receivedGift = null;
                      state.giftEnvelopeOpened = false;
                      render();
                    }
                  }, "💌 Gửi tặng lại một lá bài")
                ])
              ])
        ]);
      }

      return dom("section", { className: "ritual-panel screen-enter", "aria-labelledby": "gift-heading" }, [
        dom("p", { className: "eyebrow", text: "💌 Trao gửi một khoảng lặng ấm áp" }),
        dom("h1", { id: "gift-heading", className: "section-heading", text: "Tạo Thiệp Phong Bì 3D Gửi Tặng Bạn Bè" }),
        dom("p", { className: "muted-note", style: "margin-bottom:16px;", text: "Chọn một lá bài may mắn, viết lời chúc ngắn và nhận ngay đường link phong bì niêm phong dấu sáp 3D để gửi cho bạn bè qua Zalo, Messenger hoặc gắn lên Threads." }),

        dom("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-bottom:14px;" }, [
          dom("div", {}, [
            dom("label", { htmlFor: "gift-sender-inp", className: "field-label", text: "Tên người gửi:" }),
            dom("input", {
              id: "gift-sender-inp",
              type: "text",
              className: "calm-input",
              maxlength: "40",
              placeholder: "Ví dụ: Minh Hiếu",
              value: state.giftSender,
              onInput: function (ev) { state.giftSender = ev.target.value; }
            })
          ]),
          dom("div", {}, [
            dom("label", { htmlFor: "gift-recipient-inp", className: "field-label", text: "Tên người nhận:" }),
            dom("input", {
              id: "gift-recipient-inp",
              type: "text",
              className: "calm-input",
              maxlength: "40",
              placeholder: "Ví dụ: Bạn thân ơi",
              value: state.giftRecipient,
              onInput: function (ev) { state.giftRecipient = ev.target.value; }
            })
          ])
        ]),

        dom("div", { className: "field-block", style: "margin-bottom:14px;" }, [
          dom("label", { htmlFor: "gift-card-select", className: "field-label", text: "Chọn lá bài biểu tượng muốn gửi tặng:" }),
          dom("select", {
            id: "gift-card-select",
            className: "calm-input",
            onChange: function (ev) { state.giftCardNum = Number(ev.target.value); }
          }, deck.map(function (c) {
            return dom("option", {
              value: String(c.number),
              selected: c.number === state.giftCardNum ? "selected" : false,
              text: contracts.toRoman(c.number) + " · " + c.nameVi + " (" + c.nameEn + ")"
            });
          }))
        ]),

        dom("div", { className: "field-block", style: "margin-bottom:14px;" }, [
          dom("label", { htmlFor: "gift-note-inp", className: "field-label", text: "Lời chúc niêm phong bên trong phong bì:" }),
          dom("textarea", {
            id: "gift-note-inp",
            className: "calm-textarea",
            rows: "2",
            maxlength: "220",
            placeholder: "Chúc cậu tuần mới thật bình tâm, làm việc gì cũng hanh thông và ngủ thật ngon nhé!",
            onInput: function (ev) { state.giftNote = ev.target.value; }
          }, state.giftNote)
        ]),

        dom("div", { className: "btn-row" }, [
          dom("button", {
            type: "button",
            id: "btn-create-gift-link",
            className: "btn btn-primary",
            onClick: function () {
              const safetyCheck = safetyEngine.evaluateSafety(state.giftNote, state.giftRecipient);
              if (safetyCheck.triggered) {
                state.safetyResult = safetyEngine.createSafetyResponse();
                state.screen = "safety";
                render();
                return;
              }
              const token = ultimateContent.encodeGiftPayload(state.giftSender, state.giftRecipient, state.giftCardNum, state.giftNote);
              const baseUrl = (window.location && window.location.href ? window.location.href.split("#")[0] : "");
              state.giftGeneratedUrl = baseUrl + "#gift=" + token;
              sound.playMessageCue();
              cosmicFx.triggerBurst();
              copyTextSafe(state.giftGeneratedUrl);
              render();
              announce("💌 Đã đóng dấu sáp và sao chép link thiệp 3D!", true);
            }
          }, "🔏 Niêm phong & Tạo link thiệp 3D"),

          state.giftGeneratedUrl
            ? dom("button", {
                type: "button",
                id: "btn-preview-gift-envelope",
                className: "btn btn-secondary",
                onClick: function () {
                  const token = state.giftGeneratedUrl.split("#gift=")[1] || "";
                  state.receivedGift = ultimateContent.decodeGiftPayload(token);
                  state.giftEnvelopeOpened = false;
                  render();
                }
              }, "👀 Xem thử hiệu ứng mở phong bì")
            : null
        ]),

        state.giftGeneratedUrl
          ? dom("div", { className: "return-welcome-box wax-stamp-burst", style: "margin-top:16px;word-break:break-all;" }, [
              dom("p", { style: "margin:0 0 6px;font-weight:700;color:var(--color-gold);", text: "✓ Đã sao chép đường link thiệp 3D vào bộ nhớ tạm:" }),
              dom("p", { className: "muted-note", style: "font-size:0.84rem;", text: state.giftGeneratedUrl })
            ])
          : null
      ]);
    }

    function renderWrappedScreen() {
      const wData = buildWrappedSummaryData();
      const slides = [
        { eyebrow: "SLIDE 1 / 3 · KHÍ CHẤT NỘI TÂM", big: wData.personaTitleVi, sub: "Bạn luôn biết cách dành cho tâm trí những khoảng dừng tinh tế giữa guồng quay bận rộn." },
        { eyebrow: "SLIDE 2 / 3 · DẤU ẤN HÀNH TRÌNH", big: wData.unlockedCount + " / 22 Lá", sub: "Biểu tượng đồng hành nổi bật: " + wData.topCardNameVi + " • " + wData.lightTokens + " ánh sáng tích lũy." },
        { eyebrow: "SLIDE 3 / 3 · LỜI NHẮC DÀNH TẶNG BẠN", big: "“" + wData.closingMantraVi + "”", sub: wData.mindfulMoments + " khoảnh khắc tĩnh tâm đã được ghi nhận tại Vũ Trụ Trả Lời." }
      ];
      const curSlide = slides[state.wrappedSlideIdx % slides.length];

      return dom("section", { className: "ritual-panel screen-enter", "aria-labelledby": "wrapped-heading" }, [
        dom("p", { className: "eyebrow", style: "text-align:center;", text: "🎵 Tổng kết hành trình kiểu Spotify Wrapped" }),
        dom("h1", { id: "wrapped-heading", className: "section-heading", style: "text-align:center;", text: "Bản Giao Hưởng Nội Tâm Của Bạn" }),

        dom("div", { className: "wrapped-story-card ink-bloom-reveal" }, [
          dom("p", { className: "eyebrow", text: curSlide.eyebrow }),
          dom("div", {}, [
            dom("div", { style: "font-family:var(--font-serif);font-size:2.05rem;font-weight:700;color:var(--color-gold);line-height:1.25;margin-bottom:14px;", text: curSlide.big }),
            dom("p", { className: "muted-note", text: curSlide.sub })
          ]),
          dom("div", { style: "font-size:0.8rem;color:var(--color-gold);", text: "✦ VŨ TRỤ TRẢ LỜI · SANCTUARY WRAPPED ✦" })
        ]),

        dom("div", { className: "btn-row", style: "justify-content:center;" }, [
          dom("button", {
            type: "button",
            id: "btn-wrapped-next",
            className: "btn btn-secondary",
            onClick: function () {
              state.wrappedSlideIdx = (state.wrappedSlideIdx + 1) % slides.length;
              sound.playCardCue();
              render();
            }
          }, "Chuyển slide tiếp theo (" + ((state.wrappedSlideIdx % slides.length) + 1) + "/3) →"),

          dom("button", {
            type: "button",
            id: "btn-export-wrapped-png",
            className: "btn btn-primary",
            onClick: function () {
              state.shareModeType = "wrapped";
              refreshShareCardPreview();
              state.modal = "shareCard";
              render();
            }
          }, "📱 Xuất Poster Story 9:16 Đăng Threads (.png)")
        ])
      ]);
    }

    function renderDreamsScreen() {
      const q = normalizer.normalizeVietnameseInput(state.dreamSearch).asciiFolded;
      const cats = ["all", "Thiên nhiên", "Chuyển động", "Không gian", "Biểu tượng", "Đời sống", "Cảm xúc"];
      const matches = ultimateContent.DREAM_SYMBOLS_DB.filter(function (d) {
        if (state.dreamCategory !== "all" && d.cat !== state.dreamCategory) return false;
        if (!q) return true;
        const hay = normalizer.normalizeVietnameseInput(d.key + " " + d.meaningVi).asciiFolded;
        return hay.indexOf(q) >= 0;
      });
      const savedDreams = storage.getDreamEntries();

      return dom("div", { className: "screen-enter" }, [
        dom("section", { className: "ritual-panel", "aria-labelledby": "dreams-heading" }, [
          dom("p", { className: "eyebrow", text: "🌙 Giải mã biểu tượng giấc mơ · Không mê tín" }),
          dom("h1", { id: "dreams-heading", className: "section-heading", text: "Từ Điển Phản Tư Giấc Mơ & Sổ Tay Buổi Sáng" }),
          dom("input", {
            id: "dream-search-input",
            type: "text",
            className: "calm-input",
            placeholder: "Tìm hình ảnh trong mơ: mưa, bay lượn, phòng thi, chuyến tàu, mèo, mặt nước...",
            value: state.dreamSearch,
            onInput: function (ev) {
              state.dreamSearch = ev.target.value;
              render();
              const inp = document.getElementById("dream-search-input");
              if (inp) {
                inp.focus();
                inp.setSelectionRange(inp.value.length, inp.value.length);
              }
            }
          }),
          dom("div", { className: "chip-group" },
            cats.map(function (cName) {
              return dom("button", {
                type: "button",
                className: "chip-btn",
                "aria-pressed": String(state.dreamCategory === cName),
                onClick: function () {
                  state.dreamCategory = cName;
                  render();
                }
              }, cName === "all" ? "Tất cả chủ đề" : cName);
            })
          ),
          dom("div", { className: "rec-bento-grid" },
            matches.slice(0, 12).map(function (item) {
              return dom("article", { className: "rec-card" }, [
                dom("div", {}, [
                  dom("span", { className: "eyebrow", text: item.cat }),
                  dom("h3", { className: "hub-title", text: item.key }),
                  dom("p", { className: "muted-note", style: "margin-bottom:8px;", text: item.meaningVi }),
                  dom("p", { style: "color:var(--color-gold);font-size:0.86rem;margin:0;", text: "Câu hỏi tự vấn: " + item.questionVi })
                ])
              ]);
            })
          )
        ]),

        dom("section", { className: "ritual-panel" }, [
          dom("h2", { className: "section-heading", text: "✍️ Ghi nhanh giấc mơ sáng nay (" + savedDreams.length + ")" }),
          dom("textarea", {
            id: "dream-note-textarea",
            className: "calm-textarea",
            rows: "3",
            maxlength: "700",
            placeholder: "Ghi lại vài chi tiết hoặc cảm giác còn đọng lại khi vừa thức dậy...",
            onInput: function (ev) { state.dreamNoteInput = ev.target.value; }
          }, state.dreamNoteInput),
          dom("div", { className: "btn-row" }, [
            dom("button", {
              type: "button",
              id: "btn-save-dream-note",
              className: "btn btn-primary",
              onClick: function () {
                if (!state.dreamNoteInput.trim()) {
                  announce("Bạn hãy viết vài chữ về giấc mơ trước khi lưu nhé.", true);
                  return;
                }
                const safetyCheck = safetyEngine.evaluateSafety(state.dreamNoteInput, "");
                if (safetyCheck.triggered) {
                  state.safetyResult = safetyEngine.createSafetyResponse();
                  state.screen = "safety";
                  render();
                  return;
                }
                storage.saveDreamEntry(state.dreamSearch || "Giấc mơ", state.dreamNoteInput);
                state.dreamNoteInput = "";
                sound.playCardCue();
                render();
                announce("Đã lưu ghi chép giấc mơ vào sổ tay cá nhân!", true);
              }
            }, "Lưu giấc mơ vào sổ tay")
          ])
        ])
      ]);
    }

    function renderQuestsScreen() {
      const checks = storage.getQuestChecks();
      const activeQ = ultimateContent.SELF_CARE_QUESTS.find(function (q) {
        return q.id === state.activeQuestId;
      }) || ultimateContent.SELF_CARE_QUESTS[0];

      return dom("section", { className: "ritual-panel screen-enter", "aria-labelledby": "quests-heading" }, [
        dom("p", { className: "eyebrow", text: "🌿 Hành trình vi mô 3 phút mỗi ngày" }),
        dom("h1", { id: "quests-heading", className: "section-heading", text: "Thử Thách 7 Ngày Dịu Dàng Với Chính Mình" }),
        dom("div", { className: "chip-group" },
          ultimateContent.SELF_CARE_QUESTS.map(function (q) {
            return dom("button", {
              type: "button",
              id: "btn-quest-tab-" + q.id,
              className: "chip-btn",
              "aria-pressed": String(state.activeQuestId === q.id),
              onClick: function () {
                state.activeQuestId = q.id;
                render();
              }
            }, q.icon + " " + q.titleVi);
          })
        ),
        dom("p", { className: "body-lead", text: activeQ.subtitleVi }),
        dom("div", { className: "action-plan-list" },
          activeQ.days.map(function (dayText, dIdx) {
            const done = Boolean(checks[activeQ.id + "::" + dIdx]);
            return dom("div", { className: "action-item-card" + (done ? " selected" : "") }, [
              dom("div", { style: "display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;" }, [
                dom("span", { style: "font-size:0.96rem;", text: dayText }),
                dom("button", {
                  type: "button",
                  className: "btn " + (done ? "btn-primary" : "btn-secondary"),
                  style: "min-height:36px;padding:6px 14px;font-size:0.85rem;",
                  onClick: function () {
                    storage.toggleQuestDayCheck(activeQ.id, dIdx);
                    if (!done) {
                      sound.playCardCue();
                      cosmicFx.triggerBurst();
                    }
                    render();
                  }
                }, done ? "✓ Đã hoàn thành" : "Đánh dấu xong")
              ])
            ]);
          })
        )
      ]);
    }

    function renderCompassScreen() {
      return dom("section", { className: "ritual-panel screen-enter", "aria-labelledby": "compass-heading" }, [
        dom("p", { className: "eyebrow", text: "🧭 Lắng nghe phản xạ trực giác trong 15 giây" }),
        dom("h1", { id: "compass-heading", className: "section-heading", text: "La Bàn Gỡ Rối Quyết Định Nhỏ Thường Ngày" }),
        dom("p", { className: "muted-note", style: "margin-bottom:14px;", text: "Dành cho những phân vân nhỏ hằng ngày (không dùng cho quyết định y tế, tài chính hay pháp lý lớn). Điền 2 lựa chọn rồi xoay kim la bàn để quan sát phản ứng thật trong lòng bạn:" }),

        dom("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;" }, [
          dom("input", {
            id: "compass-opt-a",
            type: "text",
            className: "calm-input",
            placeholder: "Phương án A (VD: Nghỉ ngơi đọc sách tối nay)",
            value: state.compassOptA,
            onInput: function (ev) { state.compassOptA = ev.target.value; }
          }),
          dom("input", {
            id: "compass-opt-b",
            type: "text",
            className: "calm-input",
            placeholder: "Phương án B (VD: Làm thêm 1 đề ôn tập)",
            value: state.compassOptB,
            onInput: function (ev) { state.compassOptB = ev.target.value; }
          })
        ]),

        dom("div", { className: "compass-dial-wrap", "aria-hidden": "true" }, [
          dom("div", {
            className: "compass-needle",
            style: "transform:rotate(" + state.compassAngle + "deg);"
          })
        ]),

        state.compassGuide
          ? dom("div", { className: "affirmation-banner ink-bloom-reveal" }, [
              dom("p", { className: "eyebrow", text: "✦ Kim la bàn dừng tại gợi mở" }),
              dom("p", { className: "affirmation-text", style: "font-size:1.3rem;", text: state.compassGuide.directionVi }),
              dom("p", { className: "muted-note", text: state.compassGuide.cueVi })
            ])
          : null,

        dom("div", { className: "btn-row", style: "justify-content:center;" }, [
          dom("button", {
            type: "button",
            id: "btn-spin-compass",
            className: "btn btn-primary",
            onClick: function () {
              const pick = ultimateContent.COMPASS_GUIDES[randomEngine.secureRandomIndex(ultimateContent.COMPASS_GUIDES.length)];
              state.compassAngle += 720 + pick.angleDeg;
              state.compassGuide = pick;
              sound.playCardCue();
              cosmicFx.triggerBurst();
              render();
            }
          }, "🧭 Xoay kim la bàn sao")
        ])
      ]);
    }

    function renderSosGroundingScreen() {
      const doneCount = Object.keys(state.sosCheckedSteps).length;
      const pocketMsg = ultimateContent.POCKET_COMFORT_CARDS[state.sosPocketIdx % ultimateContent.POCKET_COMFORT_CARDS.length];

      return dom("section", { className: "ritual-panel screen-enter", "aria-labelledby": "sos-heading" }, [
        dom("p", { className: "eyebrow", text: "🆘 Thực hành tiếp đất giác quan tức thời · Không thay thế cấp cứu y khoa" }),
        dom("h1", { id: "sos-heading", className: "section-heading", text: "Hộp Thẻ Bình Tâm 5-4-3-2-1 Khi Bất Chợt Căng Thẳng" }),
        dom("div", { className: "affirmation-banner ink-bloom-reveal" }, [
          dom("p", { className: "eyebrow", text: "Thẻ vỗ về bỏ túi" }),
          dom("p", { className: "affirmation-text", style: "margin-bottom:10px;", text: "“" + pocketMsg + "”" }),
          dom("button", {
            type: "button",
            id: "btn-next-pocket-card",
            className: "btn btn-secondary",
            onClick: function () {
              state.sosPocketIdx = (state.sosPocketIdx + 1) % ultimateContent.POCKET_COMFORT_CARDS.length;
              sound.playCardCue();
              render();
            }
          }, "✨ Đổi câu vỗ về khác")
        ]),

        dom("p", { className: "field-label", style: "margin-top:16px;", text: "Chạm lần lượt từng bước để kéo tâm trí trở về căn phòng an toàn hiện tại (" + doneCount + "/5):" }),
        dom("div", { className: "action-plan-list" },
          ultimateContent.GROUNDING_STEPS.map(function (st, idx) {
            const checked = Boolean(state.sosCheckedSteps[idx]);
            return dom("button", {
              type: "button",
              className: "action-item-card" + (checked ? " selected" : ""),
              style: "text-align:left;cursor:pointer;width:100%;color:var(--color-cream);font-family:var(--font-sans);",
              onClick: function () {
                if (checked) {
                  delete state.sosCheckedSteps[idx];
                } else {
                  state.sosCheckedSteps[idx] = true;
                  sound.playCardCue();
                  if (Object.keys(state.sosCheckedSteps).length === 5) {
                    cosmicFx.triggerBurst();
                    announce("💗 Bạn đã hoàn thành trọn vẹn 5 bước tiếp đất. Nhịp thở của bạn đang dần êm lại.", true);
                  }
                }
                render();
              }
            }, [
              dom("strong", { style: "display:block;color:var(--color-gold);font-size:1.02rem;margin-bottom:4px;", text: (checked ? "✓ " : "") + st.icon + " Bước " + st.count + " — " + st.titleVi }),
              dom("span", { className: "muted-note", text: st.hintVi })
            ]);
          })
        )
      ]);
    }

    // =========================================================
    // V4.0 VIP PRO SCREEN: FLOATING SKY LANTERNS (ĐÈN TRỜI ƯỚC NGUYỆN 3D)
    // =========================================================
    function renderLanternsScreen() {
      const savedLanterns = storage.getSkyLanterns();
      const displayLanterns = savedLanterns.concat(state.sessionLanterns).slice(0, 8);
      const selectedAura = contracts.LANTERN_AURAS.find(function (a) {
        return a.id === state.lanternAuraId;
      }) || contracts.LANTERN_AURAS[0];

      return dom("section", { className: "ritual-panel screen-enter", "aria-labelledby": "lanterns-heading" }, [
        dom("p", { className: "eyebrow", text: "🏮 Nghi thức gửi ý định lành · Manifestation" }),
        dom("h1", { id: "lanterns-heading", className: "section-heading", text: "Bầu Trời Đèn Hoa Đăng Ước Nguyện" }),
        dom("p", {
          className: "body-lead",
          text: "Khi viết một mong ước tích cực thành lời rõ ràng, tâm trí bạn sẽ biết hướng sự chú ý vào những cơ hội ấm áp xung quanh. Chọn sắc thái ánh sáng và thả ngọn đèn của riêng bạn lên trời đêm."
        }),

        dom("div", { className: "lantern-sky-stage", "aria-label": "Bầu trời đèn hoa đăng đang bay" },
          displayLanterns.map(function (lan, idx) {
            const aura = contracts.LANTERN_AURAS.find(function (a) { return a.id === lan.auraId; }) || contracts.LANTERN_AURAS[0];
            const isNewest = idx === 0 && state.lanternJustLaunched;
            return dom("div", {
              className: "floating-lantern-card" + (isNewest ? " launching" : ""),
              style: "--lantern-color:" + aura.colorHex + ";animation-delay:" + ((idx % 4) * 0.9) + "s;"
            }, [
              dom("div", { style: "font-weight:700;color:" + aura.colorHex + ";margin-bottom:4px;font-size:0.8rem;", text: aura.icon + " " + aura.labelVi }),
              dom("div", { text: "“" + lan.text + "”" })
            ]);
          })
        ),

        dom("div", { className: "field-block" }, [
          dom("p", { className: "field-label", text: "1. Chọn ánh sáng ngọn đèn của bạn:" }),
          dom("div", { className: "chip-group" },
            contracts.LANTERN_AURAS.map(function (aura) {
              const active = state.lanternAuraId === aura.id;
              return dom("button", {
                type: "button",
                className: "chip-btn",
                "aria-pressed": String(active),
                onClick: function () {
                  state.lanternAuraId = aura.id;
                  render();
                }
              }, aura.icon + " " + aura.labelVi);
            })
          )
        ]),

        dom("div", { className: "field-block" }, [
          dom("label", { htmlFor: "lantern-wish-input", className: "field-label", text: "2. Viết điều ước hoặc ý định lành bạn muốn nuôi dưỡng:" }),
          dom("input", {
            id: "lantern-wish-input",
            type: "text",
            className: "calm-input",
            maxlength: "220",
            placeholder: "Ví dụ: Mong tháng mới mình học tập tập trung, bình tĩnh và yêu thương bản thân hơn...",
            value: state.lanternInput,
            onInput: function (ev) { state.lanternInput = ev.target.value; }
          })
        ]),

        state.lanternJustLaunched
          ? dom("div", { className: "affirmation-banner" }, [
              dom("p", { className: "eyebrow", text: selectedAura.icon + " Câu nhắc đồng hành cùng ngọn đèn vừa thả" }),
              dom("p", { className: "affirmation-text", style: "margin-bottom:0;", text: "“" + selectedAura.mantraVi + "”" })
            ])
          : null,

        dom("div", { className: "btn-row" }, [
          dom("button", {
            type: "button",
            id: "btn-release-lantern",
            className: "btn btn-primary",
            onClick: function () {
              const clean = state.lanternInput.trim();
              if (!clean) {
                announce("Bạn hãy viết một điều ước lành trước khi thả đèn nhé.", true);
                return;
              }
              const safetyCheck = safetyEngine.evaluateSafety(clean, "");
              if (safetyCheck.triggered) {
                state.lanternInput = "";
                state.safetyResult = safetyEngine.createSafetyResponse();
                state.screen = "safety";
                render();
                return;
              }
              storage.saveSkyLantern(state.lanternAuraId, clean);
              state.sessionLanterns = [{ auraId: state.lanternAuraId, text: clean }].concat(state.sessionLanterns).slice(0, 10);
              state.lanternInput = "";
              state.lanternJustLaunched = true;
              sound.playMessageCue();
              cosmicFx.triggerBurst();
              render();
              announce("🏮 Ngọn đèn ước nguyện của bạn đã bay lên bầu trời sao!", true);
            }
          }, "🏮 Thả đèn ước nguyện lên trời đêm"),

          dom("button", {
            type: "button",
            className: "btn btn-ghost",
            onClick: function () {
              state.screen = "intro";
              render();
            }
          }, "Về trang đầu")
        ])
      ]);
    }

    // =========================================================
    // V4.0 VIP PRO SCREEN: BIRTH ARCHETYPE & 4-TOUCH QUIZ (NGUYÊN MẪU NỘI TÂM)
    // =========================================================
    function renderArchetypeScreen() {
      const pCard = state.archResultPrimary;
      const sCard = state.archResultSecondary;

      return dom("div", { className: "screen-enter" }, [
        dom("section", { className: "ritual-panel", "aria-labelledby": "archetype-heading" }, [
          dom("p", { className: "eyebrow", text: "🧬 Khám phá bản thân qua lăng kính biểu tượng" }),
          dom("h1", { id: "archetype-heading", className: "section-heading", text: "Lá Bài Ngày Sinh & Trắc Nghiệm Nguyên Mẫu Nội Tâm" }),
          dom("p", {
            className: "muted-note",
            style: "margin-bottom:16px;",
            text: "Sử dụng quy tắc cộng rút gọn biểu tượng cổ điển (0–21) hoặc 4 câu hỏi phản xạ để tìm ra lá Major Arcana phản chiếu điểm mạnh tự nhiên của bạn — hoàn toàn mang tính chiêm nghiệm vui vẻ, không định đoạt số phận."
          }),

          dom("div", { className: "segmented-auth-track", role: "tablist" }, [
            dom("button", {
              type: "button",
              id: "tab-arch-birth",
              className: "segmented-auth-btn",
              "aria-pressed": String(state.archTab === "birth"),
              onClick: function () {
                state.archTab = "birth";
                render();
              }
            }, "🎂 Tính theo Ngày sinh"),
            dom("button", {
              type: "button",
              id: "tab-arch-quiz",
              className: "segmented-auth-btn",
              "aria-pressed": String(state.archTab === "quiz"),
              onClick: function () {
                state.archTab = "quiz";
                render();
              }
            }, "🧭 Trắc nghiệm Khí chất (4 câu)")
          ]),

          state.archTab === "birth"
            ? dom("div", {}, [
                dom("div", { style: "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:16px;" }, [
                  dom("div", {}, [
                    dom("label", { htmlFor: "birth-day-input", className: "field-sub", text: "Ngày sinh (1–31)" }),
                    dom("input", {
                      id: "birth-day-input",
                      type: "number",
                      min: "1",
                      max: "31",
                      className: "calm-input",
                      value: state.birthDay,
                      onInput: function (ev) { state.birthDay = ev.target.value; }
                    })
                  ]),
                  dom("div", {}, [
                    dom("label", { htmlFor: "birth-month-input", className: "field-sub", text: "Tháng sinh (1–12)" }),
                    dom("input", {
                      id: "birth-month-input",
                      type: "number",
                      min: "1",
                      max: "12",
                      className: "calm-input",
                      value: state.birthMonth,
                      onInput: function (ev) { state.birthMonth = ev.target.value; }
                    })
                  ]),
                  dom("div", {}, [
                    dom("label", { htmlFor: "birth-year-input", className: "field-sub", text: "Năm sinh (VD: 2003)" }),
                    dom("input", {
                      id: "birth-year-input",
                      type: "number",
                      min: "1940",
                      max: "2026",
                      className: "calm-input",
                      value: state.birthYear,
                      onInput: function (ev) { state.birthYear = ev.target.value; }
                    })
                  ])
                ]),
                dom("div", { className: "btn-row", style: "margin-top:6px;" }, [
                  dom("button", {
                    type: "button",
                    id: "btn-calc-birth-card",
                    className: "btn btn-primary",
                    onClick: function () {
                      const calc = contracts.computeBirthArchetypes(state.birthDay, state.birthMonth, state.birthYear);
                      if (!calc) {
                        announce("Vui lòng nhập ngày, tháng, năm sinh hợp lệ (ví dụ: 29 / 07 / 2003).", true);
                        return;
                      }
                      const c1 = deck.find(function (c) { return c.number === calc.primaryNumber; }) || deck[0];
                      const c2 = deck.find(function (c) { return c.number === calc.companionNumber; }) || deck[1];
                      state.archResultPrimary = c1;
                      state.archResultSecondary = c2;
                      state.archResultBadge = "BIỂU TƯỢNG NGÀY SINH · " + state.birthDay + "/" + state.birthMonth + "/" + state.birthYear;
                      storage.recordUnlockedCards([c1, c2]);
                      sound.playCardCue();
                      cosmicFx.triggerBurst();
                      render();
                      announce("Đã giải mã cặp lá bài biểu tượng: " + c1.nameVi + " & " + c2.nameVi, true);
                    }
                  }, "✨ Giải mã cặp lá bài ngày sinh")
                ])
              ])
            : dom("div", {}, [
                contracts.ARCHETYPE_QUIZ_QUESTIONS.map(function (qObj) {
                  return dom("div", { className: "field-block", style: "margin-bottom:16px;" }, [
                    dom("p", { className: "field-label", style: "font-size:0.98rem;", text: qObj.questionVi }),
                    dom("div", { className: "tone-grid" },
                      qObj.options.map(function (opt, oIdx) {
                        const picked = state.quizAnswers[qObj.id] === oIdx;
                        return dom("button", {
                          type: "button",
                          className: "tone-card-btn",
                          "aria-pressed": String(picked),
                          onClick: function () {
                            state.quizAnswers[qObj.id] = oIdx;
                            render();
                          }
                        }, [
                          dom("span", { className: "tone-card-desc", style: "color:var(--color-cream);", text: opt.labelVi })
                        ]);
                      })
                    )
                  ]);
                }),
                dom("div", { className: "btn-row" }, [
                  dom("button", {
                    type: "button",
                    id: "btn-submit-arch-quiz",
                    className: "btn btn-primary",
                    onClick: function () {
                      const qList = contracts.ARCHETYPE_QUIZ_QUESTIONS;
                      const scores = {};
                      let answered = 0;
                      for (let i = 0; i < qList.length; i += 1) {
                        const q = qList[i];
                        const ansIdx = state.quizAnswers[q.id];
                        if (typeof ansIdx === "number" && q.options[ansIdx]) {
                          answered += 1;
                          q.options[ansIdx].cardNums.forEach(function (num, rank) {
                            scores[num] = (scores[num] || 0) + (3 - Math.min(2, rank));
                          });
                        }
                      }
                      if (answered < qList.length) {
                        announce("Bạn hãy chọn đủ cả 4 câu trắc nghiệm nhanh nhé (" + answered + "/4).", true);
                        return;
                      }
                      const sortedNums = Object.keys(scores).map(Number).sort(function (a, b) {
                        return scores[b] - scores[a];
                      });
                      const top1 = deck.find(function (c) { return c.number === sortedNums[0]; }) || deck[17];
                      const top2 = deck.find(function (c) { return c.number === sortedNums[1]; }) || deck[9];
                      state.archResultPrimary = top1;
                      state.archResultSecondary = top2;
                      state.archResultBadge = "NGUYÊN MẪU NỘI TÂM HIỆN TẠI";
                      storage.recordUnlockedCards([top1, top2]);
                      sound.playCardCue();
                      cosmicFx.triggerBurst();
                      render();
                      announce("Nguyên mẫu nội tâm của bạn lúc này: " + top1.nameVi, true);
                    }
                  }, "🧭 Xem kết quả Nguyên mẫu của bạn")
                ])
              ])
        ]),

        pCard
          ? dom("section", { className: "ritual-panel screen-enter", "aria-label": "Kết quả nguyên mẫu biểu tượng" }, [
              dom("p", { className: "eyebrow", text: "✦ " + state.archResultBadge }),
              dom("h2", { className: "section-heading", text: contracts.toRoman(pCard.number) + " · " + pCard.nameVi + " (" + pCard.nameEn + ")" }),
              dom("p", { className: "hero-support-line", style: "font-size:1.22rem;", text: pCard.symbolicLine }),

              dom("div", { className: "cards-mobile-carousel overflow-x-auto", style: "grid-template-columns:repeat(2,minmax(0,280px));justify-content:center;" }, [
                buildTarotCardVisual({
                  id: pCard.id,
                  number: pCard.number,
                  nameVi: pCard.nameVi,
                  nameEn: pCard.nameEn,
                  symbolicLine: pCard.symbolicLine,
                  imageUrl: pCard.image.remoteUrl,
                  altVi: pCard.image.altVi,
                  fallbackSymbol: pCard.image.fallbackSymbol
                }, true, "Biểu tượng cốt lõi"),
                sCard
                  ? buildTarotCardVisual({
                      id: sCard.id,
                      number: sCard.number,
                      nameVi: sCard.nameVi,
                      nameEn: sCard.nameEn,
                      symbolicLine: sCard.symbolicLine,
                      imageUrl: sCard.image.remoteUrl,
                      altVi: sCard.image.altVi,
                      fallbackSymbol: sCard.image.fallbackSymbol
                    }, true, "Biểu tượng đồng hành bổ trợ")
                  : null
              ]),

              dom("div", { className: "card-journal-entry", style: "margin-top:16px;" }, [
                dom("p", { className: "eyebrow", text: "Điểm sáng tự nhiên của bạn" }),
                dom("p", { className: "journal-p", text: pCard.contexts.selfWorth ? pCard.contexts.selfWorth.reflection[0] : pCard.contexts.general.reflection[0] }),
                pCard.affirmations && pCard.affirmations[0]
                  ? dom("p", { style: "font-weight:700;color:var(--color-gold);margin:0;", text: "Câu nhắc dành riêng cho bạn: “" + pCard.affirmations[0] + "”" })
                  : null
              ]),

              dom("div", { className: "btn-row" }, [
                dom("button", {
                  type: "button",
                  id: "btn-share-archetype-card",
                  className: "btn btn-primary",
                  onClick: function () {
                    state.shareModeType = "archetype";
                    refreshShareCardPreview();
                    state.modal = "shareCard";
                    render();
                  }
                }, "🎨 Xuất Thẻ Ảnh Đăng Threads / Story (.png)"),

                dom("button", {
                  type: "button",
                  className: "btn btn-secondary",
                  onClick: function () {
                    state.screen = "checkin";
                    render();
                    window.scrollTo(0, 0);
                  }
                }, "🃏 Mở tiếp trải bài 3 lá")
              ])
            ])
          : null
      ]);
    }

    // =========================================================
    // V4.0 VIP PRO SCREEN: COZY FOCUS & MINDFUL PAUSE TIMER (ĐỒNG HỒ CÁT TĨNH TÂM)
    // =========================================================
    function formatMmSs(totalSec) {
      const safe = Math.max(0, Math.floor(Number(totalSec) || 0));
      const mm = Math.floor(safe / 60);
      const ss = safe % 60;
      return (mm < 10 ? "0" + mm : String(mm)) + ":" + (ss < 10 ? "0" + ss : String(ss));
    }

    function renderFocusSanctuaryScreen() {
      const preset = contracts.FOCUS_TIMER_PRESETS.find(function (p) {
        return p.id === state.focusPresetId;
      }) || contracts.FOCUS_TIMER_PRESETS[0];

      const radius = 94;
      const circumference = Math.round(2 * Math.PI * radius * 10) / 10;
      const ratio = state.focusTotalSec > 0 ? state.focusRemainingSec / state.focusTotalSec : 0;
      const dashOffset = Math.round(circumference * (1 - ratio) * 10) / 10;

      const svgNs = "http://www.w3.org/2000/svg";
      const ringSvg = document.createElementNS(svgNs, "svg");
      ringSvg.setAttribute("viewBox", "0 0 220 220");
      ringSvg.setAttribute("class", "focus-ring-svg");
      ringSvg.setAttribute("aria-hidden", "true");

      const bgCircle = document.createElementNS(svgNs, "circle");
      bgCircle.setAttribute("cx", "110");
      bgCircle.setAttribute("cy", "110");
      bgCircle.setAttribute("r", String(radius));
      bgCircle.setAttribute("fill", "none");
      bgCircle.setAttribute("stroke", "rgba(201,192,232,0.16)");
      bgCircle.setAttribute("stroke-width", "8");
      ringSvg.appendChild(bgCircle);

      const fgCircle = document.createElementNS(svgNs, "circle");
      fgCircle.setAttribute("cx", "110");
      fgCircle.setAttribute("cy", "110");
      fgCircle.setAttribute("r", String(radius));
      fgCircle.setAttribute("fill", "none");
      fgCircle.setAttribute("stroke", "var(--color-gold)");
      fgCircle.setAttribute("stroke-width", "8");
      fgCircle.setAttribute("stroke-linecap", "round");
      fgCircle.setAttribute("stroke-dasharray", String(circumference));
      fgCircle.setAttribute("stroke-dashoffset", String(dashOffset));
      ringSvg.appendChild(fgCircle);

      return dom("section", {
        className: "ritual-panel screen-enter",
        "aria-labelledby": "focus-heading",
        onClick: function (ev) {
          cosmicFx.spawnWaterRipple(ev.clientX, ev.clientY);
        }
      }, [
        dom("p", { className: "eyebrow", text: "⏳ Không gian tập trung & hạ nhiệt tâm trí" }),
        dom("h1", { id: "focus-heading", className: "section-heading", text: "Đồng Hồ Cát Tĩnh Tâm & Âm Cảnh Nền" }),
        dom("p", { className: "muted-note", style: "margin-bottom:14px;", text: preset.noteVi }),

        dom("div", { className: "chip-group", style: "justify-content:center;" },
          contracts.FOCUS_TIMER_PRESETS.map(function (pr) {
            const active = state.focusPresetId === pr.id;
            return dom("button", {
              type: "button",
              id: "btn-focus-preset-" + pr.id,
              className: "chip-btn",
              "aria-pressed": String(active),
              onClick: function () {
                stopFocusTimer();
                state.focusPresetId = pr.id;
                state.focusTotalSec = pr.minutes * 60;
                state.focusRemainingSec = pr.minutes * 60;
                render();
              }
            }, pr.icon + " " + pr.labelVi);
          })
        ),

        dom("div", { className: "focus-timer-stage" }, [
          dom("div", { className: "focus-ring-box" }, [
            ringSvg,
            dom("div", {}, [
              dom("div", { id: "focus-timer-readout", className: "focus-digits", text: formatMmSs(state.focusRemainingSec) }),
              dom("div", { className: "muted-note", style: "font-size:0.8rem;margin-top:6px;", text: state.focusRunning ? "Đang giữ nhịp tĩnh tâm..." : "Sẵn sàng bắt đầu" })
            ])
          ]),

          dom("div", { className: "btn-row", style: "justify-content:center;" }, [
            dom("button", {
              type: "button",
              id: "btn-focus-toggle",
              className: "btn btn-primary",
              onClick: function () {
                if (state.focusRunning) {
                  stopFocusTimer();
                  render();
                  return;
                }
                if (state.focusRemainingSec <= 0) {
                  state.focusRemainingSec = state.focusTotalSec;
                }
                sound.setMode(preset.soundMode);
                if (!sound.isEnabled()) sound.setEnabled(true);
                state.focusRunning = true;
                focusIntervalId = setInterval(function () {
                  if (state.focusRemainingSec > 1) {
                    state.focusRemainingSec -= 1;
                    const readoutEl = document.getElementById("focus-timer-readout");
                    if (readoutEl) readoutEl.textContent = formatMmSs(state.focusRemainingSec);
                  } else {
                    stopFocusTimer();
                    state.focusRemainingSec = 0;
                    state.focusCompletedCount += 1;
                    storage.recordLocalEvent("focus_completed");
                    sound.playMessageCue();
                    cosmicFx.triggerBurst();
                    render();
                    announce("✨ Bạn đã hoàn thành trọn vẹn phiên tĩnh tâm! Hãy vươn vai và uống một ngụm nước nhé.", true);
                  }
                }, 1000);
                render();
              }
            }, state.focusRunning ? "⏸ Tạm dừng đồng hồ" : "▶ Bắt đầu kèm Âm cảnh"),

            dom("button", {
              type: "button",
              id: "btn-focus-reset",
              className: "btn btn-secondary",
              onClick: function () {
                stopFocusTimer();
                state.focusRemainingSec = state.focusTotalSec;
                render();
              }
            }, "↺ Đặt lại"),

            dom("button", {
              type: "button",
              className: "btn btn-ghost",
              onClick: function () {
                state.modal = "soundMixer";
                render();
              }
            }, "🎧 Đổi âm cảnh")
          ]),

          state.focusCompletedCount > 0
            ? dom("p", { style: "color:var(--color-gold);font-weight:600;margin-top:14px;", text: "🌟 Hôm nay bạn đã hoàn thành " + state.focusCompletedCount + " phiên tĩnh tâm trọn vẹn!" })
            : null
        ])
      ]);
    }

    // =========================================================
    // VIP PRO SCREEN: 1-CARD DAILY COMFORT PULL
    // =========================================================
    function renderDailyCardScreen() {
      if (!state.dailyCard) {
        state.dailyCard = deck[randomEngine.secureRandomIndex(deck.length)];
      }
      const card = state.dailyCard;
      const roman = contracts.toRoman(card.number);
      const ctx = (card.contexts && card.contexts[state.dailyTopic]) || card.contexts.general;
      const aff = card.affirmations && card.affirmations[0] ? card.affirmations[0] : "";

      return dom("section", { className: "ritual-panel", "aria-labelledby": "daily-card-heading" }, [
        dom("p", { className: "eyebrow", text: "Nghi thức 30 giây · Một lá cho hôm nay" }),
        dom("h2", { id: "daily-card-heading", className: "section-heading", text: roman + " · " + card.nameVi + " (" + card.nameEn + ")" }),
        dom("p", { className: "muted-note", text: card.symbolicLine }),

        dom("div", { className: "single-card-showcase" }, [
          buildTarotCardVisual(
            {
              id: card.id,
              number: card.number,
              nameVi: card.nameVi,
              nameEn: card.nameEn,
              symbolicLine: card.symbolicLine,
              imageUrl: card.image.remoteUrl,
              altVi: card.image.altVi,
              fallbackSymbol: card.image.fallbackSymbol
            },
            true,
            "Điểm tựa biểu tượng hôm nay"
          ),

          dom("div", {}, [
            dom("p", { className: "field-label", text: "Chọn khía cạnh bạn muốn soi chiếu với lá bài này:" }),
            dom("div", { className: "chip-group" },
              contracts.TOPIC_IDS.map(function (tid) {
                const active = state.dailyTopic === tid;
                return dom("button", {
                  type: "button",
                  className: "chip-btn",
                  "aria-pressed": String(active),
                  onClick: function () {
                    state.dailyTopic = tid;
                    render();
                  }
                }, contracts.TOPIC_LABELS_VI[tid]);
              })
            ),

            dom("div", { className: "card-journal-entry", style: "margin-top:8px;" }, [
              dom("p", { className: "eyebrow", text: "Góc nhìn vỗ về hôm nay" }),
              dom("p", { className: "journal-p", text: ctx.reflection[0] }),
              dom("p", { style: "font-weight:600;color:var(--color-gold);margin:0 0 8px;", text: "Câu hỏi tự vấn nhẹ: " + ctx.questions[0] }),
              dom("p", { className: "muted-note", text: "Một bước nhỏ vừa sức: " + ctx.actions[0] })
            ]),

            dom("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:14px 0;" }, [
              dom("div", { className: "action-item-card" }, [
                dom("p", { className: "eyebrow", text: "Điểm sáng nâng đỡ" }),
                dom("ul", { className: "safety-list", style: "margin:0;" },
                  card.core.light.map(function (item) {
                    return dom("li", { style: "font-size:0.94rem;margin-bottom:6px;" }, item);
                  })
                )
              ]),
              dom("div", { className: "action-item-card" }, [
                dom("p", { className: "eyebrow", text: "Góc khuất nên lưu tâm nhẹ" }),
                dom("ul", { className: "safety-list", style: "margin:0;" },
                  card.core.shadow.map(function (item) {
                    return dom("li", { style: "font-size:0.94rem;margin-bottom:6px;" }, item);
                  })
                )
              ])
            ]),

            aff
              ? dom("div", { className: "affirmation-banner" }, [
                  dom("p", { className: "affirmation-text", style: "margin-bottom:0;font-size:1.25rem;", text: "“" + aff + "”" })
                ])
              : null,

            dom("div", { className: "btn-row" }, [
              dom("button", {
                type: "button",
                id: "btn-redraw-daily",
                className: "btn btn-primary",
                onClick: function () {
                  drawDailyOneCard();
                }
              }, "✨ Rút một lá khác"),
              dom("button", {
                type: "button",
                className: "btn btn-secondary",
                onClick: function () {
                  state.screen = "checkin";
                  render();
                  window.scrollTo(0, 0);
                }
              }, "Đi sâu vào trải bài 3 lá"),
              dom("button", {
                type: "button",
                className: "btn btn-ghost",
                onClick: function () {
                  state.screen = "intro";
                  render();
                }
              }, "Về trang đầu")
            ])
          ])
        ])
      ]);
    }

    // =========================================================
    // VIP PRO SCREEN: 22 MAJOR ARCANA COMPENDIUM GALLERY
    // =========================================================
    function renderCompendiumScreen() {
      const q = normalizer.normalizeVietnameseInput(state.compendiumSearch).asciiFolded;
      const filtered = deck.filter(function (c) {
        const themeMatch =
          state.compendiumThemeFilter === "all" ||
          (Array.isArray(c.semanticThemes) && c.semanticThemes.indexOf(state.compendiumThemeFilter) >= 0);
        if (!themeMatch) return false;
        if (!q) return true;
        const hay = normalizer.normalizeVietnameseInput(c.nameVi + " " + c.nameEn + " " + c.symbolicLine).asciiFolded;
        return hay.indexOf(q) >= 0;
      });

      return dom("section", { className: "ritual-panel", "aria-labelledby": "compendium-heading" }, [
        dom("p", { className: "eyebrow", text: "Thư viện biểu tượng nguyên bản" }),
        dom("h2", { id: "compendium-heading", className: "section-heading", text: "Cẩm nang 22 lá Tarot Ẩn Chính (Major Arcana)" }),
        dom("p", {
          className: "muted-note",
          style: "margin-bottom:14px;",
          text: "Chạm vào bất kỳ lá bài nào để ngắm trọn vẹn bức tranh năm 1909 và đọc ý nghĩa phản tư trên cả 8 lĩnh vực cuộc sống."
        }),

        dom("div", { className: "field-block", style: "margin-bottom:14px;" }, [
          dom("label", { htmlFor: "compendium-search-input", className: "field-sub", text: "Tìm nhanh theo tên tiếng Việt, tiếng Anh hoặc từ khóa:" }),
          dom("input", {
            id: "compendium-search-input",
            type: "text",
            className: "calm-input",
            maxlength: "80",
            placeholder: "Ví dụ: Ánh Sao, The Star, Hermit, Kẻ Khởi Hành...",
            value: state.compendiumSearch,
            onInput: function (ev) {
              state.compendiumSearch = ev.target.value;
              render();
              const inp = document.getElementById("compendium-search-input");
              if (inp) {
                inp.focus();
                inp.setSelectionRange(inp.value.length, inp.value.length);
              }
            }
          })
        ]),

        dom("div", { className: "chip-group", role: "group", "aria-label": "Lọc theo chủ đề biểu tượng" },
          [["all", "Tất cả (22)"]].concat(
            contracts.SEMANTIC_THEMES.map(function (th) {
              return [th, contracts.SEMANTIC_THEME_SHORT_VI[th] || th];
            })
          ).map(function (pair) {
            const active = state.compendiumThemeFilter === pair[0];
            return dom("button", {
              type: "button",
              className: "chip-btn",
              "aria-pressed": String(active),
              onClick: function () {
                state.compendiumThemeFilter = pair[0];
                render();
              }
            }, pair[1]);
          })
        ),

        filtered.length === 0
          ? dom("p", { className: "muted-note", style: "padding:20px 0;", text: "Không tìm thấy lá bài khớp với từ khóa hiện tại." })
          : dom("div", { className: "compendium-grid" },
              filtered.map(function (card) {
                const roman = contracts.toRoman(card.number);
                return dom("button", {
                  type: "button",
                  className: "compendium-card-btn",
                  onClick: function () {
                    openCardZoomModal(card.id, "general");
                  }
                }, [
                  buildUncroppedArtworkBox(card, "compendium-thumb-box"),
                  dom("div", {}, [
                    dom("div", { style: "font-family:var(--font-serif);font-weight:700;font-size:1.05rem;", text: roman + " · " + card.nameVi }),
                    dom("div", { className: "card-en-sub", text: card.nameEn })
                  ])
                ]);
              })
            ),

        dom("div", { className: "btn-row" }, [
          dom("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: function () {
              state.screen = "intro";
              render();
            }
          }, "Về trang đầu")
        ])
      ]);
    }

    // =========================================================
    // VIP PRO SCREEN: WORRY RELEASE RITUAL (THẢ NHẸ NỖI LO)
    // =========================================================
    function renderWorryReleaseScreen() {
      return dom("section", {
        className: "ritual-panel screen-enter",
        "aria-labelledby": "worry-heading",
        onClick: function (ev) {
          cosmicFx.spawnWaterRipple(ev.clientX, ev.clientY);
        }
      }, [
        dom("p", { className: "eyebrow", text: "Nghi thức giải tỏa nhẹ nhàng · Không lưu trữ" }),
        dom("h2", { id: "worry-heading", className: "section-heading", text: "🍃 Thả Nhẹ Nỗi Lo Vào Bầu Trời Đêm" }),
        dom("p", {
          className: "body-lead",
          text: "Có những suy nghĩ quẩn quanh hoặc chuyện đã qua nằm ngoài tầm kiểm soát nhưng cứ đè nặng lên vai bạn. Hãy viết nó ra mảnh giấy nháp bên dưới rồi thả đi — nội dung này sẽ tan biến hoàn toàn khỏi bộ nhớ và không bao giờ được lưu lại."
        }),

        dom("div", {
          id: "worry-paper-box",
          className: "worry-paper-card" + (state.worryReleasing ? " releasing" : "")
        }, [
          dom("label", { htmlFor: "worry-release-textarea", className: "field-label", text: "Điều gì bạn muốn cho phép mình đặt xuống tối nay?" }),
          dom("textarea", {
            id: "worry-release-textarea",
            className: "calm-textarea",
            rows: "4",
            maxlength: "1000",
            placeholder: "Ví dụ: Mình cứ tự trách về một câu nói vụng về tuần trước, dù chuyện đã qua rồi...",
            disabled: state.worryReleasing,
            onInput: function (ev) {
              state.worryInput = ev.target.value;
            }
          }, state.worryInput),
          dom("div", { className: "btn-row" }, [
            dom("button", {
              type: "button",
              id: "btn-release-worry-now",
              className: "btn btn-primary",
              disabled: state.worryReleasing,
              onClick: function () {
                if (!state.worryInput.trim()) {
                  announce("Bạn hãy viết vài chữ về điều muốn buông nhẹ trước nhé.", true);
                  return;
                }
                // Protect with Safety Engine first!
                const safetyCheck = safetyEngine.evaluateSafety(state.worryInput, "");
                if (safetyCheck.triggered) {
                  state.worryInput = "";
                  state.safetyResult = safetyEngine.createSafetyResponse();
                  state.screen = "safety";
                  render();
                  return;
                }

                const comfort =
                  contracts.WORRY_RELEASE_COMFORTS[
                    randomEngine.secureRandomIndex(contracts.WORRY_RELEASE_COMFORTS.length)
                  ];

                if (prefersReducedMotion()) {
                  state.worryInput = "";
                  state.worryComfortMsg = comfort;
                  state.worryReleasedCount += 1;
                  storage.recordLocalEvent("worry_released");
                  sound.playMessageCue();
                  render();
                  announce("Đã buông nhẹ nỗi lo. " + comfort, false);
                  return;
                }

                const paperBoxEl = document.getElementById("worry-paper-box");
                const rectObj = paperBoxEl ? paperBoxEl.getBoundingClientRect() : null;
                state.worryReleasing = true;
                sound.playMessageCue();
                cosmicFx.triggerFireflySwarm(rectObj);
                render();
                addTimer(function () {
                  state.worryReleasing = false;
                  state.worryInput = "";
                  state.worryComfortMsg = comfort;
                  state.worryReleasedCount += 1;
                  storage.recordLocalEvent("worry_released");
                  render();
                  announce("Đã thả nhẹ nỗi lo vào đêm sao.", false);
                }, 850);
              }
            }, state.worryReleasing ? "✨ Đang hóa thành bụi sao..." : "✨ Thả nhẹ lên bầu trời"),

            dom("button", {
              type: "button",
              className: "btn btn-ghost",
              onClick: function () {
                state.worryInput = "";
                state.screen = "intro";
                render();
              }
            }, "Về trang đầu")
          ])
        ]),

        state.worryComfortMsg
          ? dom("div", { className: "affirmation-banner", style: "margin-top:20px;" }, [
              dom("p", { className: "eyebrow", text: "Lời vỗ về gửi lại bạn (" + state.worryReleasedCount + " đám mây đã buông nhẹ)" }),
              dom("p", { className: "affirmation-text", style: "margin-bottom:8px;", text: "“" + state.worryComfortMsg + "”" }),
              dom("p", { className: "muted-note", text: "Hít vào thật êm 4 nhịp... và thở ra thật chậm." })
            ])
          : null
      ]);
    }

    // =========================================================
    // VIP PRO SCREEN: GRATITUDE STAR JAR (HŨ SAO BIẾT ƠN)
    // =========================================================
    function renderStarJarScreen() {
      const persistedStars = storage.getGratitudeStars().map(function (s) {
        return s.text;
      });
      const allStars = persistedStars.length > 0 ? persistedStars : state.sessionStars;

      return dom("section", { className: "ritual-panel", "aria-labelledby": "starjar-heading" }, [
        dom("p", { className: "eyebrow", text: "Góp nhặt ánh sáng đời thường" }),
        dom("h2", { id: "starjar-heading", className: "section-heading", text: "🌟 Hũ Sao Biết Ơn & Ghi Nhận Bản Thân" }),
        dom("p", {
          className: "body-lead",
          text: "Vào những ngày mệt mỏi, tâm trí rất dễ quên mất những điều nhỏ bé tốt lành vẫn đang hiện diện. Hãy thả vào chiếc hũ này một niềm vui nhỏ hoặc một nỗ lực đáng quý của bạn hôm nay."
        }),

        dom("div", { className: "star-jar-visual", "aria-label": "Hũ thủy tinh đang giữ " + allStars.length + " ngôi sao" },
          allStars.slice(0, 24).map(function (_st, idx) {
            const icons = ["★", "✦", "✧", "✿"];
            return dom("span", {
              className: "jar-star-token",
              style: "animation-delay:" + ((idx % 5) * 0.6) + "s;",
              "aria-hidden": "true",
              text: icons[idx % icons.length]
            });
          })
        ),
        dom("p", {
          className: "muted-note",
          style: "text-align:center;margin-bottom:16px;",
          text: "Trong hũ đang lấp lánh " + allStars.length + " ngôi sao ấm áp."
        }),

        state.pickedStarText
          ? dom("div", { className: "affirmation-banner" }, [
              dom("p", { className: "eyebrow", text: "Ngôi sao bạn vừa bắt gặp lại" }),
              dom("p", { className: "affirmation-text", style: "margin-bottom:0;", text: "“" + state.pickedStarText + "”" })
            ])
          : null,

        dom("div", { className: "field-block", style: "margin-top:16px;" }, [
          dom("label", { htmlFor: "star-jar-input", className: "field-label", text: "Thả thêm một ngôi sao nhỏ hôm nay:" }),
          dom("input", {
            id: "star-jar-input",
            type: "text",
            className: "calm-input",
            maxlength: "240",
            placeholder: "Ví dụ: Hôm nay mình đã nấu một bữa cơm ngon và không thức quá khuya...",
            value: state.starInput,
            onInput: function (ev) {
              state.starInput = ev.target.value;
            }
          }),
          dom("div", { className: "btn-row" }, [
            dom("button", {
              type: "button",
              id: "btn-add-star",
              className: "btn btn-primary",
              onClick: function () {
                const clean = state.starInput.trim();
                if (!clean) {
                  announce("Bạn hãy viết một dòng ngắn để thả ngôi sao vào hũ nhé.", true);
                  return;
                }
                const safetyCheck = safetyEngine.evaluateSafety(clean, "");
                if (safetyCheck.triggered) {
                  state.starInput = "";
                  state.safetyResult = safetyEngine.createSafetyResponse();
                  state.screen = "safety";
                  render();
                  return;
                }
                state.sessionStars = [clean].concat(state.sessionStars).slice(0, 25);
                if (storage.isHistoryEnabled()) {
                  storage.saveGratitudeStar(clean);
                }
                state.pickedStarText = clean;
                state.starInput = "";
                sound.playCardCue();
                cosmicFx.triggerBurst();
                render();
                announce("Đã thả thêm một ngôi sao mới vào hũ!", true);
              }
            }, "★ Thả sao vào hũ"),

            dom("button", {
              type: "button",
              id: "btn-shake-star-jar",
              className: "btn btn-secondary",
              onClick: function () {
                if (allStars.length === 0) return;
                state.pickedStarText = allStars[randomEngine.secureRandomIndex(allStars.length)];
                sound.playMessageCue();
                render();
                announce("Ngôi sao nhắc nhớ: " + state.pickedStarText, false);
              }
            }, "✨ Lắc nhẹ đọc 1 ngôi sao"),

            dom("button", {
              type: "button",
              className: "btn btn-ghost",
              onClick: function () {
                state.screen = "intro";
                render();
              }
            }, "Về trang đầu")
          ])
        ])
      ]);
    }

    // =========================================================
    // CORE 3-CARD JOURNEY SCREENS
    // =========================================================

    function renderCheckinScreen() {
      const charCount = normalizer.countUnicodeChars(state.mindInput);
      const isOverRec = charCount > normalizer.RECOMMENDED_LIMIT;

      const counterEl = dom("span", {
        id: "mind-char-counter",
        className: "char-counter" + (isOverRec ? " warn" : ""),
        text: charCount + " / " + normalizer.RECOMMENDED_LIMIT + " ký tự khuyến nghị"
      });

      return dom("form", {
        className: "ritual-panel",
        "aria-labelledby": "checkin-heading",
        onSubmit: function (ev) {
          ev.preventDefault();
          if (state.isBusy) return;
          handleProceedFromCheckin(false);
        }
      }, [
        renderRitualStepper(1),
        dom("p", { className: "eyebrow", text: "Bước 1 · Chọn sơ đồ trải bài & Lắng nghe hiện tại" }),
        dom("h2", { id: "checkin-heading", className: "section-heading", text: "Chọn lăng kính trải bài 3 lá phù hợp với bạn lúc này" }),
        dom("div", { className: "spread-selector-grid", role: "group", "aria-label": "Chọn sơ đồ trải bài" },
          contracts.SPREAD_LAYOUTS.map(function (sp) {
            const active = state.spreadId === sp.id;
            return dom("button", {
              type: "button",
              id: "btn-spread-" + sp.id,
              className: "spread-mode-card",
              "aria-pressed": String(active),
              onClick: function () {
                state.spreadId = sp.id;
                render();
              }
            }, [
              dom("span", { style: "font-weight:700;color:var(--color-gold);font-size:0.98rem;", text: sp.icon + " " + sp.labelVi }),
              dom("span", { className: "muted-note", style: "font-size:0.83rem;", text: sp.descVi })
            ]);
          })
        ),
        dom("p", {
          className: "muted-note",
          style: "margin-bottom:14px;",
          text: "Bạn có thể chọn nhanh một trạng thái cảm nhận lúc này (không bắt buộc, không phải chẩn đoán tâm lý):"
        }),

        dom("div", { className: "chip-group", role: "group", "aria-label": "Trạng thái cảm xúc hiện tại" },
          contracts.CHECKIN_EMOTION_CHIPS.map(function (chip) {
            const active = state.emotionChipId === chip.id;
            return dom("button", {
              type: "button",
              className: "chip-btn",
              "aria-pressed": String(active),
              onClick: function () {
                state.emotionChipId = active ? "" : chip.id;
                render();
              }
            }, chip.labelVi);
          })
        ),

        dom("div", { className: "field-block" }, [
          dom("p", { className: "field-label", text: "Mức năng lượng trong người bạn lúc này đang ở khoảng nào?" }),
          dom("div", { className: "energy-selector-grid", role: "group", "aria-label": "Mức năng lượng hiện tại" },
            contracts.ENERGY_LEVELS.map(function (el) {
              const active = state.energyScore === el.score;
              return dom("button", {
                type: "button",
                className: "energy-card-btn",
                "aria-pressed": String(active),
                onClick: function () {
                  state.energyScore = el.score;
                  state.recEnergyScore = el.score;
                  render();
                }
              }, [
                dom("span", { style: "font-size:1.25rem;", "aria-hidden": "true", text: el.icon }),
                dom("span", { className: "energy-card-title", text: el.score + "/5 · " + el.labelVi }),
                dom("span", { className: "energy-card-sub", text: el.hintVi })
              ]);
            })
          )
        ]),

        dom("div", { className: "field-block v20-question-box" }, [
          dom("label", { htmlFor: "checkin-mind-textarea", className: "field-label v20-q-label", text: "✨ Đặt câu hỏi của bạn cho Vũ Trụ (càng cụ thể, lời giải càng sát!)" }),
          dom("span", {
            className: "field-sub",
            text: "Gõ điều bạn đang phân vân, hoặc chạm nhanh 1 câu hỏi gợi ý bên dưới:"
          }),
          dom("div", { className: "v20-sample-q-row" }, [
            "Tình cảm / mối quan hệ này đang đi về đâu?",
            "Công việc / học tập sắp tới có khởi sắc không?",
            "Mình nên tiếp tục cố gắng hay buông nhẹ lúc này?",
            "Điều quan trọng nhất mình cần chú ý tuần này là gì?"
          ].map(function (sampleQ) {
            return dom("button", {
              type: "button",
              className: "v20-sample-q-chip",
              onClick: function () {
                state.mindInput = sampleQ;
                const ta = document.getElementById("checkin-mind-textarea");
                if (ta) ta.value = sampleQ;
                const cnt = normalizer.countUnicodeChars(sampleQ);
                counterEl.textContent = cnt + " / " + normalizer.RECOMMENDED_LIMIT + " ký tự khuyến nghị";
              }
            }, "+ " + sampleQ);
          })),
          dom("textarea", {
            id: "checkin-mind-textarea",
            className: "calm-textarea v20-q-textarea",
            rows: "3",
            maxlength: String(normalizer.MAX_HARD_CAP),
            placeholder: "Ví dụ: Mình đang phân vân có nên đổi việc trong 3 tháng tới không? Hoặc: Người ấy thực sự nghĩ gì về mình?",
            onInput: function (ev) {
              state.mindInput = ev.target.value;
              const cnt = normalizer.countUnicodeChars(state.mindInput);
              counterEl.textContent = cnt + " / " + normalizer.RECOMMENDED_LIMIT + " ký tự khuyến nghị";
              counterEl.className = "char-counter" + (cnt > normalizer.RECOMMENDED_LIMIT ? " warn" : "");
            }
          }, state.mindInput),
          dom("div", { className: "field-meta-row" }, [
            dom("p", { className: "muted-note", text: "Hoàn toàn riêng tư trên trình duyệt của bạn — không gửi đi đâu cả." }),
            counterEl
          ])
        ]),

        dom("div", { className: "field-block" }, [
          dom("p", { className: "field-label", text: "Sau khoảng lặng này, bạn mong mình có thêm điều gì?" }),
          dom("div", { className: "chip-group", role: "group", "aria-label": "Mong muốn cho bản thân" },
            contracts.INTENTION_CHIPS.map(function (intChip) {
              const active = state.intentionChipId === intChip.id;
              return dom("button", {
                type: "button",
                className: "chip-btn",
                "aria-pressed": String(active),
                onClick: function () {
                  if (active) {
                    state.intentionChipId = "";
                    if (intChip.id === "int_other") state.showCustomIntention = false;
                  } else {
                    state.intentionChipId = intChip.id;
                    state.showCustomIntention = intChip.id === "int_other";
                  }
                  render();
                }
              }, intChip.labelVi);
            })
          ),

          dom("label", { htmlFor: "checkin-wish-textarea", className: "field-label", text: "Bạn đang mong muốn điều gì cho bản thân? (Tùy chọn)" }),
          dom("textarea", {
            id: "checkin-wish-textarea",
            className: "calm-textarea",
            rows: "2",
            maxlength: "1200",
            placeholder: "Mình muốn tìm được một hướng đi phù hợp hơn.",
            onInput: function (ev) {
              state.wishInput = ev.target.value;
            }
          }, state.wishInput)
        ]),

        dom("div", { className: "field-block" }, [
          dom("p", { className: "field-label", text: "Chọn sắc thái lời phản tư bạn muốn đọc hôm nay:" }),
          dom("div", { className: "tone-grid", role: "group", "aria-label": "Giọng văn phản tư" },
            contracts.REFLECTION_TONES.map(function (t) {
              const active = state.tone === t.id;
              return dom("button", {
                type: "button",
                className: "tone-card-btn",
                "aria-pressed": String(active),
                onClick: function () {
                  state.tone = t.id;
                  render();
                }
              }, [
                dom("span", { className: "tone-card-title", text: t.labelVi }),
                dom("span", { className: "tone-card-desc", text: t.descVi })
              ]);
            })
          )
        ]),

        dom("div", { className: "btn-row" }, [
          dom("button", {
            type: "submit",
            id: "btn-checkin-continue",
            className: "btn btn-primary",
            disabled: state.isBusy
          }, "Tiếp tục"),
          dom("button", {
            type: "button",
            id: "btn-checkin-skip-breathing",
            className: "btn btn-secondary",
            disabled: state.isBusy,
            onClick: function () {
              if (state.isBusy) return;
              handleProceedFromCheckin(true);
            }
          }, "Đến thẳng phần chọn bài"),
          dom("button", {
            type: "button",
            className: "btn btn-ghost",
            onClick: function () {
              state.screen = "intro";
              render();
            }
          }, "Quay lại")
        ])
      ]);
    }

    function handleProceedFromCheckin(skipBreathingFlag) {
      const safetyCheck = safetyEngine.evaluateSafety(state.mindInput, state.wishInput);
      if (safetyCheck.triggered) {
        state.safetyResult = safetyEngine.createSafetyResponse();
        state.readingResult = null;
        state.drawnCards = [];
        state.screen = "safety";
        render();
        window.scrollTo(0, 0);
        announce("Bạn không cần đối diện với điều này một mình. Đã hiển thị thông tin hỗ trợ khẩn cấp.", false);
        return;
      }

      state.shuffledDeck = randomEngine.shuffleArray(deck);
      state.manualSelectedIds = [];
      state.screen = skipBreathingFlag ? "selection" : "breathing";
      render();
      window.scrollTo(0, 0);
    }

    function renderBreathingScreen() {
      const reduced = prefersReducedMotion();
      const countdownEl = dom("span", { className: "v20-breath-countdown", text: "22s" });
      const orbEl = dom("div", { className: "breathing-orb", "aria-hidden": "true" }, [countdownEl]);
      const cueEl = dom("p", {
        className: "breathing-cue-text",
        "aria-live": "polite",
        text: "Bấm Bắt đầu để đếm ngược 22 giây hít thở sâu (hoặc bấm Bỏ qua để rút bài ngay)."
      });
      const startBtn = dom("button", {
        type: "button",
        id: "btn-start-breath",
        className: "btn btn-primary",
        onClick: function () {
          startBtn.disabled = true;
          clearAllTimers();
          if (reduced) {
            countdownEl.textContent = "3s";
            cueEl.textContent = "Hít vào nhẹ nhàng... Dừng một chút nếu thấy thoải mái... Thở ra chậm hơn.";
            addTimer(function () {
              state.screen = "selection";
              render();
            }, 3000);
            return;
          }
          let secLeft = 22;
          countdownEl.textContent = secLeft + "s";
          cueEl.textContent = "Hít vào thật sâu... (" + secLeft + "s)";
          orbEl.className = "breathing-orb inhale";

          activeBreathInterval = setInterval(function () {
            secLeft -= 1;
            if (secLeft <= 0) {
              clearInterval(activeBreathInterval);
              activeBreathInterval = null;
              countdownEl.textContent = "0s";
              cueEl.textContent = "Sẵn sàng rút bài...";
              return;
            }
            countdownEl.textContent = secLeft + "s";
            if (secLeft >= 18) {
              cueEl.textContent = "Hít vào thật sâu... (" + secLeft + "s)";
              orbEl.className = "breathing-orb inhale";
            } else if (secLeft >= 15) {
              cueEl.textContent = "Giữ hơi nhẹ nhàng... (" + secLeft + "s)";
              orbEl.className = "breathing-orb hold";
            } else if (secLeft >= 10) {
              cueEl.textContent = "Thở ra thật chậm... (" + secLeft + "s)";
              orbEl.className = "breathing-orb exhale";
            } else if (secLeft >= 5) {
              cueEl.textContent = "Thêm một nhịp hít vào thật êm... (" + secLeft + "s)";
              orbEl.className = "breathing-orb inhale";
            } else {
              cueEl.textContent = "Thở ra nhẹ nhõm & mở lòng đón thông điệp... (" + secLeft + "s)";
              orbEl.className = "breathing-orb exhale";
            }
          }, 1000);

          addTimer(function () {
            clearAllTimers();
            state.screen = "selection";
            render();
          }, 22300);
        }
      }, "⏱️ Bắt đầu đếm ngược 22 giây");

      return dom("section", { className: "ritual-panel breathing-stage", "aria-labelledby": "breathing-heading" }, [
        dom("div", { style: "width:100%;" }, [renderRitualStepper(2)]),
        dom("p", { className: "eyebrow", text: "Bước 2 · Nhịp dừng tự chọn" }),
        dom("h2", { id: "breathing-heading", className: "section-heading", text: "Một nhịp thở trước khi mở biểu tượng" }),
        dom("p", {
          className: "muted-note",
          style: "max-width:540px;",
          text: "Hoạt động tùy chọn này chỉ là một khoảnh khắc lắng lại thông thường, không phải bài tập điều trị y khoa. Bạn có thể bỏ qua bất cứ lúc nào."
        }),
        reduced
          ? dom("div", { className: "disclaimer-banner", style: "max-width:480px;" }, "Chế độ giảm chuyển động đang bật: Hít vào nhẹ nhàng — dừng một chút nếu thấy thoải mái — thở ra chậm hơn.")
          : dom("div", { className: "breathing-orb-wrap" }, [orbEl]),
        cueEl,
        dom("div", { className: "btn-row", style: "justify-content:center;" }, [
          startBtn,
          dom("button", {
            type: "button",
            id: "btn-skip-breathing",
            className: "btn btn-primary",
            onClick: function () {
              clearAllTimers();
              state.screen = "selection";
              render();
            }
          }, "Bỏ qua")
        ])
      ]);
    }

    function renderSelectionScreen() {
      if (!state.shuffledDeck || state.shuffledDeck.length !== 22) {
        state.shuffledDeck = randomEngine.shuffleArray(deck);
      }
      const isFan = state.selectionMode === "fan";
      const isManual = state.selectionMode === "manual";
      const isRandom = state.selectionMode === "random";
      const selectedCount = state.manualSelectedIds.length;
      const backSym = currentCardBackSymbol();

      const chosenChip = contracts.CHECKIN_EMOTION_CHIPS.find(function (c) { return c.id === state.emotionChipId; });
      const chosenSpread = contracts.SPREAD_LAYOUTS.find(function (s) { return s.id === state.spreadId; });
      const recapQuestion = (state.mindInput || "").trim() || "Thông điệp tổng quan dành cho bạn lúc này";

      return dom("section", { className: "ritual-panel", "aria-labelledby": "selection-heading" }, [
        renderRitualStepper(3),
        dom("div", { className: "v20-recap-banner" }, [
          dom("div", { className: "v20-recap-line", text: "🎯 Câu hỏi của bạn: “" + recapQuestion + "”" }),
          dom("div", {
            className: "v20-recap-meta",
            text:
              "Sơ đồ: " + (chosenSpread ? chosenSpread.labelVi : "3 lá") +
              (chosenChip ? " · Cảm xúc: " + chosenChip.labelVi : "") +
              " · Năng lượng: " + state.energyScore + "/5"
          })
        ]),
        dom("h2", { id: "selection-heading", className: "section-heading", text: "Chạm trực tiếp vào 3 lá bài sáng bên dưới để rút (" + selectedCount + "/3)" }),
        dom("p", {
          className: "muted-note",
          text: "Nghĩ về câu hỏi của bạn rồi chạm lần lượt 3 lá bài bất kỳ — hoặc bấm nút Rút Ngẫu Nhiên nếu muốn vũ trụ chọn giúp."
        }),

        dom("div", { className: "deck-mode-tabs", role: "group", "aria-label": "Chế độ chọn bài" }, [
          dom("button", {
            type: "button",
            id: "mode-fan-btn",
            className: "chip-btn",
            "aria-pressed": String(isFan),
            disabled: state.isBusy,
            onClick: function () {
              state.selectionMode = "fan";
              render();
            }
          }, "🌙 Bàn xòe quạt 3D"),

          dom("button", {
            type: "button",
            id: "mode-random-btn",
            className: "chip-btn",
            "aria-pressed": String(isRandom),
            disabled: state.isBusy,
            onClick: function () {
              state.selectionMode = "random";
              render();
            }
          }, "Để hệ thống chọn ngẫu nhiên"),

          dom("button", {
            type: "button",
            id: "mode-manual-btn",
            className: "chip-btn",
            "aria-pressed": String(isManual),
            disabled: state.isBusy,
            onClick: function () {
              state.selectionMode = "manual";
              render();
            }
          }, "Tự chọn ba lá (Dạng lưới)"),

          dom("button", {
            type: "button",
            id: "btn-reshuffle-deck",
            className: "chip-btn",
            disabled: state.isBusy,
            onClick: function () {
              state.shuffledDeck = randomEngine.shuffleArray(deck);
              state.manualSelectedIds = [];
              state.fanShuffling = true;
              sound.playShuffleRiffle();
              cosmicFx.triggerBurst();
              render();
              addTimer(function () {
                state.fanShuffling = false;
                render();
              }, 900);
              announce("Đã xáo vòng xoáy ngân hà 22 lá bài.", true);
            }
          }, "🔀 Xáo lại bài"),

          dom("button", {
            type: "button",
            id: "btn-haptic-toggle",
            className: "chip-btn",
            "aria-pressed": String(haptics.isEnabled()),
            onClick: function () {
              haptics.setEnabled(!haptics.isEnabled());
              render();
            }
          }, haptics.isEnabled() ? "Rung nhẹ: Bật" : "Rung nhẹ: Tắt")
        ]),

        isFan
          ? dom("div", {}, [
              dom("div", { className: "fan-slot-tray", "aria-label": "Ba vị trí lá bài đang chọn" },
                getActiveSpreadMeta().positions.map(function (posLabel, pIdx) {
                  const filled = pIdx < selectedCount;
                  return dom("div", { className: "fan-slot-pill" + (filled ? " filled" : "") }, [
                    dom("div", { text: (filled ? "✦ Đã chọn lá " + (pIdx + 1) : "Vị trí " + (pIdx + 1)) }),
                    dom("div", { style: "font-size:0.74rem;opacity:0.86;", text: posLabel })
                  ]);
                })
              ),
              dom("div", { className: "tarot-fan-stage" }, [
                dom("div", { className: "tarot-fan-arc" + (state.fanShuffling ? " vortex-shuffling" : ""), role: "group", "aria-label": "Quạt 22 lá bài úp" },
                  state.shuffledDeck.map(function (card, idx) {
                    const selIdx = state.manualSelectedIds.indexOf(card.id);
                    const isSelected = selIdx >= 0;
                    const disableNewPick = !isSelected && selectedCount >= 3;
                    const offset = idx - 10.5;
                    const deg = Math.round(offset * 2.9 * 10) / 10;
                    const liftY = Math.round(Math.pow(Math.abs(offset), 1.55) * 0.95);

                    return dom("button", {
                      type: "button",
                      className: "fan-card-btn",
                      style: "--fan-deg:" + deg + "deg;--fan-y:" + liftY + "px;z-index:" + (idx + 1) + ";",
                      "aria-pressed": String(isSelected),
                      "aria-label": isSelected
                        ? "Lá quạt số " + (idx + 1) + " - Đã chọn ở vị trí " + (selIdx + 1)
                        : "Lá quạt số " + (idx + 1),
                      disabled: state.isBusy || disableNewPick,
                      onClick: function () {
                        if (state.isBusy) return;
                        if (isSelected) {
                          state.manualSelectedIds = state.manualSelectedIds.filter(function (id) {
                            return id !== card.id;
                          });
                        } else if (state.manualSelectedIds.length < 3) {
                          state.manualSelectedIds = state.manualSelectedIds.concat([card.id]);
                          sound.playCardCue();
                          haptics.pulseCardSelect();
                        }
                        render();
                      }
                    }, [
                      isSelected ? dom("span", { className: "deck-back-order", text: String(selIdx + 1) }) : null,
                      dom("div", { className: "fan-card-inner-ring" }, [
                        dom("span", { style: "font-size:0.65rem;opacity:0.7;", text: "✦" }),
                        dom("span", { style: "font-size:1.25rem;", text: backSym }),
                        dom("span", { style: "font-size:0.62rem;opacity:0.7;", text: String(idx + 1) })
                      ])
                    ]);
                  })
                )
              ]),
              dom("div", { className: "btn-row" }, [
                dom("button", {
                  type: "button",
                  id: "btn-confirm-fan-three",
                  className: "btn btn-primary",
                  disabled: state.isBusy || selectedCount !== 3,
                  onClick: function () {
                    if (state.isBusy || state.manualSelectedIds.length !== 3) return;
                    const chosenCards = state.manualSelectedIds.map(function (cid) {
                      return deck.find(function (c) { return c.id === cid; });
                    }).filter(Boolean);
                    if (chosenCards.length === 3) {
                      finalizeReadingFromCards(chosenCards);
                    }
                  }
                }, "Mở ba lá trên bàn quạt (" + selectedCount + "/3)"),
                dom("button", {
                  type: "button",
                  className: "btn btn-secondary",
                  disabled: state.isBusy,
                  onClick: function () {
                    const drawn = randomEngine.drawUniqueCards(deck, 3);
                    finalizeReadingFromCards(drawn);
                  }
                }, "✨ Rút ngẫu nhiên ngay"),
                selectedCount > 0
                  ? dom("button", {
                      type: "button",
                      className: "btn btn-ghost",
                      onClick: function () {
                        state.manualSelectedIds = [];
                        render();
                      }
                    }, "Chọn lại")
                  : null
              ])
            ])
          : isRandom
          ? dom("div", { style: "padding:18px 0;" }, [
              dom("p", {
                className: "body-lead",
                text: "Hệ thống sẽ sử dụng bộ sinh số ngẫu nhiên an toàn trên trình duyệt để chọn ra ba lá bài Ẩn Chính khác nhau cho ba vị trí: Điều đang ảnh hưởng đến bạn, Góc nhìn bạn có thể cân nhắc, và Một bước nhẹ nhàng tiếp theo."
              }),
              dom("div", { className: "btn-row" }, [
                dom("button", {
                  type: "button",
                  id: "btn-draw-random-three",
                  className: "btn btn-primary",
                  disabled: state.isBusy,
                  onClick: function () {
                    if (state.isBusy) return;
                    const drawn = randomEngine.drawUniqueCards(deck, 3);
                    finalizeReadingFromCards(drawn);
                  }
                }, "Rút ba lá bài phản tư"),
                dom("button", {
                  type: "button",
                  className: "btn btn-ghost",
                  disabled: state.isBusy,
                  onClick: function () {
                    state.screen = "checkin";
                    render();
                  }
                }, "Quay lại chỉnh nội dung")
              ])
            ])
          : dom("div", {}, [
              dom("p", {
                id: "manual-progress-label",
                style: "font-weight:600;color:var(--color-gold);margin:8px 0;",
                text: "Tiến độ chọn lá bài: " + selectedCount + "/3 (Chạm lại vào lá đã chọn nếu bạn muốn bỏ chọn)"
              }),
              dom("div", { className: "manual-deck-grid", role: "group", "aria-label": "22 lá bài úp mặt" },
                state.shuffledDeck.map(function (card, idx) {
                  const selIdx = state.manualSelectedIds.indexOf(card.id);
                  const isSelected = selIdx >= 0;
                  const disableNewPick = !isSelected && selectedCount >= 3;

                  return dom("button", {
                    type: "button",
                    className: "deck-back-btn",
                    "aria-pressed": String(isSelected),
                    "aria-label": isSelected
                      ? "Lá úp số " + (idx + 1) + " - Đã chọn ở vị trí " + (selIdx + 1) + ". Bấm để bỏ chọn"
                      : "Lá úp số " + (idx + 1),
                    disabled: state.isBusy || disableNewPick,
                    onClick: function () {
                      if (state.isBusy) return;
                      if (isSelected) {
                        state.manualSelectedIds = state.manualSelectedIds.filter(function (id) {
                          return id !== card.id;
                        });
                      } else if (state.manualSelectedIds.length < 3) {
                        state.manualSelectedIds = state.manualSelectedIds.concat([card.id]);
                        haptics.pulseCardSelect();
                      }
                      render();
                    }
                  }, [
                    isSelected ? dom("span", { className: "deck-back-order", text: String(selIdx + 1) }) : null,
                    dom("span", { "aria-hidden": "true", style: "font-size:1.35rem;", text: backSym })
                  ]);
                })
              ),
              dom("div", { className: "btn-row" }, [
                dom("button", {
                  type: "button",
                  id: "btn-confirm-manual-three",
                  className: "btn btn-primary",
                  disabled: state.isBusy || selectedCount !== 3,
                  onClick: function () {
                    if (state.isBusy || state.manualSelectedIds.length !== 3) return;
                    const chosenCards = state.manualSelectedIds.map(function (cid) {
                      return deck.find(function (c) {
                        return c.id === cid;
                      });
                    }).filter(Boolean);
                    if (chosenCards.length === 3) {
                      finalizeReadingFromCards(chosenCards);
                    }
                  }
                }, "Mở ba lá đã chọn (" + selectedCount + "/3)"),
                selectedCount > 0
                  ? dom("button", {
                      type: "button",
                      className: "btn btn-secondary",
                      disabled: state.isBusy,
                      onClick: function () {
                        state.manualSelectedIds = [];
                        render();
                      }
                    }, "Chọn lại từ đầu")
                  : null
              ])
            ])
      ]);
    }

    function renderRevealScreen() {
      const res = state.readingResult;
      if (!res) return renderIntroScreen();
      const allRevealed = state.revealedCount >= 3;

      return dom("section", { className: "ritual-panel", "aria-labelledby": "reveal-heading" }, [
        renderRitualStepper(4),
        dom("p", { className: "eyebrow", text: "Bước 4 · Mở ba góc nhìn biểu tượng" }),
        dom("h2", { id: "reveal-heading", className: "section-heading", text: "Ba lá bài trong khoảng lặng của bạn" }),
        dom("p", {
          className: "muted-note",
          style: "margin-bottom:16px;",
          text: "Tranh bài được hiển thị trọn vẹn theo đúng tỷ lệ nguyên bản năm 1909. Bạn có thể chạm vào từng lá đã mở để phóng to chi tiết."
        }),

        dom("div", { className: "cards-mobile-carousel overflow-x-auto" },
          res.cards.map(function (cardOut, idx) {
            return buildTarotCardVisual(cardOut, idx < state.revealedCount, cardOut.positionLabelVi);
          })
        ),

        dom("div", { className: "btn-row", style: "justify-content:center;" }, [
          !allRevealed
            ? dom("button", {
                type: "button",
                id: "btn-skip-reveal-anim",
                className: "btn btn-secondary",
                onClick: function () {
                  clearAllTimers();
                  state.revealedCount = 3;
                  state.isBusy = false;
                  document.body.classList.remove("ritual-dimmed");
                  render();
                  announce("Đã hiển thị đầy đủ cả ba lá bài.", false);
                }
              }, "Bỏ qua hiệu ứng")
            : null,

          dom("button", {
            type: "button",
            id: "btn-continue-to-journal",
            className: "btn btn-primary",
            disabled: !allRevealed,
            onClick: function () {
              document.body.classList.remove("ritual-dimmed");
              state.screen = "journal";
              render();
              window.scrollTo(0, 0);
            }
          }, "Tiếp tục đọc lời phản tư")
        ])
      ]);
    }

    function renderSafetyScreen() {
      return dom("section", {
        id: "safety-mode-panel",
        className: "ritual-panel safety-panel",
        role: "region",
        "aria-labelledby": "safety-heading"
      }, [
        dom("p", { className: "eyebrow", style: "color:var(--color-danger);", text: "Hỗ trợ an toàn tức thời" }),
        dom("h1", { id: "safety-heading", className: "section-heading", text: "Bạn không cần đối diện với điều này một mình." }),
        dom("p", {
          className: "journal-p",
          text: "Ứng dụng tự phản tư biểu tượng này không có khả năng đánh giá hoàn cảnh thực tế của bạn, và một trải bài Tarot hoàn toàn không phù hợp khi có dấu hiệu nguy hiểm hoặc tổn thương nghiêm trọng. Quy trình rút bài đã được dừng lại hoàn toàn và nội dung bạn vừa nhập không được lưu lại ở bất kỳ đâu."
        }),
        dom("p", { style: "font-weight:600;margin:16px 0 8px;", text: "Những bước thiết thực bạn có thể thực hiện ngay lúc này:" }),
        dom("ul", { className: "safety-list" }, [
          dom("li", {}, "Nếu có nguy cơ mất an toàn thể chất ngay lúc này, hãy ưu tiên di chuyển tới nơi an toàn có người xung quanh hoặc gọi ngay dịch vụ khẩn cấp tại địa phương (tại Việt Nam: 115 Cấp cứu y tế, 113 Công an hỗ trợ khẩn cấp, 111 Tổng đài Quốc gia bảo vệ trẻ em)."),
          dom("li", {}, "Liên hệ trực tiếp với một người bạn tin cậy, người thân trong gia đình hoặc người quen có thể ở cạnh lắng nghe và hỗ trợ bạn ngay bây giờ."),
          dom("li", {}, "Tìm đến bác sĩ, bệnh viện gần nhất hoặc chuyên gia tâm lý / cơ sở chăm sóc sức khỏe tinh thần có chuyên môn trực tiếp."),
          dom("li", {}, "Nếu đang ở quốc gia khác, vui lòng gọi số cấp cứu khẩn cấp tại nơi bạn sinh sống hoặc đường dây hỗ trợ khủng hoảng chính thức của địa phương.")
        ]),
        dom("div", { className: "btn-row" }, [
          dom("button", {
            type: "button",
            id: "btn-safety-return-home",
            className: "btn btn-secondary",
            onClick: function () {
              resetSessionForNewReading("intro");
            }
          }, "Trở về trang đầu")
        ])
      ]);
    }

    function renderUniverseMessageSection(res) {
      const reelLabels = state.universeRolling
        ? ["Đang lắng lại...", "Kết nối chủ đề...", "Chọn lời nhắn..."]
        : state.universeRevealed
          ? [
              contracts.TOPIC_LABELS_VI[res.intent.topic] || "Tự phản tư",
              res.semanticBridge.dominantLabelsVi[0],
              "Bình tâm"
            ]
          : ["Khoảng lặng", "Biểu tượng", "Suy ngẫm"];

      return dom("section", { className: "message-moment-box", "aria-labelledby": "universe-msg-heading" }, [
        dom("p", { className: "eyebrow", text: "Khoảnh khắc thông điệp" }),
        dom("h3", {
          id: "universe-msg-heading",
          className: "section-heading",
          text: state.universeRevealed ? "Thông điệp để bạn suy ngẫm" : "Đón nhận một lời nhắn phản tư ngắn"
        }),
        dom("div", { className: "constellation-reel no-pdf", "aria-hidden": "true" },
          reelLabels.map(function (lbl) {
            return dom("div", { className: "reel-window", text: lbl });
          })
        ),

        !state.universeRevealed
          ? dom("div", { className: "no-pdf" }, [
              dom("p", {
                className: "muted-note",
                style: "margin-bottom:10px;",
                text: "Cào trực tiếp lớp nhũ ánh sao bên dưới bằng ngón tay/chuột (hoặc bấm nút mở nhanh) để đón nhận lời nhắn:"
              }),
              (function () {
                const foilCanvas = dom("canvas", {
                  className: "scratch-foil-canvas",
                  width: "520",
                  height: "120",
                  "aria-label": "Thẻ cào nhũ ánh sao mở thông điệp"
                });
                setTimeout(function () {
                  cosmicFx.bindScratchFoil(foilCanvas, state.theme, function () {
                    if (!state.universeRevealed) {
                      state.universeRevealed = true;
                      sound.playMessageCue();
                      render();
                      announce("Đã cào mở thông điệp: " + res.universeMessage.text, false);
                    }
                  });
                }, 20);
                return dom("div", { className: "scratch-foil-box" }, [foilCanvas]);
              })(),
              dom("button", {
                type: "button",
                id: "btn-receive-universe-msg",
                className: "btn btn-primary",
                disabled: state.universeRolling,
                onClick: function () {
                  if (state.universeRolling) return;
                  if (prefersReducedMotion()) {
                    state.universeRevealed = true;
                    sound.playMessageCue();
                    render();
                    announce("Thông điệp để bạn suy ngẫm: " + res.universeMessage.text, false);
                    return;
                  }
                  state.universeRolling = true;
                  render();
                  addTimer(function () {
                    state.universeRolling = false;
                    state.universeRevealed = true;
                    sound.playMessageCue();
                    render();
                    announce("Thông điệp để bạn suy ngẫm: " + res.universeMessage.text, false);
                  }, 650);
                }
              }, state.universeRolling ? "Đang mở thông điệp..." : "Nhận một thông điệp")
            ])
          : null,

        dom("div", {
          className: state.universeRevealed ? "ink-bloom-reveal" : "pdf-only-block"
        }, [
          dom("blockquote", { className: "universe-quote-text", text: "“" + res.universeMessage.text + "”" }),
          dom("p", { className: "journal-p", style: "max-width:680px;margin:0 auto 12px;", text: res.universeMessage.reflection }),
          dom("p", {
            className: "muted-note",
            style: "margin-bottom:8px;",
            text: "Câu hỏi gợi mở: " + res.universeMessage.question
          }),
          dom("p", {
            className: "muted-note",
            style: "margin-bottom:12px;",
            text: "Gợi ý nhỏ: " + res.universeMessage.action
          }),
          dom("span", {
            style: "font-size:0.8rem;color:var(--color-gold);letter-spacing:0.06em;",
            text: "✦ Nội dung nguyên bản của Vũ Trụ Trả Lời"
          })
        ])
      ]);
    }

    function renderJournalReadingScreen() {
      const res = state.readingResult;
      if (!res) return renderIntroScreen();
      const historyEnabled = storage.isHistoryEnabled();

      const captureRoot = dom("div", { id: "reading-journal-capture", className: "journal-article" }, [
        dom("div", { className: "pdf-only-block", style: "border-bottom:1px solid #d3c09b;padding-bottom:16px;margin-bottom:20px;" }, [
          dom("p", { className: "eyebrow", text: "VŨ TRỤ TRẢ LỜI • BẢN LƯU TỰ PHẢN TƯ CÁ NHÂN" }),
          dom("h1", { className: "section-heading", text: res.title }),
          dom("p", {
            className: "muted-note",
            text:
              "Ngày tạo: " +
              formatDateVi(res.createdAtIso) +
              (state.pdfDisplayName.trim() ? "  •  Dành cho: " + state.pdfDisplayName.trim() : "") +
              (state.closingWord ? "  •  Từ giữ lại: " + state.closingWord : "")
          })
        ]),

        res.highStakes && res.highStakes.isHighStakes
          ? dom("div", { className: "high-stakes-alert", role: "note" }, res.highStakes.noticeVi)
          : null,

        dom("section", { className: "journal-section v20-plain-summary-card", "aria-labelledby": "sec-plain-summary" }, (function () {
          const chosenChip = contracts.CHECKIN_EMOTION_CHIPS.find(function (c) { return c.id === state.emotionChipId; });
          const userQ = (state.mindInput || "").trim();
          const topicVi = contracts.TOPIC_LABELS_VI[res.intent.topic] || "Tổng quan";
          const emoVi = chosenChip ? chosenChip.labelVi : (contracts.EMOTION_LABELS_VI[res.intent.emotion] || "Bình tâm");

          return [
            dom("h2", { id: "sec-plain-summary", className: "v20-plain-title", text: "💬 Giải Nghĩa Thẳng & Dễ Hiểu Cho Bạn" }),
            dom("div", { className: "v20-recap-banner", style: "margin-bottom:14px;" }, [
              dom("div", { className: "v20-recap-line", text: "🎯 Câu hỏi bạn đã đặt: “" + (userQ || "Thông điệp tổng quan cho hiện tại") + "”" }),
              dom("div", { className: "v20-recap-meta", text: "Bạn đã chọn: " + emoVi + " · Năng lượng " + state.energyScore + "/5 · Chủ đề: " + topicVi })
            ]),
            dom("div", { className: "v20-plain-cards-list" },
              res.cards.map(function (cOut, i) {
                const rawCard = deck.find(function (d) { return d.id === cOut.id; });
                const lightPoint = rawCard && rawCard.core && rawCard.core.light && rawCard.core.light[0]
                  ? rawCard.core.light[0]
                  : "";
                return dom("div", { className: "v20-plain-card-row" }, [
                  dom("strong", { className: "v20-plain-card-head", text: "Lá " + (i + 1) + " (" + cOut.positionLabelVi + ") — " + cOut.nameVi }),
                  lightPoint ? dom("p", { className: "v20-plain-line", text: "• Ý chính dễ hiểu: " + lightPoint }) : null,
                  dom("p", { className: "v20-plain-line", text: "• Áp vào chuyện của bạn: " + cOut.reflection }),
                  dom("p", { className: "v20-plain-action", text: "👉 Gợi ý cụ thể: " + cOut.action })
                ]);
              })
            ),
            dom("div", { className: "v20-plain-takeaway" }, [
              dom("strong", { text: "✨ Chốt lại ngắn gọn: " }),
              dom("span", { text: res.combinedReflection })
            ])
          ];
        })()),

        dom("section", { className: "journal-section", "aria-labelledby": "sec-opening" }, [
          dom("p", { className: "eyebrow", text: "A · Lời mở đầu" }),
          dom("h2", { id: "sec-opening", className: "section-heading", text: res.title }),
          dom("p", {
            className: "muted-note",
            style: "margin-bottom:14px;",
            text:
              "Chủ đề nhận diện: " +
              contracts.TOPIC_LABELS_VI[res.intent.topic] +
              "  •  Sắc thái: " +
              contracts.EMOTION_LABELS_VI[res.intent.emotion] +
              "  •  Hướng tìm kiếm: " +
              contracts.NEED_LABELS_VI[res.intent.need]
          }),
          dom("p", { className: "journal-p", text: res.opening })
        ]),

        dom("section", { className: "journal-section", "aria-label": "Ba lá bài biểu tượng đã mở" }, [
          dom("p", { className: "eyebrow", text: "Ba lá bài Ẩn Chính của lượt phản tư" }),
          dom(
            "div",
            {
              id: "tarot-cards-spread-container",
              className: "cards-mobile-carousel overflow-x-auto"
            },
            res.cards.map(function (c) {
              return buildTarotCardVisual(c, true, c.positionLabelVi);
            })
          )
        ]),

        dom("section", { className: "journal-section", "aria-labelledby": "sec-three-symbols" }, [
          dom("p", { className: "eyebrow", text: "B · Ba biểu tượng soi chiếu" }),
          dom("h3", { id: "sec-three-symbols", className: "section-heading", text: "Quan sát từ ba góc độ" }),
          renderSingleCardJournalBlock(res.cards[0], 0),
          dom("p", { className: "transition-bridge", text: res.transitions[0] }),
          renderSingleCardJournalBlock(res.cards[1], 1),
          dom("p", { className: "transition-bridge", text: res.transitions[1] }),
          renderSingleCardJournalBlock(res.cards[2], 2)
        ]),

        dom("section", { className: "journal-section", "aria-labelledby": "sec-combined" }, [
          dom("p", { className: "eyebrow", text: "C · Sợi chỉ kết nối" }),
          dom("h3", { id: "sec-combined", className: "section-heading", text: "Điểm chạm chung giữa ba lá bài" }),
          dom("p", { className: "journal-p", text: res.combinedReflection })
        ]),

        dom("section", { className: "journal-section" }, [
          renderUniverseMessageSection(res)
        ]),

        dom("section", { className: "journal-section", "aria-labelledby": "sec-actions" }, [
          dom("p", { className: "eyebrow", text: "E · Điều bạn có thể làm hôm nay" }),
          dom("h3", { id: "sec-actions", className: "section-heading", text: "Ba bước nhỏ an toàn và thực tế" }),
          dom("p", {
            className: "muted-note no-pdf",
            text: "Bạn có thể chọn một hành động vừa sức nhất bên dưới làm bước nhỏ cho riêng mình hôm nay."
          }),
          dom("div", { className: "action-plan-list" },
            res.gentleActions.map(function (actText, idx) {
              const isPicked = state.selectedActionIndex === idx;
              return dom("div", { className: "action-item-card" + (isPicked ? " selected" : "") }, [
                dom("p", { className: "journal-p", style: "margin-bottom:10px;", text: (idx + 1) + ". " + actText }),
                dom("div", { className: "no-pdf" }, [
                  dom("button", {
                    type: "button",
                    className: "btn " + (isPicked ? "btn-primary" : "btn-secondary"),
                    style: "min-height:38px;padding:7px 15px;font-size:0.9rem;",
                    "aria-pressed": String(isPicked),
                    onClick: function () {
                      state.selectedActionIndex = isPicked ? -1 : idx;
                      state.actionMarkedDone = false;
                      render();
                    }
                  }, isPicked ? "✓ Đã chọn làm bước nhỏ hôm nay" : "Chọn làm bước nhỏ hôm nay"),

                  isPicked
                    ? dom("div", { style: "margin-top:12px;" }, [
                        dom("label", {
                          htmlFor: "action-commit-input",
                          className: "field-sub",
                          text: "Viết một cam kết ngắn gọn theo lời của bạn (tùy chọn):"
                        }),
                        dom("input", {
                          id: "action-commit-input",
                          type: "text",
                          className: "calm-input",
                          maxlength: "300",
                          placeholder: "Ví dụ: Tối nay lúc 8 giờ mình sẽ dành 10 phút viết ra 3 ưu tiên...",
                          value: state.actionCommitmentText,
                          onInput: function (ev) {
                            state.actionCommitmentText = ev.target.value;
                          }
                        }),
                        dom("div", { className: "btn-row", style: "margin-top:10px;" }, [
                          dom("button", {
                            type: "button",
                            className: "btn btn-secondary",
                            style: "min-height:38px;padding:6px 14px;font-size:0.88rem;",
                            onClick: function () {
                              state.actionMarkedDone = !state.actionMarkedDone;
                              render();
                              announce(state.actionMarkedDone ? "Đã ghi nhận hoàn thành bước nhỏ." : "Đã bỏ đánh dấu hoàn thành.", true);
                            }
                          }, state.actionMarkedDone ? "✓ Đã hoàn thành nhẹ nhàng" : "Đánh dấu đã hoàn thành"),

                          historyEnabled
                            ? dom("button", {
                                type: "button",
                                className: "btn btn-ghost",
                                style: "min-height:38px;padding:6px 14px;font-size:0.88rem;",
                                onClick: function () {
                                  const saved = storage.saveChosenAction(actText, state.actionCommitmentText);
                                  if (saved.ok) {
                                    announce("Đã lưu bước nhỏ vào Góc riêng trên trình duyệt này.", true);
                                  }
                                }
                              }, "Lưu bước nhỏ vào Góc riêng")
                            : null
                        ])
                      ])
                    : null
                ])
              ]);
            })
          )
        ]),

        dom("section", { className: "journal-section", "aria-labelledby": "sec-journal-q" }, [
          dom("p", { className: "eyebrow", text: "F · Một câu hỏi để viết" }),
          dom("h3", { id: "sec-journal-q", className: "section-heading", text: "Câu hỏi dành cho sổ tay của bạn" }),
          dom("p", { className: "hero-support-line", style: "font-size:1.28rem;", text: "“" + res.journalQuestion + "”" })
        ]),

        dom("section", { className: "journal-section", "aria-labelledby": "sec-affirmation" }, [
          dom("p", { className: "eyebrow", text: "G · Câu nhắc nhẹ" }),
          dom("div", { className: "affirmation-banner" }, [
            dom("p", { id: "sec-affirmation", className: "affirmation-text", text: "“" + res.affirmation + "”" }),
            historyEnabled
              ? dom("button", {
                  type: "button",
                  className: "btn btn-ghost no-pdf",
                  style: "min-height:38px;padding:6px 14px;font-size:0.88rem;",
                  onClick: function () {
                    const out = storage.saveFavoriteAffirmation(res.affirmation);
                    if (out.ok) {
                      announce("Đã lưu câu nhắc nhẹ vào danh sách yêu thích.", true);
                    }
                  }
                }, "♡ Lưu câu nhắc nhẹ này")
              : null
          ])
        ]),

        dom("section", { className: "journal-section" }, [
          dom("div", { className: "disclaimer-banner" }, res.disclaimer),
          dom("div", { className: "pdf-only-block muted-note", style: "margin-top:12px;text-align:center;" },
            "Tạo cục bộ trên trình duyệt bởi VŨ TRỤ TRẢ LỜI • Không sử dụng AI • Không lưu trữ đám mây"
          )
        ])
      ]);

      const journalMomentPanel = dom("section", { className: "ritual-panel", "aria-labelledby": "journal-moment-heading" }, [
        dom("p", { className: "eyebrow", text: "Khoảnh khắc viết riêng" }),
        dom("h3", { id: "journal-moment-heading", className: "section-heading", text: "Viết thêm cho chính mình" }),
        dom("p", {
          className: "muted-note",
          style: "margin-bottom:12px;",
          text: "Mặc định nội dung viết tại đây không tự động lưu. Bạn có thể chọn một gợi ý bên dưới để viết tự do:"
        }),
        dom("div", { className: "chip-group", role: "group", "aria-label": "Gợi ý viết nhật ký" },
          res.journalPrompts.map(function (pr, pIdx) {
            const active = state.activeJournalPromptIdx === pIdx;
            return dom("button", {
              type: "button",
              className: "chip-btn",
              "aria-pressed": String(active),
              onClick: function () {
                state.activeJournalPromptIdx = pIdx;
                render();
              }
            }, "Gợi ý " + (pIdx + 1));
          })
        ),
        dom("label", {
          htmlFor: "private-journal-textarea",
          className: "field-label",
          text: res.journalPrompts[state.activeJournalPromptIdx]
        }),
        dom("textarea", {
          id: "private-journal-textarea",
          className: "calm-textarea",
          rows: "4",
          maxlength: "2500",
          placeholder: "Viết vài dòng cho riêng bạn... Nội dung này chỉ ở trên màn hình hiện tại trừ khi bạn chủ động lưu.",
          onInput: function (ev) {
            state.journalText = ev.target.value;
          }
        }, state.journalText),
        dom("div", { className: "btn-row" }, [
          dom("button", {
            type: "button",
            id: "btn-save-journal-local",
            className: "btn btn-secondary",
            onClick: function () {
              if (!state.journalText.trim()) {
                announce("Bạn hãy viết vài dòng trước khi lưu nhé.", true);
                return;
              }
              if (!storage.isHistoryEnabled()) {
                announce("Hãy bật mục 'Lưu lịch sử trên thiết bị này' ở phần Khép lại khoảng lặng bên dưới trước khi lưu.", true);
                return;
              }
              const saved = storage.saveJournalNote(res.journalPrompts[state.activeJournalPromptIdx], state.journalText);
              if (saved.ok) {
                announce("Đã lưu ghi chú nhật ký trên trình duyệt hiện tại.", true);
              }
            }
          }, "Lưu trên thiết bị"),

          dom("button", {
            type: "button",
            id: "btn-download-journal-txt",
            className: "btn btn-secondary",
            onClick: function () {
              const txtBody = [
                "VŨ TRỤ TRẢ LỜI — GHI CHÚ PHẢN TƯ CÁ NHÂN",
                "Thời gian: " + formatDateVi(new Date().toISOString()),
                "Câu hỏi gợi mở: " + res.journalPrompts[state.activeJournalPromptIdx],
                "",
                state.journalText.trim() || "(Chưa có ghi chú thêm)",
                "",
                "Câu nhắc nhẹ: " + res.affirmation
              ].join("\n");
              const ok = pdfShareModule.downloadTextFile("ghi-chu-phan-tu.txt", txtBody);
              announce(ok ? "Đã tải tệp văn bản (.txt) về thiết bị." : "Chưa thể tải tệp văn bản trên trình duyệt này.", true);
            }
          }, "Tải xuống dạng văn bản"),

          dom("button", {
            type: "button",
            id: "btn-clear-journal-text",
            className: "btn btn-ghost",
            onClick: function () {
              state.journalText = "";
              render();
              announce("Đã xóa nội dung ô viết nhật ký.", true);
            }
          }, "Xóa nội dung")
        ])
      ]);

      const closingPanel = dom("section", { className: "ritual-panel", "aria-labelledby": "closing-heading" }, [
        dom("p", { className: "eyebrow", text: "Khép lại khoảng lặng" }),
        dom("h3", { id: "closing-heading", className: "section-heading", text: "Giữ lại một điều vừa sức cho hôm nay" }),
        dom("p", {
          className: "body-lead",
          text: "Bạn không cần mang theo toàn bộ câu trả lời. Chỉ cần giữ lại điều nào hữu ích cho mình."
        }),

        dom("div", { className: "field-block" }, [
          dom("p", { className: "field-label", text: "Chọn một từ bạn muốn mang theo sau khoảng lặng này (sẽ hiển thị trên PDF nếu tải):" }),
          dom("div", { className: "chip-group", role: "group", "aria-label": "Từ giữ lại" },
            contracts.CLOSING_WORDS.map(function (word) {
              const active = state.closingWord === word;
              return dom("button", {
                type: "button",
                className: "chip-btn",
                "aria-pressed": String(active),
                onClick: function () {
                  state.closingWord = active ? "" : word;
                  render();
                }
              }, word);
            })
          )
        ]),

        dom("div", { className: "field-block" }, [
          dom("label", {
            htmlFor: "pdf-display-name-input",
            className: "field-sub",
            text: "Tên hoặc biệt danh hiển thị trên bìa PDF (hoàn toàn tùy chọn, có thể để trống):"
          }),
          dom("input", {
            id: "pdf-display-name-input",
            type: "text",
            className: "calm-input",
            maxlength: "60",
            placeholder: "Để trống nếu bạn muốn bản PDF hoàn toàn ẩn danh",
            value: state.pdfDisplayName,
            onInput: function (ev) {
              state.pdfDisplayName = ev.target.value;
            }
          })
        ]),

        dom("div", { className: "card-journal-entry" }, [
          dom("div", { style: "display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;" }, [
            dom("div", {}, [
              dom("p", { style: "margin:0 0 4px;font-weight:600;", text: "Lưu lịch sử trên thiết bị này" }),
              dom("p", {
                className: "muted-note",
                text: "Dữ liệu này chỉ được lưu trong trình duyệt trên thiết bị hiện tại. Mặc định luôn TẮT."
              })
            ]),
            dom("button", {
              type: "button",
              id: "btn-toggle-history-optin",
              className: "btn " + (historyEnabled ? "btn-primary" : "btn-secondary"),
              "aria-pressed": String(historyEnabled),
              onClick: function () {
                const next = !storage.isHistoryEnabled();
                storage.setHistoryEnabled(next);
                render();
                announce(
                  next
                    ? "Đã bật cho phép lưu lịch sử cục bộ trên thiết bị này."
                    : "Đã tắt lưu lịch sử cục bộ.",
                  true
                );
              }
            }, historyEnabled ? "Đang BẬT lưu cục bộ" : "Đang TẮT (Bấm để bật)")
          ]),

          historyEnabled
            ? dom("div", { className: "btn-row", style: "margin-top:14px;" }, [
                dom("button", {
                  type: "button",
                  id: "btn-save-reading-local",
                  className: "btn btn-secondary",
                  onClick: function () {
                    const out = storage.saveReading(res, state.closingWord);
                    if (out.ok) {
                      announce("Đã lưu bản phản tư vào Góc riêng (" + out.count + "/10).", true);
                      render();
                    }
                  }
                }, "Lưu bản phản tư"),

                dom("button", {
                  type: "button",
                  id: "btn-delete-history-inline",
                  className: "btn btn-danger",
                  onClick: function () {
                    state.modal = "confirmClearHistory";
                    render();
                  }
                }, "Xóa lịch sử")
              ])
            : null
        ]),

        dom("div", { className: "btn-row" }, [
          dom("button", {
            type: "button",
            id: "btn-download-pdf",
            className: "btn btn-primary",
            disabled: state.pdfExporting,
            onClick: function () {
              handleDownloadPdf(captureRoot);
            }
          }, state.pdfExporting ? "Đang chuẩn bị bản PDF..." : "Tải PDF"),

          dom("button", {
            type: "button",
            id: "btn-open-share-card",
            className: "btn btn-secondary",
            onClick: function () {
              state.shareModeType = "reading";
              refreshShareCardPreview();
              state.modal = "shareCard";
              render();
            }
          }, "🎨 Studio Thẻ Chia Sẻ (Story / Threads)"),

          dom("button", {
            type: "button",
            id: "btn-start-new-reading",
            className: "btn btn-secondary",
            onClick: function () {
              resetSessionForNewReading("checkin");
            }
          }, "Bắt đầu lượt mới"),

          dom("button", {
            type: "button",
            id: "btn-return-welcome",
            className: "btn btn-ghost",
            onClick: function () {
              resetSessionForNewReading("intro");
            }
          }, "Trở về trang đầu")
        ]),

        dom("div", { style: "margin-top:26px;padding-top:20px;border-top:1px solid var(--border-subtle);" }, [
          dom("p", { className: "field-label", text: "Trải nghiệm này có giúp bạn nhìn vấn đề rõ hơn một chút không?" }),
          dom("div", { className: "chip-group", role: "group", "aria-label": "Đánh giá nhanh cục bộ" },
            ["Có", "Một phần", "Chưa"].map(function (opt) {
              const active = state.feedbackChoice === opt;
              return dom("button", {
                type: "button",
                className: "chip-btn",
                "aria-pressed": String(active),
                onClick: function () {
                  state.feedbackChoice = opt;
                  render();
                }
              }, opt);
            })
          ),
          state.feedbackChoice
            ? dom("div", {}, [
                dom("label", { htmlFor: "feedback-note-input", className: "field-sub", text: "Phần nào hữu ích nhất hoặc cần cải thiện? (Chỉ lưu cục bộ do bạn tải/sao chép):" }),
                dom("input", {
                  id: "feedback-note-input",
                  type: "text",
                  className: "calm-input",
                  maxlength: "300",
                  value: state.feedbackDetail,
                  onInput: function (ev) {
                    state.feedbackDetail = ev.target.value;
                  }
                }),
                dom("div", { className: "btn-row", style: "margin-top:10px;" }, [
                  dom("button", {
                    type: "button",
                    className: "btn btn-ghost",
                    onClick: function () {
                      const summaryTxt =
                        "Phản hồi VŨ TRỤ TRẢ LỜI V2\nMức độ hữu ích: " +
                        state.feedbackChoice +
                        "\nGhi chú: " +
                        (state.feedbackDetail.trim() || "(Không có)");
                      copyTextSafe(summaryTxt).then(function (ok) {
                        announce(ok ? "Đã sao chép nội dung phản hồi vào bộ nhớ tạm." : "Đã chuẩn bị nội dung phản hồi.", true);
                      });
                    }
                  }, "Sao chép phản hồi"),
                  dom("button", {
                    type: "button",
                    className: "btn btn-ghost",
                    onClick: function () {
                      const summaryTxt =
                        "Phản hồi VŨ TRỤ TRẢ LỜI V2\nMức độ hữu ích: " +
                        state.feedbackChoice +
                        "\nGhi chú: " +
                        (state.feedbackDetail.trim() || "(Không có)");
                      pdfShareModule.downloadTextFile("phan-hoi-vu-tru-tra-loi.txt", summaryTxt);
                      announce("Đã tải tệp phản hồi (.txt) về máy.", true);
                    }
                  }, "Tải tệp phản hồi (.txt)")
                ])
              ])
            : null
        ])
      ]);

      const inlineRecs = recommendationEngine.buildPersonalizedRecommendations({
        emotionId: res.intent ? res.intent.emotion : "neutral",
        topicId: res.intent ? res.intent.topic : "general",
        energyScore: state.energyScore || 3,
        themeId: state.theme,
        savedReadings: storage.getSavedReadings(),
        moodLogs: storage.getMoodLogs(),
        unlockedCardIds: storage.getUnlockedCardIds()
      }, deck);

      const postReadingRecPanel = dom("section", { className: "ritual-panel no-pdf", "aria-labelledby": "post-rec-heading" }, [
        dom("p", { className: "eyebrow", text: "🧭 Gợi ý thực hành cá nhân hóa từ lượt bài này" }),
        dom("h3", { id: "post-rec-heading", className: "section-heading", text: inlineRecs.practice.titleVi }),
        dom("p", { className: "muted-note", style: "margin-bottom:12px;", text: inlineRecs.topicMicroGuideVi }),
        dom("ul", { className: "rec-step-list" },
          inlineRecs.practice.stepsVi.map(function (st) {
            return dom("li", {}, st);
          })
        ),
        dom("div", { className: "card-journal-entry", style: "margin-top:14px;" }, [
          dom("p", { className: "eyebrow", text: "Âm cảnh đồng điệu được đề xuất" }),
          dom("p", { style: "font-weight:600;margin:0 0 6px;", text: "🎧 " + inlineRecs.soundPairing.labelVi }),
          dom("p", { className: "muted-note", text: inlineRecs.soundPairing.reasonVi }),
          dom("div", { className: "btn-row", style: "margin-top:10px;" }, [
            dom("button", {
              type: "button",
              className: "btn btn-secondary",
              onClick: function () {
                sound.setMode(inlineRecs.soundPairing.modeId);
                sound.setEnabled(true);
                render();
                announce("Đã bật âm cảnh đề xuất: " + inlineRecs.soundPairing.labelVi, true);
              }
            }, "▶ Bật ngay âm cảnh này"),
            dom("button", {
              type: "button",
              className: "btn btn-ghost",
              onClick: function () {
                state.screen = "recommendations";
                render();
                window.scrollTo(0, 0);
              }
            }, "Mở trọn bộ Gợi ý hôm nay")
          ])
        ])
      ]);

      const workspaceActionCard = dom("section", { className: "ritual-panel no-pdf", "aria-labelledby": "ws-save-heading" }, [
        dom("p", { className: "eyebrow", text: "☁ Lưu giữ hành trình cá nhân" }),
        dom("h3", { id: "ws-save-heading", className: "section-heading", text: "Lưu lượt phản tư này vào tài khoản của bạn" }),
        dom("p", {
          className: "muted-note",
          text: storage.getAuthUser()
            ? ("Đang đăng nhập: " + storage.getAuthUser().displayName + " — bấm bên dưới để đồng bộ lượt bài và tải sổ tay cá nhân.")
            : "Đăng nhập tài khoản cá nhân để lưu giữ lịch sử trải bài và đồng bộ hành trình qua các lần ghé thăm."
        }),
        dom("div", { className: "btn-row" }, [
          dom("button", {
            type: "button",
            id: "btn-sync-reading-cloud",
            className: "btn btn-primary",
            disabled: state.syncBusy,
            onClick: async function () {
              if (!storage.getAuthUser()) {
                state.modal = "auth";
                render();
                return;
              }
              storage.setHistoryEnabled(true);
              storage.saveReading(res, state.closingWord, {
                energyScore: state.energyScore,
                journalNote: state.journalText,
                recommendedPractice: inlineRecs.practice.titleVi
              });
              state.syncBusy = true;
              render();
              const syncRes = await cloud.syncWorkspaceNow(state.tone);
              state.syncBusy = false;
              render();
              announce(syncRes.messageVi || "Đã lưu lượt phản tư vào tài khoản!", true);
            }
          }, state.syncBusy ? "Đang lưu..." : (storage.getAuthUser() ? "☁ Lưu vào tài khoản hành trình" : "✨ Đăng nhập để lưu hành trình")),

          dom("button", {
            type: "button",
            id: "btn-export-reading-drive",
            className: "btn btn-secondary",
            disabled: state.driveExportBusy,
            onClick: async function () {
              storage.setHistoryEnabled(true);
              const savedLocal = storage.saveReading(res, state.closingWord, {
                energyScore: state.energyScore,
                journalNote: state.journalText,
                recommendedPractice: inlineRecs.practice.titleVi
              });
              state.driveExportBusy = true;
              render();
              const out = await cloud.exportReadingSnapshotToDrive(savedLocal.entry, state.journalText);
              state.driveExportBusy = false;
              if (out.htmlContent) {
                pdfShareModule.downloadTextFile(out.fileName, out.htmlContent);
              }
              render();
              announce(out.messageVi, true);
            }
          }, state.driveExportBusy ? "Đang xuất..." : "📥 Xuất tệp sổ tay cá nhân (.html)")
        ])
      ]);

      return dom("div", {}, [captureRoot, postReadingRecPanel, journalMomentPanel, workspaceActionCard, closingPanel]);
    }

    function renderSingleCardJournalBlock(cardOut, index) {
      const roman = contracts.toRoman(cardOut.number);
      return dom("article", { className: "card-journal-entry" }, [
        dom("p", { className: "eyebrow", text: "Lá " + (index + 1) + " · " + cardOut.positionLabelVi }),
        dom("h4", {
          style: "font-family:var(--font-serif);font-size:1.38rem;margin:0 0 10px;",
          text: roman + " — " + cardOut.nameVi + " (" + cardOut.nameEn + ")"
        }),
        dom("p", { className: "journal-p", text: cardOut.reflection }),
        dom("p", {
          style: "margin:0 0 8px;font-weight:600;color:var(--color-gold);",
          text: "Một câu hỏi đáng dừng lại: " + cardOut.question
        }),
        dom("p", {
          className: "muted-note",
          text: "Bước gợi ý nhẹ nhàng: " + cardOut.action
        })
      ]);
    }

    async function handleDownloadPdf(captureRoot) {
      if (state.pdfExporting) return;
      const spreadContainer = captureRoot.querySelector("#tarot-cards-spread-container");
      state.pdfExporting = true;
      render();
      announce("Đang chuẩn bị bố cục bản in PDF...", false);

      const freshCapture = document.getElementById("reading-journal-capture");
      const freshSpread = document.getElementById("tarot-cards-spread-container") || spreadContainer;

      const outcome = await pdfShareModule.exportReadingToPdf({
        captureElement: freshCapture,
        cardContainerElement: freshSpread,
        filename: "vu-tru-tra-loi-phan-tu.pdf"
      });

      state.pdfExporting = false;
      if (outcome.ok) {
        storage.recordLocalEvent("pdf_downloaded");
      }
      render();
      announce(outcome.messageVi, true);
    }

    // =========================================================
    // MODALS (Card Detail Lightbox, Soundscape Mixer, Library, Share, About)
    // =========================================================

    function renderModal() {
      if (!state.modal) return null;

      let titleText = "";
      let bodyContent = null;

      if (state.modal === "cardDetail") {
        const card = deck.find(function (c) {
          return c.id === state.detailCardId;
        }) || deck[0];
        const roman = contracts.toRoman(card.number);
        const ctx = (card.contexts && card.contexts[state.detailContextTopic]) || card.contexts.general;
        titleText = roman + " · " + card.nameVi + " (" + card.nameEn + ")";

        bodyContent = dom("div", {}, [
          dom("p", { className: "muted-note", style: "margin-bottom:14px;", text: card.symbolicLine }),
          dom("div", { className: "single-card-showcase", style: "margin-top:0;" }, [
            dom("div", { className: "card-stage-3d", style: "max-width:220px;" }, [
              buildUncroppedArtworkBox(card, "card-face-front")
            ]),
            dom("div", {}, [
              dom("div", { className: "action-item-card", style: "margin-bottom:10px;" }, [
                dom("p", { className: "eyebrow", text: "Điểm sáng biểu tượng (Light)" }),
                dom("ul", { className: "safety-list", style: "margin:0;" },
                  card.core.light.map(function (l) {
                    return dom("li", { style: "font-size:0.93rem;margin-bottom:5px;" }, l);
                  })
                )
              ]),
              dom("div", { className: "action-item-card" }, [
                dom("p", { className: "eyebrow", text: "Góc khuất cần lưu tâm (Shadow)" }),
                dom("ul", { className: "safety-list", style: "margin:0;" },
                  card.core.shadow.map(function (s) {
                    return dom("li", { style: "font-size:0.93rem;margin-bottom:5px;" }, s);
                  })
                )
              ])
            ])
          ]),

          dom("div", { style: "margin-top:16px;" }, [
            dom("p", { className: "field-label", text: "Xem góc nhìn của lá bài này theo từng lĩnh vực:" }),
            dom("div", { className: "chip-group" },
              contracts.TOPIC_IDS.map(function (tid) {
                const active = state.detailContextTopic === tid;
                return dom("button", {
                  type: "button",
                  className: "chip-btn",
                  "aria-pressed": String(active),
                  onClick: function () {
                    state.detailContextTopic = tid;
                    render();
                  }
                }, contracts.TOPIC_LABELS_VI[tid]);
              })
            ),
            dom("div", { className: "card-journal-entry", style: "margin-top:6px;" }, [
              dom("p", { className: "journal-p", text: ctx.reflection[0] }),
              dom("p", { style: "font-weight:600;color:var(--color-gold);margin:0 0 6px;", text: "Câu hỏi gợi mở: " + ctx.questions[0] }),
              dom("p", { className: "muted-note", text: "Bước nhỏ thực tế: " + ctx.actions[0] })
            ])
          ])
        ]);
      } else if (state.modal === "soundMixer") {
        titleText = "🎧 Không gian âm thanh thư giãn (Cục bộ)";
        const isOn = sound.isEnabled();
        const curMode = sound.getMode();
        const volPct = Math.round(sound.getVolumeScale() * 100);

        bodyContent = dom("div", {}, [
          dom("p", {
            className: "muted-note",
            style: "margin-bottom:16px;",
            text: "Âm thanh được tổng hợp trực tiếp trong trình duyệt (mặc định TẮT), không tải tệp ngoài và vẫn hoạt động khi không có mạng."
          }),
          dom("div", { className: "btn-row", style: "margin-top:0;margin-bottom:18px;" }, [
            dom("button", {
              type: "button",
              className: "btn " + (isOn ? "btn-primary" : "btn-secondary"),
              "aria-pressed": String(isOn),
              onClick: function () {
                sound.setEnabled(!isOn);
                render();
              }
            }, isOn ? "♪ Đang BẬT âm thanh nền" : "Bấm để BẬT âm thanh nền")
          ]),
          dom("p", { className: "field-label", text: "Chọn màu sắc âm cảnh:" }),
          dom("div", { className: "tone-grid" },
            contracts.SOUNDSCAPE_MODES.map(function (m) {
              const active = curMode === m.id;
              return dom("button", {
                type: "button",
                className: "tone-card-btn",
                "aria-pressed": String(active),
                onClick: function () {
                  sound.setMode(m.id);
                  if (!sound.isEnabled()) {
                    sound.setEnabled(true);
                  }
                  render();
                }
              }, [
                dom("span", { className: "tone-card-title", text: m.labelVi }),
                dom("span", { className: "tone-card-desc", text: m.descVi })
              ]);
            })
          ),
          dom("div", { style: "margin-top:16px;padding-top:14px;border-top:1px solid var(--border-subtle);" }, [
            dom("p", { className: "field-label", text: "🎛️ Bàn phối âm cảnh đa lớp ASMR (Kéo trộn nhiều tiếng cùng lúc):" }),
            [
              ["rain", "🌧️ Mưa đêm bên hiên nhà"],
              ["fire", "🔥 Củi lửa lò sưởi tí tách"],
              ["celestial", "🎐 Chuông gió tinh tú"],
              ["drone", "〰️ Sóng trầm Alpha tập trung"]
            ].map(function (layerPair) {
              const lid = layerPair[0];
              const lPct = Math.round((sound.getLayerVolumes()[lid] || 0) * 100);
              return dom("div", { style: "margin-bottom:10px;" }, [
                dom("label", { htmlFor: "asmr-slider-" + lid, className: "field-sub", style: "margin-bottom:3px;", text: layerPair[1] + ": " + lPct + "%" }),
                dom("input", {
                  id: "asmr-slider-" + lid,
                  type: "range",
                  min: "0",
                  max: "100",
                  step: "5",
                  value: String(lPct),
                  style: "width:100%;accent-color:var(--color-gold);",
                  onInput: function (ev) {
                    sound.setLayerVolume(lid, Number(ev.target.value) / 100);
                    render();
                  }
                })
              ]);
            })
          ]),

          dom("div", { className: "field-block", style: "margin-top:14px;" }, [
            dom("label", { htmlFor: "sound-vol-slider", className: "field-label", text: "Độ lớn âm lượng tổng: " + volPct + "%" }),
            dom("input", {
              id: "sound-vol-slider",
              type: "range",
              min: "10",
              max: "100",
              step: "5",
              value: String(volPct),
              style: "width:100%;accent-color:var(--color-gold);",
              onInput: function (ev) {
                sound.setVolumeScale(Number(ev.target.value) / 100);
                render();
              }
            })
          ])
        ]);
      } else if (state.modal === "howItWorks") {
        titleText = "Trải nghiệm này hoạt động như thế nào?";
        bodyContent = dom("div", {}, [
          dom("p", {
            className: "journal-p",
            text: "Vũ Trụ Trả Lời là một không gian tự phản tư cá nhân lấy cảm hứng từ hệ biểu tượng 22 lá Ẩn Chính (Major Arcana) của Tarot."
          }),
          dom("ul", { className: "safety-list" }, [
            dom("li", {}, "Biểu tượng thay vì tiên tri: Các lá bài không biết trước tương lai của bạn và không định đoạt số phận; chúng đóng vai trò như những tấm gương gợi mở góc nhìn để bạn tự lắng nghe mình."),
            dom("li", {}, "Tạo hoàn toàn cục bộ (Zero AI): Ứng dụng hoạt động bằng bộ quy tắc ngôn ngữ tiếng Việt và kho nội dung tĩnh nguyên bản ngay trong trình duyệt. Không có bất kỳ mô hình AI nào phân tích hay phán xét bạn."),
            dom("li", {}, "Bốn không gian cá nhân hóa: Chuyển đổi tự nhiên giữa Bản Dịu Ngọt (mềm mại, dễ thương), Bản Bản Lĩnh (trầm ngầu, sắc nét), Đêm Tĩnh Lặng và Bình Minh Dịu Nhẹ."),
            dom("li", {}, "Quyền riêng tư tuyệt đối & Giới hạn chuyên môn: Nội dung bạn viết không bao giờ gửi ra ngoài; trải nghiệm không thay thế chẩn đoán tâm lý, y khoa hay tư vấn tài chính, pháp lý.")
          ])
        ]);
      } else if (state.modal === "confirmClearHistory") {
        titleText = "Xóa toàn bộ dữ liệu đã lưu trên trình duyệt này?";
        bodyContent = dom("div", {}, [
          dom("p", {
            className: "journal-p",
            text: "Thao tác này sẽ xóa vĩnh viễn toàn bộ các lượt phản tư đã lưu, bước nhỏ đã chọn, câu nhắc nhẹ yêu thích, ngôi sao biết ơn và ghi chú nhật ký cục bộ trên trình duyệt hiện tại."
          }),
          dom("div", { className: "btn-row" }, [
            dom("button", {
              type: "button",
              id: "btn-confirm-delete-yes",
              className: "btn btn-danger",
              onClick: function () {
                storage.clearAllHistory();
                state.modal = null;
                render();
                announce("Đã xóa toàn bộ lịch sử phản tư trên trình duyệt này.", true);
              }
            }, "Xác nhận xóa toàn bộ"),
            dom("button", {
              type: "button",
              className: "btn btn-secondary",
              onClick: function () {
                state.modal = "library";
                render();
              }
            }, "Giữ lại")
          ])
        ]);
      } else if (state.modal === "shareCard") {
        titleText = "🎨 Studio Thẻ Chia Sẻ Ẩn Danh (Threads • Story)";
        bodyContent = dom("div", {}, [
          dom("p", {
            className: "muted-note",
            style: "margin-bottom:10px;",
            text: "Tùy chỉnh tỷ lệ khung hình & bảng màu thẻ ảnh (tuyệt đối không lộ câu hỏi hay nhật ký riêng tư của bạn):"
          }),

          state.shareModeType === "reading"
            ? dom("div", { className: "chip-group", style: "margin-bottom:10px;" },
                [
                  ["story", "📱 Story 9:16"],
                  ["portrait", "🖼️ Chân dung 4:5"],
                  ["square", "⬜ Vuông 1:1"]
                ].map(function (fmtPair) {
                  const active = state.shareFormat === fmtPair[0];
                  return dom("button", {
                    type: "button",
                    className: "chip-btn",
                    "aria-pressed": String(active),
                    onClick: function () {
                      state.shareFormat = fmtPair[0];
                      refreshShareCardPreview();
                      render();
                    }
                  }, fmtPair[1]);
                })
              )
            : null,

          dom("div", { className: "chip-group", style: "margin-bottom:14px;" },
            contracts.SHARE_CARD_STYLES.map(function (stOpt) {
              const active = state.shareStyleTheme === stOpt.id;
              return dom("button", {
                type: "button",
                className: "chip-btn",
                "aria-pressed": String(active),
                onClick: function () {
                  state.shareStyleTheme = stOpt.id;
                  refreshShareCardPreview();
                  render();
                }
              }, stOpt.labelVi);
            })
          ),

          state.shareCardDataUrl
            ? dom("img", {
                src: state.shareCardDataUrl,
                alt: "Xem trước thẻ chia sẻ",
                style: "width:100%;max-width:290px;max-height:420px;object-fit:contain;display:block;margin:0 auto 16px;border-radius:12px;border:1px solid var(--border-accent);"
              })
            : dom("p", { className: "muted-note", text: "Không thể tạo ảnh xem trước trên trình duyệt này." }),

          dom("div", { className: "btn-row", style: "justify-content:center;" }, [
            state.shareCardDataUrl
              ? dom("a", {
                  href: state.shareCardDataUrl,
                  download: "vu-tru-tra-loi-card.png",
                  className: "btn btn-primary"
                }, "📥 Tải ảnh thẻ (.png)")
              : null,

            dom("button", {
              type: "button",
              id: "btn-copy-threads-caption",
              className: "btn btn-secondary",
              onClick: function () {
                const quote = state.shareModeType === "archetype" && state.archResultPrimary
                  ? ("Biểu tượng Tarot của mình là " + state.archResultPrimary.nameVi + " (" + state.archResultPrimary.nameEn + ") ✨")
                  : (state.readingResult ? ("Câu nhắc nhẹ hôm nay của mình: “" + state.readingResult.affirmation + "” 🌙") : "Một khoảng lặng tại Vũ Trụ Trả Lời ✨");
                copyTextSafe(quote + "\nTrải nghiệm miễn phí tại: " + (window.location && window.location.href ? window.location.href : "")).then(function () {
                  announce("Đã sao chép caption để bạn dán lên Threads / Story!", true);
                });
              }
            }, "📋 Copy caption đăng Threads")
          ])
        ]);
      } else if (state.modal === "library") {
        titleText = "Góc riêng của mình";
        const enabled = storage.isHistoryEnabled();
        const readings = storage.getSavedReadings();
        const actions = storage.getSavedActions();
        const affirmations = storage.getFavoriteAffirmations();
        const journals = storage.getSavedJournals();
        const stars = storage.getGratitudeStars();

        bodyContent = dom("div", {}, [
          dom("div", { className: "disclaimer-banner" }, [
            dom("div", { style: "display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;" }, [
              dom("span", { text: "Chỉ được lưu trên trình duyệt này (Tối đa 10 lượt phản tư gần đây)." }),
              dom("button", {
                type: "button",
                id: "btn-modal-toggle-optin",
                className: "btn " + (enabled ? "btn-primary" : "btn-secondary"),
                style: "min-height:36px;padding:6px 14px;font-size:0.86rem;",
                "aria-pressed": String(enabled),
                onClick: function () {
                  storage.setHistoryEnabled(!enabled);
                  render();
                }
              }, enabled ? "Lưu lịch sử: BẬT" : "Lưu lịch sử: TẮT")
            ])
          ]),

          !enabled
            ? dom("p", {
                className: "journal-p",
                text: "Chế độ lưu lịch sử hiện đang TẮT để bảo vệ quyền riêng tư mặc định. Nếu muốn lưu lại các lượt phản tư, ngôi sao biết ơn hoặc câu nhắc yêu thích trên thiết bị này, bạn có thể bật nút phía trên."
              })
            : dom("div", {}, [
                dom("div", { className: "chip-group", role: "tablist" },
                  [
                    ["readings", "Lượt phản tư (" + readings.length + ")"],
                    ["actions", "Bước nhỏ (" + actions.length + ")"],
                    ["affirmations", "Câu nhắc (" + affirmations.length + ")"],
                    ["stars", "Sao biết ơn (" + stars.length + ")"],
                    ["journals", "Nhật ký (" + journals.length + ")"]
                  ].map(function (pair) {
                    const active = state.libraryTab === pair[0];
                    return dom("button", {
                      type: "button",
                      className: "chip-btn",
                      "aria-pressed": String(active),
                      onClick: function () {
                        state.libraryTab = pair[0];
                        render();
                      }
                    }, pair[1]);
                  })
                ),

                state.libraryTab === "readings"
                  ? readings.length === 0
                    ? dom("p", { className: "muted-note", text: "Chưa có lượt phản tư nào được lưu." })
                    : dom("div", { className: "action-plan-list" },
                        readings.map(function (r) {
                          const names = (r.cards || []).map(function (c) {
                            return c.nameVi;
                          }).join(" • ");
                          return dom("div", { className: "action-item-card" }, [
                            dom("p", { className: "eyebrow", text: formatDateVi(r.savedAtIso) + (r.closingWord ? " · " + r.closingWord : "") }),
                            dom("p", { style: "font-weight:600;margin:0 0 6px;", text: r.title }),
                            dom("p", { style: "color:var(--color-gold);font-size:0.9rem;margin:0 0 8px;", text: names }),
                            dom("p", { className: "muted-note", text: r.combinedReflection })
                          ]);
                        })
                      )
                  : null,

                state.libraryTab === "actions"
                  ? actions.length === 0
                    ? dom("p", { className: "muted-note", text: "Chưa có bước nhỏ nào được lưu." })
                    : dom("div", { className: "action-plan-list" },
                        actions.map(function (a) {
                          return dom("div", { className: "action-item-card" }, [
                            dom("p", { style: "margin:0 0 6px;", text: a.actionText }),
                            a.commitmentText ? dom("p", { className: "muted-note", style: "margin-bottom:8px;", text: "Cam kết: " + a.commitmentText }) : null,
                            dom("button", {
                              type: "button",
                              className: "chip-btn",
                              "aria-pressed": String(Boolean(a.completed)),
                              onClick: function () {
                                storage.toggleActionCompleted(a.id);
                                render();
                              }
                            }, a.completed ? "✓ Đã thực hiện" : "Đánh dấu đã thực hiện")
                          ]);
                        })
                      )
                  : null,

                state.libraryTab === "affirmations"
                  ? affirmations.length === 0
                    ? dom("p", { className: "muted-note", text: "Chưa có câu nhắc nhẹ yêu thích nào." })
                    : dom("div", { className: "action-plan-list" },
                        affirmations.map(function (af) {
                          return dom("div", { className: "action-item-card" }, [
                            dom("p", { style: "font-family:var(--font-serif);font-size:1.18rem;margin:0;", text: "“" + af.text + "”" })
                          ]);
                        })
                      )
                  : null,

                state.libraryTab === "stars"
                  ? stars.length === 0
                    ? dom("p", { className: "muted-note", text: "Chưa có ngôi sao biết ơn nào được lưu." })
                    : dom("div", { className: "action-plan-list" },
                        stars.map(function (st) {
                          return dom("div", { className: "action-item-card" }, [
                            dom("p", { className: "eyebrow", text: formatDateVi(st.savedAtIso) }),
                            dom("p", { style: "margin:0;", text: "★ " + st.text })
                          ]);
                        })
                      )
                  : null,

                state.libraryTab === "journals"
                  ? journals.length === 0
                    ? dom("p", { className: "muted-note", text: "Chưa có ghi chú nhật ký nào được lưu." })
                    : dom("div", { className: "action-plan-list" },
                        journals.map(function (j) {
                          return dom("div", { className: "action-item-card" }, [
                            dom("p", { className: "eyebrow", text: formatDateVi(j.savedAtIso) }),
                            j.prompt ? dom("p", { style: "font-weight:600;margin:0 0 6px;", text: j.prompt }) : null,
                            dom("p", { className: "muted-note", text: j.content })
                          ]);
                        })
                      )
                  : null,

                dom("div", { className: "btn-row" }, [
                  dom("button", {
                    type: "button",
                    id: "btn-clear-all-library",
                    className: "btn btn-danger",
                    onClick: function () {
                      state.modal = "confirmClearHistory";
                      render();
                    }
                  }, "Xóa toàn bộ dữ liệu")
                ])
              ])
        ]);
      } else if (state.modal === "auth") {
        const currentUser = storage.getAuthUser();
        titleText = currentUser ? "Tài khoản Hành trình của bạn" : "Không gian Lưu trữ Cá nhân";

        bodyContent = currentUser
          ? dom("div", {}, [
              dom("div", { className: "return-welcome-box" }, [
                dom("p", { style: "margin:0 0 4px;font-weight:700;color:var(--color-gold);", text: "✦ Xin chào, " + currentUser.displayName }),
                dom("p", { className: "muted-note", text: "Định danh: " + currentUser.identifierKey })
              ]),
              dom("p", {
                className: "muted-note",
                style: "margin-bottom:16px;",
                text: "Lịch sử trải bài, biểu đồ nhịp cảm xúc, hũ sao biết ơn và bộ sưu tập 22 lá bài của bạn được bảo vệ riêng tư theo mã PIN cá nhân."
              }),
              dom("div", { className: "btn-row" }, [
                currentUser.role === "admin"
                  ? dom("button", {
                      type: "button",
                      id: "btn-modal-open-admin",
                      className: "btn btn-primary",
                      onClick: function () {
                        state.modal = null;
                        state.screen = "admin";
                        render();
                      }
                    }, "👑 Bảng Điều Khiển Quản Trị")
                  : null,
                dom("button", {
                  type: "button",
                  className: "btn " + (currentUser.role === "admin" ? "btn-secondary" : "btn-primary"),
                  onClick: function () {
                    state.modal = null;
                    state.screen = "sanctuary";
                    render();
                  }
                }, "📊 Xem Hành trình & Biểu đồ"),
                dom("button", {
                  type: "button",
                  className: "btn btn-ghost",
                  onClick: function () {
                    storage.clearAuthUser();
                    state.modal = null;
                    render();
                    announce("Đã đăng xuất tài khoản.", true);
                  }
                }, "Đăng xuất")
              ])
            ])
          : dom("form", {
              onSubmit: async function (ev) {
                ev.preventDefault();
                if (state.authBusy) return;
                state.authBusy = true;
                render();
                let res;
                if (state.authTab === "register") {
                  res = await cloud.registerAccount({
                    identifier: state.authIdentifier,
                    pin: state.authPin,
                    adminKey: state.authAdminKey,
                    displayName: state.authDisplayName,
                    tone: state.tone
                  });
                } else {
                  res = await cloud.loginWithPin({
                    identifier: state.authIdentifier,
                    pin: state.authPin
                  });
                }
                state.authBusy = false;
                if (res && res.ok) {
                  state.authPin = "";
                  state.authAdminKey = "";
                  state.showAuthPin = false;
                  state.modal = null;
                  state.theme = storage.getTheme();
                  if (res.user && res.user.role === "admin") {
                    state.screen = "admin";
                  }
                  render();
                  announce(res.messageVi, true);
                } else {
                  render();
                  announce((res && res.messageVi) || "Chưa thể xác thực, vui lòng kiểm tra lại.", true);
                }
              }
            }, [
              dom("p", {
                className: "muted-note",
                style: "margin-bottom:14px;",
                text: "Đồng bộ lịch sử trải bài, biểu đồ cảm xúc và bộ sưu tập 22 lá bài trên mọi thiết bị của bạn."
              }),

              dom("div", { className: "segmented-auth-track", role: "tablist" }, [
                dom("button", {
                  type: "button",
                  id: "tab-auth-login",
                  className: "segmented-auth-btn",
                  "aria-pressed": String(state.authTab === "login"),
                  onClick: function () {
                    state.authTab = "login";
                    render();
                  }
                }, "Đăng nhập"),
                dom("button", {
                  type: "button",
                  id: "tab-auth-register",
                  className: "segmented-auth-btn",
                  "aria-pressed": String(state.authTab === "register"),
                  onClick: function () {
                    state.authTab = "register";
                    render();
                  }
                }, "Tạo tài khoản mới")
              ]),

              state.authTab === "register"
                ? dom("div", { className: "field-block", style: "margin-bottom:14px;" }, [
                    dom("label", { htmlFor: "auth-name-input", className: "field-label", text: "Tên gọi hoặc biệt danh" }),
                    dom("input", {
                      id: "auth-name-input",
                      type: "text",
                      className: "calm-input",
                      maxlength: "50",
                      placeholder: "Ví dụ: Minh Hiếu, Mây Nhỏ...",
                      value: state.authDisplayName,
                      onInput: function (ev) { state.authDisplayName = ev.target.value; }
                    })
                  ])
                : null,

              dom("div", { className: "field-block", style: "margin-bottom:14px;" }, [
                dom("label", { htmlFor: "auth-id-input", className: "field-label", text: "Email hoặc Số điện thoại" }),
                dom("input", {
                  id: "auth-id-input",
                  type: "text",
                  className: "calm-input",
                  maxlength: "80",
                  placeholder: "ban@gmail.com hoặc 0901234567",
                  value: state.authIdentifier,
                  onInput: function (ev) {
                    const wasAdmin = cloud.isAdminIdentifier(state.authIdentifier);
                    state.authIdentifier = ev.target.value;
                    const nowAdmin = cloud.isAdminIdentifier(state.authIdentifier);
                    if (state.authTab === "register" && wasAdmin !== nowAdmin) {
                      render();
                      const inp = document.getElementById("auth-id-input");
                      if (inp) {
                        inp.focus();
                        inp.setSelectionRange(inp.value.length, inp.value.length);
                      }
                    }
                  }
                })
              ]),

              state.authTab === "register" && cloud.isAdminIdentifier(state.authIdentifier)
                ? dom("div", { className: "admin-key-callout" }, [
                    dom("p", { style: "margin:0 0 6px;font-weight:700;color:var(--color-gold);font-size:0.9rem;", text: "👑 Nhận diện Email Quản trị viên" }),
                    dom("label", { htmlFor: "auth-admin-key-input", className: "field-sub", style: "margin-bottom:6px;", text: "Nhập Mã khóa Admin lần đầu (mặc định trong Code.gs là MH-ADMIN-2907) để chống người lạ giả mạo:" }),
                    dom("input", {
                      id: "auth-admin-key-input",
                      type: "password",
                      className: "calm-input",
                      maxlength: "40",
                      placeholder: "Nhập ADMIN_MASTER_KEY",
                      value: state.authAdminKey,
                      onInput: function (ev) { state.authAdminKey = ev.target.value; }
                    })
                  ])
                : null,

              dom("div", { className: "field-block", style: "margin-bottom:16px;" }, [
                dom("label", { htmlFor: "auth-pin-input", className: "field-label", text: "Mã PIN cá nhân (4–16 ký tự)" }),
                dom("div", { className: "pin-input-wrap" }, [
                  dom("input", {
                    id: "auth-pin-input",
                    type: state.showAuthPin ? "text" : "password",
                    className: "calm-input",
                    style: "padding-right:68px;",
                    maxlength: "16",
                    placeholder: "Nhập mã PIN bảo mật của riêng bạn",
                    value: state.authPin,
                    onInput: function (ev) { state.authPin = ev.target.value; }
                  }),
                  dom("button", {
                    type: "button",
                    className: "pin-toggle-btn",
                    onClick: function () {
                      state.showAuthPin = !state.showAuthPin;
                      render();
                    }
                  }, state.showAuthPin ? "Ẩn" : "Hiện")
                ])
              ]),

              dom("button", {
                type: "submit",
                id: "btn-submit-auth",
                className: "btn btn-primary",
                style: "width:100%;",
                disabled: state.authBusy
              }, state.authBusy ? "Đang xử lý..." : (state.authTab === "register" ? "✨ Tạo tài khoản & Bắt đầu" : "✦ Đăng nhập ngay")),

              dom("p", {
                className: "muted-note",
                style: "font-size:0.82rem;text-align:center;margin-top:12px;",
                text: "Mỗi tài khoản chỉ đọc được lịch sử của chính mình khi khớp mã PIN. Bạn cũng có thể đóng hộp thoại này để dùng tự do không cần đăng nhập."
              })
            ]);
      } else if (state.modal === "about") {
        titleText = "Thông tin dự án, Quyền riêng tư & An toàn";
        bodyContent = renderAboutModalTabs();
      }

      return dom("div", {
        className: "modal-backdrop",
        onClick: function (ev) {
          if (ev.target.classList.contains("modal-backdrop")) {
            state.modal = null;
            render();
          }
        }
      }, [
        dom("div", {
          className: "modal-dialog",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "active-modal-title"
        }, [
          dom("div", { className: "modal-header" }, [
            dom("h2", { id: "active-modal-title", className: "section-heading", style: "margin:0;font-size:1.42rem;", text: titleText }),
            dom("button", {
              type: "button",
              id: "btn-close-modal",
              className: "nav-pill-btn",
              "aria-label": "Đóng hộp thoại",
              onClick: function () {
                state.modal = null;
                render();
              }
            }, "Đóng ✕")
          ]),
          bodyContent
        ])
      ]);
    }

    function renderAboutModalTabs() {
      const tabs = [
        ["how", "Cách hoạt động"],
        ["privacy", "Quyền riêng tư"],
        ["limits", "Giới hạn & An toàn"],
        ["attribution", "Nguồn ảnh & Bản quyền"]
      ];

      let detailNode = null;
      if (state.aboutTab === "how") {
        detailNode = dom("div", {}, [
          dom("p", { className: "journal-p", text: "Vũ Trụ Trả Lời vận hành 100% trên trình duyệt bằng bộ máy quy tắc cục bộ (Local Rule Engine) kết hợp cơ sở dữ liệu tĩnh 22 lá Major Arcana và 30 thông điệp nguyên bản." }),
          dom("p", { className: "muted-note", text: "Ứng dụng hoàn toàn không kết nối tới bất kỳ dịch vụ AI tạo sinh hay máy chủ phân tích nào. Ngay cả khi ngắt mạng sau khi tải trang, toàn bộ chức năng phản tư cốt lõi và khung biểu tượng dự phòng vẫn hoạt động đầy đủ." })
        ]);
      } else if (state.aboutTab === "privacy") {
        detailNode = dom("div", {}, [
          dom("p", { className: "journal-p", text: "Nội dung bạn nhập không bao giờ rời khỏi trình duyệt. Ứng dụng không thu thập họ tên, email, số điện thoại, không nhúng trình theo dõi quảng cáo hay analytics bên thứ ba." }),
          dom("p", { className: "muted-note", text: "Tính năng 'Lưu lịch sử trên thiết bị này' mặc định TẮT và chỉ sử dụng localStorage cục bộ sau khi bạn chủ động bật. Nghi thức 'Thả Nhẹ Nỗi Lo' và các đầu vào khẩn cấp không bao giờ được lưu lại." })
        ]);
      } else if (state.aboutTab === "limits") {
        detailNode = dom("div", {}, [
          dom("p", { className: "journal-p", text: "Ứng dụng được thiết kế cho mục đích tự phản tư, vỗ về cảm xúc và thư giãn tinh thần nhẹ nhàng. Đây không phải công cụ tiên tri thực tế, chẩn đoán tâm lý, trị liệu tâm lý, điều trị y khoa hay tư vấn tài chính, pháp lý." }),
          dom("p", { className: "muted-note", text: "Khi nào nên tìm sự hỗ trợ trực tiếp: Nếu bạn đang trải qua khủng hoảng tinh thần kéo dài, có ý nghĩ tự làm hại bản thân, mất an toàn thể chất, hoặc cần quyết định về thuốc men, tài chính lớn, pháp lý — hãy liên hệ trực tiếp bác sĩ, chuyên gia tâm lý, luật sư hoặc dịch vụ khẩn cấp địa phương (115 / 113 / 111 tại Việt Nam)." })
        ]);
      } else {
        detailNode = dom("div", {}, [
          dom("p", { className: "journal-p", text: "Bản quyền nội dung viết: Toàn bộ văn bản phản tư, câu hỏi sổ tay, hành động gợi ý và 30 Thông điệp Vũ trụ là nội dung nguyên bản thuộc dự án Vũ Trụ Trả Lời (project-owned)." }),
          dom("p", { className: "muted-note", style: "margin-bottom:10px;", text: "Nguồn hình ảnh Tarot: Bộ tranh minh họa 22 lá Major Arcana thuộc phạm vi công cộng (Public Domain, xuất bản năm 1909) do họa sĩ Pamela Colman Smith thực hiện cho bộ bài Rider–Waite Tarot, lưu trữ tại Wikimedia Commons:" }),
          dom("div", { style: "max-height:180px;overflow-y:auto;padding:10px;border:1px solid var(--border-subtle);border-radius:10px;" },
            deck.map(function (c) {
              return dom("div", { style: "margin-bottom:6px;font-size:0.85rem;" }, [
                dom("span", { text: contracts.toRoman(c.number) + " · " + c.nameVi + " (" + c.nameEn + "): " }),
                dom("a", {
                  href: c.image.sourcePage,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  style: "color:var(--color-gold);"
                }, "Wikimedia Commons")
              ]);
            })
          )
        ]);
      }

      return dom("div", {}, [
        dom("div", { className: "chip-group" },
          tabs.map(function (pair) {
            return dom("button", {
              type: "button",
              className: "chip-btn",
              "aria-pressed": String(state.aboutTab === pair[0]),
              onClick: function () {
                state.aboutTab = pair[0];
                render();
              }
            }, pair[1]);
          })
        ),
        detailNode
      ]);
    }

    function renderFooter() {
      return dom("footer", { className: "site-footer" }, [
        dom("div", { className: "site-footer-inner" }, [
          dom("div", { className: "footer-links" }, [
            dom("button", {
              type: "button",
              className: "footer-link-btn",
              onClick: function () {
                state.aboutTab = "how";
                state.modal = "about";
                render();
              }
            }, "Ứng dụng hoạt động như thế nào"),
            dom("button", {
              type: "button",
              className: "footer-link-btn",
              onClick: function () {
                state.aboutTab = "privacy";
                state.modal = "about";
                render();
              }
            }, "Quyền riêng tư"),
            dom("button", {
              type: "button",
              className: "footer-link-btn",
              onClick: function () {
                state.aboutTab = "limits";
                state.modal = "about";
                render();
              }
            }, "Giới hạn & Khi nào cần hỗ trợ trực tiếp"),
            dom("button", {
              type: "button",
              className: "footer-link-btn",
              onClick: function () {
                state.aboutTab = "attribution";
                state.modal = "about";
                render();
              }
            }, "Nguồn hình ảnh & Bản quyền")
          ]),
          dom("p", {
            style: "margin:0;font-size:0.84rem;",
            text: "VŨ TRỤ TRẢ LỜI & TAROT • 4 Phong cách (Dịu Ngọt • Bản Lĩnh • Đêm Tĩnh Lặng • Bình Minh) • Không sử dụng AI • Không thu thập dữ liệu cá nhân."
          })
        ])
      ]);
    }

    function renderAmbientSky() {
      const positions = [
        [12, 18, 3], [28, 72, 2.5], [46, 15, 2.5], [68, 82, 3],
        [82, 26, 2.5], [19, 48, 2], [75, 54, 3], [91, 68, 2]
      ];
      return dom("div", { className: "ambient-sky", "aria-hidden": "true" },
        positions.map(function (pos, idx) {
          return dom("span", {
            className: "ambient-mote",
            style:
              "left:" + pos[0] + "%;top:" + pos[1] + "%;width:" + pos[2] + "px;height:" + pos[2] + "px;animation-delay:" + (idx * 1.3) + "s;"
          });
        })
      );
    }

    function render() {
      applyThemeToDom();
      clearChildren(rootEl);

      let stageContent = null;
      if (state.screen === "intro") {
        stageContent = renderIntroScreen();
      } else if (state.screen === "checkin") {
        stageContent = renderCheckinScreen();
      } else if (state.screen === "breathing") {
        stageContent = renderBreathingScreen();
      } else if (state.screen === "selection") {
        stageContent = renderSelectionScreen();
      } else if (state.screen === "reveal") {
        stageContent = renderRevealScreen();
      } else if (state.screen === "journal") {
        stageContent = renderJournalReadingScreen();
      } else if (state.screen === "safety") {
        stageContent = renderSafetyScreen();
      } else if (state.screen === "daily") {
        stageContent = renderDailyCardScreen();
      } else if (state.screen === "compendium") {
        stageContent = renderCompendiumScreen();
      } else if (state.screen === "worry") {
        stageContent = renderWorryReleaseScreen();
      } else if (state.screen === "starJar") {
        stageContent = renderStarJarScreen();
      } else if (state.screen === "recommendations") {
        stageContent = renderRecommendationsScreen();
      } else if (state.screen === "sanctuary") {
        stageContent = renderSanctuaryScreen();
      } else if (state.screen === "admin") {
        stageContent = renderAdminScreen();
      } else if (state.screen === "lanterns") {
        stageContent = renderLanternsScreen();
      } else if (state.screen === "archetype") {
        stageContent = renderArchetypeScreen();
      } else if (state.screen === "focusSanctuary") {
        stageContent = renderFocusSanctuaryScreen();
      } else if (state.screen === "duo") {
        stageContent = renderDuoScreen();
      } else if (state.screen === "gift") {
        stageContent = renderGiftScreen();
      } else if (state.screen === "wrapped") {
        stageContent = renderWrappedScreen();
      } else if (state.screen === "dreams") {
        stageContent = renderDreamsScreen();
      } else if (state.screen === "quests") {
        stageContent = renderQuestsScreen();
      } else if (state.screen === "compass") {
        stageContent = renderCompassScreen();
      } else if (state.screen === "sosGrounding") {
        stageContent = renderSosGroundingScreen();
      } else {
        stageContent = renderIntroScreen();
      }

      toastContainerEl = dom("div", { id: "toast-host" });
      renderToastOnly();

      const shell = dom("div", { className: "app-shell" }, [
        dom("a", { href: "#main-content", className: "skip-link" }, "Chuyển thẳng tới nội dung chính"),
        renderAmbientSky(),
        renderHeader(),
        renderSanctuaryDock(),
        dom("main", { id: "main-content", className: "main-stage", tabIndex: "-1" }, [stageContent]),
        renderFooter(),
        renderModal(),
        toastContainerEl
      ]);

      rootEl.appendChild(shell);
    }

    function checkIncomingGiftHash() {
      try {
        if (typeof window === "object" && window.location && typeof window.location.hash === "string") {
          const h = window.location.hash;
          if (h.indexOf("#gift=") === 0) {
            const decoded = ultimateContent.decodeGiftPayload(h.slice(6));
            if (decoded) {
              state.receivedGift = decoded;
              state.giftEnvelopeOpened = false;
              state.screen = "gift";
              return true;
            }
          }
        }
      } catch (_e) {}
      return false;
    }

    if (typeof window === "object") {
      window.addEventListener("hashchange", function () {
        if (checkIncomingGiftHash()) render();
      });
    }

    checkIncomingGiftHash();
    cosmicFx.mount(document.body, state.theme);
    render();

    return {
      getStateSnapshot: function () {
        return {
          screen: state.screen,
          theme: state.theme,
          dbValid: dbValidation.valid,
          historyEnabled: storage.isHistoryEnabled()
        };
      },
      _testHooks: {
        state: state,
        storage: storage,
        cloud: cloud,
        cosmicFx: cosmicFx,
        sound: sound,
        render: render,
        resetSessionForNewReading: resetSessionForNewReading
      }
    };
  }

  return {
    initApp: initApp
  };
});
