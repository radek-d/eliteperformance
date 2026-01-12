import React from 'react';
import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section id="join" className="relative min-h-[70vh] flex items-center justify-center bg-white text-[#050505] overflow-hidden py-24 md:py-32" aria-label="Wezwanie do działania">
      <div className="absolute inset-0 pointer-events-none">
         <div className="grain-overlay opacity-10" />
         <div className="absolute inset-0 bg-zinc-100/30" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.5em] mb-12 md:mb-16 block text-zinc-500">Masz odwagę zacząć?</span>
          <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] leading-none mb-16 md:mb-24 tracking-tighter font-black uppercase">
            ZACZNIJMY <br /> <span className="italic font-light">ROBOTĘ.</span>
          </h2>
          
          <button 
            className="group relative w-full sm:w-auto px-12 md:px-20 py-6 md:py-8 bg-[#050505] text-white overflow-hidden transition-all duration-300"
            aria-label="Aplikuj do drużyny elitarnych zawodników"
          >
            <span className="relative z-10 text-xl md:text-2xl font-black uppercase tracking-tighter">Aplikuj Teraz</span>
            <div className="absolute inset-0 bg-zinc-800 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
          </button>
          
          <div className="mt-16 md:mt-24 flex flex-wrap justify-center gap-x-8 md:gap-x-12 gap-y-6 font-mono text-[9px] uppercase tracking-widest text-zinc-500">
             <span className="flex items-center gap-2"><div className="w-1 h-1 bg-black rounded-full shadow-sm"/> Żadnych wymówek</span>
             <span className="flex items-center gap-2"><div className="w-1 h-1 bg-black rounded-full shadow-sm"/> Ograniczona liczba miejsc</span>
             <span className="flex items-center gap-2"><div className="w-1 h-1 bg-black rounded-full shadow-sm"/> Absolutne zaangażowanie</span>
          </div>
        </motion.div>
      </div>

      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 overflow-hidden pointer-events-none select-none">
        <div className="text-[15rem] md:text-[25rem] font-black uppercase whitespace-nowrap opacity-[0.02] tracking-tighter -ml-20">
          ADAPT OVERCOME DOMINATE ADAPT OVERCOME DOMINATE
        </div>
      </div>
    </section>
  );
}
