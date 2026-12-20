"use strict";

const CACHE_NAME = "vu-tru-tra-loi-static-v5-1";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./src/styles/main.css?v=5.1",
  "./src/cloudConfig.js?v=5.1",
  "./src/contracts.js?v=5.1",
  "./src/data/tarotCards.js?v=5.1",
  "./src/data/universeMessages.js?v=5.1",
  "./src/data/ultimateContent.js?v=5.1",
  "./src/engine/normalizer.js?v=5.1",
  "./src/engine/safetyEngine.js?v=5.1",
  "./src/engine/intentClassifier.js?v=5.1",
  "./src/engine/randomEngine.js?v=5.1",
  "./src/engine/reflectionComposer.js?v=5.1",
  "./src/engine/recommendationEngine.js?v=5.1",
  "./src/engine/validator.js?v=5.1",
  "./src/services/soundEngine.js?v=5.1",
  "./src/services/cosmicCanvasEngine.js?v=5.1",
  "./src/services/storageService.js?v=5.1",
  "./src/services/cloudWorkspaceService.js?v=5.1",
  "./src/services/pdfAndShareService.js?v=5.1",
  "./src/ui/app.js?v=5.1"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.allSettled(
        STATIC_ASSETS.map(function (assetUrl) {
          return cache.add(assetUrl);
        })
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) {
            return k !== CACHE_NAME;
          })
          .map(function (k) {
            return caches.delete(k);
          })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// Network-first for HTML & JS so new GitHub/Cloudflare deployments appear immediately;
// automatically falls back to cached copy when offline.
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  event.respondWith(
    self.fetch(event.request)
      .then(function (resp) {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, clone);
          }).catch(function () {});
        }
        return resp;
      })
      .catch(function () {
        return caches.match(event.request);
      })
  );
});
