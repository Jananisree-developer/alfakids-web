import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Footer({ onLoginClick, onRegisterClick }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Email address is required.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email.');
      return;
    }

    setError('');
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 5000);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800 select-none">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12 pb-12 border-b border-slate-800">
        
        {/* COLUMN 1: Brand Info (4 Cols) */}
        <div className="lg:col-span-4 space-y-5">
          <div onClick={() => scrollToSection('home')} className="flex items-center gap-2 cursor-pointer group">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#6D28D9] to-[#F43F5E] rounded-xl flex items-center justify-center text-lg shadow-lg">
              <span>⚡</span>
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight text-white font-display">
                AlfaKidz
              </h3>
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-none">
                Play &bull; Learn &bull; Create
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-400 font-semibold leading-relaxed">
            Alfa Kidz is India's leading gamified social learning community where kids play, build, and express their creativity safely. We replace passive mobile screen-time with certified mentor-reviewed challenges.
          </p>

          {/* Location indicators */}
          <div className="text-[11px] font-bold text-slate-500 space-y-1">
            <p>📍 Bandra Kurla Complex, Mumbai, India</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ hello@alfakidz.com</p>
          </div>
        </div>

        {/* COLUMN 2: Quick Links (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-black uppercase tracking-wider text-white">Quick Links</h4>
          <ul className="space-y-2.5 text-xs font-semibold">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'services', label: 'Services' },
              { id: 'vision', label: 'Our Vision' },
              { id: 'contact', label: 'Contact' }
            ].map((link) => (
              <li key={link.id}>
                <button 
                  onClick={() => scrollToSection(link.id)} 
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 3: Our Services Links (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-black uppercase tracking-wider text-white">Our Services</h4>
          <ul className="space-y-2.5 text-xs font-semibold">
            <li>
              <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors cursor-pointer">
                Talent Showcase
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors cursor-pointer">
                Explore Tech & AI
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors cursor-pointer">
                Meet Speakers
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors cursor-pointer">
                Skill Development
              </button>
            </li>
          </ul>
        </div>

        {/* COLUMN 4: Support links (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-black uppercase tracking-wider text-white">Support</h4>
          <ul className="space-y-2.5 text-xs font-semibold">
            <li>
              <a href="#" onClick={(e) => { e.preventDefault(); onLoginClick(); }} className="hover:text-white transition-colors">
                Sign In
              </a>
            </li>
            <li>
              <a href="#" onClick={(e) => { e.preventDefault(); onRegisterClick(); }} className="hover:text-white transition-colors">
                Create Account
              </a>
            </li>
            <li>
              <button onClick={() => scrollToSection('vision')} className="hover:text-white transition-colors text-left cursor-pointer">
                Safety & Moderation
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors text-left cursor-pointer">
                Help & Support
              </button>
            </li>
          </ul>
        </div>

        {/* COLUMN 5: Newsletter Sign up (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-black uppercase tracking-wider text-white">Newsletter</h4>
          <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
            Join 5,000+ Mumbai parents receiving safety alerts and DIY course sheets weekly.
          </p>

          <div className="space-y-2">
            <AnimatePresence mode="wait">
              {!subscribed ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubscribe} 
                  className="space-y-2"
                >
                  <input 
                    type="email"
                    placeholder="Enter parent email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    className={`w-full bg-slate-800 text-slate-200 border ${error ? 'border-rose-500' : 'border-slate-700 focus:border-[#6D28D9]'} rounded-xl px-3 py-2.5 text-[11px] font-semibold focus:outline-none focus:ring-1 focus:ring-[#6D28D9]`}
                  />
                  {error && <p className="text-[9px] text-rose-500 font-bold">{error}</p>}
                  <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] hover:from-[#7C3AED] hover:to-[#6D28D9] text-white text-[11px] font-black py-2.5 rounded-xl shadow-md cursor-pointer transition-all active:scale-95"
                  >
                    Subscribe
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-emerald-950 border border-emerald-900 p-2.5 rounded-xl text-center"
                >
                  <p className="text-[10px] text-emerald-400 font-black flex items-center justify-center gap-1">
                    <span>🎉</span> Subscribed Safely!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* FOOTER BOTTOM METADATA: Copyrights, legal lines, custom SVG social */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-bold text-slate-500">
        <div>
          &copy; {new Date().getFullYear()} AlfaKidz Community. All Rights Reserved. Crafted in India.
        </div>
        
        <div className="flex items-center gap-4">
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Privacy Policy</a>
          <span>&bull;</span>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Terms of Use</a>
          <span>&bull;</span>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Mumbai Support Office</a>
        </div>
      </div>
    </footer>
  );
}
