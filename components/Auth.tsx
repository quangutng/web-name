import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ViewState } from '../types';
import { authService } from '../services/authService';
import { Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';

interface AuthProps {
  view: ViewState;
  setView: (view: ViewState) => void;
  onLoginSuccess: (user: any) => void;
}

const Auth: React.FC<AuthProps> = ({ view, setView, onLoginSuccess }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const resetForm = () => {
    setError('');
    setSuccessMsg('');
    setFormData({ name: '', email: '', password: '' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    // Simulate network delay
    await new Promise(r => setTimeout(r, 800));

    if (view === ViewState.LOGIN) {
      const res = authService.login(formData.email, formData.password);
      if (res.success && res.user) {
        onLoginSuccess(res.user);
      } else {
        setError(res.message);
      }
    } else if (view === ViewState.REGISTER) {
      if (!formData.name || !formData.email || !formData.password) {
        setError("Vui lòng điền đầy đủ thông tin.");
        setLoading(false);
        return;
      }
      const res = authService.register(formData.name, formData.email, formData.password);
      if (res.success && res.user) {
        onLoginSuccess(res.user);
      } else {
        setError(res.message);
      }
    } else if (view === ViewState.FORGOT_PASS) {
      await authService.forgotPassword(formData.email);
      setSuccessMsg(`Đã gửi email khôi phục mật khẩu tới ${formData.email}.`);
    }

    setLoading(false);
  };

  const title = view === ViewState.LOGIN ? 'Login' : view === ViewState.REGISTER ? 'Register' : 'Recovery';
  
  return (
    <div className="min-h-screen bg-black flex items-center justify-center py-20 px-4 relative">
       {/* Background accent */}
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        key={view}
        className="bg-surface p-10 md:p-14 w-full max-w-md border border-white/10 relative z-10"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-white mb-4">{title}</h2>
          <div className="h-[1px] w-12 bg-accent mx-auto"></div>
          <p className="mt-4 text-gray-500 text-xs uppercase tracking-widest">Welcome to Aura Residence</p>
        </div>

        {error && (
          <div className="bg-red-900/20 text-red-400 p-4 text-sm border border-red-900/50 mb-8 text-center">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="bg-green-900/20 text-green-400 p-4 text-sm border border-green-900/50 mb-8 text-center">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {view === ViewState.REGISTER && (
            <div className="relative group">
              <UserIcon className="absolute left-0 top-3 text-gray-600 group-focus-within:text-accent transition-colors" size={18} />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full pl-8 py-3 border-b border-white/10 focus:border-accent outline-none bg-transparent text-white transition-colors placeholder-gray-600 font-light"
              />
            </div>
          )}

          <div className="relative group">
            <Mail className="absolute left-0 top-3 text-gray-600 group-focus-within:text-accent transition-colors" size={18} />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full pl-8 py-3 border-b border-white/10 focus:border-accent outline-none bg-transparent text-white transition-colors placeholder-gray-600 font-light"
            />
          </div>

          {view !== ViewState.FORGOT_PASS && (
            <div className="relative group">
              <Lock className="absolute left-0 top-3 text-gray-600 group-focus-within:text-accent transition-colors" size={18} />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full pl-8 py-3 border-b border-white/10 focus:border-accent outline-none bg-transparent text-white transition-colors placeholder-gray-600 font-light"
              />
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-white text-black py-4 font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 mt-4"
          >
            {loading ? <span>Processing...</span> : (
              <>
                <span>{view === ViewState.FORGOT_PASS ? 'Send Reset Link' : 'Enter'}</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <div className="mt-10 text-center text-xs text-gray-500 space-y-3 tracking-wide">
          {view === ViewState.LOGIN && (
            <>
              <p>New to Aura? <button onClick={() => { resetForm(); setView(ViewState.REGISTER); }} className="text-white hover:text-accent transition-colors underline decoration-white/30">Create an account</button></p>
              <button onClick={() => { resetForm(); setView(ViewState.FORGOT_PASS); }} className="hover:text-white transition-colors">Forgot password?</button>
            </>
          )}
          {view === ViewState.REGISTER && (
            <p>Already a member? <button onClick={() => { resetForm(); setView(ViewState.LOGIN); }} className="text-white hover:text-accent transition-colors underline decoration-white/30">Sign In</button></p>
          )}
          {view === ViewState.FORGOT_PASS && (
            <button onClick={() => { resetForm(); setView(ViewState.LOGIN); }} className="text-white hover:text-accent transition-colors underline decoration-white/30">Back to Login</button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;