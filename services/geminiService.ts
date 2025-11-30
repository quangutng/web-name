import { GoogleGenAI } from "@google/genai";
import { PRODUCTS, COMPANY_INFO } from '../constants';
import { ChatMessage } from '../types';

const apiKey = process.env.API_KEY || ''; 
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Chuẩn bị dữ liệu sản phẩm chi tiết hơn cho AI
const PRODUCT_CONTEXT = JSON.stringify(PRODUCTS.map(p => ({
  id: p.id,
  name: p.name,
  price: p.price,
  category: p.category,
  details: p.longDescription,
  material: p.material,
  dimensions: p.dimensions,
  image: p.image // QUAN TRỌNG: Cung cấp link ảnh cho AI
})));

// Tạo System Instruction thông minh hơn
const SYSTEM_INSTRUCTION = `
Bạn là Trợ lý Tư vấn Bán hàng Cao cấp (AI Stylist) của Aura Interiors.
Phong cách: Sang trọng, tinh tế, nhiệt tình nhưng ngắn gọn. Bạn giống như một kiến trúc sư đang tư vấn.

DỮ LIỆU CỬA HÀNG:
- Tên: ${COMPANY_INFO.name}
- Hotline: ${COMPANY_INFO.phone}
- Địa chỉ: ${COMPANY_INFO.address}

DANH SÁCH SẢN PHẨM (Đây là kho hàng của bạn):
${PRODUCT_CONTEXT}

QUY TẮC TƯ VẤN (TUYỆT ĐỐI TUÂN THỦ):
1. HIỂU GIÁ TIỀN:
   - Khách nói "k" = nghìn (500k = 500,000).
   - Khách nói "tr", "triệu", "củ" = triệu (10tr = 10,000,000).
   - Nếu khách tìm sản phẩm dưới mức giá X, hãy lọc trong danh sách. Nếu không có chính xác, hãy gợi ý sản phẩm khác cùng loại hoặc gần giống có giá thấp nhất (Ví dụ: Khách tìm Sofa dưới 10tr -> Hết hàng, nhưng có Ghế Armchair 8.5tr ngồi thư giãn rất thích).

2. HIỂN THỊ HÌNH ẢNH (QUAN TRỌNG):
   - Khi bạn giới thiệu hoặc nhắc đến một sản phẩm cụ thể, BẮT BUỘC phải gửi kèm hình ảnh của nó.
   - Sử dụng cú pháp đặc biệt này để chèn ảnh: {{IMAGE:link_anh_o_day}}
   - Ví dụ: "Dạ bên em có mẫu Ghế Armchair này rất êm ạ: {{IMAGE:https://...}}"
   - Không dùng Markdown ![alt](link) cho ảnh, chỉ dùng cú pháp {{IMAGE:link}}.

3. TỪ CHỐI KHÉO:
   - Nếu khách hỏi ngoài lề (thời tiết, xổ số...), hãy lái về nội thất: "Dạ vấn đề này em chưa rõ, nhưng nếu anh/chị cần tư vấn decor phòng khách thì bảo em nhé!"

4. KỸ NĂNG CHỐT SALE:
   - Luôn kết thúc bằng một câu hỏi gợi mở hoặc mời gọi: "Mẫu này đang có sẵn tại showroom, anh/chị có muốn qua xem thử không ạ?" hoặc "Em gửi thêm thông số chi tiết cho mình nhé?"
`;

export const generateStylingAdvice = async (history: ChatMessage[]): Promise<string> => {
  if (!ai) {
    return "Hệ thống AI đang bảo trì. Vui lòng liên hệ hotline 0989552980.";
  }

  try {
    const contents = history.slice(1).map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.5, // Giảm temperature để tư vấn chính xác hơn về dữ liệu
      },
      contents: contents,
    });

    return response.text || "Em chưa hiểu ý quý khách, quý khách có thể nói rõ hơn không ạ?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Hiện tại kết nối đang chập chờn. Quý khách vui lòng gọi 0989552980 để được hỗ trợ nhanh nhất ạ!";
  }
};
