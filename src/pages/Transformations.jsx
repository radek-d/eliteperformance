import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CASES = [
  {
    name: "DANIEL",
    highlight: "-15KG / +100% PEWNOŚCI",
    story: "Daniel przyszedł do mnie jako wrak człowieka, zniszczony przez stres i brak ruchu. Dziś to on dyktuje warunki. 6 miesięcy żelaznej dyscypliny.",
    cover: "https://images.unsplash.com/photo-1583454110551-21f2fa2ec617?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "ANNA",
    highlight: "SIŁA I DEFINICJA",
    story: "Anna bała się ciężarów. Dziś wyciska więcej niż połowa facetów w tej siłowni. Nie tylko ciało, ale jej cały charakter stał się niezłomny.",
    cover: "https://images.unsplash.com/photo-1541534741688-6078c65b5a33?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "PATRYK",
    highlight: "MOC ATLETYCZNA",
    story: "Patryk chciał być szybki i silny. Zmieniliśmy jego paliwo i sposób w jaki myśli o treningu. Wynik? Maszyna do wygrywania.",
    cover: "https://images.unsplash.com/photo-1517838816485-f230d7145899?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function Transformations() {
  return (
    <article className="pt-32 md:pt-40 pb-24 md:pb-32 bg-[#050505] min-h-screen text-white px-6 md:px-12">
      <header className="max-w-7xl mx-auto mb-20 md:mb-32">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-zinc-600 mb-6 md:mb-8 block uppercase">// Portfolio sukcesu</span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black uppercase mb-10 md:mb-16 tracking-tighter leading-none">
            ICH HISTORIE. <br /> TWOJE <span className="italic font-light">WYZWANIE.</span>
          </h1>
          <p className="max-w-2xl text-base md:text-xl text-zinc-500 leading-relaxed italic border-l border-white/10 pl-6 md:pl-8">
            Zanim do mnie trafili, też czytali takie strony i myśleli "może jutro". Różnica? Oni to jutro zaczęli ze mną. Nie było łatwo, nie było przyjemnie, ale było warto. Spójrz na nich – to nie są modele, to ludzie tacy jak Ty.
          </p>
        </motion.div>
      </header>

      <section className="max-w-7xl mx-auto grid grid-cols-1 gap-32 md:gap-40">
        {CASES.map((entry, idx) => (
          <motion.div 
            key={entry.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 md:gap-16 lg:gap-32 items-center`}
          >
            <div className="w-full lg:w-3/5 aspect-[16/10] bg-zinc-900 overflow-hidden border border-white/5">
              <img 
                src={entry.cover} 
                alt={`Transformacja sylwetki: ${entry.name} - ${entry.highlight}`} 
                className="w-full h-full object-cover grayscale contrast-[1.1] hover:grayscale-0 hover:scale-105 transition-all duration-1000 ease-in-out" 
                loading="lazy"
              />
            </div>
            
            <div className="w-full lg:w-2/5">
              <span className="text-6xl md:text-9xl font-black text-white/[0.03] italic mb-[-1.5rem] md:mb-[-2rem] leading-none block select-none">{entry.name}</span>
              <div className="relative z-10 p-4 md:p-0">
                <h2 className="text-xl md:text-3xl font-black mb-6 md:mb-8 uppercase tracking-tight text-white/90 underline decoration-white/10 underline-offset-8 decoration-2">{entry.highlight}</h2>
                <p className="text-zinc-500 text-base md:text-lg leading-relaxed">
                  {entry.story}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      <footer className="max-w-7xl mx-auto mt-40 md:mt-60 p-8 md:p-32 bg-[#0a0a0a] border border-white/5 text-center relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl md:text-6xl font-black mb-8 md:mb-10 uppercase tracking-tighter">TWOJA KOLEJ.</h2>
          <p className="max-w-xl mx-auto text-zinc-500 mb-12 md:mb-16 text-base md:text-lg leading-relaxed">
            Nie będziemy zgadywać. Usiądziemy, pogadamy o Twoich celach, diecie i tym, co Cię blokuje. 
            Dostaniesz ode mnie indywidualną ocenę i plan bitwy. Wchodzisz w to?
          </p>
          <button 
            className="group relative inline-flex items-center gap-4 md:gap-6 px-10 md:px-12 py-5 md:py-6 border border-white/20 hover:border-white transition-colors duration-500"
            aria-label="Skontaktuj się ze mną, aby rozpocząć własną transformację"
          >
            <span className="text-lg md:text-xl font-black uppercase tracking-widest">Napisz do mnie</span>
            <ArrowRight className="group-hover:translate-x-3 transition-transform duration-500" size={24} />
          </button>
        </div>
        
        <div className="absolute -bottom-10 md:-bottom-20 -right-10 md:-right-20 text-[10rem] md:text-[20rem] font-black text-white/[0.02] select-none italic pointer-events-none">
          JOIN
        </div>
      </footer>
    </article>
  );
}
