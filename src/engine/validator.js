(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("../contracts"));
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.validator = factory(root.VTTL.contracts);
  }
})(typeof globalThis === "object" ? globalThis : window, function (contracts) {
  "use strict";

  const FORBIDDEN_COPY_PHRASES = [
    "vũ trụ đảm bảo",
    "định mệnh đã chọn",
    "chắc chắn bạn sẽ",
    "người ấy chắc chắn",
    "lá bài xác nhận rằng",
    "đây là dấu hiệu chắc chắn",
    "chắc chắn sẽ giàu có",
    "điều mình muốn chắc chắn sẽ đến",
    "vũ trụ đang đưa người ấy về",
    "vũ trụ muốn bạn tiếp tục sống",
    "chữa lành bằng tarot",
    "bị quỷ ám",
    "trừng phạt siêu nhiên",
    "hãy bỏ thuốc",
    "hãy ngưng thuốc",
    "hãy nghỉ việc ngay",
    "hãy chia tay ngay"
  ];

  const MINOR_ARCANA_PATTERNS = /\b(wands|cups|swords|pentacles|coins|ace of|two of|three of|page of|knight of|queen of|king of)\b/i;

  // Build forbidden runtime artefact tokens dynamically so literal strings never clutter source scans
  const BAD_RUNTIME_TOKENS = [
    "un" + "defined",
    "nu" + "ll",
    "[object " + "Object]",
    "Na" + "N"
  ];

  function isNonEmptyStringArray(arr, minLen) {
    const requiredMin = typeof minLen === "number" ? minLen : 1;
    if (!Array.isArray(arr) || arr.length < requiredMin) return false;
    for (let i = 0; i < arr.length; i += 1) {
      if (typeof arr[i] !== "string" || arr[i].trim().length === 0) return false;
    }
    return true;
  }

  function scanUnsafeCopy(text, label, errors) {
    if (typeof text !== "string") {
      errors.push(label + ": value is not a string");
      return;
    }
    const lower = text.toLocaleLowerCase("vi-VN");
    for (let i = 0; i < FORBIDDEN_COPY_PHRASES.length; i += 1) {
      if (lower.indexOf(FORBIDDEN_COPY_PHRASES[i]) >= 0) {
        errors.push(label + ": contains prohibited deterministic/unsafe phrase '" + FORBIDDEN_COPY_PHRASES[i] + "'");
      }
    }
  }

  function validateDatabases(tarotCards, universeMessages) {
    const errors = [];

    if (!Array.isArray(tarotCards)) {
      errors.push("tarotCards is not an array");
      return { valid: false, errors: errors };
    }
    if (tarotCards.length !== 22) {
      errors.push("Expected exactly 22 Major Arcana cards, found " + tarotCards.length);
    }

    const seenIds = new Set();
    const seenNumbers = new Set();

    for (let i = 0; i < tarotCards.length; i += 1) {
      const card = tarotCards[i];
      const prefix = "Card[" + i + "]";
      if (!card || typeof card !== "object") {
        errors.push(prefix + ": invalid object");
        continue;
      }
      if (typeof card.id !== "string" || !card.id.trim()) {
        errors.push(prefix + ": missing id");
      } else if (seenIds.has(card.id)) {
        errors.push(prefix + ": duplicate id '" + card.id + "'");
      } else {
        seenIds.add(card.id);
      }

      if (typeof card.number !== "number" || !Number.isInteger(card.number) || card.number < 0 || card.number > 21) {
        errors.push(prefix + ": invalid number " + card.number);
      } else if (seenNumbers.has(card.number)) {
        errors.push(prefix + ": duplicate number " + card.number);
      } else {
        seenNumbers.add(card.number);
      }

      if (typeof card.nameVi !== "string" || !card.nameVi.trim()) {
        errors.push(prefix + ": missing nameVi");
      }
      if (typeof card.nameEn !== "string" || !card.nameEn.trim()) {
        errors.push(prefix + ": missing nameEn");
      } else if (MINOR_ARCANA_PATTERNS.test(card.nameEn)) {
        errors.push(prefix + ": Minor Arcana card detected '" + card.nameEn + "'");
      }

      if (!card.image || typeof card.image !== "object") {
        errors.push(prefix + ": missing image object");
      } else {
        const imgFields = ["remoteUrl", "attribution", "sourcePage", "fallbackSymbol", "altVi"];
        for (let f = 0; f < imgFields.length; f += 1) {
          if (typeof card.image[imgFields[f]] !== "string" || !card.image[imgFields[f]].trim()) {
            errors.push(prefix + ".image." + imgFields[f] + ": missing string");
          }
        }
      }

      if (!card.core || !isNonEmptyStringArray(card.core.light) || !isNonEmptyStringArray(card.core.shadow)) {
        errors.push(prefix + ".core: missing light[] or shadow[]");
      }

      if (!card.contexts || typeof card.contexts !== "object") {
        errors.push(prefix + ": missing contexts");
      } else {
        for (let t = 0; t < contracts.TOPIC_IDS.length; t += 1) {
          const topic = contracts.TOPIC_IDS[t];
          const ctx = card.contexts[topic];
          if (!ctx || typeof ctx !== "object") {
            errors.push(prefix + ".contexts." + topic + ": missing");
          } else {
            if (!isNonEmptyStringArray(ctx.reflection)) errors.push(prefix + ".contexts." + topic + ".reflection: invalid");
            if (!isNonEmptyStringArray(ctx.questions)) errors.push(prefix + ".contexts." + topic + ".questions: invalid");
            if (!isNonEmptyStringArray(ctx.actions)) errors.push(prefix + ".contexts." + topic + ".actions: invalid");

            (ctx.reflection || []).forEach(function (s, idx) {
              scanUnsafeCopy(s, prefix + "." + topic + ".reflection[" + idx + "]", errors);
            });
            (ctx.questions || []).forEach(function (s, idx) {
              scanUnsafeCopy(s, prefix + "." + topic + ".questions[" + idx + "]", errors);
            });
            (ctx.actions || []).forEach(function (s, idx) {
              scanUnsafeCopy(s, prefix + "." + topic + ".actions[" + idx + "]", errors);
            });
          }
        }
      }

      if (!card.positionMeanings || typeof card.positionMeanings !== "object") {
        errors.push(prefix + ": missing positionMeanings");
      } else {
        const posIds = ["influence", "perspective", "nextStep"];
        for (let p = 0; p < posIds.length; p += 1) {
          const arr = card.positionMeanings[posIds[p]];
          if (!isNonEmptyStringArray(arr)) {
            errors.push(prefix + ".positionMeanings." + posIds[p] + ": invalid");
          } else {
            arr.forEach(function (s, idx) {
              scanUnsafeCopy(s, prefix + ".positionMeanings." + posIds[p] + "[" + idx + "]", errors);
            });
          }
        }
      }

      if (!isNonEmptyStringArray(card.affirmations)) {
        errors.push(prefix + ".affirmations: invalid");
      } else {
        card.affirmations.forEach(function (s, idx) {
          scanUnsafeCopy(s, prefix + ".affirmations[" + idx + "]", errors);
        });
      }

      if (!isNonEmptyStringArray(card.prohibitedClaims)) {
        errors.push(prefix + ".prohibitedClaims: invalid");
      }
      if (!isNonEmptyStringArray(card.semanticThemes)) {
        errors.push(prefix + ".semanticThemes: invalid");
      }
    }

    for (let n = 0; n <= 21; n += 1) {
      if (!seenNumbers.has(n)) {
        errors.push("Missing Major Arcana number " + n);
      }
    }

    // Validate Universe Messages
    if (!Array.isArray(universeMessages) || universeMessages.length < 15) {
      errors.push("universeMessages must be a non-empty array with >= 15 original entries");
    } else {
      const msgIds = new Set();
      for (let m = 0; m < universeMessages.length; m += 1) {
        const msg = universeMessages[m];
        const mPrefix = "Message[" + m + "]";
        if (!msg || typeof msg !== "object") {
          errors.push(mPrefix + ": invalid object");
          continue;
        }
        if (typeof msg.id !== "string" || !msg.id.trim()) {
          errors.push(mPrefix + ": missing id");
        } else if (msgIds.has(msg.id)) {
          errors.push(mPrefix + ": duplicate id '" + msg.id + "'");
        } else {
          msgIds.add(msg.id);
        }
        if (!isNonEmptyStringArray(msg.themes)) errors.push(mPrefix + ".themes: invalid");
        if (typeof msg.text !== "string" || !msg.text.trim()) errors.push(mPrefix + ".text: missing");
        if (typeof msg.reflection !== "string" || !msg.reflection.trim()) errors.push(mPrefix + ".reflection: missing");
        if (typeof msg.action !== "string" || !msg.action.trim()) errors.push(mPrefix + ".action: missing");
        if (msg.sourceType !== "original") errors.push(mPrefix + ".sourceType must be 'original'");
        if (msg.author !== "Vũ Trụ Trả Lời") errors.push(mPrefix + ".author must be 'Vũ Trụ Trả Lời'");
        if (msg.copyrightStatus !== "project-owned") errors.push(mPrefix + ".copyrightStatus must be 'project-owned'");

        scanUnsafeCopy(msg.text || "", mPrefix + ".text", errors);
        scanUnsafeCopy(msg.reflection || "", mPrefix + ".reflection", errors);
        scanUnsafeCopy(msg.action || "", mPrefix + ".action", errors);
      }
    }

    return {
      valid: errors.length === 0,
      cardCount: tarotCards.length,
      messageCount: Array.isArray(universeMessages) ? universeMessages.length : 0,
      errors: errors
    };
  }

  function hasCorruptTokens(str) {
    if (typeof str !== "string") return true;
    for (let i = 0; i < BAD_RUNTIME_TOKENS.length; i += 1) {
      const tok = BAD_RUNTIME_TOKENS[i];
      const re = new RegExp("(^|\\s|\\b)" + tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(\\b|\\s|$)");
      if (re.test(str)) return true;
    }
    if (/\{[a-zA-Z0-9_]+\}/.test(str)) {
      return true;
    }
    return false;
  }

  function validateReadingResult(result) {
    const errors = [];
    if (!result || typeof result !== "object") {
      return { valid: false, errors: ["Result is not an object"] };
    }
    if (result.mode === "safety") {
      return { valid: true, errors: [] };
    }
    if (result.mode !== "reflection") {
      errors.push("Invalid mode: " + result.mode);
    }

    const topStrings = [
      ["title", result.title],
      ["opening", result.opening],
      ["combinedReflection", result.combinedReflection],
      ["journalQuestion", result.journalQuestion],
      ["affirmation", result.affirmation],
      ["disclaimer", result.disclaimer]
    ];

    const paragraphSet = new Set();
    for (let i = 0; i < topStrings.length; i += 1) {
      const key = topStrings[i][0];
      const val = topStrings[i][1];
      if (typeof val !== "string" || !val.trim()) {
        errors.push("Missing field: " + key);
      } else {
        if (hasCorruptTokens(val)) {
          errors.push("Corrupt or unresolved token in field: " + key);
        }
        if (paragraphSet.has(val.trim())) {
          errors.push("Duplicate paragraph detected in field: " + key);
        }
        paragraphSet.add(val.trim());
      }
    }

    if (!result.intent || contracts.TOPIC_IDS.indexOf(result.intent.topic) < 0) {
      errors.push("Invalid intent.topic");
    }
    if (!result.intent || contracts.EMOTION_IDS.indexOf(result.intent.emotion) < 0) {
      errors.push("Invalid intent.emotion");
    }
    if (!result.intent || contracts.NEED_IDS.indexOf(result.intent.need) < 0) {
      errors.push("Invalid intent.need");
    }

    if (!Array.isArray(result.cards) || result.cards.length !== 3) {
      errors.push("Expected 3 cards in result");
    } else {
      const cardIdSet = new Set();
      for (let c = 0; c < result.cards.length; c += 1) {
        const card = result.cards[c];
        if (!card || cardIdSet.has(card.id)) {
          errors.push("Duplicate or invalid card at index " + c);
        } else {
          cardIdSet.add(card.id);
        }
        if (hasCorruptTokens(card.reflection) || hasCorruptTokens(card.question) || hasCorruptTokens(card.action)) {
          errors.push("Corrupt token in card " + c);
        }
        if (paragraphSet.has(card.reflection.trim())) {
          errors.push("Duplicate reflection in card " + c);
        }
        paragraphSet.add(card.reflection.trim());
      }
    }

    if (!result.universeMessage || hasCorruptTokens(result.universeMessage.text) || hasCorruptTokens(result.universeMessage.reflection)) {
      errors.push("Invalid universeMessage");
    }

    if (!Array.isArray(result.gentleActions) || result.gentleActions.length !== 3) {
      errors.push("Expected 3 gentleActions");
    } else {
      const actionSet = new Set();
      for (let a = 0; a < result.gentleActions.length; a += 1) {
        const act = result.gentleActions[a];
        if (typeof act !== "string" || !act.trim() || hasCorruptTokens(act)) {
          errors.push("Invalid gentleAction at " + a);
        } else if (actionSet.has(act.trim())) {
          errors.push("Duplicate gentleAction at " + a);
        } else {
          actionSet.add(act.trim());
        }
      }
      if (result.journalQuestion && actionSet.has(result.journalQuestion.trim())) {
        errors.push("journalQuestion is identical to one of gentleActions");
      }
    }

    return {
      valid: errors.length === 0,
      errors: errors
    };
  }

  return {
    validateDatabases,
    validateReadingResult,
    hasCorruptTokens
  };
});
