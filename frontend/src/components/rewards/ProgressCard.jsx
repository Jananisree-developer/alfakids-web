import React from 'react';
import { motion } from 'motion/react';
import { Star, Flame, Zap } from 'lucide-react';

export default function ProgressCard({ 
  currentXp = 8450, 
  xpMax = 10000, 
  nextLevel = 13 
}) {
  const percent = Math.min(Math.round((currentXp / xpMax) * 100), 100);

  return (
    <motion.div
      id="rewards-progress-card"
      whileHover={{ y: -4 }}
      className="bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4"
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500">
            <Zap size={18} className="fill-amber-400" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Level Progress</h4>
            <div className="text-sm font-black text-slate-800">
              {currentXp.toLocaleString()} <span className="text-slate-400 font-semibold text-xs">/ {xpMax.toLocaleString()} XP</span>
            </div>
          </div>
        </div>

        <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2.5 py-1 rounded-full border border-amber-200">
          {percent}% to Level {nextLevel}
        </span>
      </div>

      {/* Animated Progress Bar */}
      <div className="space-y-1.5">
        <div className="h-4 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-100 shadow-inner">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 rounded-full relative"
          >
            {/* Glossy reflection on progress bar */}
            <div className="absolute top-0.5 left-0 right-0 h-1 bg-white/20 rounded-full" />
          </motion.div>
        </div>
        
        <div className="flex justify-between text-[10px] font-bold text-slate-400 px-1">
          <span>Level 12</span>
          <span>Level {nextLevel} 🚀</span>
        </div>
      </div>

      {/* Daily XP Boost Tip */}
      <div className="bg-amber-50/50 rounded-2xl p-3 border border-amber-100/40 flex items-center gap-2.5 text-xs text-amber-800 font-semibold">
        <span className="text-base">🔥</span>
        <span>Double XP is active! Finish a daily challenge in next 2 hours.</span>
      </div>
    </motion.div>
  );
}
