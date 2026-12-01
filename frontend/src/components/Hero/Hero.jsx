import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

// Counter component for dynamic statistics
function StatCounter({ value, label, colorClass }) {
  const [count, setCount] = useState(0);
  const target = parseInt(value);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md p-4 rounded-2xl border border-slate-100 shadow-lg shadow-slate-100/40 text-center flex flex-col justify-center items-center group hover:-translate-y-1 transition-transform duration-300">
      <div className={`text-2xl md:text-3xl font-black ${colorClass} tracking-tight`}>
        {count}+
      </div>
      <div className="text-[10px] md:text-xs font-black text-slate-500 uppercase tracking-widest mt-1">
        {label}
      </div>
    </div>
  );
}

export default function Hero({ onJoinClick, onExploreClick }) {
  const stats = [
    { value: '10000', label: 'Students', color: 'text-[#6D28D9]' },
    { value: '500', label: 'Teachers', color: 'text-[#F43F5E]' },
    { value: '1200', label: 'Challenges', color: 'text-[#FBBF24]' },
    { value: '80', label: 'Schools', color: 'text-emerald-500' }
  ];

  return (
    <section 
      id="home" 
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-b from-[#F8FAFC] via-indigo-50/20 to-[#F8FAFC] overflow-hidden"
    >
      {/* Background Decorative Blobs */}
      <div className="absolute top-20 left-1/10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-40 right-1/10 w-96 h-96 bg-rose-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-4000" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* LEFT SIDE: Heading, Badge, Desc, CTA, Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6 md:space-y-8"
        >
          {/* Small Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-100 to-rose-100 px-4 py-2 rounded-full border border-violet-200 shadow-sm">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-600 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-violet-600"></span>
            </span>
            <span className="text-xs font-black text-[#6D28D9] uppercase tracking-wider">
              🇮🇳 India's Safe Kids Learning Platform
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight font-display">
            Best Kids Social Media &{' '}
            <span className="bg-gradient-to-r from-[#6D28D9] via-[#F43F5E] to-[#FBBF24] bg-clip-text text-transparent">
              Creativity Platform
            </span>{' '}
            in India
          </h1>

          {/* Description */}
          <div className="space-y-4 text-sm md:text-base text-slate-600 font-medium leading-relaxed">
            <p>
              In today's world, mobile phones are an integral part of our children's lives. 
              Rather than restricting their usage, let’s guide them towards positive and enriching content!
            </p>
            <p>
              Alfa Kidz is a vibrant platform where kids can connect with like-minded peers, develop new skills, 
              and unleash their creativity.
            </p>
            <p>
              We invite teachers and coaches to share their expertise on Alfa Kidz, helping young minds 
              achieve new goals and explore exciting skills.
            </p>
            <p className="font-extrabold text-slate-800 flex items-center gap-1.5">
              <span>📍</span> Join us in creating a safe, secure and innovative Kids Online Community in Mumbai.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={onJoinClick}
              className="bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#F43F5E] hover:shadow-xl hover:shadow-indigo-500/20 text-white font-black text-sm md:text-base px-8 py-4 rounded-2xl active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2"
            >
              <span>Join Now (Free)</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={onExploreClick}
              className="bg-white hover:bg-slate-50 text-slate-700 hover:text-[#6D28D9] font-black text-sm md:text-base px-8 py-4 rounded-2xl border-2 border-slate-200 hover:border-violet-300 shadow-md active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2"
            >
              <span>Explore Platform</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </motion.button>
          </div>

          {/* Statistics Grid */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <StatCounter 
                key={idx} 
                value={stat.value} 
                label={stat.label} 
                colorClass={stat.color} 
              />
            ))}
          </div>

        </motion.div>

        {/* RIGHT SIDE: Modern Hero Illustration with floating cards */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="lg:col-span-5 relative flex items-center justify-center min-h-[400px] md:min-h-[500px]"
        >
          {/* Main Playful SVG Illustration */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-full max-w-[360px] md:max-w-[420px] bg-gradient-to-br from-violet-600/10 via-rose-600/5 to-amber-500/5 rounded-full p-4 aspect-square flex items-center justify-center relative border border-white/50 shadow-2xl"
          >
            {/* Real SVG artwork representation representing creative learning */}
            <svg viewBox="0 0 500 500" className="w-4/5 h-4/5 select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="kidGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6D28D9" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient id="kidGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F43F5E" />
                  <stop offset="100%" stopColor="#E11D48" />
                </linearGradient>
                <linearGradient id="kidGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FBBF24" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
                <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="2" dy="10" stdDeviation="8" floodOpacity="0.15" />
                </filter>
              </defs>

              {/* Inner glowing center ring */}
              <circle cx="250" cy="250" r="160" fill="url(#kidGrad1)" fillOpacity="0.08" stroke="#6D28D9" strokeWidth="2" strokeDasharray="8 6" />
              <circle cx="250" cy="250" r="120" fill="url(#kidGrad2)" fillOpacity="0.05" stroke="#F43F5E" strokeWidth="2" />
              
              {/* Kids/Talent Shield Art (Stylized playful console badge) */}
              <g filter="url(#shadow)">
                <rect x="150" y="150" width="200" height="200" rx="40" fill="white" />
                <path d="M250 110 L370 170 C370 280 250 350 250 350 C250 350 130 280 130 170 Z" fill="url(#kidGrad1)" opacity="0.15" />
                <path d="M250 130 L350 180 C350 270 250 330 250 330 C250 330 150 270 150 180 Z" fill="url(#kidGrad2)" opacity="0.2" />
              </g>

              {/* Fun playful characters/elements */}
              {/* Star badge */}
              <path d="M250 180 L265 215 L300 215 L272 235 L283 270 L250 248 L217 270 L228 235 L200 215 L235 215 Z" fill="url(#kidGrad3)" />
              
              {/* Coding Brackets */}
              <text x="180" y="310" fill="#6D28D9" fontSize="26" fontWeight="bold" fontFamily="monospace">{"</>"}</text>
              
              {/* Palette/Art Symbol */}
              <circle cx="310" cy="300" r="18" fill="#F43F5E" />
              <circle cx="304" cy="296" r="4" fill="white" />
              <circle cx="316" cy="296" r="3" fill="#FBBF24" />
              <circle cx="310" cy="306" r="3" fill="#6D28D9" />

              {/* Musical Note */}
              <path d="M300 150 A15 15 0 0 1 285 165 A15 15 0 0 1 270 150 A15 15 0 0 1 300 150 Z" fill="#6D28D9" />
              <path d="M285 150 L285 110 L315 115 L315 130 L285 125" stroke="#6D28D9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>

            {/* Glowing particle dots */}
            <span className="absolute top-1/4 left-6 text-2xl animate-bounce" style={{ animationDelay: '1s' }}>🎨</span>
            <span className="absolute bottom-1/5 right-8 text-3xl animate-bounce" style={{ animationDelay: '2s' }}>🚀</span>
            <span className="absolute top-12 right-1/4 text-2xl animate-bounce" style={{ animationDelay: '0.5s' }}>⚽</span>
            <span className="absolute bottom-10 left-1/4 text-2xl animate-bounce" style={{ animationDelay: '1.5s' }}>🧠</span>
          </motion.div>

          {/* FLOATING CARD 1: Challenge Card (Top Left) */}
          <motion.div 
            animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-4 left-0 md:-left-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-slate-100 shadow-xl max-w-[200px]"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center text-sm shrink-0">
                ⭐
              </div>
              <div>
                <h4 className="text-[11px] font-black text-slate-800 leading-tight">Sunrise Dance Contest</h4>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[9px] font-bold text-[#6D28D9] bg-violet-50 px-1.5 py-0.5 rounded">
                    +150 XP
                  </span>
                  <span className="text-[8px] font-bold text-slate-400">Challenge</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* FLOATING CARD 2: Rewards Card (Right Center) */}
          <motion.div 
            animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/2 -right-4 md:-right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-slate-100 shadow-xl max-w-[210px]"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-sm shrink-0">
                🏆
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[11px] font-black text-slate-800 leading-tight truncate">Roblox Gift Card</h4>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[9px] font-black text-[#FBBF24]">Unlocked!</span>
                  <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FBBF24] w-full" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* FLOATING CARD 3: Learning Card (Bottom Left) */}
          <motion.div 
            animate={{ y: [0, -10, 0], x: [0, -4, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-4 left-2 md:-left-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-slate-100 shadow-xl max-w-[190px]"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-sm shrink-0">
                🧠
              </div>
              <div>
                <h4 className="text-[11px] font-black text-slate-800 leading-tight">AI Coding Quest</h4>
                <p className="text-[9px] text-slate-400 font-bold mt-0.5">Level 3: Block coding</p>
              </div>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
