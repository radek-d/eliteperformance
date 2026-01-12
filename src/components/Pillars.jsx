import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Brain, Zap } from 'lucide-react';

const SYSTEM_MODULES = [
  {
    icon: Brain,
    title: "MENTAL",
    details: "Nie naprawię Twojego ciała, jeśli Twoja głowa to bajzel. Przebudujemy Twoją psychikę tak, by porażka przestała być opcją."
  },
  {
    icon: Zap,
    title: "TRENING",
    details: "Nie oczekuj głaskania po głowie. Moje plany treningowe są brutalne, skuteczne i szyte pod Twoje limity – byś mógł je zmiażdżyć."
  },
  {
    icon: Shield,
    title: "DIETA",
    details: "Zapomnij o dietach cud. Napiszę Ci plan żywieniowy, który stanie się Twoim paliwem high-performance. Jedzenie to Twoje narzędzie."
  }
];

export default function Pillars() {
  return (
    <section id="training" className="bg-[#050505] py-24 md:py-40 px-6 md:px-12 border-t border-white/5" aria-label="Nasze filary współpracy">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-end mb-16 md:mb-24">
          <div className="lg:col-span-8">
            <h2 className="text-4xl md:text-6xl lg:text-7xl italic font-black uppercase tracking-tighter leading-none">MOJE PODEJŚCIE.</h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              Daję Ci pełen system: od głowy, przez talerz, aż po hantle. Bez kompromisów.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 lg:gap-4">
          {SYSTEM_MODULES.map((module, i) => {
             const IconComponent = module.icon;
             return (
              <motion.article
                key={module.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
                viewport={{ once: true }}
                className="group relative bg-[#0a0a0a] p-8 md:p-12 hover:bg-[#111] transition-all duration-500"
              >
                <div className="mb-10 md:mb-14 text-zinc-700 group-hover:text-white transition-colors duration-500">
                  <IconComponent size={32} strokeWidth={1} />
                </div>
                
                <h3 className="text-xl md:text-2xl mb-6 md:mb-8 font-black uppercase tracking-tight">
                  {module.title}
                </h3>
                
                <p className="text-zinc-500 group-hover:text-zinc-300 transition-colors leading-relaxed text-sm">
                  {module.details}
                </p>
                
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-700" />
              </motion.article>
             )
          })}
        </div>
      </div>
    </section>
  );
}
