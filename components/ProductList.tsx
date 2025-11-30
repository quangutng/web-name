import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../types';
import { ShoppingBag, Star, Eye, Filter, ArrowRight } from 'lucide-react';
import { CATEGORY_DETAILS } from '../constants';

interface ProductListProps {
  products: Product[];
  addToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
  searchTerm?: string;
}

const ProductList: React.FC<ProductListProps> = ({ products, addToCart, onProductClick, searchTerm }) => {
  const categories = ["Tất Cả", ...Array.from(new Set(products.map(p => p.category)))];
  const [activeCategory, setActiveCategory] = useState("Tất Cả");

  const filteredProducts = products.filter(p => {
    const matchesSearch = searchTerm 
      ? p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    
    const matchesCategory = activeCategory === "Tất Cả" 
      ? true 
      : p.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    if (searchTerm) {
      setActiveCategory("Tất Cả");
    }
  }, [searchTerm]);

  return (
    <div className="py-20 bg-background min-h-screen relative border-t border-white/5">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-surface/30 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:flex justify-between items-end"
        >
            <div>
                <h3 className="text-accent uppercase tracking-[0.3em] text-xs font-semibold mb-4 pl-2 border-l border-accent">Our Collection</h3>
                <h2 className="text-5xl md:text-7xl font-serif text-white font-medium tracking-tight">
                    {searchTerm ? `Result: "${searchTerm}"` : 'Curated Design'}
                </h2>
            </div>
            <div className="hidden md:block w-32 h-[1px] bg-white/20 mb-4"></div>
        </motion.div>

        {/* Category Filters - Minimalist Text */}
        <div className="mb-16 sticky top-20 z-40 bg-background/90 backdrop-blur py-4 border-b border-white/10">
            <div className="flex flex-wrap gap-8">
                {categories.map((cat, index) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`text-sm uppercase tracking-widest transition-all duration-300 relative pb-1 ${
                            activeCategory === cat 
                            ? 'text-white' 
                            : 'text-gray-500 hover:text-white'
                        }`}
                    >
                        <span className="text-[10px] align-top opacity-50 mr-1">0{index + 1}</span>
                        {cat}
                        {activeCategory === cat && (
                            <motion.div layoutId="underline" className="absolute bottom-0 left-0 w-full h-[1px] bg-accent" />
                        )}
                    </button>
                ))}
            </div>
        </div>

        {/* Category Description */}
        <AnimatePresence mode="wait">
            <motion.div
                key={activeCategory}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-16 max-w-3xl"
            >
                <p className="text-xl md:text-2xl font-serif italic text-white/80 leading-relaxed border-l-2 border-white/10 pl-6">
                    "{CATEGORY_DETAILS[activeCategory] || CATEGORY_DETAILS["Tất Cả"]}"
                </p>
            </motion.div>
        </AnimatePresence>

        {/* Product Grid */}
        <div className="min-h-[400px]">
          {filteredProducts.length === 0 ? (
             <div className="flex flex-col items-center justify-center py-20 text-gray-600">
                <Filter size={48} className="mb-4 opacity-20" />
                <p className="text-xl font-serif">No products found.</p>
                <button 
                  onClick={() => { setActiveCategory("Tất Cả"); }}
                  className="mt-4 text-white border-b border-white hover:text-accent hover:border-accent transition-colors pb-1 uppercase text-xs tracking-widest"
                >
                  Clear Filters
                </button>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                {filteredProducts.map((product) => (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5 }}
                    className="group cursor-pointer"
                    onClick={() => onProductClick(product)}
                  >
                    {/* Image Container - Aspect Ratio Vertical */}
                    <div className="relative overflow-hidden aspect-[3/4] mb-6 bg-surface">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                         <div className="flex space-x-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <button 
                                onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                                className="w-12 h-12 bg-white text-black flex items-center justify-center hover:bg-accent transition-colors"
                            >
                                <ShoppingBag size={20} strokeWidth={1.5} />
                            </button>
                            <button 
                                onClick={(e) => { e.stopPropagation(); onProductClick(product); }}
                                className="w-12 h-12 border border-white text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                            >
                                <Eye size={20} strokeWidth={1.5} />
                            </button>
                         </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex justify-between items-start border-t border-white/10 pt-4">
                        <div>
                            <p className="text-[10px] text-accent uppercase tracking-widest mb-1">{product.category}</p>
                            <h3 className="text-xl font-serif text-white group-hover:text-accent transition-colors duration-300">
                                {product.name}
                            </h3>
                        </div>
                        <div className="text-right">
                            <p className="text-lg font-light text-white/90">{product.price.toLocaleString('vi-VN')} đ</p>
                        </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;