import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const NAV_LINKS = [
    { label: 'Start', path: '/' },
    { label: 'Podejście', id: 'training' },
    { label: 'Przemiany', path: '/przemiany' },
    { label: 'Dołącz', id: 'join' }
  ];

  // Close menu on route change or hash link click
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    // Prevent scrolling when menu is open
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-50 mix-blend-difference py-6 md:py-8 px-6 md:px-12 flex justify-between items-center"
      >
        <Link to="/" className="text-xl font-black tracking-tighter uppercase italic">
          Elite<span className="text-white">Performance</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-[10px] font-mono uppercase tracking-[0.2em]">
          {NAV_LINKS.map((link) => (
            link.path ? (
              <Link key={link.path} to={link.path} className="hover:text-white transition-colors py-2 px-1">
                {link.label}
              </Link>
            ) : (
              <a key={link.id} href={`/#${link.id}`} className="hover:text-white transition-colors py-2 px-1">
                {link.label}
              </a>
            )
          ))}
        </div>

        {/* Burger Button */}
        <button 
          onClick={toggleMenu}
          className="md:hidden text-white p-2 relative z-[70] mix-blend-difference outline-none hover:opacity-70 transition-opacity"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-[#050505] flex flex-col justify-center p-10 md:hidden"
          >
            {/* Background Visual (Awwwards Style) */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
               <span className="text-[30vw] font-black text-white/[0.02] uppercase italic select-none">Menu</span>
            </div>

            <nav className="relative z-10 flex flex-col gap-10">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i + 0.3 }}
                >
                  {link.path ? (
                    <Link 
                      to={link.path} 
                      className="text-5xl font-black tracking-tighter uppercase hover:italic hover:pl-4 transition-all duration-300 block"
                      onClick={() => {
                        setIsOpen(false);
                        document.body.style.overflow = 'unset';
                      }}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a 
                      href={`/#${link.id}`}
                      className="text-5xl font-black tracking-tighter uppercase hover:italic hover:pl-4 transition-all duration-300 block"
                      onClick={() => {
                        setIsOpen(false);
                        document.body.style.overflow = 'unset';
                      }}
                    >
                      {link.label}
                    </a>
                  )}
                </motion.div>
              ))}
            </nav>

            <div className="absolute bottom-12 left-10 flex gap-8 font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
               <a href="#" className="hover:text-white transition-colors">Instagram</a>
               <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
               <a href="#" className="hover:text-white transition-colors">Youtube</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
