import React from 'react';
import { Award, Users, ArrowRight } from 'lucide-react';

export function ChallengeCard({ challenge, onJoin }) {
  return (
    <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col justify-between hover:border-indigo-200 transition-all">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full border border-indigo-100">
            {challenge.category || 'Challenge'}
          </span>
          <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100 flex items-center gap-1">
            <Award size={12} />
            {challenge.pointsReward || 100} XP
          </span>
        </div>

        <h3 className="text-sm font-black text-slate-900 tracking-tight leading-snug">
          {challenge.title}
        </h3>

        <p className="text-xs text-slate-500 font-medium line-clamp-2">
          {challenge.description}
        </p>
      </div>

      <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold">
          <Users size={12} />
          <span>{challenge.participants || 42} kids joined</span>
        </div>

        <button 
          onClick={() => onJoin && onJoin(challenge)}
          className="bg-[#5B5FEF] hover:bg-indigo-600 text-white font-black text-[10px] py-2 px-3.5 rounded-xl flex items-center gap-1 active:scale-95 transition-all cursor-pointer"
        >
          <span>Join</span>
          <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}

export default ChallengeCard;
