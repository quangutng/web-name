import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import Auth from './components/Auth';
import UserProfile from './components/UserProfile';
import { Product, ViewState, User, CartItem } from './types';
import { PRODUCTS } from './constants';
import { authService } from './services/authService';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Initialize Auth Check
  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setCart(user.cart || []);
    }
  }, []);

  const addToCart = (product: Product) => {
    let newCart = [...cart];
    const existingItemIndex = newCart.findIndex(item => item.id === product.id);

    if (existingItemIndex > -1) {
      newCart[existingItemIndex].quantity += 1;
    } else {
      newCart.push({ ...product, quantity: 1 });
    }

    setCart(newCart);
    alert(`Đã thêm ${product.name} vào giỏ hàng`);

    // Sync with User Profile if logged in
    if (currentUser) {
      const updatedUser = { ...currentUser, cart: newCart };
      setCurrentUser(updatedUser);
      authService.updateUser(updatedUser);
    }
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView(ViewState.DETAIL);
    window.scrollTo(0, 0);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setView(ViewState.PRODUCTS);
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setCart(user.cart || []);
    setView(ViewState.PROFILE);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCart([]);
    setView(ViewState.LOGIN);
  };

  return (
    <div className="font-sans antialiased text-gray-800 bg-brown-50">
      <Navbar 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
        setView={(v) => {
          setView(v);
          if (v !== ViewState.PRODUCTS) setSearchTerm('');
        }}
        onSearch={handleSearch}
        currentUser={currentUser}
      />

      <main>
        {view === ViewState.HOME && (
          <>
            <Hero setView={setView} />
            <div className="bg-white py-20">
              <div className="container mx-auto px-6 mb-12 text-center">
                 <h3 className="text-3xl font-serif text-brown-900 font-bold mb-4">Sản Phẩm Tiêu Biểu</h3>
                 <p className="text-gray-500 italic">Tuyển chọn những thiết kế bán chạy nhất tháng này</p>
              </div>
              {/* Show only 4 items for Home Page teaser */}
              <ProductList 
                products={PRODUCTS.slice(0, 4)} 
                addToCart={addToCart} 
                onProductClick={handleProductClick}
              />
               <div className="text-center pb-10 bg-white pt-8">
                  <button onClick={() => setView(ViewState.PRODUCTS)} className="text-brown-900 border-2 border-brown-900 px-8 py-3 uppercase tracking-widest font-bold hover:bg-brown-900 hover:text-white transition-all duration-300">
                    Xem toàn bộ bộ sưu tập
                  </button>
               </div>
            </div>
            <Contact />
          </>
        )}

        {view === ViewState.PRODUCTS && (
          <ProductList 
            products={PRODUCTS} 
            addToCart={addToCart} 
            onProductClick={handleProductClick}
            searchTerm={searchTerm} 
          />
        )}

        {view === ViewState.DETAIL && selectedProduct && (
          <ProductDetail 
            product={selectedProduct} 
            addToCart={addToCart}
            onBack={() => setView(ViewState.PRODUCTS)}
          />
        )}

        {view === ViewState.CONTACT && (
          <Contact />
        )}

        {(view === ViewState.LOGIN || view === ViewState.REGISTER || view === ViewState.FORGOT_PASS) && (
          <Auth view={view} setView={setView} onLoginSuccess={handleLoginSuccess} />
        )}

        {view === ViewState.PROFILE && currentUser && (
          <UserProfile user={currentUser} onLogout={handleLogout} setView={setView} />
        )}
      </main>

      <Footer />
      
      {/* AI Assistant Floating Button */}
      <ChatBot />
    </div>
  );
};

export default App;