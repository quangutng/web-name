import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="bg-brown-50 min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-gold font-bold tracking-widest uppercase text-sm mb-2">Liên Hệ Với Chúng Tôi</h4>
            <h2 className="text-5xl font-serif font-bold text-brown-900 mb-8">Bạn cần tư vấn thiết kế?</h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Đội ngũ kiến trúc sư và tư vấn viên của Aura Interiors luôn sẵn sàng lắng nghe và biến ý tưởng của bạn thành hiện thực. Hãy để lại thông tin hoặc ghé thăm showroom của chúng tôi.
            </p>

            <div className="space-y-6">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white flex items-center justify-center shadow-sm text-gold rounded-full">
                        <span className="text-xl font-bold">1</span>
                    </div>
                    <div>
                        <h5 className="font-bold text-brown-900">Tư vấn trực tiếp</h5>
                        <p className="text-gray-500">Tại showroom hoặc qua điện thoại</p>
                    </div>
                </div>
                 <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white flex items-center justify-center shadow-sm text-gold rounded-full">
                        <span className="text-xl font-bold">2</span>
                    </div>
                    <div>
                        <h5 className="font-bold text-brown-900">Thiết kế 3D</h5>
                        <p className="text-gray-500">Phác thảo không gian mơ ước của bạn</p>
                    </div>
                </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-10 shadow-2xl rounded-sm"
          >
            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Họ tên</label>
                        <input type="text" className="w-full border-b border-gray-300 py-2 focus:border-gold outline-none transition-colors" placeholder="Nguyễn Văn A" />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Số điện thoại</label>
                        <input type="tel" className="w-full border-b border-gray-300 py-2 focus:border-gold outline-none transition-colors" placeholder={COMPANY_INFO.phone} />
                    </div>
                </div>
                <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Email</label>
                    <input type="email" className="w-full border-b border-gray-300 py-2 focus:border-gold outline-none transition-colors" placeholder="email@example.com" />
                </div>
                <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Lời nhắn</label>
                    <textarea rows={4} className="w-full border-b border-gray-300 py-2 focus:border-gold outline-none transition-colors" placeholder="Tôi quan tâm đến sản phẩm..." />
                </div>
                <button type="submit" className="w-full bg-brown-900 text-white py-4 font-bold uppercase tracking-widest hover:bg-gold transition-colors duration-300">
                    Gửi Liên Hệ
                </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;