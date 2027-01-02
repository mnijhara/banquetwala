// Banquetwala service worker — v22 (post-launch, banquetwala.online)
// Versioned cache: bump CACHE_VERSION on every release that changes
// styles.css / app.js / search-index.js / icons, otherwise returning
// visitors keep the old static assets until the cache expires.
// HTML is network-first, so page/content edits show immediately when
// online; the cache is only an offline fallback.
var CACHE_VERSION = "v22";
var STATIC_CACHE = "banquetwala-static-" + CACHE_VERSION;
var PAGE_CACHE = "banquetwala-pages-" + CACHE_VERSION;
var PRECACHE = [
  "./",
  "index.html",
  "offline.html",
  "styles.css?v=22",
  "app.js?v=22",
  "icon.svg",
  "manifest.webmanifest"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(function (cache) { return cache.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== STATIC_CACHE && key !== PAGE_CACHE) return caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // source links etc: network only

  var isPage = req.mode === "navigate" ||
    (req.headers.get("accept") || "").indexOf("text/html") !== -1;

  if (isPage) {
    // Network-first for HTML; fall back to cached page, then offline.html
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(PAGE_CACHE).then(function (cache) { cache.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match("offline.html");
        });
      })
    );
    return;
  }

  // Network-first for CSS/JS so redesigns never serve stale styles
  // (v22 fix: phone showed new HTML with old cached CSS). Cache is
  // only an offline fallback. Other static assets stay cache-first.
  var isCode = /\.(css|js)$/.test(url.pathname);
  if (isCode) {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(STATIC_CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true });
      })
    );
    return;
  }
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(STATIC_CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      });
    })
  );
});
