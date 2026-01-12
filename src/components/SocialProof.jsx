import React from 'react';
import { motion } from 'framer-motion';

const FEEDBACK_LIST = [
  {
    text: "Zmiana fizyczna była spodziewana. Ale to przesunięcie mentalne zmieniło moje życie.",
    client: "MAREK K., CEO",
    meta: "12-miesięczna Transformacja"
  },
  {
    text: "Brutalny. Skuteczny. Bezkompromisowy. Najlepszy trening, jakiego kiedykolwiek doświadczyłam.",
    client: "SARA P., PRO ATHLETE",
    meta: "Przygotowania do Sezonu"
  }
];

export default function SocialProof() {
  return (
    <section className="bg-[#050505] py-24 md:py-40 px-6 md:px-12 border-y border-white/5" aria-label="Opinie klientów">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 mb-20 md:mb-32 border-b border-white/5 pb-8">
          <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.4em]">Testimonials</span>
          <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.4em]">Zaufali najlepsi</span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
          {FEEDBACK_LIST.map((entry, i) => (
            <motion.blockquote 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <p className="text-2xl sm:text-3xl md:text-4xl font-black italic mb-8 md:mb-10 leading-tight">
                "{entry.text.toUpperCase()}"
              </p>
              <footer className="flex flex-col gap-2">
                <cite className="text-sm font-black tracking-widest uppercase not-italic">{entry.client}</cite>
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">{entry.meta}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
