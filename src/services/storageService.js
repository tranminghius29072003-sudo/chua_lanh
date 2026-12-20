(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.storageService = factory();
  }
})(typeof globalThis === "object" ? globalThis : window, function () {
  "use strict";

  const VALID_THEMES = ["rose", "obsidian", "night", "dawn"];

  const KEYS = Object.freeze({
    THEME: "vttl_ui_theme_v1",
    OPT_IN: "vttl_history_opt_in_v1",
    READINGS: "vttl_saved_readings_v1",
    ACTIONS: "vttl_saved_actions_v1",
    AFFIRMATIONS: "vttl_saved_affirmations_v1",
    JOURNALS: "vttl_saved_journals_v1",
    STARS: "vttl_saved_gratitude_stars_v1",
    MOOD_LOGS: "vttl_mood_logs_v3",
    UNLOCKED_CARDS: "vttl_unlocked_cards_v3",
    AUTH_USER: "vttl_auth_user_v3",
    LOCAL_ACCOUNTS: "vttl_local_accounts_v3",
    WORKSPACE_CFG: "vttl_workspace_cfg_v3",
    SYNC_QUEUE: "vttl_sync_queue_v3",
    LANTERNS: "vttl_sky_lanterns_v4",
    CAPSULES: "vttl_time_capsules_v4",
    CARD_SKIN: "vttl_card_skin_v5",
    QUESTS: "vttl_quests_v5",
    DREAMS: "vttl_dreams_v5"
  });

  const MAX_READINGS = 10;
  const MAX_ITEMS = 40;
  const MAX_MOOD_LOGS = 60;

  function createStorageService(customBackend) {
    const memoryFallback = {};
    let recoveredFromCorruption = false;

    const localEvents = {
      app_started: 0,
      reading_completed: 0,
      daily_card_drawn: 0,
      worry_released: 0,
      pdf_downloaded: 0,
      local_save_enabled: 0,
      mood_logged: 0,
      cloud_synced: 0,
      drive_exported: 0,
      lantern_released: 0,
      focus_completed: 0,
      capsule_sealed: 0
    };

    function getStore() {
      if (customBackend) return customBackend;
      try {
        if (typeof window === "object" && window && window.localStorage) {
          return window.localStorage;
        }
      } catch (_e) {}
      return null;
    }

    function rawGet(key) {
      const store = getStore();
      if (store) {
        try {
          return store.getItem(key);
        } catch (_e) {
          return Object.prototype.hasOwnProperty.call(memoryFallback, key) ? memoryFallback[key] : null;
        }
      }
      return Object.prototype.hasOwnProperty.call(memoryFallback, key) ? memoryFallback[key] : null;
    }

    function rawSet(key, val) {
      const store = getStore();
      if (store) {
        try {
          store.setItem(key, val);
          return true;
        } catch (_e) {
          memoryFallback[key] = val;
          return false;
        }
      }
      memoryFallback[key] = val;
      return true;
    }

    function rawRemove(key) {
      const store = getStore();
      delete memoryFallback[key];
      if (store) {
        try {
          store.removeItem(key);
        } catch (_e) {}
      }
    }

    function safeReadArray(key) {
      const raw = rawGet(key);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
          recoveredFromCorruption = true;
          rawRemove(key);
          return [];
        }
        return parsed.filter(function (item) {
          return item && typeof item === "object";
        });
      } catch (_err) {
        recoveredFromCorruption = true;
        rawRemove(key);
        return [];
      }
    }

    function safeReadObject(key) {
      const raw = rawGet(key);
      if (!raw) return null;
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          rawRemove(key);
          return null;
        }
        return parsed;
      } catch (_err) {
        rawRemove(key);
        return null;
      }
    }

    function getTheme() {
      const t = rawGet(KEYS.THEME);
      return VALID_THEMES.indexOf(t) >= 0 ? t : "night";
    }

    function setTheme(themeId) {
      const clean = VALID_THEMES.indexOf(themeId) >= 0 ? themeId : "night";
      rawSet(KEYS.THEME, clean);
      return clean;
    }

    function isHistoryEnabled() {
      return rawGet(KEYS.OPT_IN) === "true" || Boolean(getAuthUser());
    }

    function setHistoryEnabled(enabled) {
      const flag = Boolean(enabled);
      if (flag) {
        rawSet(KEYS.OPT_IN, "true");
        recordLocalEvent("local_save_enabled");
      } else {
        rawRemove(KEYS.OPT_IN);
      }
      return flag;
    }

    function recordUnlockedCards(cardsArray) {
      if (!Array.isArray(cardsArray) || cardsArray.length === 0) return getUnlockedCardsMap();
      const map = safeReadObject(KEYS.UNLOCKED_CARDS) || {};
      for (let i = 0; i < cardsArray.length; i += 1) {
        const c = cardsArray[i];
        if (c && c.id) {
          const prev = Number(map[c.id] || 0);
          map[c.id] = prev + 1;
        }
      }
      rawSet(KEYS.UNLOCKED_CARDS, JSON.stringify(map));
      return map;
    }

    function getUnlockedCardsMap() {
      return safeReadObject(KEYS.UNLOCKED_CARDS) || {};
    }

    function getUnlockedCardIds() {
      return Object.keys(getUnlockedCardsMap());
    }

    function mergeUnlockedCardsMap(remoteMap) {
      if (!remoteMap || typeof remoteMap !== "object") return getUnlockedCardsMap();
      const current = getUnlockedCardsMap();
      const keys = Object.keys(remoteMap);
      for (let i = 0; i < keys.length; i += 1) {
        const k = keys[i];
        const rCount = Number(remoteMap[k] || 0);
        const lCount = Number(current[k] || 0);
        if (rCount > lCount) current[k] = rCount;
      }
      rawSet(KEYS.UNLOCKED_CARDS, JSON.stringify(current));
      return current;
    }

    function saveReading(readingResult, closingWord, extraMeta) {
      if (!isHistoryEnabled()) {
        return { ok: false, reason: "opt_in_disabled" };
      }
      if (!readingResult || readingResult.mode === "safety" || readingResult.mode !== "reflection") {
        return { ok: false, reason: "safety_or_invalid_mode_blocked" };
      }

      const meta = extraMeta || {};
      const list = safeReadArray(KEYS.READINGS);
      const entry = {
        id: "r-" + Date.now() + "-" + Math.floor(Math.random() * 10000),
        savedAtIso: meta.savedAtIso || new Date().toISOString(),
        title: String(readingResult.title || "Khoảng lặng phản tư"),
        topic: readingResult.intent ? readingResult.intent.topic : "general",
        emotion: readingResult.intent ? readingResult.intent.emotion : "neutral",
        energyScore: Number(meta.energyScore || 3),
        cards: (readingResult.cards || []).map(function (c) {
          return {
            id: c.id,
            number: c.number,
            position: c.position,
            positionLabelVi: c.positionLabelVi,
            nameVi: c.nameVi,
            nameEn: c.nameEn,
            fallbackSymbol: c.fallbackSymbol
          };
        }),
        combinedReflection: String(readingResult.combinedReflection || ""),
        universeMessageText: readingResult.universeMessage ? String(readingResult.universeMessage.text || "") : "",
        affirmation: String(readingResult.affirmation || ""),
        closingWord: closingWord ? String(closingWord) : "",
        journalNote: meta.journalNote ? String(meta.journalNote).slice(0, 2000) : "",
        recommendedPractice: meta.recommendedPractice ? String(meta.recommendedPractice).slice(0, 300) : ""
      };

      recordUnlockedCards(entry.cards);
      const updated = [entry].concat(list).slice(0, MAX_READINGS);
      rawSet(KEYS.READINGS, JSON.stringify(updated));
      return { ok: true, entry: entry, count: updated.length };
    }

    function attachDriveUrlToReading(readingId, driveUrl) {
      if (!readingId || !driveUrl) return false;
      const list = safeReadArray(KEYS.READINGS);
      let updatedFlag = false;
      for (let i = 0; i < list.length; i += 1) {
        if (list[i].id === readingId) {
          list[i].driveSnapshotUrl = String(driveUrl);
          updatedFlag = true;
          break;
        }
      }
      if (updatedFlag) rawSet(KEYS.READINGS, JSON.stringify(list));
      return updatedFlag;
    }

    function getSavedReadings() {
      if (!isHistoryEnabled()) return [];
      return safeReadArray(KEYS.READINGS);
    }

    function mergeRemoteReadings(remoteReadings) {
      if (!Array.isArray(remoteReadings) || remoteReadings.length === 0) return getSavedReadings();
      const local = safeReadArray(KEYS.READINGS);
      const mapById = {};
      local.concat(remoteReadings).forEach(function (r) {
        if (r && r.id && !mapById[r.id]) mapById[r.id] = r;
      });
      const merged = Object.keys(mapById)
        .map(function (k) { return mapById[k]; })
        .sort(function (a, b) {
          return String(b.savedAtIso || "").localeCompare(String(a.savedAtIso || ""));
        })
        .slice(0, MAX_READINGS);
      rawSet(KEYS.READINGS, JSON.stringify(merged));
      return merged;
    }

    function saveMoodLog(payload) {
      if (!payload || typeof payload !== "object") return { ok: false, reason: "invalid" };
      if (!isHistoryEnabled()) setHistoryEnabled(true);
      const list = safeReadArray(KEYS.MOOD_LOGS);
      const moodScore = Math.min(5, Math.max(1, Math.round(Number(payload.moodScore || 3))));
      const energyScore = Math.min(5, Math.max(1, Math.round(Number(payload.energyScore || 3))));
      const item = {
        id: payload.id || ("ml-" + Date.now() + "-" + Math.floor(Math.random() * 1000)),
        loggedAtIso: payload.loggedAtIso || new Date().toISOString(),
        moodKey: String(payload.moodKey || "neutral"),
        moodLabelVi: String(payload.moodLabelVi || "Bình yên"),
        moodScore: moodScore,
        energyScore: energyScore,
        breathingCompleted: Boolean(payload.breathingCompleted),
        practiceCompleted: String(payload.practiceCompleted || "").slice(0, 200),
        note: String(payload.note || "").trim().slice(0, 400)
      };
      const updated = [item].concat(list.filter(function (x) { return x.id !== item.id; })).slice(0, MAX_MOOD_LOGS);
      rawSet(KEYS.MOOD_LOGS, JSON.stringify(updated));
      recordLocalEvent("mood_logged");
      return { ok: true, entry: item, count: updated.length };
    }

    function getMoodLogs() {
      if (!isHistoryEnabled()) return [];
      return safeReadArray(KEYS.MOOD_LOGS);
    }

    function mergeRemoteMoodLogs(remoteLogs) {
      if (!Array.isArray(remoteLogs) || remoteLogs.length === 0) return getMoodLogs();
      const local = safeReadArray(KEYS.MOOD_LOGS);
      const byId = {};
      local.concat(remoteLogs).forEach(function (item) {
        if (item && item.id) byId[item.id] = item;
      });
      const merged = Object.keys(byId)
        .map(function (k) { return byId[k]; })
        .sort(function (a, b) {
          return String(b.loggedAtIso || "").localeCompare(String(a.loggedAtIso || ""));
        })
        .slice(0, MAX_MOOD_LOGS);
      rawSet(KEYS.MOOD_LOGS, JSON.stringify(merged));
      return merged;
    }

    // V4.0 Sky Lantern Wishes
    function saveSkyLantern(auraId, wishText) {
      const clean = String(wishText || "").trim().slice(0, 280);
      if (!clean) return { ok: false, reason: "empty" };
      const list = safeReadArray(KEYS.LANTERNS);
      const entry = {
        id: "lan-" + Date.now(),
        createdAtIso: new Date().toISOString(),
        auraId: String(auraId || "peace"),
        text: clean
      };
      if (isHistoryEnabled()) {
        rawSet(KEYS.LANTERNS, JSON.stringify([entry].concat(list).slice(0, 30)));
      }
      recordLocalEvent("lantern_released");
      return { ok: true, entry: entry };
    }

    function getSkyLanterns() {
      return safeReadArray(KEYS.LANTERNS);
    }

    // V4.0 Time Capsules (Letters to Future Self)
    function saveTimeCapsule(titleText, messageText, unlockDays) {
      const msg = String(messageText || "").trim().slice(0, 1500);
      if (!msg) return { ok: false, reason: "empty" };
      if (!isHistoryEnabled()) setHistoryEnabled(true);
      const days = Math.max(0, Math.floor(Number(unlockDays) || 0));
      const now = Date.now();
      const unlockAtIso = new Date(now + days * 86400000).toISOString();
      const list = safeReadArray(KEYS.CAPSULES);
      const entry = {
        id: "cap-" + now,
        createdAtIso: new Date(now).toISOString(),
        unlockAtIso: unlockAtIso,
        unlockDays: days,
        title: String(titleText || "Thư gửi tôi của ngày mai").trim().slice(0, 120),
        message: msg
      };
      const updated = [entry].concat(list).slice(0, 20);
      rawSet(KEYS.CAPSULES, JSON.stringify(updated));
      recordLocalEvent("capsule_sealed");
      return { ok: true, entry: entry, count: updated.length };
    }

    function getTimeCapsules() {
      if (!isHistoryEnabled()) return [];
      return safeReadArray(KEYS.CAPSULES);
    }


    // V5.0 Card Back Skins, 7-Day Quests & Dream Journal
    function getSelectedSkinId() {
      return rawGet(KEYS.CARD_SKIN) || "default";
    }

    function setSelectedSkinId(skinId) {
      const clean = String(skinId || "default");
      rawSet(KEYS.CARD_SKIN, clean);
      return clean;
    }

    function getQuestChecks() {
      return safeReadObject(KEYS.QUESTS) || {};
    }

    function toggleQuestDayCheck(questId, dayIdx) {
      const map = getQuestChecks();
      const key = String(questId) + "::" + String(dayIdx);
      if (map[key]) {
        delete map[key];
      } else {
        map[key] = new Date().toISOString();
      }
      rawSet(KEYS.QUESTS, JSON.stringify(map));
      return map;
    }

    function saveDreamEntry(symbolKey, noteText) {
      const clean = String(noteText || "").trim().slice(0, 800);
      if (!clean) return { ok: false, reason: "empty" };
      if (!isHistoryEnabled()) setHistoryEnabled(true);
      const list = safeReadArray(KEYS.DREAMS);
      const entry = {
        id: "drm-" + Date.now(),
        createdAtIso: new Date().toISOString(),
        symbolKey: String(symbolKey || ""),
        note: clean
      };
      rawSet(KEYS.DREAMS, JSON.stringify([entry].concat(list).slice(0, 25)));
      return { ok: true, entry: entry };
    }

    function getDreamEntries() {
      if (!isHistoryEnabled()) return [];
      return safeReadArray(KEYS.DREAMS);
    }

    function saveChosenAction(actionText, commitmentText) {
      if (!isHistoryEnabled()) return { ok: false, reason: "opt_in_disabled" };
      if (typeof actionText !== "string" || !actionText.trim()) return { ok: false, reason: "empty" };
      const list = safeReadArray(KEYS.ACTIONS);
      const item = {
        id: "act-" + Date.now(),
        savedAtIso: new Date().toISOString(),
        actionText: actionText.trim().slice(0, 400),
        commitmentText: typeof commitmentText === "string" ? commitmentText.trim().slice(0, 400) : "",
        completed: false
      };
      const updated = [item].concat(list).slice(0, MAX_ITEMS);
      rawSet(KEYS.ACTIONS, JSON.stringify(updated));
      return { ok: true, item: item };
    }

    function toggleActionCompleted(actionId) {
      if (!isHistoryEnabled()) return false;
      const list = safeReadArray(KEYS.ACTIONS);
      let changed = false;
      for (let i = 0; i < list.length; i += 1) {
        if (list[i].id === actionId) {
          list[i].completed = !list[i].completed;
          changed = true;
          break;
        }
      }
      if (changed) rawSet(KEYS.ACTIONS, JSON.stringify(list));
      return changed;
    }

    function getSavedActions() {
      if (!isHistoryEnabled()) return [];
      return safeReadArray(KEYS.ACTIONS);
    }

    function saveFavoriteAffirmation(affirmationText) {
      if (!isHistoryEnabled()) return { ok: false, reason: "opt_in_disabled" };
      if (typeof affirmationText !== "string" || !affirmationText.trim()) return { ok: false, reason: "empty" };
      const clean = affirmationText.trim().slice(0, 350);
      const list = safeReadArray(KEYS.AFFIRMATIONS);
      const exists = list.some(function (x) { return x.text === clean; });
      if (exists) return { ok: true, duplicate: true };
      const updated = [{ id: "aff-" + Date.now(), savedAtIso: new Date().toISOString(), text: clean }]
        .concat(list)
        .slice(0, MAX_ITEMS);
      rawSet(KEYS.AFFIRMATIONS, JSON.stringify(updated));
      return { ok: true, duplicate: false };
    }

    function getFavoriteAffirmations() {
      if (!isHistoryEnabled()) return [];
      return safeReadArray(KEYS.AFFIRMATIONS);
    }

    function saveJournalNote(promptText, contentText) {
      if (!isHistoryEnabled()) return { ok: false, reason: "opt_in_disabled" };
      if (typeof contentText !== "string" || !contentText.trim()) return { ok: false, reason: "empty" };
      const list = safeReadArray(KEYS.JOURNALS);
      const entry = {
        id: "jrn-" + Date.now(),
        savedAtIso: new Date().toISOString(),
        prompt: typeof promptText === "string" ? promptText.trim().slice(0, 300) : "",
        content: contentText.trim().slice(0, 2500)
      };
      const updated = [entry].concat(list).slice(0, MAX_READINGS);
      rawSet(KEYS.JOURNALS, JSON.stringify(updated));
      return { ok: true, entry: entry };
    }

    function getSavedJournals() {
      if (!isHistoryEnabled()) return [];
      return safeReadArray(KEYS.JOURNALS);
    }

    function saveGratitudeStar(starText) {
      if (!isHistoryEnabled()) return { ok: false, reason: "opt_in_disabled" };
      if (typeof starText !== "string" || !starText.trim()) return { ok: false, reason: "empty" };
      const list = safeReadArray(KEYS.STARS);
      const entry = {
        id: "star-" + Date.now(),
        savedAtIso: new Date().toISOString(),
        text: starText.trim().slice(0, 320)
      };
      const updated = [entry].concat(list).slice(0, MAX_ITEMS);
      rawSet(KEYS.STARS, JSON.stringify(updated));
      return { ok: true, entry: entry, count: updated.length };
    }

    function getGratitudeStars() {
      if (!isHistoryEnabled()) return [];
      return safeReadArray(KEYS.STARS);
    }

    function mergeRemoteGratitudeStars(remoteStars) {
      if (!Array.isArray(remoteStars) || remoteStars.length === 0) return getGratitudeStars();
      const local = safeReadArray(KEYS.STARS);
      const byId = {};
      local.concat(remoteStars).forEach(function (st) {
        if (st && st.id && st.text) byId[st.id] = st;
      });
      const merged = Object.keys(byId)
        .map(function (k) { return byId[k]; })
        .sort(function (a, b) {
          return String(b.savedAtIso || "").localeCompare(String(a.savedAtIso || ""));
        })
        .slice(0, MAX_ITEMS);
      rawSet(KEYS.STARS, JSON.stringify(merged));
      return merged;
    }

    function getAuthUser() {
      return safeReadObject(KEYS.AUTH_USER);
    }

    function setAuthUser(userObj) {
      if (!userObj || typeof userObj !== "object") {
        rawRemove(KEYS.AUTH_USER);
        return null;
      }
      rawSet(KEYS.AUTH_USER, JSON.stringify(userObj));
      rawSet(KEYS.OPT_IN, "true");
      return userObj;
    }

    function clearAuthUser() {
      rawRemove(KEYS.AUTH_USER);
    }

    function getLocalAccounts() {
      return safeReadArray(KEYS.LOCAL_ACCOUNTS);
    }

    function upsertLocalAccount(accountObj) {
      if (!accountObj || !accountObj.identifierKey) return null;
      const list = getLocalAccounts().filter(function (a) {
        return a.identifierKey !== accountObj.identifierKey;
      });
      const updated = [accountObj].concat(list).slice(0, 20);
      rawSet(KEYS.LOCAL_ACCOUNTS, JSON.stringify(updated));
      return accountObj;
    }

    function getWorkspaceConfig() {
      return safeReadObject(KEYS.WORKSPACE_CFG) || { webAppUrl: "", googleClientId: "", lastSyncedAtIso: "" };
    }

    function setWorkspaceConfig(cfg) {
      const prev = getWorkspaceConfig();
      const merged = {
        webAppUrl: typeof cfg.webAppUrl === "string" ? cfg.webAppUrl.trim() : prev.webAppUrl,
        googleClientId: typeof cfg.googleClientId === "string" ? cfg.googleClientId.trim() : prev.googleClientId,
        lastSyncedAtIso: typeof cfg.lastSyncedAtIso === "string" ? cfg.lastSyncedAtIso : prev.lastSyncedAtIso
      };
      rawSet(KEYS.WORKSPACE_CFG, JSON.stringify(merged));
      return merged;
    }

    function enqueueSyncItem(item) {
      if (!item || typeof item !== "object") return 0;
      const q = safeReadArray(KEYS.SYNC_QUEUE);
      const next = q.concat([Object.assign({ queuedAtIso: new Date().toISOString() }, item)]).slice(-50);
      rawSet(KEYS.SYNC_QUEUE, JSON.stringify(next));
      return next.length;
    }

    function getSyncQueue() {
      return safeReadArray(KEYS.SYNC_QUEUE);
    }

    function clearSyncQueue() {
      rawRemove(KEYS.SYNC_QUEUE);
    }

    function clearAllHistory() {
      rawRemove(KEYS.READINGS);
      rawRemove(KEYS.ACTIONS);
      rawRemove(KEYS.AFFIRMATIONS);
      rawRemove(KEYS.JOURNALS);
      rawRemove(KEYS.STARS);
      rawRemove(KEYS.MOOD_LOGS);
      rawRemove(KEYS.UNLOCKED_CARDS);
      rawRemove(KEYS.SYNC_QUEUE);
      rawRemove(KEYS.LANTERNS);
      rawRemove(KEYS.CAPSULES);
      rawRemove(KEYS.QUESTS);
      rawRemove(KEYS.DREAMS);
      return true;
    }

    function recordLocalEvent(eventName) {
      if (Object.prototype.hasOwnProperty.call(localEvents, eventName)) {
        localEvents[eventName] += 1;
      }
    }

    function getLocalSummary() {
      const user = getAuthUser();
      if (!isHistoryEnabled()) {
        return {
          enabled: false,
          user: null,
          readingCount: 0,
          starCount: 0,
          moodCount: 0,
          capsuleCount: 0,
          unlockedCount: getUnlockedCardIds().length,
          latestAffirmation: "",
          theme: getTheme()
        };
      }
      const readings = safeReadArray(KEYS.READINGS);
      const affirmations = safeReadArray(KEYS.AFFIRMATIONS);
      const stars = safeReadArray(KEYS.STARS);
      const moods = safeReadArray(KEYS.MOOD_LOGS);
      const capsules = safeReadArray(KEYS.CAPSULES);
      return {
        enabled: true,
        user: user,
        readingCount: readings.length,
        starCount: stars.length,
        moodCount: moods.length,
        capsuleCount: capsules.length,
        unlockedCount: getUnlockedCardIds().length,
        latestAffirmation: affirmations.length > 0 ? affirmations[0].text : (readings[0] ? readings[0].affirmation : ""),
        theme: getTheme()
      };
    }

    return {
      KEYS: KEYS,
      MAX_READINGS: MAX_READINGS,
      getTheme: getTheme,
      setTheme: setTheme,
      isHistoryEnabled: isHistoryEnabled,
      setHistoryEnabled: setHistoryEnabled,
      recordUnlockedCards: recordUnlockedCards,
      getUnlockedCardsMap: getUnlockedCardsMap,
      getUnlockedCardIds: getUnlockedCardIds,
      mergeUnlockedCardsMap: mergeUnlockedCardsMap,
      saveReading: saveReading,
      attachDriveUrlToReading: attachDriveUrlToReading,
      getSavedReadings: getSavedReadings,
      mergeRemoteReadings: mergeRemoteReadings,
      saveMoodLog: saveMoodLog,
      getMoodLogs: getMoodLogs,
      mergeRemoteMoodLogs: mergeRemoteMoodLogs,
      saveSkyLantern: saveSkyLantern,
      getSkyLanterns: getSkyLanterns,
      saveTimeCapsule: saveTimeCapsule,
      getTimeCapsules: getTimeCapsules,
      getSelectedSkinId: getSelectedSkinId,
      setSelectedSkinId: setSelectedSkinId,
      getQuestChecks: getQuestChecks,
      toggleQuestDayCheck: toggleQuestDayCheck,
      saveDreamEntry: saveDreamEntry,
      getDreamEntries: getDreamEntries,
      saveChosenAction: saveChosenAction,
      toggleActionCompleted: toggleActionCompleted,
      getSavedActions: getSavedActions,
      saveFavoriteAffirmation: saveFavoriteAffirmation,
      getFavoriteAffirmations: getFavoriteAffirmations,
      saveJournalNote: saveJournalNote,
      getSavedJournals: getSavedJournals,
      saveGratitudeStar: saveGratitudeStar,
      getGratitudeStars: getGratitudeStars,
      mergeRemoteGratitudeStars: mergeRemoteGratitudeStars,
      getAuthUser: getAuthUser,
      setAuthUser: setAuthUser,
      clearAuthUser: clearAuthUser,
      getLocalAccounts: getLocalAccounts,
      upsertLocalAccount: upsertLocalAccount,
      getWorkspaceConfig: getWorkspaceConfig,
      setWorkspaceConfig: setWorkspaceConfig,
      enqueueSyncItem: enqueueSyncItem,
      getSyncQueue: getSyncQueue,
      clearSyncQueue: clearSyncQueue,
      clearAllHistory: clearAllHistory,
      recordLocalEvent: recordLocalEvent,
      getLocalEventsSnapshot: function () {
        return Object.assign({}, localEvents);
      },
      wasRecoveredFromCorruption: function () {
        return recoveredFromCorruption;
      },
      getLocalSummary: getLocalSummary
    };
  }

  return {
    createStorageService: createStorageService,
    KEYS: KEYS
  };
});
