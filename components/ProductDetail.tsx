import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { ArrowLeft, ShoppingBag, Truck, ShieldCheck, Ruler, Layers } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  addToCart: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, addToCart }) => {
  return (
    <div className="min-h-screen bg-background pt-28 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Breadcrumb */}
        <button 
          onClick={onBack}
          className="flex items-center text-white/50 hover:text-white mb-12 transition-colors group"
        >
          <ArrowLeft size={16} className="mr-3 group-hover:-translate-x-1 transition-transform" />
          <span className="uppercase text-xs tracking-widest">Back to Collection</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative bg-surface aspect-[3/4] overflow-hidden"
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Info Section */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center text-white"
          >
            <div className="flex items-center space-x-4 mb-6">
                 <span className="h-[1px] w-10 bg-accent"></span>
                 <h3 className="text-accent uppercase tracking-[0.3em] text-xs font-semibold">{product.category}</h3>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-serif font-medium mb-8 leading-tight">
              {product.name}
            </h1>
            
            <p className="text-3xl font-light text-white mb-10 border-b border-white/10 pb-6 inline-block">
              {product.price.toLocaleString('vi-VN')} <span className="text-sm align-top opacity-50">VNĐ</span>
            </p>

            <div className="mb-12">
              <p className="text-gray-400 text-lg leading-relaxed font-light">{product.longDescription || product.description}</p>
            </div>

            {/* Specifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="border border-white/10 p-6 hover:border-accent transition-colors">
                    <div className="flex items-center space-x-3 mb-2">
                        <Ruler className="text-accent" size={18} />
                        <h4 className="font-bold text-xs uppercase tracking-widest">Dimensions</h4>
                    </div>
                    <p className="text-sm text-gray-400">{product.dimensions || "N/A"}</p>
                </div>
                <div className="border border-white/10 p-6 hover:border-accent transition-colors">
                    <div className="flex items-center space-x-3 mb-2">
                        <Layers className="text-accent" size={18} />
                        <h4 className="font-bold text-xs uppercase tracking-widest">Material</h4>
                    </div>
                    <p className="text-sm text-gray-400">{product.material || "Premium Grade"}</p>
                </div>
            </div>

            {/* Add to Cart */}
            <div className="flex space-x-4 mb-12">
               <button 
                  onClick={() => addToCart(product)}
                  className="w-full md:w-auto bg-white text-black py-4 px-12 font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-300"
               >
                  Thêm Vào Giỏ
               </button>
            </div>

            {/* Assurance */}
            <div className="flex space-x-8 text-xs text-gray-500 uppercase tracking-wider">
                <div className="flex items-center space-x-2">
                    <Truck size={14} className="text-accent" />
                    <span>Free Shipping (Hanoi)</span>
                </div>
                <div className="flex items-center space-x-2">
                    <ShieldCheck size={14} className="text-accent" />
                    <span>2 Year Warranty</span>
                </div>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;