import React from 'react';
import { User, ViewState } from '../types';
import { motion } from 'framer-motion';
import { LogOut, Package, ShoppingCart, User as UserIcon } from 'lucide-react';
import { authService } from '../services/authService';

interface UserProfileProps {
  user: User;
  onLogout: () => void;
  setView: (view: ViewState) => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, onLogout, setView }) => {
  const handleLogout = () => {
    authService.logout();
    onLogout();
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-4 gap-12"
        >
          {/* Sidebar Info */}
          <div className="lg:col-span-1">
            <div className="bg-surface p-8 border border-white/10 text-center">
                <div className="w-24 h-24 mx-auto bg-black rounded-full flex items-center justify-center mb-6 overflow-hidden border border-accent/50">
                    {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-4xl font-serif text-white">{user.name.charAt(0)}</span>
                    )}
                </div>
                <h2 className="text-2xl font-serif text-white mb-2">{user.name}</h2>
                <p className="text-xs text-accent uppercase tracking-widest mb-8">{user.email}</p>
                
                <button 
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 border border-white/20 text-white/70 py-3 text-sm hover:bg-white hover:text-black transition-all uppercase tracking-wider"
                >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-10">
            
            {/* Current Cart Summary */}
            <div className="bg-surface p-8 border border-white/10">
                <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                    <div className="flex items-center space-x-3">
                        <ShoppingCart className="text-accent" size={20} />
                        <h3 className="text-xl font-serif text-white">Current Cart</h3>
                    </div>
                    <span className="text-sm text-gray-500">{user.cart.length} items</span>
                </div>
                
                {user.cart.length > 0 ? (
                    <div className="space-y-6">
                        {user.cart.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-black/30 p-4">
                                <div className="flex items-center space-x-6">
                                    <img src={item.image} alt={item.name} className="w-16 h-20 object-cover" />
                                    <div>
                                        <h4 className="font-medium text-white font-serif text-lg">{item.name}</h4>
                                        <p className="text-xs text-gray-500 uppercase tracking-widest">Quantity: {item.quantity}</p>
                                    </div>
                                </div>
                                <span className="font-light text-white">{(item.price * item.quantity).toLocaleString('vi-VN')} đ</span>
                            </div>
                        ))}
                         <div className="pt-6 mt-4 flex justify-end">
                            <button onClick={() => setView(ViewState.PRODUCTS)} className="text-accent hover:text-white transition-colors text-sm uppercase tracking-widest">Continue Shopping &rarr;</button>
                        </div>
                    </div>
                ) : (
                    <p className="text-gray-500 italic font-serif">Your cart is empty.</p>
                )}
            </div>

            {/* Order History */}
            <div className="bg-surface p-8 border border-white/10">
                <div className="flex items-center space-x-3 mb-8 border-b border-white/10 pb-4">
                    <Package className="text-accent" size={20} />
                    <h3 className="text-xl font-serif text-white">Order History</h3>
                </div>
                
                {user.orders.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-gray-500 text-xs uppercase tracking-widest border-b border-white/10">
                                    <th className="pb-4 font-normal">Order ID</th>
                                    <th className="pb-4 font-normal">Date</th>
                                    <th className="pb-4 font-normal">Total</th>
                                    <th className="pb-4 font-normal">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm text-gray-300">
                                {user.orders.map((order) => (
                                    <tr key={order.id} className="border-b border-white/5 last:border-0 hover:bg-white/5">
                                        <td className="py-6 font-medium text-white">#{order.id.slice(-6)}</td>
                                        <td className="py-6">{new Date(order.date).toLocaleDateString('vi-VN')}</td>
                                        <td className="py-6 font-bold text-white">{order.total.toLocaleString('vi-VN')} đ</td>
                                        <td className="py-6">
                                            <span className={`px-3 py-1 text-[10px] uppercase tracking-widest border ${
                                                order.status === 'Hoàn thành' ? 'border-green-800 text-green-500' : 
                                                order.status === 'Đang giao' ? 'border-blue-800 text-blue-500' : 
                                                'border-yellow-800 text-yellow-500'
                                            }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <p className="text-gray-500 mb-6 font-serif italic">No previous orders found.</p>
                        <button onClick={() => setView(ViewState.PRODUCTS)} className="border border-white text-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
                            Start Shopping
                        </button>
                    </div>
                )}
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default UserProfile;