/* 離線支援：打開過一次網站後，沒網路也能看行程。
   修改網站檔案後，把 VERSION 數字加 1，手機才會拿到新版。 */
var VERSION = 'bangkok-2026-v12';
var SHELL = [
  './', 'index.html', 'css/style.css', 'manifest.webmanifest',
  'js/data.js', 'js/store.js', 'js/ui.js', 'js/app.js',
  'js/pages/home.js', 'js/pages/convention.js', 'js/pages/explore.js', 'js/pages/transit.js', 'js/pages/tools.js', 'js/pages/memories.js',
  'images/logo.jpg', 'images/hotel/exterior.jpg', 'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (/open-meteo\.com|er-api\.com/.test(url.hostname)) return;   // 天氣、匯率一律走網路
  // 網站檔案：network-first，有網路就拿最新版，沒網路（或等 3 秒沒回應）才用快取
  if (url.origin === location.origin) {
    e.respondWith(caches.open(VERSION).then(function (cache) {
      var fromCache = function () { return cache.match(req, { ignoreSearch: true }).then(function (hit) { return hit || cache.match('index.html'); }); };
      var net = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (res) {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      });
      var timeout = new Promise(function (resolve) { setTimeout(resolve, 3000); }).then(fromCache);
      return Promise.race([net.catch(fromCache), timeout.then(function (hit) { return hit || net; })]);
    }));
    return;
  }
  // 字型：先用快取
  if (/fonts\.(googleapis|gstatic)\.com/.test(url.hostname)) {
    e.respondWith(caches.open(VERSION).then(function (cache) {
      return cache.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; });
      });
    }));
  }
});
