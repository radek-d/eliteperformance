import React from 'react';
import { motion } from 'framer-motion';

const Privacy = () => {
  return (
    <div className="pt-32 pb-20 bg-primary min-h-screen text-white px-6 md:px-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <span className="text-xs font-mono uppercase tracking-[0.4em] text-zinc-500 mb-6 block">// Legal</span>
        <h1 className="text-4xl md:text-6xl font-black uppercase mb-12 tracking-tighter">Polityka Prywatności</h1>
        
        <div className="space-y-12 text-zinc-400 leading-relaxed font-mono text-sm">
          <section>
            <h2 className="text-white text-lg font-black mb-4 uppercase tracking-wider">1. Dane Osobowe</h2>
            <p>
              Twoje dane są u mnie bezpieczne. Zbieram tylko to, co jest niezbędne do kontaktu i przeprowadzenia rzetelnej oceny Twoich potrzeb treningowych. Twoje imię, adres e-mail oraz numer telefonu służą wyłącznie do komunikacji między nami.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-black mb-4 uppercase tracking-wider">2. Analiza Celów</h2>
            <p>
              Wszelkie informacje o Twoim zdrowiu, nawykach żywieniowych i dotychczasowym treningu, które mi powierzysz, są traktowane jako ściśle poufne. Nie dzielę się tymi danymi z osobami trzecimi.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-black mb-4 uppercase tracking-wider">3. Prawa Klienta</h2>
            <p>
              Masz pełne prawo do wglądu w swoje dane, ich poprawiania lub żądania usunięcia z mojej bazy w dowolnym momencie. Jeśli decydujesz się przerwać współpracę, Twoje plany i dane znikają z mojego systemu na Twoje życzenie.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-black mb-4 uppercase tracking-wider">4. Kontakt</h2>
            <p>
              W razie pytań dotyczących Twojej prywatności, pisz bezpośrednio do mnie. Nie chowam się za sztywnymi formularzami.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
};

export default Privacy;
