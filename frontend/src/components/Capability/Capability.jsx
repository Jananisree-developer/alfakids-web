import React from 'react';
import { motion } from 'motion/react';

export default function Capability() {
  const bulletPoints = [
    { title: 'Real-time AI Moderation', desc: 'Pre-screens uploads to block copyright music, safe safety hazards, or harmful content instantly.' },
    { title: 'Certified Human Reviewers', desc: 'Every final clip shared with the community is vetted by professional child development coaches.' },
    { title: 'Custom Skill Analytics', desc: 'Deep scorecards detailing growth patterns in coding, speaking, art, or sports.' }
  ];

  return (
    <section 
      id="capability" 
      className="py-20 md:py-28 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* LEFT SIDE: Custom visual graphic with floating stats cards */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative flex items-center justify-center min-h-[420px]"
        >
          {/* Dashboard Ring Graphic */}
          <div className="relative w-full max-w-[380px] aspect-square rounded-[2.5rem] bg-gradient-to-tr from-[#6D28D9]/10 via-[#F43F5E]/5 to-[#FBBF24]/10 p-6 border border-slate-100 flex items-center justify-center">
            
            {/* Visual core system SVG representing active processing/safety engine */}
            <svg viewBox="0 0 200 200" className="w-3/4 h-3/4 animate-spin-slow opacity-80" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="circleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6D28D9" />
                  <stop offset="50%" stopColor="#F43F5E" />
                  <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="80" stroke="url(#circleGrad)" strokeWidth="6" strokeDasharray="30 15 10 15" fill="none" />
              <circle cx="100" cy="100" r="55" stroke="#F43F5E" strokeWidth="2" strokeDasharray="5 5" fill="none" />
              <circle cx="100" cy="100" r="30" fill="#6D28D9" fillOpacity="0.1" />
              <path d="M100 80 L115 110 L85 110 Z" fill="#6D28D9" />
            </svg>
            
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl">🛡️</span>
            </div>

            {/* FLOATING STAT CARD 1: 99.9% Safe Moderation Rate (Top) */}
            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-0 left-0 bg-white/95 backdrop-blur shadow-xl border border-slate-50 p-3.5 rounded-2xl flex items-center gap-3 max-w-[210px]"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 text-sm font-black shrink-0">
                ✓
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-800 leading-tight">99.9%</h4>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Safe Moderation Rate</p>
              </div>
            </motion.div>

            {/* FLOATING STAT CARD 2: Avg 45 Mins Daily (Right Bottom) */}
            <motion.div 
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-4 right-0 bg-white/95 backdrop-blur shadow-xl border border-slate-50 p-3.5 rounded-2xl flex items-center gap-3 max-w-[220px]"
            >
              <div className="w-8 h-8 rounded-full bg-violet-50 flex items-center justify-center text-[#6D28D9] text-sm shrink-0">
                ⏱
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-800 leading-tight">Avg. 45 Mins</h4>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Daily Active Learning</p>
              </div>
            </motion.div>

            {/* FLOATING STAT CARD 3: +150% Creativity Score Improvement (Left Bottom) */}
            <motion.div 
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute bottom-16 -left-6 bg-white/95 backdrop-blur shadow-xl border border-slate-50 p-3.5 rounded-2xl flex items-center gap-3 max-w-[230px]"
            >
              <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-[#F43F5E] text-sm shrink-0">
                📈
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-800 leading-tight">+150%</h4>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Creativity Improvement</p>
              </div>
            </motion.div>

          </div>
        </motion.div>

        {/* RIGHT SIDE: Text block & bullets */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="lg:col-span-6 space-y-6 md:space-y-8"
        >
          <div className="space-y-4">
            <span className="text-xs md:text-sm font-black text-[#6D28D9] uppercase tracking-widest bg-violet-50 px-3.5 py-1.5 rounded-full border border-violet-100">
              Platform Capability
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight font-display">
              Vastly Secure, Smart & Gamified Systems
            </h2>
            <p className="text-sm md:text-base text-slate-500 font-semibold leading-relaxed">
              Alfa Kidz is powered by cutting-edge security, real-time engagement mechanics, and a powerful AI moderator that works alongside certified human reviewers. We process thousands of video creations, ensuring each submission meets the highest child safety standards. The dashboard provides comprehensive analytics, daily micro-challenges, and adaptive learning paths for each unique young mind.
            </p>
          </div>

          {/* Core tech bullet cards */}
          <div className="space-y-4 pt-2">
            {bulletPoints.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-start p-4 bg-slate-50 border border-slate-100/80 rounded-2xl">
                <span className="text-xl pt-0.5">🌟</span>
                <div>
                  <h4 className="text-sm md:text-base font-black text-slate-900 leading-snug">{item.title}</h4>
                  <p className="text-xs text-slate-500 font-semibold mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </motion.div>

      </div>
    </section>
  );
}
