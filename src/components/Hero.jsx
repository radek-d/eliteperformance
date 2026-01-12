import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const viewOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <section 
      ref={targetRef} 
      className="relative h-screen flex items-center justify-center overflow-hidden bg-[#050505]"
      aria-label="Hero section"
    >
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Mroczna siłownia, w której odbywają się treningi personalne" 
          className="w-full h-full object-cover grayscale brightness-[0.4] contrast-125"
          loading="eager"
        />
      </motion.div>

      <motion.div 
        style={{ y: contentY, opacity: viewOpacity }}
        className="relative z-20 text-center px-6"
      >
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.5em] text-zinc-500 block mb-6 md:mb-10">Zdominuj swoje ciało</span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[6.5rem] leading-[1.1] mb-10 md:mb-14 font-black tracking-tighter uppercase">
            BÓL JEST <br />
            <span className="text-white border-b border-white/10 italic">CHWILOWY</span>
            <br />
            DUMA JEST WIECZNA
          </h1>
          
          <button 
            className="group relative px-10 md:px-14 py-4 md:py-5 bg-white text-black font-black uppercase tracking-tighter overflow-hidden"
            aria-label="Rozpocznij współpracę"
          >
            <span className="relative z-10 transition-colors group-hover:text-white">Zacznij swoją drogę</span>
            <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 md:bottom-12 left-6 md:left-12 z-20 flex flex-wrap gap-6 md:gap-12 text-[9px] font-mono uppercase tracking-[0.3em] text-zinc-600">
        <div className="flex flex-col gap-1">
          <span className="text-zinc-400">Status</span>
          <span>Trening Elite</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-zinc-400">Lokalizacja</span>
          <span>Warszawa</span>
        </div>
        <div className="flex flex-col gap-1 px-4 md:px-0">
          <span className="text-zinc-400">Dostępność</span>
          <span>Teraz</span>
        </div>
      </div>
    </section>
  );
}
