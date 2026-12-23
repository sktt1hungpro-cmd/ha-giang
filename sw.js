/* Lưu toàn bộ app vào máy để mở được khi không có mạng.
   Đổi VERSION mỗi lần cập nhật nội dung. */
var VERSION = 'hagiang-v6';
var FILES = ['./', 'index.html', 'app.css', 'app.js', 'data.js', 'route.js', 'photos.js', 'poses.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
var PHOTOS = ['bacsum', 'cho', 'congtroi', 'd-bacsum', 'd-congtroi', 'd-dongvan', 'd-km0', 'd-lolo', 'd-lungcu', 'd-mapileng', 'd-nuidoi', 'd-pao', 'd-rungthong', 'd-thamma', 'd-tusan', 'd-vuameo', 'dongvan', 'h-bangden', 'h-bosong', 'h-cai', 'h-cailung', 'h-chieuthung', 'h-congcho', 'h-coto', 'h-cua', 'h-cuas', 'h-dao', 'h-daomai', 'h-dochai', 'h-docxa', 'h-duongdeo', 'h-giotay', 'h-hemnuoc', 'h-hiennha', 'h-hoagao', 'h-hoaxuan', 'h-km0', 'h-kmmot', 'h-langco', 'h-langda', 'h-maynui', 'h-namnhin', 'h-ngam', 'h-ngoida', 'h-ngoidao', 'h-nha1', 'h-nha2', 'h-nhasan', 'h-nhin', 'h-nhomnho', 'h-nuichop', 'h-nuinhon', 'h-om', 'h-sanpho', 'h-suoi', 'h-thong1', 'h-thong2', 'h-thunglung', 'h-thuyennho', 'h-tron', 'h-xedo', 'hg', 'km0', 'lolo', 'lungcu', 'lungkhuy', 'lungtam', 'mapileng', 'meovac', 'nuidoi', 'pao', 'phocao', 'rungthong', 'tamson', 'thamma', 'tusan', 'vuameo', 'yenminh'].map(function (f) { return 'photos/' + f + '.webp'; });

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
