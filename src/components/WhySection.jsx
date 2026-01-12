import React from 'react';
import { motion } from 'framer-motion';

export default function WhySection() {
  return (
    <section id="focus" className="relative min-h-screen bg-[#0a0a0a] py-24 md:py-40 px-6 md:px-12 flex items-center">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl mb-8 md:mb-14 italic font-black uppercase tracking-tighter">PRZESTAŃ SIĘ <br /> OSZUKIWAĆ.</h2>
          <div className="space-y-6 md:space-y-10 text-zinc-400 max-w-lg">
            <p className="text-lg md:text-xl leading-relaxed">
              To, jak dziś wyglądasz i jak się czujesz, nie jest dziełem przypadku. To suma Twoich codziennych odpuszczeń i małych kłamstw, które sobie serwujesz przed lustrem.
            </p>
            
            <div className="py-6 md:py-8 border-y border-white/5">
              <p className="text-white font-black uppercase tracking-widest text-xs">
                ALBO ROBIMY TO PORZĄDNIE, ALBO W OGÓLE.
              </p>
            </div>

            <p className="leading-relaxed text-sm md:text-base">
              Nie szukam kogoś, kto chce "trochę poćwiczyć". Szukam ludzi, którzy mają dość przeciętności i są gotowi na ciężką, brudną robotę, żeby w końcu wyglądać i czuć się jak czlowiek sukcesu.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="relative group h-[400px] md:h-[600px] overflow-hidden bg-zinc-900 border border-white/5"
        >
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" 
            alt="Proces treningowy i transformacja sylwetki" 
            className="w-full h-full object-cover grayscale contrast-125 brightness-75 transition-transform duration-1000 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 overflow-hidden">
            <span className="block text-6xl md:text-8xl font-black text-white italic opacity-10">01</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
