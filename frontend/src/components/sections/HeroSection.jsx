import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

export function HeroSection({ onExplore }) {
  return (
    <div className="bg-gradient-to-tr from-[#5B5FEF] to-indigo-700 rounded-[32px] p-6 sm:p-8 text-white shadow-xl relative overflow-hidden space-y-4">
      <div className="relative z-10 max-w-xl space-y-3">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider bg-white/20 text-white px-3 py-1 rounded-full backdrop-blur-md border border-white/20">
          <Sparkles size={12} />
          <span>Gamified Active Learning</span>
        </span>

        <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
          Level Up Your Skills Every Day! 🚀
        </h1>

        <p className="text-xs text-indigo-100 font-medium leading-relaxed">
          Complete creative challenges, earn XP stars, climb the leaderboard, and unlock awesome rewards in a safe kid-friendly space.
        </p>

        <button 
          onClick={onExplore}
          className="bg-white text-[#5B5FEF] hover:bg-slate-100 font-black text-xs py-3 px-5 rounded-2xl shadow-md flex items-center gap-2 active:scale-95 transition-all cursor-pointer"
        >
          <span>Start Daily Quest</span>
          <ArrowRight size={14} />
        </button>
      </div>

      <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
    </div>
  );
}

export default HeroSection;
