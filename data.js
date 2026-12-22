/* ============================================================
   NỘI DUNG CHUYẾN ĐI HÀ GIANG – tháng 3/2027
   Sửa chữ ở file này. Tọa độ: [vĩ độ, kinh độ].
   conf: 'g' = 🟢 chắc chắn (điểm có tên trên OpenStreetMap, khớp nhiều nguồn)
         'y' = 🟡 gần đúng (lệch vài chục mét đến vài trăm mét, nhìn quanh)
   kind: 'must' điểm chính · 'opt' tùy chọn · 'sleep' nơi ngủ · 'base' điểm xuất phát/ăn
   Tốc độ ước tính: 25 km/h (đèo, có người ngồi sau, đã tính dừng lẻ tẻ).
   ============================================================ */
window.TRIP = {
  title: 'Hà Giang 4N3Đ',
  version: '0.1 (14/12/2026)',
  speedKmh: 25,
  offRouteM: 400,      // lệch tuyến quá bao nhiêu mét thì cảnh báo
  arriveM: 150,        // vào trong bán kính này coi như đã tới
  darkNote: 'Tháng 3 trời tối khoảng 18h15–18h30. Trên đèo có sương thì tối sớm hơn.',

  days: [
    {
      id: 'd1', wd: 'Thứ 6', title: 'TP Hà Giang → Quản Bạ → Yên Minh',
      start: '07:00', arriveBy: '17:00', sleep: 'Yên Minh',
      evening: 'Nghỉ sớm, kiểm tra xe, sạc pin. Mai đi sớm 7h30.',
      intro: 'Ngày làm quen xe và đèo. Không ôm thêm điểm: tới Yên Minh trước 17h.',
      stops: [
        { id: 'hg', kind: 'base', name: 'TP Hà Giang – ăn sáng, nhận xe', ll: [22.8018, 104.9777], conf: 'y', stay: 60,
          why: 'Xe giường nằm thường tới 4–5h sáng. Ăn sáng, nhận 4 xe, rút tiền mặt.',
          spot: 'Tọa độ là Bến xe TP Hà Giang. Xe cabin có thể trả khách ở văn phòng nhà xe trong thành phố: hỏi nhà xe.',
          tip: 'Kiểm tra xe theo danh sách ở tab "Chuẩn bị". Chụp ảnh 4 xe trước khi nhận. Rút đủ tiền mặt ở đây.' },
        { id: 'km0', kind: 'must', name: 'Cột mốc Km0 Hà Giang', ll: [22.8273, 104.9842], conf: 'g', stay: 20, regroup: true,
          why: 'Ảnh mở màn của mọi chuyến đi Hà Giang.',
          spot: 'Đứng chéo cột mốc trắng đỏ, lấy cả chữ "Km0". Có thêm khung chụp "Đã tới Hà Giang" miễn phí.',
          tip: 'Đi sớm lúc 7h30–8h còn vắng, xếp hàng ít.', tk: 'cột mốc km0 hà giang' },
        { id: 'bacsum', kind: 'must', name: 'Dốc Bắc Sum', ll: [22.9882, 104.9359], conf: 'g', stay: 20, regroup: true,
          why: 'Con dốc nhiều khúc cua đầu tiên, nhìn từ trên xuống rất đẹp.',
          spot: 'Điểm ngắm ở đỉnh dốc, nhìn xuống các khúc cua tay áo. Gần đó có quán cà phê view dốc.',
          warn: 'Dốc dài: lên dốc về số thấp, không đổ dốc bằng số 0, không ôm phanh.',
          tk: 'dốc bắc sum hà giang' },
        { id: 'congtroi', kind: 'must', name: 'Cổng trời Quản Bạ', ll: [23.0493, 104.9930], conf: 'g', stay: 30, regroup: true,
          why: 'Điểm "wow" đầu tiên: nhìn xuống cả thung lũng Quản Bạ.',
          spot: 'Điểm ngắm cạnh QL4C, có tháp/nhà ngắm cảnh. Đứng mép lan can nhìn về phía thung lũng.',
          tip: 'Đẹp từ cuối sáng tới đầu chiều. Ăn trưa ở thị trấn Tam Sơn (Quản Bạ) ngay phía dưới.',
          tk: 'cổng trời quản bạ' },
        { id: 'nuidoi', kind: 'must', name: 'Núi đôi Cô Tiên', ll: [23.0590, 104.9974], conf: 'y', stay: 20,
          why: 'Hai quả đồi tròn giữa ruộng Tam Sơn – biểu tượng của Quản Bạ.',
          spot: 'Điểm ngắm bên đường ngay dưới Cổng trời, nhìn xuống cánh đồng có hai quả đồi. Trên OSM có 2 điểm ngắm cách nhau ~600 m: điểm này và một điểm gần thị trấn hơn.',
          tip: 'Tháng 3 ruộng thường đang trồng màu/cải, không phải lúa chín như ảnh mùa thu.',
          tk: 'núi đôi cô tiên quản bạ' },
        { id: 'tamson', kind: 'base', name: 'Ăn trưa: thị trấn Tam Sơn (Quản Bạ)', ll: [23.0651, 104.9923], conf: 'g', stay: 60, regroup: true,
          why: 'Thị trấn ngay dưới Cổng trời. Ăn trưa, đổ xăng (có Petrolimex ở Quản Bạ).' },
        { id: 'lungkhuy', kind: 'opt', name: 'Hang Lùng Khúy (tùy chọn)', ll: [23.0788, 105.0199], conf: 'g', stay: 90,
          why: 'Hang động đẹp, mát. Phải đi bộ một đoạn từ chỗ gửi xe.',
          tip: 'Chỉ ghé nếu tới Quản Bạ trước 13h. Không thì bỏ.', tk: 'hang lùng khúy' },
        { id: 'lungtam', kind: 'opt', name: 'HTX dệt lanh Lùng Tám (tùy chọn)', ll: [23.0487, 105.0430], conf: 'g', stay: 40,
          why: 'Xem người H\'Mông dệt vải lanh, mua quà.',
          tip: 'Nằm lệch khỏi QL4C vài km, chỉ đi nếu dư giờ.', tk: 'lùng tám dệt lanh' },
        { id: 'rungthong', kind: 'must', name: 'Rừng thông Yên Minh', ll: [23.1216, 105.0940], conf: 'y', stay: 20,
          why: 'Rừng thông hai bên đường, đẹp nhất lúc chiều muộn có nắng xiên.',
          spot: 'Không phải một điểm cố định: dừng ở chỗ lề rộng, có thông hai bên trên đoạn 3–5 km trước khi vào thị trấn Yên Minh.',
          warn: 'Dừng xe sát lề, cả 4 xe cùng một phía đường.', tk: 'rừng thông yên minh' },
        { id: 'yenminh', kind: 'sleep', name: 'Ngủ: thị trấn Yên Minh', ll: [23.1195, 105.1407], conf: 'g', stay: 0,
          why: 'Tọa độ là Chợ Yên Minh (trung tâm thị trấn). Dùng nút Chỉ đường của homestay đã đặt.' }
      ]
    },
    {
      id: 'd2', wd: 'Thứ 7', title: 'Yên Minh → Sủng Là → Lũng Cú → Đồng Văn',
      start: '07:30', arriveBy: '17:00', sleep: 'Phố cổ Đồng Văn',
      evening: '🔥 19h00 có mặt ở quảng trường phố cổ. Lửa trại nhảy múa ~19h30–21h30, cuối tuần rất đông. Không bán vé, khách tự nguyện góp.',
      intro: 'Ngày nhiều điểm nhất. Rời Yên Minh đúng 7h30. Cố tới Đồng Văn trước 17h để kịp nghỉ và đi lửa trại.',
      stops: [
        { id: 'thamma', kind: 'must', name: 'Dốc Thẩm Mã', ll: [23.1689, 105.1941], conf: 'g', stay: 20, regroup: true,
          why: 'Con dốc ngoằn ngoèo nổi tiếng nhất cung đường.',
          spot: 'Đứng ở điểm ngắm trên đỉnh dốc, nhìn ngược xuống đoạn đường uốn lượn vừa đi qua.',
          tip: 'Thường có trẻ em gùi hoa mời chụp lấy tiền. Nên chụp phong cảnh, không cho tiền/kẹo trẻ em.',
          tk: 'dốc thẩm mã' },
        { id: 'phocao', kind: 'opt', name: 'Phố Cáo (đi ngang)', ll: [23.2008, 105.1759], conf: 'y', stay: 15,
          why: 'Làng nhà trình tường, có chợ lùi (mỗi tuần lùi một ngày).',
          tip: 'Chỉ dừng nếu đúng ngày chợ.' },
        { id: 'chinkhoanh', kind: 'must', name: 'Dốc Chín Khoanh', ll: [23.2099, 105.1952], conf: 'y', stay: 15,
          why: 'Đoạn đường gấp khúc nhiều tầng, nhìn từ trên xuống rất "ăn" TikTok.',
          spot: 'Dừng ở đỉnh dốc, quay xuống các tầng đường. Quay video xe đoàn đi lên từ dưới là cảnh đẹp nhất.',
          warn: 'Cua gắt liên tục, đi số thấp, bấm còi trước cua khuất.', tk: 'dốc chín khoanh hà giang' },
        { id: 'pao', kind: 'must', name: 'Nhà của Pao (Lũng Cẩm, Sủng Là)', ll: [23.2271, 105.2024], conf: 'g', stay: 45, regroup: true,
          why: 'Nhà trình tường cổ, bối cảnh phim "Chuyện của Pao".',
          spot: 'Cổng nhà và hàng rào đá là khung quen thuộc. Thung lũng Sủng Là quanh đó có thể có hoa đào/mận/lê tháng 3.',
          tip: 'Có thể thu vé vào cửa nhỏ. Có chỗ thuê trang phục dân tộc chụp ảnh.', tk: 'nhà của pao sủng là' },
        { id: 'laoxa', kind: 'opt', name: 'Làng Lao Xa (hoa tháng 3, tùy chọn)', ll: [23.2594, 105.2106], conf: 'y', stay: 30,
          why: 'Báo chí ghi nhận hoa đào Lao Xa có năm nở tới cuối tháng 3.',
          tip: 'Tùy năm. Nếu nhìn từ đường thấy hoa nhiều thì rẽ vào.' },
        { id: 'vuameo', kind: 'must', name: 'Dinh thự Vua Mèo (nhà họ Vương)', ll: [23.2562, 105.2621], conf: 'g', stay: 45, regroup: true,
          why: 'Kiến trúc độc nhất cao nguyên đá, giữa thung lũng Sà Phìn.',
          spot: 'Cổng chính và hàng thông cổ phía trước dinh.',
          tip: 'Có vé vào cửa. Ăn trưa quanh Sà Phìn hoặc mang đồ ăn nhẹ: chặng sau tới Lũng Cú khá dài.',
          tk: 'dinh vua mèo hà giang' },
        { id: 'lungcu', kind: 'must', name: 'Cột cờ Lũng Cú', ll: [23.3635, 105.3163], conf: 'g', stay: 60, regroup: true,
          why: 'Cột cờ ở cực Bắc Tổ quốc.',
          spot: 'Leo vài trăm bậc lên chân cột cờ. Ảnh đẹp: lá cờ lớn với nền núi và làng Lô Lô Chải phía dưới.',
          warn: 'Khu vực biên giới: không bay flycam.', tip: 'Người ngồi sau mệt thì nghỉ ở bậc giữa, không cần cố.',
          tk: 'cột cờ lũng cú' },
        { id: 'lolo', kind: 'must', name: 'Làng Lô Lô Chải + ăn trưa', ll: [23.3642, 105.3101], conf: 'g', stay: 75,
          why: 'Làng đá vàng của người Lô Lô ngay chân cột cờ, rất ăn ảnh.',
          spot: 'Đi bộ một vòng quanh làng, chụp các ngõ tường đá vàng.',
          tip: 'Hỏi trước khi chụp người dân. Nếu muốn yên tĩnh có thể ngủ ở đây thay vì Đồng Văn (nhưng sẽ lỡ lửa trại).',
          tk: 'lô lô chải' },
        { id: 'dongcao', kind: 'opt', name: 'Đồn Cao – ngắm phố cổ (tùy chọn)', ll: [23.2802, 105.3616], conf: 'y', stay: 40,
          why: 'Pháo đài cũ trên đồi, nhìn xuống toàn phố cổ lúc chiều.',
          tip: 'Đi bộ lên từ phố cổ. Chỉ đi nếu tới Đồng Văn trước 16h30.' },
        { id: 'dongvan', kind: 'sleep', name: 'Ngủ: Phố cổ Đồng Văn', ll: [23.2797, 105.3608], conf: 'g', stay: 0,
          why: 'Chọn homestay trong hoặc sát phố cổ để tối đi bộ ra quảng trường.' }
      ]
    },
    {
      id: 'd3', wd: 'Chủ nhật', title: 'Chợ phiên → Mã Pí Lèng → Nho Quế → Mèo Vạc → Du Già',
      start: '06:30', arriveBy: '17:30', sleep: 'Du Già',
      latestLeave: { at: '14:00', stop: 'meovac', text: 'Quá 14h mà chưa rời Mèo Vạc: ngủ lại Mèo Vạc (xem Phương án B).' },
      evening: 'Bữa tối cùng chủ nhà, rượu ngô. Uống vừa phải: sáng mai còn chở người qua đèo.',
      intro: 'Ngày đẹp nhất và dày nhất. Chợ phiên sáng sớm, rời Đồng Văn 8h45.',
      planB: 'Nếu trễ: ngủ ở Mèo Vạc. Ngày 4 khi đó đi Mèo Vạc → Mậu Duệ → Du Già → TP Hà Giang (~145 km), rời lúc 7h, bỏ thác Du Già nếu cần.',
      stops: [
        { id: 'cho', kind: 'must', name: 'Chợ phiên Đồng Văn', ll: [23.2769, 105.3610], conf: 'g', stay: 120,
          why: 'Chợ họp sáng Chủ nhật: người các dân tộc xuống chợ, nhiều màu sắc nhất trong tuần.',
          spot: 'Khu bán trang phục, khu ăn sáng, khu chợ gia súc. Ăn sáng luôn trong chợ.',
          tip: 'Đi 6h30–8h30 là đông nhất. Hỏi trước khi chụp cận mặt người.', tk: 'chợ phiên đồng văn' },
        { id: 'mapileng', kind: 'must', name: 'Đèo Mã Pí Lèng – điểm ngắm', ll: [23.2406, 105.4121], conf: 'y', stay: 40, regroup: true,
          why: '"Vua của các con đèo", nhìn xuống sông Nho Quế xanh ngọc dưới hẻm vực.',
          spot: 'Điểm ngắm có tên "Đường Hạnh Phúc Mã Pí Lèng" trên OSM, cạnh QL4C. Có nhiều điểm dừng dọc đèo: chọn chỗ có lề rộng.',
          warn: '"Mỏm đá tử thần" ĐANG ĐÓNG CỬA (từ 1/7/2026, chưa có ngày mở lại). Không trèo rào.',
          tip: 'Buổi sáng có thể có sương, đợi 15–20 phút thường tan.', tk: 'mã pí lèng' },
        { id: 'tusan', kind: 'must', name: 'Đi thuyền sông Nho Quế – hẻm Tu Sản', ll: [23.2309, 105.4266], conf: 'y', stay: 150, regroup: true,
          why: 'Hẻm vực sâu, nước xanh ngọc (tháng 3 còn mùa khô nên nước trong).',
          spot: 'Tọa độ là "Nhà ăn Bến thuyền Tu Sản" trên OSM, sát đập thủy điện Nho Quế 1. Đường xuống bến dốc: hỏi tại chỗ có xe trung chuyển không.',
          tip: 'Tính cả đi xuống, đi thuyền, quay lên: 2–3 tiếng. Mua vé tại bến.',
          warn: 'Điểm chụp "vắt vẻo" bên sông từng gây sốt nay đã bị rào sắt.', tk: 'sông nho quế đi thuyền tu sản' },
        { id: 'meovac', kind: 'base', name: 'Mèo Vạc – ăn trưa', ll: [23.1644, 105.4088], conf: 'g', stay: 45, regroup: true,
          why: 'Tọa độ là Chợ trung tâm Mèo Vạc. Ăn trưa, đổ đầy xăng.',
          warn: 'PHẢI RỜI MÈO VẠC TRƯỚC 14H. Đoạn tới Du Già ~70 km, đường hẹp, nhiều đoạn xấu, đi mất khoảng 3 tiếng.' },
        { id: 'mauduc', kind: 'base', name: 'Mậu Duệ – đổ xăng, nghỉ chân', ll: [23.0666, 105.2428], conf: 'y', stay: 10, regroup: true,
          why: 'Trên OSM có cây xăng ở đây. Điểm chờ nhau giữa chặng dài.' },
        { id: 'duongthuong', kind: 'must', name: 'Đường Thượng (đi chậm ngắm)', ll: [22.9855, 105.2390], conf: 'y', stay: 15,
          why: 'Đoạn đường giữa ruộng bậc thang và bản làng, đẹp lúc chiều.',
          spot: 'Không phải một điểm cố định: dừng ở chỗ lề rộng.', warn: 'Đường hẹp, có đoạn đá rời. Đi chậm.' },
        { id: 'dugia', kind: 'sleep', name: 'Ngủ: Du Già', ll: [22.9312, 105.2229], conf: 'g', stay: 0,
          why: 'Tọa độ là trung tâm xã Du Già. Dùng nút Chỉ đường của homestay đã đặt.' }
      ]
    },
    {
      id: 'd4', wd: 'Thứ 2', title: 'Du Già → TP Hà Giang → xe đêm về Hà Nội',
      start: '07:30', arriveBy: '15:00', sleep: 'Trên xe về Hà Nội',
      evening: 'Trả xe, tắm rửa, ăn tối ở TP Hà Giang, lên xe đêm (giờ xe tùy nhà xe).',
      intro: 'Ngày đi nhẹ. Thác Du Già buổi sáng rồi đi chậm về.',
      stops: [
        { id: 'thac', kind: 'must', name: 'Thác Du Già', ll: [22.9270, 105.1999], conf: 'g', stay: 60, regroup: true,
          why: 'Thác nước giữa rừng, nước trong.',
          spot: 'Tọa độ là bãi gửi xe máy. Thác cách bãi xe vài trăm mét đi bộ.',
          tip: 'Đi sớm vắng người. Mang dép, đá trơn.', tk: 'thác du già' },
        { id: 'hgback', kind: 'sleep', name: 'Về TP Hà Giang – trả xe', ll: [22.8018, 104.9777], conf: 'y', stay: 0,
          why: 'Đường về ~73 km, hẹp, nhiều đoạn xấu: đi chậm, dừng nghỉ mỗi giờ.',
          tip: 'Tới trước 15h để trả xe, kiểm tra xe cùng chủ xe, còn thời gian nghỉ.' }
      ]
    }
  ],

  /* Cây xăng trên OpenStreetMap (12/2026). App tự lọc cây nằm trên tuyến. */
  fuel: [
    [22.8064,104.9784,'Petrolimex Cầu Mè'],[22.8120,104.9800,'PV Oil'],[22.8216,104.9848,'PV Oil'],
    [22.8230,104.9705,'Petrolimex Hà Yên'],[22.8384,105.0087,'PV Oil'],[22.8387,105.0040,'Hà Sơn'],
    [22.8413,104.9952,'Petrolimex'],[22.8458,105.0083,'Petrolimex Quang Trung'],[22.9010,104.9642,'PV Oil'],
    [22.9314,105.2230,'Cây xăng Du Già'],[22.9327,105.2250,'Petrolimex Du Già'],[22.9579,104.9492,'Cây xăng'],
    [23.0148,104.9612,'Petrolimex'],[23.0646,105.0045,'Petrolimex Quản Bạ'],[23.0653,105.0339,'PV Oil'],
    [23.0666,105.2428,'Cây xăng Mậu Duệ'],[23.0678,105.2440,'Cây xăng Mậu Duệ'],[23.1181,105.1457,'Petrolimex Yên Minh'],
    [23.1254,105.1628,'PV Oil'],[23.1408,105.2940,'Cây xăng'],[23.1608,105.4030,'Petrolimex Mèo Vạc'],
    [23.1750,105.4115,'Petrolimex Mèo Vạc'],[23.1814,105.1983,'Petrolimex'],[23.2739,105.3751,'Petrolimex Đồng Văn'],
    [23.2767,105.3569,'Petrolimex Đồng Văn']
  ],

  hospitals: [
    { name: 'Bệnh viện Đa khoa Hà Giang', ll: [22.8203, 104.9849] },
    { name: 'Bệnh viện Đa khoa khu vực Đồng Văn', ll: [23.2756, 105.3692] },
    { name: 'Trung tâm Y tế Mèo Vạc', ll: [23.1728, 105.4103] }
  ],

  /* Homestay: CHƯA ai trong đoàn xác minh. Gọi/nhắn hỏi trước khi đặt: còn 4 phòng đôi không, giá, chỗ để 4 xe. */
  stays: [
    { night: 'Đêm 1 – Yên Minh', list: [
      { name: 'Bongbang Homestay', note: 'Booking 9.1, khách khen phòng mới, sạch.', src: 'https://sp.booking.com/hotel/vn/homestay-bongbang.en-gb.html' },
      { name: 'Homestay Chi Vieng', note: 'Có phòng gia đình, phòng tắm riêng; khách khen yên tĩnh, đồ ăn ngon.', src: 'https://www.booking.com/hotel/vn/homestaychivieng.html' },
      { name: 'Homestay Hoàng Vũ', note: 'Booking 8.7, có chỗ để xe. Nằm ở Lao Và Chải, trước thị trấn vài km.', src: 'https://sp.booking.com/hotel/vn/homestay-hoang-vu.html' }
    ]},
    { night: 'Đêm 2 – Phố cổ Đồng Văn', list: [
      { name: 'Dong Van Cliffside House', note: 'Sát phố cổ, đường lên Đồn Cao. Có phòng nhà sàn 4 người (2 giường đôi). Giá hơi cao.', src: 'https://mia.vn/cam-nang-du-lich/review-dong-van-cliffside-house-21048' },
      { name: 'Nhà Cổ Homestay Đồng Văn', note: 'Nhà cổ cải tạo, giá rẻ, có phòng riêng và phòng chung. Thông tin cũ: gọi kiểm tra.', src: 'https://www.foody.vn/ha-giang/nha-co-homestay' },
      { name: 'Hoàng Bách Homestay Đồng Văn', note: 'Có trên Booking. Hỏi vị trí so với quảng trường.', src: 'https://hotel.routard.com/hotel/vn/hoang-bach-homestay.en-gb.html' }
    ]},
    { night: 'Đêm 3 – Du Già', list: [
      { name: 'Du Gia Yên Homestay (Làng Cac)', note: 'Điểm 9.7/29 đánh giá, phòng có phòng tắm riêng, bữa tối nhà nấu. Yên tĩnh.', src: 'https://hotel.routard.com/hotel/vn/lang-cac-homestay.en-gb.html' },
      { name: 'Du Gia Cozy Homestay', note: 'Bữa tối chung, rượu ngô, hôm đông có nhảy và trò chơi. Hợp nếu đoàn thích vui.', src: 'https://sites.google.com/view/dugiacozyhomestayandtours/homestay' },
      { name: 'Du Gia Thu\'s Homestay', note: 'Có vườn, bữa sáng kiểu địa phương.', src: 'https://www.hotels.com/ho3917908768' }
    ]}
  ],

  bookings: [
    'Vé máy bay Đà Nẵng ⇄ Hà Nội (8 người)',
    'Xe cabin Hà Nội → Hà Giang đêm thứ 5 (4 cabin đôi)',
    'Xe cabin Hà Giang → Hà Nội đêm thứ 2',
    'Thuê 4 xe máy ở TP Hà Giang (hỏi: bảo hiểm, cứu hộ, số điện thoại chủ xe)',
    'Homestay đêm 1 – Yên Minh (4 phòng đôi)',
    'Homestay đêm 2 – Đồng Văn (4 phòng đôi, sát phố cổ)',
    'Homestay đêm 3 – Du Già (4 phòng đôi)',
    'Tạo nhóm Zalo cả đoàn + bật "Chia sẻ vị trí" trên Google Maps cho nhau'
  ],

  prep: [
    { g: 'Giấy tờ & tiền', items: ['CCCD (vùng biên giới có thể bị kiểm tra)', 'Bằng lái A1 của 4 người lái', 'Tiền mặt đủ cả chuyến: nhiều nơi không quẹt thẻ, rút ở TP Hà Giang'] },
    { g: 'Điện thoại', items: ['Cài app này lên màn hình chính, mở lại 1 lần tối trước ngày đi', 'Tải bản đồ Google Maps offline vùng Hà Giang (Google Maps → ảnh đại diện → Bản đồ ngoại tuyến → Chọn bản đồ)', 'Giá đỡ điện thoại gắn xe máy', 'Sạc dự phòng (mỗi xe 1 cục)', 'Bật chia sẻ vị trí Google Maps cho cả đoàn'] },
    { g: 'Quần áo (tháng 3: sáng/đèo ~10–15°C)', items: ['Áo gió/áo khoác ấm', 'Găng tay, khẩu trang, khăn cổ', 'Áo mưa bộ (đầu tháng 3 có mưa phùn)', 'Giày đế bám để leo Lũng Cú, đi thác', 'Kính râm, kem chống nắng'] },
    { g: 'Nhận xe – kiểm tra từng xe', items: ['Phanh trước và phanh sau ăn', 'Lốp còn gai, đủ hơi', 'Đèn pha, xi nhan, còi, gương', 'Xích không chùng', 'Chụp ảnh/quay video xe lúc nhận', 'Lưu số điện thoại chủ xe/cứu hộ'] },
    { g: 'Thuốc', items: ['Thuốc cá nhân', 'Băng cá nhân, sát trùng', 'Thuốc đau bụng, hạ sốt'] }
  ],

  rules: [
    'Xe 1 đi đầu: tay lái vững nhất, giữ app, quyết định dừng. Xe 4 chốt đuôi: tay lái vững thứ hai.',
    'Không vượt xe đầu. Giữ khoảng cách 30–50 m, không chạy song song trên đèo.',
    'Mỗi điểm có 🚩 là ĐIỂM CHỜ: xe nào tới trước đợi đủ 4 xe mới đi tiếp.',
    'Mất liên lạc: quay về điểm 🚩 gần nhất phía sau, đứng đợi. Không đi tìm nhau lung tung.',
    'Lên dốc về số thấp. Đổ dốc dài dùng số thấp, phanh nhả từng nhịp, không ôm phanh.',
    'Bấm còi trước mọi khúc cua khuất. Đi sát phải, nhường xe tải/xe khách.',
    'Không đi đèo sau 17h30 hoặc khi sương mù dày. Trễ thì ngủ lại nơi gần nhất.',
    'Có uống rượu thì không lái. Sáng hôm sau còn mệt thì đi chậm.',
    'Người ngồi sau mệt/buồn ngủ: dừng ngay, không cố.'
  ],

  culture: [
    'Cành lá xanh treo trước cổng nhà = nhà đang có việc kiêng, KHÔNG vào.',
    'Hỏi trước khi chụp cận người dân. Họ lắc đầu thì thôi.',
    'Không cho tiền, kẹo trẻ em để đổi lấy ảnh.',
    'Vào nhà dân: chào chủ nhà, đợi mời mới vào, không tự ý chạm bàn thờ.',
    'Tiếng H\'Mông: "Nyob zoo" (đọc gần như "nhò dồ") = xin chào; "Ua tsaug" (gần như "ùa chầu") = cảm ơn. Phát âm có thể khác tùy vùng.',
    'Không bay flycam ở khu vực biên giới (Lũng Cú, Mã Pí Lèng...).',
    'Rượu ngô rất nặng: uống chậm, từ chối khéo được.'
  ],

  march: [
    'Hoa lê trắng thường rộ đầu tháng 3; đào, mận ở vài nơi (Lao Xa, Vàng Chá Phìn) có năm nở tới cuối tháng 3. Tùy thời tiết từng năm.',
    'Sáng sớm hay có sương mù trên đèo: đợi tan rồi đi, bật đèn.',
    'Sông Nho Quế còn mùa khô nên nước xanh.',
    'KHÔNG đúng mùa: tam giác mạch (10–11), lúa chín Hoàng Su Phì (9–10), mai anh đào Lũng Cú (12–1), chợ tình Khâu Vai.',
    '"Mỏm đá tử thần" Mã Pí Lèng đang đóng cửa: kiểm tra lại trước ngày đi.'
  ]
};
