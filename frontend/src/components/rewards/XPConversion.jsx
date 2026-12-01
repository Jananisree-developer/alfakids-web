import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Database, Zap, Award } from 'lucide-react';

export default function XPConversion() {
  return (
    <motion.div
      id="rewards-xp-conversion"
      whileHover={{ scale: 1.01 }}
      className="bg-gradient-to-tr from-indigo-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden border border-white/5"
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#5B5FEF]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="text-center relative z-10 max-w-md mx-auto">
        <span className="bg-indigo-500/15 text-indigo-300 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-indigo-500/20 inline-flex items-center gap-1">
          <Sparkles size={12} className="text-amber-400" /> Conversion Matrix
        </span>
        <h3 className="text-base font-black mt-2 leading-tight">XP Conversion System</h3>
        <p className="text-slate-400 text-[11px] mt-1 font-semibold">How your daily activity translates into ranks</p>
      </div>

      {/* Conversion Infographic Box */}
      <div className="flex flex-row items-center justify-center gap-2 sm:gap-6 mt-6 relative z-10">
        
        {/* Step 1: Points */}
        <div className="flex flex-col items-center bg-white/5 border border-white/10 p-3.5 rounded-2xl text-center min-w-[70px] sm:min-w-[90px] flex-1">
          <motion.div 
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-10 bg-amber-400 rounded-2xl flex items-center justify-center shadow-lg text-lg shrink-0"
          >
            💎
          </motion.div>
          <span className="text-xs font-black text-white mt-2.5">1,000</span>
          <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest mt-0.5">Points</span>
        </div>

        {/* Arrow 1 */}
        <motion.div 
          animate={{ x: [-3, 3, -3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-indigo-400"
        >
          <ArrowRight size={16} strokeWidth={3} />
        </motion.div>

        {/* Step 2: XP */}
        <div className="flex flex-col items-center bg-[#5B5FEF]/10 border border-[#5B5FEF]/20 p-3.5 rounded-2xl text-center min-w-[70px] sm:min-w-[90px] flex-1 relative">
          <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-[8px] font-black px-1.5 rounded-full text-slate-900 border border-white uppercase">Ratio</span>
          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-10 bg-[#5B5FEF] rounded-2xl flex items-center justify-center shadow-lg text-lg shrink-0"
          >
            ⚡
          </motion.div>
          <span className="text-xs font-black text-indigo-300 mt-2.5">1 XP</span>
          <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest mt-0.5">Experience</span>
        </div>

        {/* Arrow 2 */}
        <motion.div 
          animate={{ x: [-3, 3, -3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="text-indigo-400"
        >
          <ArrowRight size={16} strokeWidth={3} />
        </motion.div>

        {/* Step 3: Level Up */}
        <div className="flex flex-col items-center bg-white/5 border border-white/10 p-3.5 rounded-2xl text-center min-w-[70px] sm:min-w-[90px] flex-1">
          <motion.div 
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg text-lg shrink-0"
          >
            🚀
          </motion.div>
          <span className="text-xs font-black text-emerald-400 mt-2.5">Level Up</span>
          <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest mt-0.5">Rank Boost</span>
        </div>

      </div>

      {/* Footnote */}
      <div className="text-center mt-5 text-[9px] text-indigo-200/60 font-semibold relative z-10 leading-relaxed">
        Points convert to XP automatically every hour. Reach 1,000 XP to advance your level!
      </div>
    </motion.div>
  );
}
