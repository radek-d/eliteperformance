import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhySection from './components/WhySection';
import TrainerSection from './components/TrainerSection';
import Pillars from './components/Pillars';
import SocialProof from './components/SocialProof';
import CTA from './components/CTA';
import Transformations from './pages/Transformations';
import Privacy from './pages/Privacy';

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function MainLayout() {
  return (
    <>
      <Hero />
      <WhySection />
      <Pillars />
      <TrainerSection />
      <SocialProof />
      <CTA />
    </>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <Router>
      <ScrollToTop />
      <div className="relative bg-[#050505] min-h-screen selection:bg-white selection:text-black font-sans antialiased text-[#f0f0f0]">
        <div className="grain-overlay" />
        
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-white z-[60] origin-left"
          style={{ scaleX: progressScale }}
        />

        <Navbar />

        <Routes>
          <Route path="/" element={<MainLayout />} />
          <Route path="/przemiany" element={<Transformations />} />
          <Route path="/prywatnosc" element={<Privacy />} />
        </Routes>

        <footer className="bg-[#050505] py-20 px-6 md:px-12 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
            <div className="space-y-4">
              <div className="text-xl font-black uppercase italic tracking-tighter">
                ElitePerformance
              </div>
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                © 2026 Elite Performance. Wszystkie prawa zastrzeżone.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-x-12 gap-y-4 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400">
               <a href="#" className="hover:text-white transition-colors">Instagram</a>
               <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
               <Link to="/prywatnosc" className="hover:text-white transition-colors">Prywatność</Link>
            </div>

            <div className="text-[10px] font-mono text-zinc-600 tracking-widest">
              EST. 2024 / WARSZAWA
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
