(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.normalizer = factory();
  }
})(typeof globalThis === "object" ? globalThis : window, function () {
  "use strict";

  const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g;
  const MULTI_SPACE_RE = /\s+/g;
  const PUNCT_EDGE_RE = /[.,!?;:()[\]{}"'“”‘’…/\\|~`@#$%^&*+=<>_-]+/g;

  const MAX_HARD_CAP = 5000;
  const RECOMMENDED_LIMIT = 1200;

  function countUnicodeChars(str) {
    if (typeof str !== "string" || !str) return 0;
    return Array.from(str).length;
  }

  function clampUnicodeChars(str, maxChars) {
    if (typeof str !== "string" || !str) return "";
    const chars = Array.from(str);
    if (chars.length <= maxChars) return str;
    return chars.slice(0, maxChars).join("");
  }

  function stripVietnameseAccents(str) {
    if (typeof str !== "string" || !str) return "";
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .normalize("NFC");
  }

  function normalizeVietnameseInput(rawInput) {
    const safeRaw = typeof rawInput === "string" ? rawInput : "";
    const withoutControls = safeRaw.replace(CONTROL_CHARS_RE, " ");
    const nfc = withoutControls.normalize("NFC");
    const originalCharCount = countUnicodeChars(nfc.trim());
    const wasTruncated = originalCharCount > MAX_HARD_CAP;
    const clamped = clampUnicodeChars(nfc, MAX_HARD_CAP);

    const cleanDisplay = clamped.replace(/[ \t]+/g, " ").trim();
    const lowered = cleanDisplay.toLocaleLowerCase("vi-VN");
    const normalized = lowered
      .replace(PUNCT_EDGE_RE, " ")
      .replace(MULTI_SPACE_RE, " ")
      .trim();

    const asciiFolded = stripVietnameseAccents(normalized)
      .replace(MULTI_SPACE_RE, " ")
      .trim();

    return {
      cleanDisplay,
      normalized,
      asciiFolded,
      charCount: countUnicodeChars(cleanDisplay),
      originalCharCount,
      exceededRecommended: originalCharCount > RECOMMENDED_LIMIT,
      wasTruncated,
      isEmpty: normalized.length === 0
    };
  }

  return {
    RECOMMENDED_LIMIT,
    MAX_HARD_CAP,
    countUnicodeChars,
    clampUnicodeChars,
    stripVietnameseAccents,
    normalizeVietnameseInput
  };
});
