import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar({ onLoginClick, onJoinClick}) {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'vision', label: 'Vision' },
    { id: 'contact', label: 'Contact' }
  ];

  // Track scroll position to change background styling (glassmorphism)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll spy to highlight active nav item
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px', // trigger near center of screen
      threshold: 0
    };

    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-xl border-b border-white/20' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        
        {/* Logo (Left) */}
        <div 
          onClick={() => scrollToSection('home')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-tr from-[#6D28D9] to-[#F43F5E] rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-indigo-500/25 group-hover:rotate-12 transition-transform duration-300">
            <span className="animate-pulse">⚡</span>
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-black tracking-tight bg-gradient-to-r from-[#6D28D9] via-[#F43F5E] to-[#FBBF24] bg-clip-text text-transparent font-display">
              AlfaKidz
            </h1>
            <p className="text-[9px] md:text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">
              Play &bull; Learn &bull; Create
            </p>
          </div>
        </div>

        {/* Menu (Center - Desktop) */}
        <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/60 p-1.5 rounded-full border border-slate-200/50">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-5 py-2 text-xs md:text-sm font-black rounded-full transition-all duration-300 ${
                  isActive 
                    ? 'text-white' 
                    : 'text-slate-600 hover:text-[#6D28D9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] rounded-full -z-10 shadow-lg shadow-indigo-500/20"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Button (Right - Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onLoginClick}
            className="text-xs md:text-sm font-extrabold text-[#6D28D9] hover:text-indigo-800 transition-colors cursor-pointer px-4"
          >
            Sign In
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onJoinClick}
            className="relative group bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#F43F5E] hover:from-[#7C3AED] hover:to-[#6D28D9] text-white text-xs md:text-sm font-black px-6 py-3 rounded-full shadow-lg shadow-indigo-600/20 hover:shadow-rose-500/20 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-1.5"
          >
            <span>Join Now</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.button>
        </div>

        {/* Hamburger Menu Icon (Mobile) */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex md:hidden w-10 h-10 items-center justify-center rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
          aria-label="Toggle Menu"
        >
          <AnimatePresence mode="wait">
            {mobileMenuOpen ? (
              <motion.svg 
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </motion.svg>
            ) : (
              <motion.svg 
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </motion.svg>
            )}
          </AnimatePresence>
        </button>

      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-white/95 border-b border-slate-200/80 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4 flex flex-col">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left text-base font-black py-2.5 px-4 rounded-xl transition-all ${
                      isActive 
                        ? 'bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] text-white shadow-md' 
                        : 'text-slate-600 hover:text-[#6D28D9] hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLoginClick();
                  }}
                  className="w-full text-center py-3 text-sm font-extrabold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all active:scale-95 cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onJoinClick();
                  }}
                  className="w-full text-center py-3 text-sm font-black text-white bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#F43F5E] rounded-xl shadow-lg shadow-indigo-600/10 transition-all active:scale-95 cursor-pointer"
                >
                  Join Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
