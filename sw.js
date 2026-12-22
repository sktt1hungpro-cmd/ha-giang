/* Lưu toàn bộ app vào máy để mở được khi không có mạng.
   Đổi VERSION mỗi lần cập nhật nội dung. */
var VERSION = 'hagiang-v5';
var FILES = ['./', 'index.html', 'app.css', 'app.js', 'data.js', 'route.js', 'photos.js', 'poses.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
var PHOTOS = ['bacsum', 'cho', 'congtroi', 'd-bacsum', 'd-congtroi', 'd-dongvan', 'd-km0', 'd-lolo', 'd-lungcu', 'd-mapileng', 'd-nuidoi', 'd-pao', 'd-rungthong', 'd-thamma', 'd-tusan', 'd-vuameo', 'dongvan', 'hg', 'km0', 'lolo', 'lungcu', 'lungkhuy', 'lungtam', 'mapileng', 'meovac', 'nuidoi', 'pao', 'phocao', 'r-back', 'r-hat', 'r-hold', 'r-hug', 'r-open', 'r-sit', 'r-sit2', 'r-up', 'r-up4', 'r-walk', 'rungthong', 'tamson', 'thamma', 'tusan', 'vuameo', 'yenminh'].map(function (f) { return 'photos/' + f + '.webp'; });

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(FILES.concat(PHOTOS).map(function (f) { return new Request(f, { cache: 'reload' }); }));   // luôn lấy bản mới từ mạng
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('hagiang-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Chỉ lấy từ máy (mọi file cùng một phiên bản). Không có trong máy mới hỏi mạng.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) { return hit || fetch(e.request); });
  }));
});
