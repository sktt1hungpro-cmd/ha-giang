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
  version: '0.5 (23/12/2026)',
  speedKmh: 25,
  offRouteM: 400,      // lệch tuyến quá bao nhiêu mét thì cảnh báo
  arriveM: 150,        // vào trong bán kính này coi như đã tới
  darkNote: 'Tháng 3 trời tối khoảng 18h15–18h30. Trên đèo có sương thì tối sớm hơn.',

  days: [
    {
      id: 'd1', wd: 'Thứ 6', title: 'Hà Giang đến Yên Minh',
      start: '07:00', arriveBy: '17:00', sleep: 'Yên Minh',
      evening: 'Nghỉ sớm, kiểm tra xe, sạc pin. Mai đi sớm 7h30.',
      intro: 'Ngày làm quen xe và đèo. Không ôm thêm điểm: tới Yên Minh trước 17h.',
      stops: [
        { id: 'hg', kind: 'base', name: 'Ăn sáng, nhận xe máy', ll: [22.8018, 104.9777], conf: 'y', stay: 60,
          why: 'Xe giường nằm thường tới 4–5h sáng. Ăn sáng, nhận 4 xe, rút tiền mặt.',
          spot: 'Bản đồ dẫn tới bến xe. Xe đêm có thể trả khách ở chỗ khác trong thành phố: hỏi nhà xe.',
          tip: 'Kiểm tra xe theo danh sách trong mục Chuẩn bị. Chụp ảnh 4 xe trước khi nhận. Rút đủ tiền mặt ở đây.' },
        { id: 'km0', kind: 'must', name: 'Cột mốc Km0', ll: [22.8273, 104.9842], conf: 'g', stay: 20, regroup: true,
          why: 'Ảnh mở màn của mọi chuyến đi Hà Giang.',
          spot: 'Cột lớn bằng đá xám có quả cầu trên đỉnh, ở quảng trường. Ngoài ra còn một cột Km0 nhỏ sơn đỏ trắng, chụp cùng xe máy rất hợp. Có thêm khung chụp "Đã tới Hà Giang" miễn phí.',
          tip: 'Đi sớm lúc 7h30–8h còn vắng, xếp hàng ít.', tk: 'cột mốc km0 hà giang' },
        { id: 'bacsum', kind: 'must', road: true, name: 'Dốc Bắc Sum', ll: [22.9882, 104.9359], conf: 'g', stay: 20, regroup: true,
          why: 'Con dốc nhiều khúc cua đầu tiên, nhìn từ trên xuống rất đẹp.',
          spot: 'Điểm ngắm ở đỉnh dốc, nhìn xuống các khúc cua tay áo. Gần đó có quán cà phê view dốc.',
          warn: 'Dốc dài: đi số thấp, không thả số 0, không bóp phanh liên tục.',
          tk: 'dốc bắc sum hà giang' },
        { id: 'congtroi', kind: 'must', name: 'Cổng trời Quản Bạ', ll: [23.0493, 104.9930], conf: 'g', stay: 30, regroup: true,
          why: 'Điểm "wow" đầu tiên: nhìn xuống cả thung lũng Quản Bạ.',
          spot: 'Có nhà ngắm cảnh ngay cạnh đường. Đứng ở lan can, nhìn xuống thung lũng.',
          tip: 'Đẹp từ cuối sáng tới đầu chiều. Ăn trưa ở thị trấn Tam Sơn (Quản Bạ) ngay phía dưới.',
          tk: 'cổng trời quản bạ' },
        { id: 'nuidoi', kind: 'must', name: 'Núi đôi Cô Tiên', ll: [23.0590, 104.9974], conf: 'y', stay: 20,
          why: 'Hai quả đồi tròn giữa ruộng Tam Sơn – biểu tượng của Quản Bạ.',
          spot: 'Điểm ngắm bên đường ngay dưới Cổng trời, nhìn xuống cánh đồng có hai quả đồi. Đi thêm khoảng 600 m về phía thị trấn còn một chỗ ngắm nữa.',
          tip: 'Tháng 3 ruộng thường đang trồng màu/cải, không phải lúa chín như ảnh mùa thu.',
          tk: 'núi đôi cô tiên quản bạ' },
        { id: 'tamson', kind: 'base', name: 'Ăn trưa ở Tam Sơn', ll: [23.0651, 104.9923], conf: 'g', stay: 60, regroup: true,
          why: 'Thị trấn ngay dưới Cổng trời. Ăn trưa, đổ xăng (có Petrolimex ở Quản Bạ).' },
        { id: 'lungkhuy', kind: 'opt', name: 'Hang Lùng Khúy', ll: [23.0788, 105.0199], conf: 'g', stay: 90,
          why: 'Hang động đẹp, mát. Phải đi bộ một đoạn từ chỗ gửi xe.',
          tip: 'Chỉ ghé nếu tới Quản Bạ trước 13h. Không thì bỏ.', tk: 'hang lùng khúy' },
        { id: 'lungtam', kind: 'opt', name: 'Làng dệt Lùng Tám', ll: [23.0487, 105.0430], conf: 'g', stay: 40,
          why: 'Xem người H\'Mông dệt vải lanh, mua quà.',
          tip: 'Phải rẽ khỏi đường chính vài km, chỉ đi nếu dư giờ.', tk: 'lùng tám dệt lanh' },
        { id: 'rungthong', kind: 'must', name: 'Rừng thông Yên Minh', ll: [23.1216, 105.0940], conf: 'y', stay: 20,
          why: 'Rừng thông hai bên đường, đẹp nhất lúc chiều muộn có nắng xiên.',
          spot: 'Không phải một điểm cố định: dừng ở chỗ lề rộng, có thông hai bên trên đoạn 3–5 km trước khi vào thị trấn Yên Minh.',
          warn: 'Dừng xe sát lề, cả 4 xe cùng một phía đường.', tk: 'rừng thông yên minh' },
        { id: 'yenminh', kind: 'sleep', name: 'Ngủ ở Yên Minh', ll: [23.1195, 105.1407], conf: 'g', stay: 0,
          why: 'Thị trấn nhỏ, có quán ăn và cây xăng.' }
      ]
    },
    {
      id: 'd2', wd: 'Thứ 7', title: 'Yên Minh đến Đồng Văn',
      start: '07:30', arriveBy: '17:00', sleep: 'Phố cổ Đồng Văn',
      evening: 'Ra quảng trường phố cổ trước 19h. Lửa trại và nhảy múa khoảng 19h30 đến 21h30. Không bán vé, ai muốn thì góp.', eveningShort: 'Tối: lửa trại 19h30',
      intro: 'Ngày nhiều điểm nhất. Rời Yên Minh đúng 7h30. Cố tới Đồng Văn trước 17h để kịp nghỉ và đi lửa trại.',
      stops: [
        { id: 'thamma', kind: 'must', name: 'Dốc Thẩm Mã', ll: [23.1689, 105.1941], conf: 'g', stay: 20, regroup: true,
          why: 'Con dốc ngoằn ngoèo nổi tiếng nhất cung đường.',
          spot: 'Đứng ở điểm ngắm trên đỉnh dốc, nhìn ngược xuống đoạn đường uốn lượn vừa đi qua.',
          tip: 'Thường có trẻ em gùi hoa mời chụp lấy tiền. Nên chụp phong cảnh, không cho tiền/kẹo trẻ em.',
          tk: 'dốc thẩm mã' },
        { id: 'phocao', kind: 'opt', name: 'Phố Cáo', ll: [23.2008, 105.1759], conf: 'y', stay: 15,
          why: 'Làng nhà trình tường, có chợ lùi (mỗi tuần lùi một ngày).',
          tip: 'Chỉ dừng nếu đúng ngày chợ.' },
        { id: 'chinkhoanh', kind: 'must', road: true, name: 'Dốc Chín Khoanh', ll: [23.2099, 105.1952], conf: 'y', stay: 15,
          why: 'Đoạn đường gấp khúc nhiều tầng, nhìn từ trên xuống rất "ăn" TikTok.',
          spot: 'Dừng ở đỉnh dốc, quay xuống các tầng đường. Quay video xe đoàn đi lên từ dưới là cảnh đẹp nhất.',
          warn: 'Cua gắt liên tục, đi số thấp, bấm còi trước cua khuất.', tk: 'dốc chín khoanh hà giang' },
        { id: 'pao', kind: 'must', name: 'Nhà của Pao', ll: [23.2271, 105.2024], conf: 'g', stay: 45, regroup: true,
          why: 'Nhà trình tường cổ, bối cảnh phim "Chuyện của Pao".',
          spot: 'Cổng nhà và hàng rào đá là khung quen thuộc. Thung lũng Sủng Là quanh đó có thể có hoa đào/mận/lê tháng 3.',
          tip: 'Có thể thu vé vào cửa nhỏ. Có chỗ thuê trang phục dân tộc chụp ảnh.', tk: 'nhà của pao sủng là' },
        { id: 'laoxa', kind: 'opt', name: 'Làng hoa Lao Xa', ll: [23.2594, 105.2106], conf: 'y', stay: 30,
          why: 'Báo chí ghi nhận hoa đào Lao Xa có năm nở tới cuối tháng 3.',
          tip: 'Tùy năm. Nếu nhìn từ đường thấy hoa nhiều thì rẽ vào.' },
        { id: 'vuameo', kind: 'must', name: 'Dinh Vua Mèo', ll: [23.2562, 105.2621], conf: 'g', stay: 45, regroup: true,
          why: 'Kiến trúc độc nhất cao nguyên đá, giữa thung lũng Sà Phìn.',
          spot: 'Cổng chính và hàng thông cổ phía trước dinh.',
          tip: 'Có vé vào cửa. Ăn trưa quanh Sà Phìn hoặc mang đồ ăn nhẹ: chặng sau tới Lũng Cú khá dài.',
          tk: 'dinh vua mèo hà giang' },
        { id: 'lungcu', kind: 'must', name: 'Cột cờ Lũng Cú', ll: [23.3635, 105.3163], conf: 'g', stay: 60, regroup: true,
          why: 'Cột cờ ở cực Bắc Tổ quốc.',
          spot: 'Leo vài trăm bậc lên chân cột cờ. Ảnh đẹp: lá cờ lớn với nền núi và làng Lô Lô Chải phía dưới.',
          warn: 'Khu vực biên giới: không bay flycam.', tip: 'Người ngồi sau mệt thì nghỉ ở bậc giữa, không cần cố.',
          tk: 'cột cờ lũng cú' },
        { id: 'lolo', kind: 'must', name: 'Làng Lô Lô Chải', ll: [23.3642, 105.3101], conf: 'g', stay: 75,
          why: 'Làng đá vàng của người Lô Lô ngay chân cột cờ, rất ăn ảnh.',
          spot: 'Đi bộ một vòng quanh làng, chụp các ngõ tường đá vàng.',
          tip: 'Hỏi trước khi chụp người dân. Nếu muốn yên tĩnh có thể ngủ ở đây thay vì Đồng Văn (nhưng sẽ lỡ lửa trại).',
          tk: 'lô lô chải' },
        { id: 'dongcao', kind: 'opt', name: 'Đồn Cao', ll: [23.2802, 105.3616], conf: 'y', stay: 40,
          why: 'Pháo đài cũ trên đồi, nhìn xuống toàn phố cổ lúc chiều.',
          tip: 'Đi bộ lên từ phố cổ. Chỉ đi nếu tới Đồng Văn trước 16h30.' },
        { id: 'dongvan', kind: 'sleep', name: 'Ngủ ở phố cổ Đồng Văn', ll: [23.2797, 105.3608], conf: 'g', stay: 0,
          why: 'Chọn homestay trong hoặc sát phố cổ để tối đi bộ ra quảng trường.' }
      ]
    },
    {
      id: 'd3', wd: 'Chủ nhật', title: 'Đồng Văn đến Du Già',
      start: '06:30', arriveBy: '17:30', sleep: 'Du Già',
      latestLeave: { at: '14:00', stop: 'meovac', text: 'Quá 14h rồi. Đừng đi Du Già nữa, hãy ngủ lại Mèo Vạc.' },
      evening: 'Bữa tối cùng chủ nhà, rượu ngô. Uống vừa phải: sáng mai còn chở người qua đèo.',
      intro: 'Ngày đẹp nhất và dày nhất. Chợ phiên sáng sớm, rời Đồng Văn 8h45.',
      planB: 'Ngủ lại Mèo Vạc. Gọi báo homestay ở Du Già là không tới. Sáng hôm sau đi sớm lúc 7h, qua Mậu Duệ và Du Già rồi về Hà Giang, khoảng 145 km. Bỏ thác Du Già nếu thiếu giờ.',
      stops: [
        { id: 'cho', kind: 'must', name: 'Chợ phiên Đồng Văn', ll: [23.2769, 105.3610], conf: 'g', stay: 120,
          why: 'Chợ họp sáng Chủ nhật: người các dân tộc xuống chợ, nhiều màu sắc nhất trong tuần.',
          spot: 'Khu bán trang phục, khu ăn sáng, khu chợ gia súc. Ăn sáng luôn trong chợ.',
          tip: 'Đi 6h30–8h30 là đông nhất. Hỏi trước khi chụp cận mặt người.', tk: 'chợ phiên đồng văn' },
        { id: 'mapileng', kind: 'must', name: 'Đèo Mã Pí Lèng', ll: [23.2406, 105.4121], conf: 'y', stay: 40, regroup: true,
          why: '"Vua của các con đèo", nhìn xuống sông Nho Quế xanh ngọc dưới hẻm vực.',
          spot: 'Bản đồ dẫn tới một điểm ngắm cạnh đường. Dọc đèo còn nhiều chỗ dừng khác: chọn chỗ có lề rộng.',
          warn: '"Mỏm đá tử thần" đã đóng cửa từ 1/7/2026. Đừng trèo rào.',
          tip: 'Buổi sáng có thể có sương, đợi 15–20 phút thường tan.', tk: 'mã pí lèng' },
        { id: 'tusan', kind: 'must', name: 'Thuyền sông Nho Quế', ll: [23.2309, 105.4266], conf: 'y', stay: 150, regroup: true,
          why: 'Hẻm vực sâu, nước xanh ngọc (tháng 3 còn mùa khô nên nước trong).',
          spot: 'Bản đồ dẫn tới nhà ăn Bến thuyền Tu Sản, gần đập thủy điện. Báo chí nhắc tới hai bến là Xín Cái và Tà Làng: hỏi homestay ở Đồng Văn xem bến nào đang đón khách.',
          tip: 'Vé khoảng 100 đến 150 nghìn một người, đi thuyền 30 đến 45 phút. Tính cả đường dốc xuống bến và quay lên thì mất 2 đến 3 giờ.',
          warn: 'Điểm chụp "vắt vẻo" bên sông từng gây sốt nay đã bị rào sắt.', tk: 'sông nho quế đi thuyền tu sản' },
        { id: 'meovac', kind: 'base', name: 'Ăn trưa ở Mèo Vạc', ll: [23.1644, 105.4088], conf: 'g', stay: 45, regroup: true,
          why: 'Ăn trưa gần chợ trung tâm, đổ đầy xăng.',
          warn: 'Phải rời Mèo Vạc trước 14h. Đoạn tới Du Già dài 70 km, đường xấu, mất khoảng 3 tiếng.' },
        { id: 'mauduc', kind: 'base', name: 'Đổ xăng ở Mậu Duệ', ll: [23.0666, 105.2428], conf: 'y', stay: 10, regroup: true,
          why: 'Dừng giữa chặng dài để đổ xăng và chờ nhau.' },
        { id: 'duongthuong', kind: 'must', road: true, name: 'Đường Thượng', ll: [22.9855, 105.2390], conf: 'y', stay: 15,
          why: 'Đoạn đường giữa ruộng bậc thang và bản làng, đẹp lúc chiều.',
          spot: 'Không phải một điểm cố định: dừng ở chỗ lề rộng.', warn: 'Đường hẹp, có đoạn đá rời. Đi chậm.' },
        { id: 'dugia', kind: 'sleep', name: 'Ngủ ở Du Già', ll: [22.9312, 105.2229], conf: 'g', stay: 0,
          why: 'Bản nhỏ giữa ruộng, yên bình.' }
      ]
    },
    {
      id: 'd4', wd: 'Thứ 2', title: 'Du Già về Hà Giang',
      start: '07:30', arriveBy: '15:00', sleep: 'Trên xe về Hà Nội',
      evening: 'Trả xe, tắm rửa, ăn tối ở TP Hà Giang, lên xe đêm (giờ xe tùy nhà xe).',
      intro: 'Ngày đi nhẹ. Thác Du Già buổi sáng rồi đi chậm về.',
      stops: [
        { id: 'thac', kind: 'must', name: 'Thác Du Già', ll: [22.9270, 105.1999], conf: 'g', stay: 60, regroup: true,
          why: 'Thác nước giữa rừng, nước trong.',
          spot: 'Bản đồ dẫn tới bãi gửi xe. Từ đó đi bộ vài trăm mét tới thác.',
          tip: 'Đi sớm vắng người. Mang dép, đá trơn.', tk: 'thác du già' },
        { id: 'hgback', kind: 'sleep', name: 'Về Hà Giang, trả xe', ll: [22.8018, 104.9777], conf: 'y', stay: 0,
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
    { night: 'Yên Minh', when: 'Đêm thứ 6', list: [
      { name: 'Bongbang Homestay', note: 'Booking 9.1, khách khen phòng mới, sạch.', src: 'https://sp.booking.com/hotel/vn/homestay-bongbang.en-gb.html' },
      { name: 'Homestay Chi Vieng', note: 'Có phòng gia đình, phòng tắm riêng; khách khen yên tĩnh, đồ ăn ngon.', src: 'https://www.booking.com/hotel/vn/homestaychivieng.html' },
      { name: 'Homestay Hoàng Vũ', note: 'Booking 8.7, có chỗ để xe. Nằm ở Lao Và Chải, trước thị trấn vài km.', src: 'https://sp.booking.com/hotel/vn/homestay-hoang-vu.html' }
    ]},
    { night: 'Đồng Văn', when: 'Đêm thứ 7', list: [
      { name: 'Dong Van Cliffside House', note: 'Sát phố cổ, đường lên Đồn Cao. Có phòng nhà sàn 4 người (2 giường đôi). Giá hơi cao.', src: 'https://mia.vn/cam-nang-du-lich/review-dong-van-cliffside-house-21048' },
      { name: 'Nhà Cổ Homestay Đồng Văn', note: 'Nhà cổ cải tạo, giá rẻ, có phòng riêng và phòng chung. Thông tin cũ: gọi kiểm tra.', src: 'https://www.foody.vn/ha-giang/nha-co-homestay' },
      { name: 'Hoàng Bách Homestay Đồng Văn', note: 'Có trên Booking. Hỏi vị trí so với quảng trường.', src: 'https://hotel.routard.com/hotel/vn/hoang-bach-homestay.en-gb.html' }
    ]},
    { night: 'Du Già', when: 'Đêm Chủ nhật', list: [
      { name: 'Du Gia Yên Homestay (Làng Cac)', note: 'Điểm 9.7/29 đánh giá, phòng có phòng tắm riêng, bữa tối nhà nấu. Yên tĩnh.', src: 'https://hotel.routard.com/hotel/vn/lang-cac-homestay.en-gb.html' },
      { name: 'Du Gia Cozy Homestay', note: 'Bữa tối chung, rượu ngô, hôm đông có nhảy và trò chơi. Hợp nếu đoàn thích vui.', src: 'https://sites.google.com/view/dugiacozyhomestayandtours/homestay' },
      { name: 'Du Gia Thu\'s Homestay', note: 'Có vườn, bữa sáng kiểu địa phương.', src: 'https://www.hotels.com/ho3917908768' }
    ]}
  ],

  /* Việc cần làm trước chuyến đi. App hiện từng việc một, theo thứ tự này. night = số thứ tự trong "stays". */
  bookings: [
    { t: 'Đặt vé máy bay Đà Nẵng – Hà Nội', d: '8 người. Đi chiều thứ 5, về thứ 3.' },
    { t: 'Đặt xe đêm Hà Nội – Hà Giang', d: 'Tối thứ 5, 4 cabin đôi.' },
    { t: 'Đặt xe đêm Hà Giang – Hà Nội', d: 'Tối thứ 2, 4 cabin đôi.' },
    { t: 'Thuê 4 xe máy ở Hà Giang', d: 'Nhận sáng thứ 6, trả chiều thứ 2. Xin số cứu hộ của chủ xe.' },
    { t: 'Đặt phòng ở Yên Minh', d: 'Đêm thứ 6, 4 phòng đôi, có chỗ để 4 xe.', night: 0 },
    { t: 'Đặt phòng ở Đồng Văn', d: 'Đêm thứ 7, 4 phòng đôi, sát phố cổ. Cuối tuần rất đông: nên đặt trong tháng 1.', night: 1 },
    { t: 'Đặt phòng ở Du Già', d: 'Đêm Chủ nhật, 4 phòng đôi.', night: 2 },
    { t: 'Lập nhóm Zalo cho cả đoàn', d: 'Và chia sẻ vị trí cho nhau trên Google Maps.' }
  ],

  prep: [
    { g: 'Giấy tờ và tiền', items: ['CCCD (vùng biên giới có thể bị kiểm tra)', 'Bằng lái A1 của 4 người lái', 'Tiền mặt đủ cả chuyến: nhiều nơi không quẹt thẻ, rút ở TP Hà Giang'] },
    { g: 'Điện thoại', items: ['Cài app này lên màn hình chính, mở lại 1 lần tối trước ngày đi', 'Tải bản đồ Google Maps offline vùng Hà Giang (Google Maps → ảnh đại diện → Bản đồ ngoại tuyến → Chọn bản đồ)', 'Giá đỡ điện thoại gắn xe máy', 'Sạc dự phòng (mỗi xe 1 cục)', 'Bật chia sẻ vị trí Google Maps cho cả đoàn'] },
    { g: 'Quần áo ấm', items: ['Áo gió/áo khoác ấm', 'Găng tay, khẩu trang, khăn cổ', 'Áo mưa bộ (đầu tháng 3 có mưa phùn)', 'Giày đế bám để leo Lũng Cú, đi thác', 'Kính râm, kem chống nắng'] },
    { g: 'Kiểm tra xe lúc nhận', late: true, items: ['Phanh trước và phanh sau ăn', 'Lốp còn gai, đủ hơi', 'Đèn pha, xi nhan, còi, gương', 'Xích không chùng', 'Chụp ảnh/quay video xe lúc nhận', 'Lưu số điện thoại chủ xe/cứu hộ'] },
    { g: 'Thuốc', items: ['Thuốc cá nhân', 'Băng cá nhân, sát trùng', 'Thuốc đau bụng, hạ sốt'] }
  ],

  rules: [
    'Xe 1 đi đầu: tay lái vững nhất, giữ app, quyết định dừng. Xe 4 chốt đuôi: tay lái vững thứ hai.',
    'Không vượt xe đầu. Giữ khoảng cách 30–50 m, không chạy song song trên đèo.',
    'Ở mỗi điểm dừng, đợi đủ 4 xe rồi mới đi tiếp.',
    'Mất liên lạc: quay lại điểm dừng gần nhất và đứng đợi, đừng chạy đi tìm nhau.',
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
