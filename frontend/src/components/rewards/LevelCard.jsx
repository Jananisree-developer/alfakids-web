import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Star, ShieldCheck } from 'lucide-react';

export default function LevelCard({ 
  level = 12, 
  rank = 15, 
  totalPoints = 24500 
}) {
  return (
    <motion.div
      id="rewards-level-card"
      whileHover={{ y: -4 }}
      className="bg-gradient-to-br from-[#5B5FEF] via-[#6C5DD3] to-indigo-700 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-pink-500/10 rounded-full blur-xl transform -translate-x-10 translate-y-10" />

      <div className="flex items-center justify-between relative z-10">
        <div>
          <span className="bg-white/20 text-white text-[10px] uppercase font-black tracking-wider px-3 py-1 rounded-full border border-white/10">
            Player Status
          </span>
          <h2 className="text-2xl font-black mt-2 leading-none">Alfa Hero</h2>
          <p className="text-indigo-100 text-xs mt-1 font-semibold">You are crushing your goals!</p>
        </div>
        
        {/* Large Level Badge */}
        <div className="relative flex items-center justify-center w-20 h-20">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full h-full border-4 border-dashed border-white/20 rounded-full"
          />
          <div className="w-16 h-16 bg-white rounded-2xl flex flex-col items-center justify-center shadow-lg text-indigo-700 transform rotate-12 hover:rotate-0 transition-transform duration-300">
            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-400">Level</span>
            <span className="text-2xl font-black leading-none -mt-0.5">{level}</span>
          </div>
        </div>
      </div>

      {/* Mini Stats Row */}
      <div className="grid grid-cols-2 gap-3 mt-6 pt-5 border-t border-white/10 relative z-10">
        <div className="bg-white/10 p-3 rounded-2xl border border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 bg-amber-400 rounded-xl flex items-center justify-center text-lg shadow-md shrink-0">
            👑
          </div>
          <div>
            <div className="text-[9px] text-indigo-200 font-extrabold uppercase tracking-wider">Global Rank</div>
            <div className="text-sm font-black">#{rank}</div>
          </div>
        </div>

        <div className="bg-white/10 p-3 rounded-2xl border border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-400 rounded-xl flex items-center justify-center text-lg shadow-md shrink-0">
            💎
          </div>
          <div>
            <div className="text-[9px] text-indigo-200 font-extrabold uppercase tracking-wider">Total Points</div>
            <div className="text-sm font-black">{totalPoints.toLocaleString()} pts</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
