/* ============================================================
   DÁNG CHỤP VẼ TRÊN ẢNH và TREND
   Khung vẽ rộng 375, cao 469 (ảnh dọc 4:5) hoặc h riêng.
   f: [dáng, x, y chân, cỡ, lật?]   line: nét đứt vàng   tag: [x, y, số]   lab: [x, y, chữ]
   s: đúng 3 câu ngắn, khớp số 1-2-3.
   Dáng do mình soạn theo nguyên tắc chụp ảnh chung, chưa chụp thử tại chỗ.
   ============================================================ */
(function () {
'use strict';
/* ---------- dáng người: khớp nối, gốc (0,0) ở chân, cao khoảng 100 ---------- */
var M = { hd: [0, -92], sh: [[-8, -78], [8, -78]], hp: [[-5, -46], [5, -46]], kn: [[-6, -23], [6, -23]], ft: [[-7, 0], [7, 0]], el: [[-13, -62], [13, -62]], ha: [[-14, -46], [14, -46]] };
var G = { g: 1, hd: [0, -86], sh: [[-7, -73], [7, -73]], hp: [[-5, -46], [5, -46]], kn: [[-4, -20], [4, -20]], ft: [[-5, 0], [5, 0]], el: [[-12, -58], [12, -58]], ha: [[-13, -44], [13, -44]] };
var SM = { hd: [0, -58], sh: [[-9, -43], [9, -43]], hp: [[-7, -9], [7, -9]], kn: [[-19, -9], [19, -9]], ft: [[-6, -1], [6, -1]], el: [[-13, -27], [13, -27]], ha: [[-15, -9], [15, -9]] };
var SG = { g: 1, sit: 1, hd: [0, -54], sh: [[-7, -40], [7, -40]], hp: [[-6, -9], [6, -9]], kn: [[-16, -8], [16, -8]], ft: [[-5, -1], [5, -1]], el: [[-11, -26], [11, -26]], ha: [[-13, -9], [13, -9]] };
function mk(b, o) { var r = {}, k; for (k in b) r[k] = b[k]; for (k in o) r[k] = o[k]; return r; }
var P = {
  m: mk(M, { over: [0, 1], el: [[-15, -63], [15, -63]], ha: [[-8, -48], [8, -48]] }), g: G,
  mHold: mk(M, { el: [[-13, -62], [14, -62]], ha: [[-9, -48], [20, -46]] }), gHold: mk(G, { el: [[-13, -59], [12, -58]], ha: [[-20, -46], [10, -44]] }),
  mPoint: mk(M, { el: [[-14, -90], [14, -62]], ha: [[-30, -101], [20, -46]] }),
  mUp: mk(M, { el: [[-18, -88], [18, -88]], ha: [[-22, -108], [22, -108]] }), gUp: mk(G, { el: [[-17, -84], [17, -84]], ha: [[-21, -103], [21, -103]] }),
  mOpen: mk(M, { el: [[-24, -78], [24, -78]], ha: [[-41, -83], [41, -83]] }), gOpen: mk(G, { el: [[-21, -73], [21, -73]], ha: [[-37, -79], [37, -79]] }),
  mLink: mk(M, { el: [[-20, -74], [20, -74]], ha: [[-34, -74], [34, -74]] }), gLink: mk(G, { el: [[-19, -71], [19, -71]], ha: [[-32, -75], [32, -75]] }),
  mWalk: mk(M, { kn: [[-11, -24], [9, -25]], ft: [[-19, -3], [15, 0]], el: [[-16, -63], [15, -62]], ha: [[-10, -49], [20, -47]] }), gWalk: mk(G, { kn: [[-9, -21], [8, -22]], ft: [[-15, -2], [13, 0]], el: [[-13, -59], [13, -58]], ha: [[-20, -46], [18, -46]] }),
  gHat: mk(G, { hat: 1, el: [[-12, -58], [18, -80]], ha: [[-9, -46], [9, -97]] }), mFold: mk(M, { over: [0, 1], el: [[-15, -62], [15, -62]], ha: [[5, -61], [-5, -58]] }), gFold: mk(G, { over: [0, 1], el: [[-13, -58], [13, -58]], ha: [[5, -58], [-5, -55]] }),
  mHeart: mk(M, { el: [[-13, -62], [17, -97]], ha: [[-10, -47], [23, -113]] }), gHeart: mk(G, { el: [[-16, -90], [12, -58]], ha: [[-22, -109], [10, -45]] }),
  mChest: mk(M, { over: [1], el: [[-13, -62], [15, -64]], ha: [[-13, -46], [-2, -69]] }), gChest: mk(G, { over: [1], el: [[-12, -58], [14, -60]], ha: [[-13, -44], [-2, -64]] }),
  mSky: mk(M, { el: [[-13, -62], [15, -93]], ha: [[-13, -46], [25, -110]] }), gSky: mk(G, { el: [[-12, -58], [14, -88]], ha: [[-13, -44], [23, -104]] }),
  gV: mk(G, { v: 1, el: [[-12, -58], [15, -88]], ha: [[-9, -46], [21, -106]] }), mFlag: mk(M, { flag: 1, el: [[-13, -62], [17, -86]], ha: [[-10, -48], [24, -100]] }),
  mJump: mk(M, { air: 16, kn: [[-13, -30], [13, -30]], ft: [[-19, -12], [19, -12]], el: [[-18, -88], [18, -88]], ha: [[-23, -108], [23, -108]] }), gJump: mk(G, { air: 16, kn: [[-11, -26], [11, -26]], ft: [[-16, -9], [16, -9]], el: [[-17, -84], [17, -84]], ha: [[-21, -103], [21, -103]] }),
  mSit: SM, gSit: SG, mSitL: mk(SM, { hd: [4, -57] }), gSitL: mk(SG, { hd: [-6, -53] }),
  mSitUp: mk(SM, { el: [[-19, -53], [19, -53]], ha: [[-23, -72], [23, -72]] }), gSitUp: mk(SG, { el: [[-17, -50], [17, -50]], ha: [[-21, -68], [21, -68]] }), gSitV: mk(SG, { v: 1, el: [[-11, -26], [15, -53]], ha: [[-13, -9], [21, -70]] }),
  mFall: mk(SM, { hd: [19, -53], sh: [[2, -43], [18, -37]], el: [[-6, -53], [27, -24]], ha: [[-14, -66], [31, -9]] }), gFall: mk(SG, { hd: [18, -49], sh: [[2, -40], [15, -35]], el: [[-5, -49], [23, -23]], ha: [[-12, -62], [27, -9]] }),
  mHelm: mk(M, { helm: 1, el: [[-18, -72], [18, -88]], ha: [[-26, -58], [24, -106]] }), gHelm: mk(G, { helm: 1, el: [[-17, -84], [16, -66]], ha: [[-23, -101], [25, -54]] })
};
var OUT = '#1F2421';
function r1(n) { return Math.round(n * 10) / 10; }
function body(p, x, y, s, fl, w, c) {
  var X = function (a) { return r1(x + (fl ? -a[0] : a[0]) * s) + ',' + r1(y + (a[1] - (p.air || 0)) * s); }, h = '';
  [[p.sh[0], p.el[0], p.ha[0], 6.4], [p.sh[1], p.el[1], p.ha[1], 6.4], [p.hp[0], p.kn[0], p.ft[0], 8], [p.hp[1], p.kn[1], p.ft[1], 8]].forEach(function (l) { h += '<polyline points="' + X(l[0]) + ' ' + X(l[1]) + ' ' + X(l[2]) + '" stroke-width="' + r1(l[3] * s + w) + '"/>'; });
  var t = p.g && !p.sit ? [p.sh[0], p.sh[1], [6, -52], [13, -26], [-13, -26], [-6, -52]] : [p.sh[0], p.sh[1], p.hp[1], p.hp[0]];
  h += '<polygon points="' + t.map(X).join(' ') + '" fill="' + c + '" stroke-width="' + r1(6 * s + w) + '"/>';
  if (p.g) h += '<polygon points="' + [[p.hd[0] - 5, p.hd[1]], [p.hd[0] - 6, p.hd[1] + 17], [p.hd[0] + 6, p.hd[1] + 17], [p.hd[0] + 5, p.hd[1]]].map(X).join(' ') + '" fill="' + c + '" stroke-width="' + r1(4 * s + w) + '"/>';
  if (p.v) h += '<path d="M' + X(p.ha[1]) + 'L' + X([p.ha[1][0] - 4, p.ha[1][1] - 11]) + 'M' + X(p.ha[1]) + 'L' + X([p.ha[1][0] + 5, p.ha[1][1] - 11]) + '" stroke-width="' + r1(3 * s + w) + '"/>';
  var e = X(p.hd).split(',');
  h += '<circle cx="' + e[0] + '" cy="' + e[1] + '" r="' + r1(7.2 * s + w / 2) + '" fill="' + c + '" stroke="none"/>';
  if (p.hat) h += '<ellipse cx="' + e[0] + '" cy="' + r1(+e[1] - 4 * s) + '" rx="' + r1(14 * s + w / 2) + '" ry="' + r1(3.4 * s + w / 2) + '" fill="' + c + '" stroke="none"/>';
  return '<g fill="none" stroke="' + c + '" stroke-linecap="round" stroke-linejoin="round">' + h + '</g>';
}
function star(cx, cy, r) { var a = []; for (var i = 0; i < 10; i++) { var q = i % 2 ? r * .4 : r, t = -Math.PI / 2 + i * Math.PI / 5; a.push(r1(cx + q * Math.cos(t)) + ',' + r1(cy + q * Math.sin(t))); } return '<polygon points="' + a.join(' ') + '" fill="#FFD23F"/>'; }
function fig(f) {
  var n = f[0], x = f[1], y = f[2], s = f[3], fl = f[4], h = '';
  if (n === 'hug') {     // ôm từ phía sau
    h = body(P.m, x, y, s, 0, 4, OUT) + body(P.m, x, y, s, 0, 0, '#fff') + body(P.g, x + 1 * s, y + 3 * s, s * .92, 0, 4, OUT) + body(P.g, x + 1 * s, y + 3 * s, s * .92, 0, 0, '#fff');
    var arm = function (d) { return 'M' + r1(x + d * 13 * s) + ' ' + r1(y - 66 * s) + 'L' + r1(x + d * 14 * s) + ' ' + r1(y - 52 * s) + 'L' + r1(x - d * 2 * s) + ' ' + r1(y - 49 * s); }, d = arm(-1) + arm(1);
    return '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' + h + '<path d="' + d + '" stroke="' + OUT + '" stroke-width="' + r1(6 * s + 4) + '"/><path d="' + d + '" stroke="#fff" stroke-width="' + r1(6 * s) + '"/></g>';
  }
  var p = P[n];
  if (p.air) h += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r1(16 * s) + '" ry="' + r1(3 * s) + '" fill="#000" fill-opacity=".35"/>';
  if (p.flag) { var hx = x + 24 * s, hy = y - 100 * s; h += '<path d="M' + r1(hx - 4 * s) + ' ' + r1(hy + 22 * s) + 'L' + r1(hx + 6 * s) + ' ' + r1(hy - 62 * s) + '" stroke="' + OUT + '" stroke-width="' + r1(3.4 * s) + '" stroke-linecap="round"/><path d="M' + r1(hx + 6 * s) + ' ' + r1(hy - 60 * s) + 'q' + r1(14 * s) + ' ' + r1(-7 * s) + ' ' + r1(28 * s) + ' 0t' + r1(26 * s) + ' 0l' + r1(-4 * s) + ' ' + r1(34 * s) + 'q' + r1(-14 * s) + ' ' + r1(7 * s) + ' ' + r1(-27 * s) + ' 0t' + r1(-26 * s) + ' 0z" fill="#DA251D" stroke="#fff" stroke-width="1.5"/>' + star(hx + 31 * s, hy - 43 * s, 10 * s); }
  h += body(p, x, y, s, fl, 4, OUT) + body(p, x, y, s, fl, 0, '#fff');
  if (p.over) p.over.forEach(function (i) {        // tay nằm trước ngực: vẽ lại cho nổi
    var q = [p.sh[i], p.el[i], p.ha[i]].map(function (a) { return r1(x + (fl ? -a[0] : a[0]) * s) + ' ' + r1(y + a[1] * s); }), d = 'M' + q.slice(1).join('L');
    h += '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '" stroke="' + OUT + '" stroke-width="' + r1(6 * s + 3) + '"/><path d="M' + q.join('L') + '" stroke="#fff" stroke-width="' + r1(6 * s) + '"/></g>';
  });
  if (p.helm) { var c = [x + (fl ? -p.hd[0] : p.hd[0]) * s, y + p.hd[1] * s], q = 9.5 * s; h += '<path d="M' + r1(c[0] - q) + ' ' + r1(c[1] + 1) + 'a' + r1(q) + ' ' + r1(q) + ' 0 0 1 ' + r1(2 * q) + ' 0z" fill="#C2471A" stroke="' + OUT + '" stroke-width="2"/>'; }
  return h;
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function svg(c, h, mini) {
  h = h || 469; var o = '';
  if (!mini) o += '<path d="M125 0V' + h + 'M250 0V' + h + 'M0 ' + r1(h / 3) + 'H375M0 ' + r1(h * 2 / 3) + 'H375" stroke="#fff" stroke-opacity=".32"/>';
  if (c.x) o += c.x;
  if (c.line) o += '<path d="' + c.line + '" fill="none" stroke="#1F2421" stroke-opacity=".55" stroke-width="7" stroke-linecap="round"/><path d="' + c.line + '" fill="none" stroke="#FFD23F" stroke-width="4.5" stroke-dasharray="3 9" stroke-linecap="round"/>';
  (c.f || []).forEach(function (f) { o += fig(f); });
  if (c.y) o += c.y;
  if (!mini) {
    (c.lab || []).forEach(function (l) { var w = l[2].length * 7.9 + 20; o += '<rect x="' + l[0] + '" y="' + l[1] + '" width="' + r1(w) + '" height="30" rx="9" fill="#1F2421" fill-opacity=".88"/><text x="' + r1(l[0] + w / 2) + '" y="' + (l[1] + 20.5) + '" text-anchor="middle" font-size="15" font-weight="600" fill="#fff">' + esc(l[2]) + '</text>'; });
    (c.tag || []).forEach(function (t) { o += '<circle cx="' + t[0] + '" cy="' + t[1] + '" r="15" fill="#C2471A" stroke="#fff" stroke-width="2.5"/><text x="' + t[0] + '" y="' + (t[1] + 6) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">' + t[2] + '</text>'; });
  }
  return '<svg viewBox="0 0 375 ' + h + '" aria-hidden="true">' + o + '</svg>';
}
/* cả đoàn 8 người: nam nữ xen kẽ */
function row(a, b, xs, y, s) { return xs.map(function (x, i) { return [i % 2 ? b : a, x, typeof y === 'number' ? y : y[i], typeof s === 'number' ? s : s[i]]; }); }
var X8 = [27, 73, 119, 165, 211, 257, 303, 349], SPLIT = [26, 66, 106, 146, 238, 278, 318, 352];
var BOAT = '<path d="M20 469Q100 392 187 372Q275 392 355 469Z" fill="#6B4A2F" stroke="#1F2421" stroke-width="3"/><path d="M62 469Q120 410 187 394Q255 410 313 469Z" fill="#8A6443"/><path d="M187 394V469M130 420V469M245 420V469" stroke="#6B4A2F" stroke-width="2"/>';
var HEART = function (x, y, k) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + k + ')" d="M0 8C-14 -3 -9 -14 -1 -8 0 -7 0 -7 0 -6 0 -7 0 -7 1 -8 9 -14 14 -3 0 8z" fill="#E5383B" stroke="#fff" stroke-width="1.5"/>'; };

var POSES = {
  km0: { m: {
    doi: { f: [['mHold', 88, 418, 1.45], ['gHold', 290, 418, 1.45]], tag: [[50, 300, 1], [122, 352, 2], [187, 38, 3]], lab: [[207, 23, 'Lấy cả quả cầu']], s: ['Mỗi người đứng một bên cột', 'Một tay chạm vào cột mốc', 'Người chụp ngồi thấp, hướng máy lên'] },
    minh: { f: [['gHat', 292, 440, 1.7]], tag: [[338, 300, 1], [310, 262, 2], [187, 38, 3]], lab: [[207, 23, 'Lấy cả quả cầu']], s: ['Đứng lệch bên phải, để lộ cột mốc', 'Một tay giữ mũ, mắt nhìn lên', 'Người chụp ngồi thấp, hướng máy lên'] },
    doan: { f: row('m', 'g', [40, 88, 287, 335], 400, 1.2).concat(row('mSitUp', 'gSitUp', [62, 145, 230, 313], 460, 1.15)), tag: [[62, 268, 1], [187, 356, 2], [187, 38, 3]], lab: [[207, 23, 'Lấy cả quả cầu']], s: ['Bốn người đứng, bốn người ngồi trước', 'Chừa cột mốc ở giữa', 'Hẹn giờ 10 giây, chụp liền 3 tấm'] } } },
  bacsum: { m: {
    doi: { f: [['hug', 292, 455, 1.7]], line: 'M124 300C146 322 158 352 172 392C182 424 184 444 190 466', tag: [[336, 318, 1], [262, 372, 2], [124, 268, 3]], lab: [[20, 224, 'Lấy cả con đường']], s: ['Đứng góc phải, nhìn xuống thung lũng', 'Ôm nhau từ phía sau', 'Người chụp lùi 5 bước, giơ máy cao'] },
    minh: { f: [['mOpen', 270, 455, 1.7]], line: 'M124 300C146 322 158 352 172 392C182 424 184 444 190 466', tag: [[270, 276, 1], [338, 292, 2], [124, 268, 3]], lab: [[20, 224, 'Lấy cả con đường']], s: ['Đứng góc phải, quay lưng lại máy', 'Dang rộng hai tay, hít sâu', 'Người chụp lùi 5 bước, giơ máy cao'] },
    doan: { f: row('mSitL', 'gSitL', X8, 458, 1.15), line: 'M20 262C70 244 120 240 168 226C200 206 262 186 256 158C240 138 80 140 20 116', tag: [[142, 366, 1], [234, 366, 2], [290, 158, 3]], lab: [[190, 100, 'Chừa nửa trên cho cảnh']], s: ['Ngồi hàng ngang, cách mép dốc vài bước', 'Tựa đầu vào nhau, quay lưng lại máy', 'Dựng máy phía sau, hẹn giờ 10 giây'] } } },
  congtroi: { m: {
    doi: { f: [['g', 42, 458, 1.55], ['mPoint', 92, 458, 1.55, 1]], line: 'M62 262C44 300 42 344 62 354C100 370 132 366 142 344C150 318 138 298 152 294C176 288 190 312 206 340C236 376 292 396 352 438', tag: [[40, 296, 1], [148, 286, 2], [238, 340, 3]], lab: [[180, 292, 'Lấy trọn chữ S']], s: ['Đứng góc trái, nhìn ra con đường', 'Một người chỉ tay về phía đèo', 'Người chụp giơ máy cao quá đầu'] },
    minh: { f: [['mSit', 86, 458, 1.9]], line: 'M142 344C150 318 138 298 152 294C176 288 190 312 206 340C236 376 292 396 352 438', tag: [[86, 322, 1], [138, 440, 2], [238, 340, 3]], lab: [[180, 292, 'Lấy trọn chữ S']], s: ['Ngồi góc trái, quay lưng lại máy', 'Thả lỏng vai, mắt nhìn xa', 'Người chụp đứng phía sau, giơ máy cao'] },
    doan: { f: row('mUp', 'gUp', X8, 462, 1.02), line: 'M62 262C44 300 42 330 62 340M142 340C150 318 138 298 152 294C176 288 190 312 200 332', tag: [[96, 336, 1], [280, 336, 2], [150, 262, 3]], lab: [[170, 247, 'Lấy cả khúc cua']], s: ['Đứng hàng ngang, quay lưng lại máy', 'Đếm đến 3 rồi cùng giơ tay', 'Dựng máy trên yên xe, hẹn giờ 10 giây'] } } },
  nuidoi: { h: 250, m: {
    doi: { f: [['mHeart', 164, 246, 1.25], ['gHeart', 214, 246, 1.25]], y: HEART(189, 88, 1.5), tag: [[128, 150, 1], [222, 86, 2], [300, 150, 3]], lab: [[262, 172, 'Lùi lại xa']], s: ['Đứng đúng giữa hai quả đồi', 'Chụm tay trên đầu thành trái tim', 'Người chụp xoay ngang máy, lấy đủ hai đồi'] },
    minh: { f: [['gHat', 188, 246, 1.35]], tag: [[144, 180, 1], [222, 104, 2], [300, 60, 3]], lab: [[226, 78, 'Đủ hai quả đồi']], s: ['Đứng đúng giữa hai quả đồi', 'Một tay giữ mũ, quay mặt nghiêng', 'Người chụp xoay ngang máy'] },
    doan: { f: row('mLink', 'gLink', [44, 85, 126, 167, 208, 249, 290, 331], 247, .92), tag: [[24, 150, 1], [188, 136, 2], [345, 60, 3]], lab: [[210, 78, 'Đủ hai quả đồi']], s: ['Đứng hàng ngang, quay lưng lại máy', 'Khoác vai nhau', 'Xoay ngang máy, hẹn giờ 10 giây'] } } },
  rungthong: { m: {
    doi: { f: [['mWalk', 166, 452, 1.5], ['gWalk', 216, 452, 1.5]], tag: [[126, 336, 1], [191, 402, 2], [320, 120, 3]], lab: [[222, 140, 'Thân cây cao vút']], s: ['Đi chậm trên lề cỏ, vào phía rừng', 'Nắm tay, quay sang nhìn nhau', 'Người chụp ngồi thấp, hướng máy lên'] },
    minh: { f: [['m', 125, 452, 1.6]], tag: [[84, 330, 1], [150, 300, 2], [320, 120, 3]], lab: [[222, 140, 'Thân cây cao vút']], s: ['Đứng lệch một phần ba khung', 'Tay đút túi, ngước nhìn ngọn cây', 'Người chụp ngồi thấp, hướng máy lên'] },
    doan: { f: row('mWalk', 'gWalk', X8, 456, 1.05), tag: [[96, 334, 1], [234, 334, 2], [320, 120, 3]], lab: [[222, 140, 'Thân cây cao vút']], s: ['Dàn hàng trên lề cỏ, không đứng dưới đường', 'Cùng bước về phía máy, nói cười tự nhiên', 'Quay video, sau đó cắt lấy ảnh đẹp nhất'] } } },
  thamma: { m: {
    doi: { f: [['mPoint', 262, 455, 1.6], ['gHold', 312, 455, 1.6]], line: 'M4 366C40 346 74 316 108 288C130 274 166 278 196 284', tag: [[342, 304, 1], [204, 288, 2], [28, 232, 3]], lab: [[46, 217, 'Lấy trọn khúc cua']], s: ['Đứng góc phải, quay lưng lại máy', 'Nắm tay, một người chỉ ra xa', 'Người chụp lùi 5 bước, giơ máy cao'] },
    minh: { f: [['gOpen', 284, 455, 1.65]], line: 'M4 366C40 346 74 316 108 288C130 274 166 278 206 290', tag: [[284, 288, 1], [342, 300, 2], [28, 232, 3]], lab: [[46, 217, 'Lấy trọn khúc cua']], s: ['Đứng góc phải, nhìn xuống dốc', 'Dang tay, xoay nhẹ người', 'Người chụp lùi 5 bước, giơ máy cao'] },
    doan: { f: row('mLink', 'gLink', X8, 460, 1.02), line: 'M4 366C40 346 74 316 108 288C130 274 166 278 206 290', tag: [[50, 334, 1], [188, 338, 2], [28, 232, 3]], lab: [[46, 217, 'Lấy trọn khúc cua']], s: ['Đứng hàng ngang trong điểm ngắm cảnh', 'Khoác vai nhau, quay lưng lại máy', 'Dựng máy cao, hẹn giờ 10 giây'] } } },
  pao: { m: {
    doi: { f: [['mWalk', 192, 440, 1.4], ['gWalk', 238, 440, 1.4]], line: 'M8 346C70 330 150 300 224 272', tag: [[152, 320, 1], [215, 392, 2], [40, 296, 3]], lab: [[60, 281, 'Hàng rào đá']], s: ['Đi giữa lối nhỏ, cách nhau một bước', 'Nắm tay, ngoái đầu nhìn nhau', 'Người chụp đứng sát hàng rào'] },
    minh: { f: [['gHat', 214, 436, 1.5]], line: 'M8 346C70 330 150 300 224 272', tag: [[166, 330, 1], [252, 282, 2], [40, 296, 3]], lab: [[60, 281, 'Hàng rào đá']], s: ['Đứng giữa lối, một chân bước trước', 'Tay giữ mũ, ngoái đầu lại', 'Người chụp đứng sát hàng rào'] },
    doan: { f: [['m', 274, 312, .42], ['g', 262, 322, .5], ['m', 276, 338, .6], ['g', 256, 354, .72], ['m', 274, 376, .86], ['g', 238, 398, 1], ['m', 262, 428, 1.2], ['gHat', 196, 456, 1.42]], tag: [[142, 398, 1], [312, 330, 2], [40, 296, 3]], lab: [[60, 281, 'Hàng rào đá']], s: ['Đi hàng một, đứng so le nhau', 'Ai cũng nghiêng người để lộ mặt', 'Người chụp đứng sát hàng rào, hẹn giờ'] } } },
  vuameo: { m: {
    doi: { f: [['mFold', 112, 440, 1.35], ['gFold', 262, 440, 1.35]], tag: [[74, 330, 1], [150, 372, 2], [187, 36, 3]], lab: [[207, 21, 'Lấy trọn mái cổng']], s: ['Mỗi người đứng một bên bậc thềm', 'Khoanh tay, đứng thẳng, nhìn vào máy', 'Người chụp đứng chính giữa, lấy cân hai bên'] },
    minh: { f: [['gWalk', 187, 436, 1.4]], tag: [[140, 330, 1], [226, 316, 2], [187, 36, 3]], lab: [[207, 21, 'Lấy trọn mái cổng']], s: ['Đi chậm lên bậc, đúng giữa cổng', 'Ngoái đầu nhìn lại', 'Người chụp đứng chính giữa, lấy cân hai bên'] },
    doan: { f: row('m', 'g', [38, 78, 116, 150, 224, 258, 296, 337], [452, 444, 434, 424, 424, 434, 444, 452], 1.08), tag: [[38, 324, 1], [187, 372, 2], [187, 36, 3]], lab: [[207, 21, 'Lấy trọn mái cổng']], s: ['Bốn người một bên, cao dần vào giữa', 'Chừa trống cửa chính', 'Đặt máy chính giữa, hẹn giờ 10 giây'] } } },
  lungcu: { m: {
    doi: { f: [['mChest', 72, 455, 1.55], ['gChest', 122, 455, 1.55]], tag: [[30, 330, 1], [106, 322, 2], [252, 70, 3]], lab: [[236, 92, 'Lấy trọn lá cờ']], s: ['Đứng góc trái, đứng nghiêm', 'Đặt tay lên ngực, nhìn lên lá cờ', 'Người chụp ngồi thấp, đợi gió thổi cờ'] },
    minh: { f: [['mFlag', 84, 455, 1.5]], tag: [[40, 330, 1], [176, 238, 2], [252, 70, 3]], lab: [[236, 92, 'Lấy trọn cột cờ']], s: ['Đứng góc trái, mặt hướng lên', 'Cầm cờ nhỏ giơ cao, lá cờ trải phẳng', 'Người chụp ngồi thấp, đợi gió thổi cờ'] },
    doan: { f: row('mSky', 'gSky', X8.map(function (x) { return x - 6; }), 460, 1.02), tag: [[96, 332, 1], [234, 330, 2], [252, 70, 3]], lab: [[236, 92, 'Lấy trọn lá cờ']], s: ['Đứng hàng ngang dưới chân núi', 'Cùng chỉ tay lên lá cờ', 'Đặt máy sát đất, hẹn giờ 10 giây'] } } },
  lolo: { m: {
    doi: { f: [['mSitL', 164, 458, 1.75], ['gSitL', 218, 458, 1.75]], tag: [[118, 356, 1], [191, 338, 2], [330, 230, 3]], lab: [[178, 215, 'Mái nhà ở giữa']], s: ['Ngồi cạnh nhau, quay lưng lại máy', 'Tựa đầu vào nhau', 'Người chụp đứng phía sau, lấy trọn ngôi làng'] },
    minh: { f: [['gOpen', 187, 460, 1.55]], tag: [[187, 300, 1], [258, 322, 2], [330, 230, 3]], lab: [[178, 215, 'Mái nhà ở giữa']], s: ['Đứng giữa khung, nhìn xuống làng', 'Dang tay như ôm cả ngôi làng', 'Người chụp đứng phía sau, giơ máy cao'] },
    doan: { f: row('mLink', 'gLink', X8, 460, 1.04), tag: [[50, 334, 1], [188, 336, 2], [330, 230, 3]], lab: [[178, 215, 'Mái nhà ở giữa']], s: ['Đứng hàng ngang, quay lưng lại máy', 'Khoác vai nhau', 'Dựng máy cao, hẹn giờ 10 giây'] } } },
  dongvan: { m: {
    doi: { f: [['mFold', 164, 458, 1.25], ['gFold', 200, 458, 1.25]], tag: [[124, 356, 1], [182, 324, 2], [330, 232, 3]], lab: [[168, 217, 'Lấy cả dòng chữ']], s: ['Đứng dưới dòng chữ, tựa lưng vào nhau', 'Khoanh tay, quay mặt nhìn máy', 'Người chụp ngồi thấp để không che chữ'] },
    minh: { f: [['gV', 42, 456, 1.4]], tag: [[88, 372, 1], [100, 316, 2], [330, 232, 3]], lab: [[168, 217, 'Lấy cả dòng chữ']], s: ['Đứng bên trái dòng chữ', 'Giơ tay chữ V, cười tươi', 'Người chụp ngồi thấp để không che chữ'] },
    doan: { f: row('mJump', 'gJump', X8, 462, .92), tag: [[96, 344, 1], [234, 344, 2], [330, 232, 3]], lab: [[168, 217, 'Lấy cả dòng chữ']], s: ['Đứng hàng ngang trước dòng chữ', 'Đếm đến 3 rồi cùng nhảy lên', 'Bật chụp liên tục hoặc quay chậm'] } } },
  mapileng: { m: {
    doi: { f: [['hug', 82, 456, 1.65]], line: 'M196 296C204 330 188 352 192 376C204 402 222 424 240 462', tag: [[36, 330, 1], [130, 380, 2], [214, 268, 3]], lab: [[234, 253, 'Lấy cả dòng sông']], s: ['Đứng trong lan can, lệch một bên', 'Ôm nhau từ phía sau, nhìn ra hẻm', 'Người chụp lùi lại, để sông ở giữa'] },
    minh: { f: [['mFlag', 74, 456, 1.45]], line: 'M196 296C204 330 188 352 192 376C204 402 222 424 240 462', tag: [[32, 338, 1], [172, 222, 2], [214, 278, 3]], lab: [[234, 263, 'Lấy cả dòng sông']], s: ['Đứng trong lan can, lệch một bên', 'Giơ cờ cao, đợi gió thổi căng', 'Người chụp lùi lại, để sông ở giữa'] },
    doan: { f: row('mUp', 'gUp', SPLIT, 460, 1), tag: [[84, 334, 1], [194, 250, 2], [298, 334, 3]], lab: [[112, 268, 'Chừa chỗ cho dòng sông']], s: ['Mỗi bên bốn người, nắm tay giơ cao', 'Để trống ở giữa cho thấy dòng sông', 'Dựng máy chắc ở phía sau, hẹn giờ 10 giây'] } } },
  tusan: { m: {
    doi: { x: BOAT, f: [['mSitL', 162, 458, 1.45], ['gSitL', 210, 458, 1.45]], tag: [[118, 392, 1], [186, 356, 2], [330, 60, 3]], lab: [[176, 45, 'Lấy hai vách núi']], s: ['Mặc áo phao, ngồi ở mũi thuyền', 'Tựa vào nhau, nhìn về phía trước', 'Người chụp ngồi giữa thuyền, phía sau'] },
    minh: { x: BOAT, f: [['gSitV', 176, 458, 1.6]], line: 'M96 452L252 296', tag: [[120, 404, 1], [232, 340, 2], [330, 60, 3]], lab: [[176, 45, 'Lấy hai vách núi']], s: ['Mặc áo phao, ngồi nghiêng ở mũi thuyền', 'Giơ một tay lên thành đường chéo', 'Để người ở một phần ba khung ảnh'] },
    doan: { x: BOAT, f: row('mSitUp', 'gSitUp', [118, 164, 210, 256], 418, .95).concat(row('gSitUp', 'mSitUp', [92, 154, 220, 282], 464, 1.15)), tag: [[56, 420, 1], [187, 330, 2], [330, 60, 3]], lab: [[176, 45, 'Lấy hai vách núi']], s: ['Mặc áo phao, ngồi thành hai hàng', 'Cùng giơ tay lên, không ai đứng dậy', 'Nhờ chú lái thuyền chụp giúp'] } } }
};

/* ---------- ẢNH NGƯỜI THẬT cho từng dáng (photos/r-*.webp): [cặp đôi, một mình, cả đoàn], - là chưa có ---------- */
var REAL = {"km0": ["hold", "hat", "up"], "bacsum": ["hug", "open", "sit2"], "congtroi": ["hold", "sit", "up"], "nuidoi": ["-", "hat", "up4"], "rungthong": ["walk", "-", "-"], "thamma": ["hold", "open", "up"], "pao": ["walk", "hat", "-"], "lungcu": ["-", "-", "up"], "lolo": ["sit2", "open", "up"], "dongvan": ["back", "-", "up4"], "mapileng": ["hug", "-", "up"], "tusan": ["sit2", "sit", "-"]};
/* ---------- VIDEO MẪU ở từng nơi: link thẳng tới video TikTok, đã mở kiểm tra ngày 22/12/2026 ---------- */
var VID = {
 "km0": "dtvlogreal/video/7533896915931450640",
 "nuidoi": "aloduongtravel/video/7551046055131925767",
 "rungthong": "q_ttourism/video/7530122705660579080",
 "thamma": "samnguyenphoto/video/7474908544156880183",
 "vuameo": "ditronkhong/video/7483463777493601544",
 "lungcu": "nami.trip/video/7572918112048205063",
 "lolo": "sales.nextgen/video/7598382628550544647",
 "dongvan": "hongthiephagiang/video/7450704698484493589",
 "mapileng": "samnguyenphoto/video/7485670248121650437",
 "tusan": "leechieee/video/7338063886261767445"
};

/* ---------- TREND ---------- v: lượt xem của chính video mẫu, ngày 22/12/2026 · vid: link thẳng, đã mở kiểm tra */
var PHONE = '<g transform="rotate(-24 205 270)"><rect x="118" y="112" width="174" height="320" rx="22" fill="none" stroke="#1F2421" stroke-width="13"/><rect x="118" y="112" width="174" height="320" rx="22" fill="none" stroke="#fff" stroke-width="6"/><circle cx="205" cy="410" r="11" fill="#E5383B" stroke="#fff" stroke-width="3"/></g>';
var ROUND = '<path fill-rule="evenodd" d="M0 0H375V469H0ZM187 52A150 150 0 1 0 187.100 52Z" fill="#241A14"/><circle cx="187" cy="202" r="153" fill="none" stroke="#7A5636" stroke-width="13"/><path d="M0 396H375V469H0Z" fill="#3A2A20"/>';
var SPLITX = '<path d="M0 234H375" stroke="#fff" stroke-width="5"/>';
var CHAIN = [[288, 262, .3, 'm'], [276, 280, .4, 'g'], [262, 300, .52, 'm'], [246, 324, .66, 'g'], [226, 352, .82, 'm'], [200, 384, 1.02, 'g'], [164, 420, 1.26, 'm'], [112, 462, 1.6, 'g']];
var TRENDS = [
  { id: 'namtay', t: 'Nắm tay nhau dắt đi', at: ['pao', 'lolo'], w: 'Cả đoàn 8 người', v: '4,2 triệu', vid: 'doynhu00/video/7527146343433800978', img: 'pao', c: { f: CHAIN.map(function (a) { return [a[3] + 'Walk', a[0], a[1], a[2]]; }), tag: [[60, 330, 1], [252, 372, 2], [330, 200, 3]] }, s: ['Cả đoàn đứng thành hàng, nối đuôi nhau', 'Người trước nắm tay kéo người sau đi qua máy', 'Tới nơi khác làm lại y như vậy rồi ghép liền'], n: 'Quay ở lối đi bộ trong làng, không quay dưới lòng đường.' },
  { id: 'doc90', t: 'Con dốc dựng đứng', at: ['mapileng'], w: 'Cả đoàn', v: '3,2 triệu', vid: 'bantin1phut_bymas/video/7620296942169492744', img: 'mapileng', hero: 1, c: { x: PHONE, tag: [[318, 96, 1], [205, 262, 2], [205, 392, 3]], lab: [[186, 40, 'Nghiêng máy']] }, s: ['Đứng ở điểm ngắm trên cao, nhìn xuống đường đèo', 'Phóng to 3 lần, nghiêng máy cho đường chạy thẳng đứng', 'Bấm quay, đợi xe của đoàn chạy vào khung'], n: 'Người quay đứng trong điểm ngắm có lan can, không đứng dưới lòng đường.' },
  { id: 'nhay', t: 'Nhảy lên là đổi cảnh', at: ['dongvan', 'congtroi'], w: 'Cả đoàn', v: '1,3 triệu', vid: 'deynininiii/video/7557705592605838600', img: 'dongvan', c: { f: row('mJump', 'gJump', X8, 462, .92), tag: [[96, 344, 1], [234, 344, 2], [330, 232, 3]], lab: [[190, 217, 'Đổi cảnh ở đây']] }, s: ['Đứng hàng ngang, đếm đến 3 rồi cùng nhảy', 'Tới nơi khác đứng đúng chỗ cũ, nhảy lại', 'Cắt lúc đang ở trên không rồi ghép hai cảnh'], n: 'Nhảy trên nền phẳng, xa mép dốc.' },
  { id: 'cuatron', t: 'Ngồi bên khung cửa tròn', at: ['lolo'], w: 'Một mình, cặp đôi', v: '1,1 triệu', vid: 'ngthugiang.02/video/7467554718093511944', img: 'lolo', c: { x: ROUND, f: [['gSitL', 236, 424, 1.75]], tag: [[290, 352, 1], [120, 150, 2], [40, 432, 3]] }, s: ['Ngồi sát khung cửa, xoay mặt nghiêng ra ngoài', 'Chạm vào cảnh ngoài cửa trên màn hình cho rõ', 'Quay chậm từ trong phòng ra cửa'], n: 'Cửa nằm trong homestay hoặc quán ở Lô Lô Chải: hỏi chủ nhà trước khi vào chụp.' },
  { id: 'thuyen', t: 'Tạo dáng trên thuyền', at: ['tusan'], w: 'Ai cũng hợp', v: '980 nghìn', vid: 'leechieee/video/7338063886261767445', pose: 'tusan', s: ['Ngồi ở mũi thuyền, mặc đồ sáng màu', 'Tay hoặc thân tạo thành đường chéo', 'Để người lệch một bên, chừa cảnh bên kia'], n: 'Luôn mặc áo phao và ngồi khi thuyền chạy.' },
  { id: 'congluc', t: 'Truyền công lực rồi ngã', at: ['bacsum', 'lolo'], w: '3 người trở lên', v: '330 nghìn', vid: 'mihaydidau/video/7700247999439441170', img: 'bacsum', c: { f: row('mFall', 'gFall', X8.map(function (x) { return x - 8; }), 458, 1.1), tag: [[30, 372, 1], [187, 372, 2], [330, 440, 3]] }, s: ['Ngồi thành một hàng, cùng nhìn về một phía', 'Người sau đặt tay lên lưng người trước, làm mặt nghiêm', 'Đúng nhịp thì đẩy nhẹ, cả hàng ngã theo'], n: 'Chỉ làm trên bãi cỏ phẳng, xa mép dốc.' },
  { id: 'saulung', t: 'Quay sau lưng ở mũi thuyền', at: ['tusan'], w: 'Cặp đôi', v: '222 nghìn', vid: 'khamphahagiang.68/video/7694888473106468117', pose: 'tusan', pm: 'doi', s: ['Hai người ngồi ở mũi thuyền, quay lưng lại máy', 'Người quay ngồi giữa thuyền, để hai vách núi hai bên', 'Quay chậm, từ từ phóng to vào hai người'], n: 'Mặc áo phao. Trong video có người đứng, nhưng thuyền lắc nên ngồi cho chắc.' },
  { id: 'dang2', t: '10 dáng cho hai người', at: ['rungthong', 'pao'], w: '2 người', v: '136 nghìn', vid: 'daiadventure/video/7518387374733233424', img: 'rungthong', c: { f: [['mPoint', 214, 452, 1.5], ['gHat', 268, 452, 1.5]], tag: [[166, 290, 1], [318, 330, 2], [320, 120, 3]] }, s: ['Xem video, chọn 3 dáng cả hai đều thích', 'Tập trước ở nhà cho quen', 'Tới nơi chụp liền 3 dáng, mỗi dáng vài tấm'] },
  { id: 'dang4', t: '10 dáng cho nhóm bốn', at: ['congtroi', 'lungcu'], w: '4 người', v: '94 nghìn', vid: 'duc.newyen/video/7696112275911953696', img: 'congtroi', c: { f: [['mUp', 56, 440, 1.35], ['g', 108, 440, 1.35], ['m', 160, 440, 1.35], ['mSitUp', 108, 462, 1.3]], tag: [[24, 320, 1], [214, 400, 2], [238, 330, 3]] }, s: ['Chia đoàn thành hai nhóm bốn người', 'Mỗi nhóm chọn 3 dáng trong video', 'Nhóm này chụp cho nhóm kia'] },
  { id: 'nghi-that', t: 'Ảnh mình nghĩ và ảnh thật', at: ['congtroi', 'mapileng'], w: 'Ai cũng hợp', v: '69 nghìn', vid: 'ellajohnstonex/video/7706810604966661398', img: 'congtroi', c: { x: SPLITX, f: [['gOpen', 90, 222, 1.2], ['mFold', 290, 460, 1.3]], tag: [[34, 40, 1], [34, 274, 2], [340, 234, 3]], lab: [[54, 25, 'Mình nghĩ'], [54, 259, 'Thực tế']] }, s: ['Quay một đoạn tạo dáng thật đẹp, thật nghiêm túc', 'Quay cảnh thật: sương mù, áo mưa, tóc rối', 'Ghép hai đoạn liền nhau'], n: 'Rất hợp nếu gặp mưa phùn hay sương mù đầu tháng 3.' },
  { id: 'channui', t: 'Từ chân núi lên tới đỉnh', at: ['lungcu'], w: '2 đến 3 người', v: '59 nghìn', vid: 'mihaydidau/video/7692038324315475208', img: 'lungcu', c: { f: [['mFold', 60, 458, 1.45], ['gFold', 108, 458, 1.45], ['mFold', 214, 408, .5], ['gFold', 232, 408, .5]], line: 'M150 430C180 440 230 440 236 416', tag: [[24, 330, 1], [250, 356, 2], [252, 70, 3]] }, s: ['Đứng dưới chân cột cờ, làm một dáng thật ngầu', 'Leo lên tới trên, đứng lại đúng dáng đó', 'Ghép hai cảnh liền nhau'] },
  { id: 'co', t: 'Chụp với cờ trên đèo', at: ['mapileng', 'lungcu'], w: 'Một mình', v: '49 nghìn', vid: 'samnguyenphoto/video/7485670248121650437', pose: 'mapileng', pm: 'minh', s: ['Mang theo một lá cờ nhỏ', 'Đứng chỗ thoáng, giơ cờ cao, đợi gió', 'Quay từ trước, từ sau và từ xa rồi ghép lại'], n: 'Đứng trong lan can.' },
  { id: 'lendo', t: 'Lên đồ ở Dốc Thẩm Mã', at: ['thamma'], w: 'Một mình, cặp đôi', vid: 'samnguyenphoto/video/7474908544156880183', img: 'thamma', c: { f: [['gWalk', 270, 455, 1.65]], line: 'M4 366C40 346 74 316 108 288C130 274 166 278 206 290', tag: [[318, 312, 1], [224, 400, 2], [28, 232, 3]], lab: [[46, 217, 'Khúc cua làm nền']] }, s: ['Mặc đồ nổi màu hoặc thuê đồ dân tộc', 'Đi chậm trong điểm ngắm, ngoái đầu nhìn máy', 'Quay từ đầu tới chân rồi kéo ra cảnh rộng'], n: 'Quay ở bãi ngắm cảnh, không đi giữa đường.' }
];
window.POSE = { svg: svg, P: POSES, T: TRENDS, R: REAL, V: VID };
})();
