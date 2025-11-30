import { Product } from './types';

export const PRODUCTS: Product[] = [
  // --- Phòng Khách (Living Room) ---
  {
    id: 1,
    name: "Sofa Da Ý Aura Royal",
    category: "Phòng Khách",
    price: 65000000,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1200",
    description: "Sofa da bò nhập khẩu Ý, khung gỗ sồi tự nhiên, vẻ đẹp đẳng cấp.",
    longDescription: "Aura Royal là kiệt tác của sự thủ công tinh xảo, được chế tác hoàn toàn từ da bò Full Grain nhập khẩu trực tiếp từ Ý. Lớp đệm mút lông vũ cao cấp mang lại trải nghiệm êm ái tuyệt đối nhưng vẫn giữ được phom dáng sang trọng qua nhiều năm sử dụng. Từng đường may mũi chỉ được thực hiện thủ công bởi những nghệ nhân lành nghề nhất.",
    dimensions: "D2800 x R1000 x C850 mm",
    material: "Da bò Ý Full Grain, Khung gỗ sồi Nga, Chân thép Titan"
  },
  {
    id: 2,
    name: "Bàn Trà Noir Monolith",
    category: "Phòng Khách",
    price: 18500000,
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&q=80&w=1200",
    description: "Thiết kế khối hộp nguyên bản, gỗ mun đen tuyền bí ẩn.",
    longDescription: "Noir Monolith mang vẻ đẹp của kiến trúc Brutalism. Bàn được chế tác từ gỗ Mun đen nguyên khối, xử lý bề mặt nhám mờ để giữ lại cảm giác tự nhiên nhất của thớ gỗ. Điểm nhấn là đường viền kim loại chạy dọc thân bàn, tạo nên sự tương phản tinh tế.",
    dimensions: "D1200 x R700 x C420 mm",
    material: "Gỗ Mun Đen, Viền Inox mạ PVD"
  },
  {
    id: 6,
    name: "Ghế Lounge The Reader",
    category: "Phòng Khách",
    price: 12500000,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200",
    description: "Ghế thư giãn bọc da lộn, thiết kế ôm trọn cơ thể.",
    longDescription: "The Reader được thiết kế cho những giây phút tĩnh lặng. Form ghế ngả 115 độ, hoàn hảo cho việc đọc sách hay thưởng thức nhạc. Chất liệu da lộn (Suede) mang lại cảm giác ấm áp và mềm mại.",
    dimensions: "D800 x R850 x C1050 mm",
    material: "Da lộn cao cấp, Chân gỗ Walnut"
  },
  {
    id: 7,
    name: "Hệ Kệ Tivi Floating Marble",
    category: "Phòng Khách",
    price: 25900000,
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80&w=1200",
    description: "Kệ treo tường mặt đá Marble đen vân mây.",
    longDescription: "Thiết kế treo tường giúp mở rộng không gian sàn, tạo cảm giác thoáng đãng. Mặt đá Marble Nero Marquina đen tuyền với những đường vân trắng ngẫu hứng như những tia chớp trong đêm.",
    dimensions: "D2400 x R400 x C350 mm",
    material: "Đá Marble Nero Marquina, Gỗ sơn Lacquer"
  },
  {
    id: 13,
    name: "Ghế Sofa Băng Velvet Night",
    category: "Phòng Khách",
    price: 32000000,
    image: "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&q=80&w=1200",
    description: "Sofa băng nhung màu xanh đêm, chân đồng thau.",
    longDescription: "Màu xanh Midnight Blue sâu thẳm của chất liệu nhung tạo nên chiều sâu cho phòng khách. Thiết kế chân ghế cao thanh mảnh giúp không gian không bị nặng nề.",
    dimensions: "D2200 x R900 x C800 mm",
    material: "Nhung nhập khẩu Ý, Chân đồng đúc"
  },
  {
    id: 14,
    name: "Bàn Side Table Cube",
    category: "Phòng Khách",
    price: 5500000,
    image: "https://images.unsplash.com/photo-1634712282287-14ed57efee20?auto=format&fit=crop&q=80&w=1200",
    description: "Bàn phụ hình lập phương đá Terrazzo.",
    longDescription: "Một khối lập phương hoàn hảo làm từ đá Terrazzo nghệ thuật. Vừa là bàn phụ, vừa là đôn ngồi, vừa là một tác phẩm điêu khắc trong phòng khách.",
    dimensions: "400 x 400 x 400 mm",
    material: "Đá Terrazzo cốt sợi thủy tinh"
  },

  // --- Phòng Ngủ (Bedroom) ---
  {
    id: 4,
    name: "Giường Eclipse King Size",
    category: "Phòng Ngủ",
    price: 45000000,
    image: "https://images.unsplash.com/photo-1505693416388-b0346efee539?auto=format&fit=crop&q=80&w=1200",
    description: "Giường ngủ thiết kế đầu giường bo cong, bọc vải Bouclé.",
    longDescription: "Lấy cảm hứng từ hiện tượng nhật thực, đầu giường Eclipse có thiết kế bo cong mềm mại, ôm lấy người nằm. Vải Bouclé (vải lông xù) đang là xu hướng nội thất toàn cầu, mang lại sự êm ái thị giác.",
    dimensions: "D2200 x R2000 mm",
    material: "Vải Bouclé, Khung gỗ Sồi"
  },
  {
    id: 9,
    name: "Tủ Áo Glass Wardrobe",
    category: "Phòng Ngủ",
    price: 38000000,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1200",
    description: "Tủ áo cánh kính khói, đèn LED cảm biến.",
    longDescription: "Hệ tủ quần áo mang phong cách Showroom thời trang cao cấp. Cánh kính màu khói xám giúp che bớt sự lộn xộn nhưng vẫn khoe được những bộ trang phục đẹp nhất.",
    dimensions: "D2800 x C2800 x S600 mm",
    material: "Kính cường lực màu khói, Khung nhôm Anode"
  },
  {
    id: 15,
    name: "Tab Đầu Giường Minimal",
    category: "Phòng Ngủ",
    price: 4200000,
    image: "https://images.unsplash.com/photo-1532323544230-ac8d681005f5?auto=format&fit=crop&q=80&w=1200",
    description: "Tab đầu giường treo tường, gỗ Walnut.",
    longDescription: "Giải phóng diện tích sàn với thiết kế treo tường. Ngăn kéo sử dụng ray trượt Push-to-open hiện đại, loại bỏ tay nắm rườm rà.",
    dimensions: "D500 x S400 x C200 mm",
    material: "Gỗ Walnut Bắc Mỹ"
  },

  // --- Phòng Ăn (Dining) ---
  {
    id: 10,
    name: "Bàn Ăn Grand Stone",
    category: "Phòng Ăn",
    price: 52000000,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1200",
    description: "Bàn ăn dài 3m, mặt đá Vicostone nguyên tấm.",
    longDescription: "Dành cho những bữa tiệc gia đình lớn. Mặt bàn đá Vicostone khổ lớn, chống thấm ố tuyệt đối. Chân bàn thiết kế dạng chữ V điêu khắc, vừa vững chãi vừa nghệ thuật.",
    dimensions: "D3000 x R1100 x C750 mm",
    material: "Đá Vicostone, Chân thép sơn tĩnh điện"
  },
  {
    id: 16,
    name: "Ghế Ăn Leather Craft",
    category: "Phòng Ăn",
    price: 6800000,
    image: "https://images.unsplash.com/photo-1517705008128-361805f42e61?auto=format&fit=crop&q=80&w=1200",
    description: "Ghế ăn khung gỗ, đệm da bò màu Cognac.",
    longDescription: "Sự ấm áp của màu da bò Cognac làm cân bằng lại vẻ lạnh lùng của không gian tối. Lưng ghế cong nhẹ nâng đỡ cột sống.",
    dimensions: "D500 x R550 x C850 mm",
    material: "Da bò thật, Khung gỗ Tần bì"
  },
  {
    id: 5,
    name: "Tủ Rượu Bespoke",
    category: "Phòng Ăn",
    price: 45000000,
    image: "https://images.unsplash.com/photo-1597072689227-8882273e8f6d?auto=format&fit=crop&q=80&w=1200",
    description: "Tủ rượu kịch trần, kết hợp quầy bar.",
    longDescription: "Không chỉ là nơi lưu trữ rượu, đây là một quầy bar tại gia. Thiết kế tích hợp giá treo ly và mặt đá pha chế tiện lợi.",
    dimensions: "D2000 x C2600 x S500 mm",
    material: "Gỗ sồi sơn đen, Kính, Đá Marble"
  },

  // --- Đèn & Decor ---
  {
    id: 3,
    name: "Đèn Chùm Galaxy",
    category: "Đèn Trang Trí",
    price: 38900000,
    image: "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&q=80&w=1200",
    description: "Thiết kế vòng tròn vô cực, pha lê đen.",
    longDescription: "Hiện đại và bí ẩn. Các vòng tròn pha lê đen đan xen vào nhau tạo hiệu ứng ánh sáng huyền ảo, không chói mắt nhưng đầy sức hút.",
    dimensions: "Đường kính 1000mm",
    material: "Pha lê khói, Hợp kim titan"
  },
  {
    id: 17,
    name: "Đèn Cây Studio",
    category: "Đèn Trang Trí",
    price: 8500000,
    image: "https://images.unsplash.com/photo-1507473888900-52e1ad145986?auto=format&fit=crop&q=80&w=1200",
    description: "Đèn sàn phong cách nhiếp ảnh studio.",
    longDescription: "Mang hơi thở của Hollywood vào không gian sống. Chóa đèn lớn có thể điều chỉnh hướng sáng linh hoạt.",
    dimensions: "Cao 1600mm",
    material: "Thép sơn tĩnh điện đen nhám"
  },
  {
    id: 11,
    name: "Tranh Abstract Noir",
    category: "Decor",
    price: 7500000,
    image: "https://images.unsplash.com/photo-1549887552-93f8efb87349?auto=format&fit=crop&q=80&w=1200",
    description: "Tranh trừu tượng đen trắng khổ lớn.",
    longDescription: "Tác phẩm thể hiện sự tương phản mạnh mẽ giữa ánh sáng và bóng tối. Kích thước lớn phù hợp treo tại các mảng tường trống rộng.",
    dimensions: "1200 x 1800 mm",
    material: "Sơn Acrylic, Toan vải Canvas"
  },
  {
    id: 12,
    name: "Thảm Lông Cừu Grey",
    category: "Decor",
    price: 9800000,
    image: "https://images.unsplash.com/photo-1575414723300-0e79166945f9?auto=format&fit=crop&q=80&w=1200",
    description: "Thảm lông cừu màu xám ghi trung tính.",
    longDescription: "Màu xám ghi (Grey) là màu nền hoàn hảo để làm nổi bật các món đồ nội thất khác. Chất liệu lông cừu tự nhiên giữ ấm chân tuyệt vời.",
    dimensions: "2000 x 3000 mm",
    material: "100% Lông cừu New Zealand"
  }
];

export const COMPANY_INFO = {
  name: "Aura Interiors",
  address: "123 Phố Huế, Hai Bà Trưng, Hà Nội",
  phone: "0989552980",
  email: "luxury@aurainteriors.vn",
  founder: "Lê Văn Sang"
};

export const CATEGORY_DETAILS: Record<string, string> = {
  "Tất Cả": "AURA RESIDENCE - Nơi ranh giới giữa nghệ thuật và công năng bị xóa nhòa. Chúng tôi kiến tạo không gian sống đậm chất kiến trúc đương đại.",
  "Phòng Khách": "THE LIVING SPACE - Trái tim của ngôi nhà, nơi thể hiện gu thẩm mỹ độc bản của gia chủ. Sự kết hợp của da, gỗ tối màu và kim loại lạnh.",
  "Phòng Ngủ": "PRIVATE SANCTUARY - Không gian tĩnh lặng tuyệt đối. Tông màu trầm giúp xoa dịu tâm trí và tái tạo năng lượng.",
  "Phòng Ăn": "CULINARY ART - Nơi ẩm thực thăng hoa. Bàn ăn khổ lớn và ánh sáng nghệ thuật biến mỗi bữa ăn thành một buổi tiệc sang trọng.",
  "Đèn Trang Trí": "LIGHT SCULPTURES - Ánh sáng không chỉ để nhìn thấy, mà để cảm nhận. Những thiết kế đèn như những tác phẩm điêu khắc giữa không trung.",
  "Decor": "FINAL TOUCH - Những chi tiết cuối cùng hoàn thiện bức tranh tổng thể. Tinh tế, chắt lọc và đầy ý nghĩa."
};