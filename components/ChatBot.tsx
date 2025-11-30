import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateStylingAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Chào quý khách! Tôi là AI Stylist của Aura. Tôi có thể hỗ trợ quý khách tìm kiếm sản phẩm cho không gian nào ạ?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput('');
    setIsLoading(true);

    const responseText = await generateStylingAdvice(newHistory);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  const renderMessageContent = (text: string) => {
    const parts = text.split(/({{IMAGE:.*?}})/g);

    return parts.map((part, index) => {
      if (part.startsWith('{{IMAGE:') && part.endsWith('}}')) {
        const url = part.replace('{{IMAGE:', '').replace('}}', '');
        return (
          <div key={index} className="my-3 rounded-sm overflow-hidden border border-white/20">
            <img 
              src={url} 
              alt="Sản phẩm" 
              className="w-full h-32 object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" 
              onClick={() => window.open(url, '_blank')}
            />
          </div>
        );
      }
      return <span key={index} className="whitespace-pre-wrap">{part}</span>;
    });
  };

  return (
    <>
      {/* Floating Button - Minimalist Circle */}
      <motion.button
        className="fixed bottom-8 right-8 z-50 bg-white text-black p-4 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:bg-accent hover:text-white transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
      >
        <MessageSquare size={20} className="group-hover:hidden" strokeWidth={1.5} />
      </motion.button>

      {/* Chat Window - Dark Theme */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-[90vw] md:w-96 h-[600px] bg-surface rounded-none shadow-2xl z-50 flex flex-col border border-white/10 font-sans"
          >
            {/* Header */}
            <div className="bg-black p-5 flex justify-between items-center text-white border-b border-white/10">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 border border-accent rounded-full flex items-center justify-center">
                    <Sparkles size={14} className="text-accent" />
                </div>
                <div>
                    <h3 className="font-serif tracking-wider text-sm">AURA AI</h3>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Personal Assistant</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-accent transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-[#0f0f0f]">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'model' && (
                    <span className="text-[10px] text-accent mr-2 mt-2 font-serif">AI</span>
                  )}
                  <div className={`max-w-[85%] p-4 text-sm font-light leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-white/10 text-white border border-white/5' 
                      : 'bg-black text-gray-300 border border-white/10'
                  }`}>
                    {renderMessageContent(msg.text)}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start items-center space-x-2 text-accent">
                   <span className="text-[10px] font-serif">AI</span>
                   <div className="flex space-x-1">
                      <div className="w-1 h-1 bg-accent rounded-full animate-bounce"></div>
                      <div className="w-1 h-1 bg-accent rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-1 h-1 bg-accent rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                   </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-black border-t border-white/10 flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your request..."
                className="flex-1 bg-transparent text-white text-sm outline-none placeholder-gray-600 font-light"
                autoFocus
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="ml-4 text-white hover:text-accent disabled:opacity-30 transition-colors"
              >
                <Send size={18} strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;