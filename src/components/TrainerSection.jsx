import React from 'react';
import { motion } from 'framer-motion';

export default function TrainerSection() {
  return (
    <section id="trainer" className="bg-[#050505] py-24 md:py-40 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 items-center">
        
        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.5em] mb-6 md:mb-8 block font-bold">TWOJE IMIĘ // Head Coach</span>
            <h2 className="text-4xl md:text-7xl font-black mb-10 md:mb-12 uppercase tracking-tighter italic">O MNIE.</h2>
            
            <div className="flex flex-wrap gap-6 md:gap-12 mb-10 md:mb-16">
              <div className="flex flex-col gap-1">
                <span className="text-3xl md:text-5xl font-black italic">10+</span>
                <span className="text-[9px] md:text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Lat Doświadczenia</span>
              </div>
              <div className="w-px h-12 md:h-20 bg-white/5 hidden sm:block" />
              <div className="flex flex-col gap-1">
                <span className="text-3xl md:text-5xl font-black italic">500+</span>
                <span className="text-[9px] md:text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Transformacji</span>
              </div>
              <div className="w-px h-12 md:h-20 bg-white/5 hidden sm:block" />
              <div className="flex flex-col gap-1">
                <span className="text-3xl md:text-5xl font-black italic">Top 10</span>
                <span className="text-[9px] md:text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Elitarnych Zawodników</span>
              </div>
            </div>
            
            <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-xl mb-10 md:mb-12">
              Prowadzę ludzi, którzy nie mają czasu na błędy. Moje podejście jest surowe, bo tylko takie działa, gdy liczysz na konkretny efekt. Nie obiecuję cudów – obiecuję system, który przy Twojej ciężkiej pracy wyciągnie z Ciebie to, co najlepsze.
            </p>
            
            <div className="flex flex-wrap gap-8 font-mono text-[9px] md:text-xs uppercase tracking-[0.2em] border-t border-white/5 pt-8">
               <a href="#" className="flex items-center gap-2 hover:text-white transition-colors group">
                 <span className="text-zinc-600 group-hover:text-white transition-colors">//</span> LinkedIn
               </a>
               <a href="#" className="flex items-center gap-2 hover:text-white transition-colors group">
                 <span className="text-zinc-600 group-hover:text-white transition-colors">//</span> Instagram
               </a>
               <a href="#" className="flex items-center gap-2 hover:text-white transition-colors group">
                 <span className="text-zinc-600 group-hover:text-white transition-colors">//</span> YouTube
               </a>
            </div>
          </motion.div>
        </div>
        
        <div className="md:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
            className="aspect-[4/5] bg-zinc-900 border border-white/5 overflow-hidden group"
          >
            <img 
              src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop" 
              alt="Profil Trenera" 
              className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-1000 group-hover:scale-110"
              loading="lazy"
            />
            {/* Minimal Overlay Decoration */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent p-10 flex items-end">
               <span className="text-[10rem] font-black text-white/[0.03] select-none -mb-10 leading-none">PRIDE</span>
            </div>
          </motion.div>
          
          {/* Industrial Geometry Decor */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/[0.01] rounded-full blur-3xl" />
        </div>

      </div>
    </section>
  );
}
