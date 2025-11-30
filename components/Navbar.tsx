import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Phone, User as UserIcon } from 'lucide-react';
import { ViewState, User } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  cartCount: number;
  setView: (view: ViewState) => void;
  onSearch: (term: string) => void;
  currentUser: User | null;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, setView, onSearch, currentUser }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
    setView(ViewState.PRODUCTS);
    setIsSearchOpen(false);
  };

  const handleUserClick = () => {
    if (currentUser) {
      setView(ViewState.PROFILE);
    } else {
      setView(ViewState.LOGIN);
    }
  };

  return (
    <motion.nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-background/90 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-8'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="text-4xl font-serif font-black cursor-pointer tracking-tighter text-white"
          onClick={() => setView(ViewState.HOME)}
        >
          AURA.
        </div>

        {/* Desktop Links - Minimalist & Uppercase */}
        <div className="hidden md:flex space-x-12 font-sans text-xs font-medium tracking-[0.2em] text-white/80">
          <button onClick={() => setView(ViewState.HOME)} className="hover:text-white transition-colors uppercase">Trang Chủ</button>
          <button onClick={() => setView(ViewState.PRODUCTS)} className="hover:text-white transition-colors uppercase">Bộ Sưu Tập</button>
          <button onClick={() => setView(ViewState.CONTACT)} className="hover:text-white transition-colors uppercase">Liên Hệ</button>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-8 text-white">
          <button onClick={() => setIsSearchOpen(!isSearchOpen)} title="Tìm kiếm" className="hover:text-accent transition-colors">
            <Search size={20} strokeWidth={1.5} />
          </button>
          
          <button onClick={handleUserClick} className="relative group hover:text-accent transition-colors" title={currentUser ? "Trang cá nhân" : "Đăng nhập"}>
             <UserIcon size={20} strokeWidth={1.5} />
             {currentUser && (
               <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full border border-black"></span>
             )}
          </button>

          <div className="relative cursor-pointer hover:text-accent transition-colors" onClick={() => currentUser ? setView(ViewState.PROFILE) : setView(ViewState.PRODUCTS)}>
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </div>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-black border-b border-white/10 absolute w-full top-full left-0 overflow-hidden"
          >
            <form onSubmit={handleSearchSubmit} className="container mx-auto px-6 py-8 flex items-center">
              <input
                type="text"
                placeholder="TÌM KIẾM SẢN PHẨM..."
                className="w-full text-3xl font-serif bg-transparent border-none text-white placeholder-white/20 outline-none uppercase tracking-wider"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
              <button type="submit" className="ml-4 text-white hover:text-accent">
                <Search size={32} strokeWidth={1} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-0 bg-black z-[60] flex flex-col items-center justify-center space-y-10 text-white"
          >
            <button className="absolute top-6 right-6 text-white/50 hover:text-white" onClick={() => setMobileMenuOpen(false)}>
              <X size={32} strokeWidth={1} />
            </button>
            <button onClick={() => { setView(ViewState.HOME); setMobileMenuOpen(false); }} className="text-4xl font-serif italic hover:text-accent transition-colors">Home</button>
            <button onClick={() => { setView(ViewState.PRODUCTS); setMobileMenuOpen(false); }} className="text-4xl font-serif italic hover:text-accent transition-colors">Collection</button>
            <button onClick={() => { setView(ViewState.CONTACT); setMobileMenuOpen(false); }} className="text-4xl font-serif italic hover:text-accent transition-colors">Contact</button>
            
            <div className="w-12 h-[1px] bg-white/20 my-4"></div>
            
            {currentUser ? (
               <button onClick={() => { setView(ViewState.PROFILE); setMobileMenuOpen(false); }} className="text-lg font-sans tracking-widest text-accent uppercase">Hi, {currentUser.name}</button>
            ) : (
               <button onClick={() => { setView(ViewState.LOGIN); setMobileMenuOpen(false); }} className="text-lg font-sans tracking-widest uppercase">Login / Register</button>
            )}

            <div className="flex items-center space-x-2 text-white/50 mt-8 text-sm tracking-widest">
              <Phone size={16} />
              <span>0989 552 980</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;