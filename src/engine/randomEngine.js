(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.VTTL = root.VTTL || {};
    root.VTTL.randomEngine = factory();
  }
})(typeof globalThis === "object" ? globalThis : window, function () {
  "use strict";

  function getCryptoObj() {
    if (typeof window === "object" && window && window.crypto && typeof window.crypto.getRandomValues === "function") {
      return window.crypto;
    }
    if (typeof globalThis === "object" && globalThis && globalThis.crypto && typeof globalThis.crypto.getRandomValues === "function") {
      return globalThis.crypto;
    }
    return null;
  }

  function secureRandomIndex(maxExclusive) {
    const n = Math.floor(Number(maxExclusive));
    if (!Number.isFinite(n) || n <= 1) {
      return 0;
    }
    const cryptoObj = getCryptoObj();
    if (cryptoObj) {
      const maxUint32 = 0xffffffff;
      const limit = maxUint32 - (maxUint32 % n);
      const buf = new Uint32Array(1);
      let guard = 0;
      while (guard < 32) {
        cryptoObj.getRandomValues(buf);
        if (buf[0] < limit) {
          return buf[0] % n;
        }
        guard += 1;
      }
      return buf[0] % n;
    }
    return Math.floor(Math.random() * n);
  }

  function shuffleArray(items) {
    const copy = Array.isArray(items) ? items.slice() : [];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = secureRandomIndex(i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function drawUniqueCards(deck, count) {
    const targetCount = typeof count === "number" && count > 0 ? Math.floor(count) : 3;
    if (!Array.isArray(deck) || deck.length < targetCount) {
      throw new Error("Deck does not have enough cards to draw unique spread.");
    }
    const pool = deck.slice();
    const chosen = [];
    const seenIds = new Set();

    while (chosen.length < targetCount && pool.length > 0) {
      const idx = secureRandomIndex(pool.length);
      const card = pool.splice(idx, 1)[0];
      if (card && !seenIds.has(card.id)) {
        seenIds.add(card.id);
        chosen.push(card);
      }
    }

    if (chosen.length !== targetCount) {
      throw new Error("Unable to draw unique cards.");
    }
    return chosen;
  }

  function pickUniqueFromPool(candidates, usedSet) {
    const list = Array.isArray(candidates) ? candidates.filter(function (x) {
      return typeof x === "string" && x.trim().length > 0;
    }) : [];
    if (list.length === 0) {
      return "";
    }
    const unused = usedSet
      ? list.filter(function (item) {
          return !usedSet.has(item.trim());
        })
      : list;
    const pool = unused.length > 0 ? unused : list;
    const picked = pool[secureRandomIndex(pool.length)].trim();
    if (usedSet) {
      usedSet.add(picked);
    }
    return picked;
  }

  return {
    secureRandomIndex,
    shuffleArray,
    drawUniqueCards,
    pickUniqueFromPool
  };
});
