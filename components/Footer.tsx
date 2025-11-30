import React from 'react';
import { COMPANY_INFO } from '../constants';
import { MapPin, Phone, Mail, Facebook, Instagram, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-24 pb-12 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          <div className="md:col-span-5">
            <h2 className="text-8xl font-serif font-black tracking-tighter mb-8 text-white/90">AURA.</h2>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md font-light">
              Elevating spaces through architectural design and timeless elegance. We craft not just furniture, but a lifestyle.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
             <h3 className="text-xs font-bold text-accent uppercase tracking-[0.2em] mb-6">Contact Us</h3>
             <ul className="space-y-4 text-gray-300 font-light">
                <li className="flex gap-4">
                   <span className="opacity-50">A.</span>
                   {COMPANY_INFO.address}
                </li>
                <li className="flex gap-4">
                   <span className="opacity-50">T.</span>
                   {COMPANY_INFO.phone}
                </li>
                <li className="flex gap-4">
                   <span className="opacity-50">E.</span>
                   {COMPANY_INFO.email}
                </li>
             </ul>
          </div>

          <div className="md:col-span-3">
             <h3 className="text-xs font-bold text-accent uppercase tracking-[0.2em] mb-6">Socials</h3>
             <div className="flex flex-col space-y-4">
                <a href="#" className="flex items-center justify-between text-gray-300 hover:text-white border-b border-white/10 pb-2 group">
                   <span>Facebook</span>
                   <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
                <a href="#" className="flex items-center justify-between text-gray-300 hover:text-white border-b border-white/10 pb-2 group">
                   <span>Instagram</span>
                   <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
             </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-end text-xs text-gray-600 uppercase tracking-widest">
          <div className="flex space-x-8 mb-4 md:mb-0">
             <a href="#" className="hover:text-white">Privacy Policy</a>
             <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
          <p>&copy; 2024 Aura Interiors. Crafted by {COMPANY_INFO.founder}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;