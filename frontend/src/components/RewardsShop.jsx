import { useState } from 'react';
import { rewardsData, currentUser } from '../data';
import { Sparkles, ShoppingBag, ShieldCheck, Award, AlertCircle, Heart, CheckCircle2 } from 'lucide-react';

export default function RewardsShop() {
  const [rewards, setRewards] = useState(rewardsData);
  const [points, setPoints] = useState(currentUser.pointsTotal);
  const [redeemSuccess, setRedeemSuccess] = useState(null);

  const handleRedeem = (reward) => {
    if (points < reward.cost) {
      alert("⚠️ Oops! You don't have enough star points yet. Keep completing challenges to earn more!");
      return;
    }

    setPoints(prev => prev - reward.cost);
    setRewards(prev => prev.map(r => {
      if (r.id === reward.id) {
        return { ...r, unlocked: true };
      }
      return r;
    }));

    setRedeemSuccess(reward.title);
    setTimeout(() => {
      setRedeemSuccess(null);
    }, 4000);
  };

  const categories = ["All", "Gift Card", "Coupon", "Badge", "Certificate"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredRewards = rewards.filter(r => 
    selectedCategory === "All" || r.category === selectedCategory
  );

  return (
    <div className="p-4 max-w-lg mx-auto pb-24 bg-[#F8FAFC] relative">
      
      {/* Top Banner points */}
      <div className="bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white p-6 rounded-3xl shadow-xl mb-6 relative overflow-hidden">
        {/* Glow absolute decoration */}
        <div className="absolute top-0 right-0 transform translate-x-6 -translate-y-6 opacity-20">
          <ShoppingBag size={140} />
        </div>
        
        <span className="bg-white/25 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">Rewards Store</span>
        <h1 className="text-2xl font-black mt-2 flex items-center gap-2">
          ⭐ {points.toLocaleString()} <span className="text-sm font-medium text-white/80">Star Points</span>
        </h1>
        <p className="text-xs text-white/90 mt-1 leading-relaxed">Spend your earned points on cool digital badges, certificates, games, coupons and toys!</p>
        
        <div className="mt-4 pt-3 border-t border-white/20 flex justify-between text-xs text-white/80">
          <span>Level {currentUser.level} Perks Active</span>
          <span>Earned {currentUser.pointsTotal} Points Total</span>
        </div>
      </div>

      {/* Category selection */}
      <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
              selectedCategory === cat
                ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                : 'bg-white text-slate-600 border-slate-100 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Reward Card grid list */}
      <div className="space-y-4 mt-2">
        {filteredRewards.map((reward) => (
          <div 
            key={reward.id} 
            className={`bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 transition-all relative ${
              reward.unlocked ? 'opacity-85 hover:opacity-100' : 'hover:shadow-md'
            }`}
          >
            {/* Visual Icon block */}
            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-3xl shadow-inner shrink-0 relative">
              {reward.icon}
              {reward.unlocked && (
                <span className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-white rounded-full p-0.5 shadow-sm">
                  <CheckCircle2 size={12} className="fill-current text-white" />
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <span className="text-[9px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">{reward.category}</span>
              <h3 className="font-extrabold text-slate-800 text-sm mt-1 truncate">{reward.title}</h3>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-normal">{reward.description}</p>
              
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-xs font-bold text-amber-600">⭐ {reward.cost} pts</span>
                {reward.unlocked && (
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.2 rounded-full">Redeemed!</span>
                )}
              </div>
            </div>

            <button
              onClick={() => handleRedeem(reward)}
              disabled={reward.unlocked}
              className={`text-xs font-bold px-4 py-2.5 rounded-2xl shadow-sm transition-all active:scale-95 whitespace-nowrap ${
                reward.unlocked 
                  ? 'bg-emerald-100 text-emerald-700 cursor-default' 
                  : points >= reward.cost 
                  ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                  : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
              }`}
            >
              {reward.unlocked ? 'Redeemed' : 'Redeem'}
            </button>
          </div>
        ))}
      </div>

      {/* Security note */}
      <div className="bg-slate-50 border border-slate-100 p-4 rounded-3xl text-[10px] text-slate-500 leading-relaxed mt-6 flex items-start gap-2">
        <ShieldCheck className="text-slate-400 shrink-0 mt-0.5" size={16} />
        <span>All redeemed gift cards, coupons, and achievement certificates are safely sent directly to your parents' verified email address for final printing or claims.</span>
      </div>

      {/* Redemption success floating alert overlay */}
      {redeemSuccess && (
        <div className="fixed top-6 inset-x-6 bg-emerald-600 text-white rounded-3xl p-4 shadow-2xl z-50 animate-in slide-in-from-top-10 duration-300">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-2xl text-white">
              <Award size={24} />
            </div>
            <div>
              <h3 className="font-extrabold text-sm">Successfully Redeemed! 🎉</h3>
              <p className="text-xs text-white/90 mt-0.5">You unlocked the <strong>{redeemSuccess}</strong>. We've sent details to your parent's email.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
