import React from 'react';
import { Sparkles } from 'lucide-react';

export function RewardCard({ reward, onRedeem }) {
  return (
    <div className="bg-white border border-slate-200/60 rounded-3xl p-4 shadow-xs flex flex-col justify-between space-y-3 hover:shadow-md transition-all">
      <div className="space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 text-white flex items-center justify-center text-2xl shadow-sm">
          {reward.icon || '🎁'}
        </div>

        <h4 className="text-xs font-black text-slate-900">{reward.name}</h4>
        <p className="text-[10px] text-slate-500 font-medium">{reward.description}</p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1 text-xs font-black text-indigo-600">
          <Sparkles size={14} />
          <span>{reward.cost} XP</span>
        </div>

        <button 
          onClick={() => onRedeem && onRedeem(reward)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-black text-[10px] py-1.5 px-3 rounded-xl active:scale-95 transition-all cursor-pointer"
        >
          Redeem
        </button>
      </div>
    </div>
  );
}

export default RewardCard;
