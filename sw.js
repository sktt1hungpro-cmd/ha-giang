/* Lưu toàn bộ app vào máy để mở được khi không có mạng.
   Đổi VERSION mỗi lần cập nhật nội dung. */
var VERSION = 'hagiang-v2';
var FILES = ['./', './index.html', './data.js', './route.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('hagiang-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Chỉ xử lý file của app (cùng địa chỉ). Lấy từ máy trước, có mạng thì cập nhật ngầm.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(e.request).then(function (r) { if (r && r.ok) c.put(e.request.url.split('?')[0], r.clone()); return r; }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});
