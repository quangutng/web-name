import React from 'react';
import { motion } from 'framer-motion';
import { ViewState } from '../types';

interface HeroProps {
  setView: (view: ViewState) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <div className="relative h-screen w-full bg-background overflow-hidden flex flex-col justify-center">
      {/* Background Image - Darkened significantly */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 opacity-60"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop")',
        }}
      >
      </div>
      
      {/* Overlay Gradient for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-end md:items-center justify-between">
          
          <div className="w-full md:w-2/3">
             <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
             >
                <p className="text-accent text-xs md:text-sm tracking-[0.5em] uppercase mb-4 pl-2 border-l border-accent">
                   Interior Design & Furniture
                </p>
                <h1 className="text-[15vw] md:text-[10rem] leading-[0.85] font-serif font-medium text-white mix-blend-difference">
                   AURA
                </h1>
                <h1 className="text-[10vw] md:text-[6rem] leading-[0.9] font-serif font-thin italic text-white/80 ml-2 md:ml-40">
                   Residence
                </h1>
             </motion.div>
          </div>

          <div className="w-full md:w-1/3 mt-10 md:mt-0 flex flex-col items-start md:items-end text-left md:text-right">
             <motion.p
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 1, delay: 0.5 }}
               className="text-gray-300 text-sm md:text-base max-w-xs mb-8 font-light leading-7"
             >
               Holistic luxury in perfect harmony.
               Không gian sống được thiết kế để đánh thức mọi giác quan.
               Sang trọng. Tinh tế. Đẳng cấp.
             </motion.p>

             <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              onClick={() => setView(ViewState.PRODUCTS)}
              className="group relative px-8 py-3 bg-white text-black text-sm tracking-widest uppercase font-bold overflow-hidden"
             >
               <span className="relative z-10 group-hover:text-white transition-colors duration-300">Khám Phá Ngay</span>
               <div className="absolute inset-0 bg-accent transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out"></div>
             </motion.button>
          </div>

        </div>
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute top-0 left-12 h-full w-[1px] bg-white/10 hidden md:block"></div>
      <div className="absolute top-0 right-12 h-full w-[1px] bg-white/10 hidden md:block"></div>
      <div className="absolute bottom-12 left-0 w-full h-[1px] bg-white/10 flex items-center justify-between px-12">
         <span className="bg-black px-2 text-[10px] tracking-widest text-white/50">EST. 2024</span>
         <span className="bg-black px-2 text-[10px] tracking-widest text-white/50">SCROLL DOWN</span>
      </div>
    </div>
  );
};

export default Hero;