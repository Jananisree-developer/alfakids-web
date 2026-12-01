import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle, Lock } from 'lucide-react';

export default function RewardCards({ currentLevel = 12 }) {
  const [claimedIds, setClaimedIds] = useState([]);
  const [successMsg, setSuccessMsg] = useState("");

  const rewards = [
    { id: 1, title: "Superstar Badge", level: 1, type: "Badge", coins: "150 pts", image: "https://images.unsplash.com/photo-1545601445-4d6a0a051a3a?w=150&auto=format&fit=crop&q=80" },
    { id: 2, title: "$5 Amazon Gift Card", level: 5, type: "Gift Card", coins: "1,500 pts", image: "https://images.unsplash.com/photo-1574634534894-89d7576c8259?w=150&auto=format&fit=crop&q=80" },
    { id: 3, title: "McDonald's Happy Coupon", level: 6, type: "Coupon", coins: "800 pts", image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=150&auto=format&fit=crop&q=80" },
    { id: 4, title: "STEM Star Certificate", level: 2, type: "Certificate", coins: "300 pts", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=150&auto=format&fit=crop&q=80" },
    { id: 5, title: "Golden Brain Medal", level: 10, type: "Medal", coins: "2,000 pts", image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=150&auto=format&fit=crop&q=80" },
    { id: 6, title: "250 Learning Coins", level: 4, type: "Coins", coins: "500 pts", image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=150&auto=format&fit=crop&q=80" },
    { id: 7, title: "Premium VIP Pass", level: 15, type: "Premium Pass", coins: "5,000 pts", image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=150&auto=format&fit=crop&q=80" },
    { id: 8, title: "Robotics Kits Pack", level: 12, type: "School Rewards", coins: "3,500 pts", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=150&auto=format&fit=crop&q=80" },
    { id: 9, title: "Cyber Robo Avatar", level: 8, type: "Unlockable Avatar", coins: "1,200 pts", image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80" },
    { id: 10, title: "Neon Cyber theme", level: 14, type: "Themes", coins: "1,800 pts", image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=150&auto=format&fit=crop&q=80" }
  ];

  const handleClaim = (reward) => {
    if (claimedIds.includes(reward.id)) return;
    setClaimedIds([...claimedIds, reward.id]);
    setSuccessMsg(`🎉 Successfully claimed ${reward.title}! Check your inventory.`);
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  return (
    <div id="rewards-available-grid" className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
          🎁 Available Rewards
        </h3>
        <span className="text-[10px] text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full font-black uppercase">
          {rewards.length} Items
        </span>
      </div>

      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-emerald-500 text-white p-3.5 rounded-2xl text-xs font-bold shadow-md flex items-center gap-2"
          >
            <CheckCircle size={16} />
            <span>{successMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3.5">
        {rewards.map((reward) => {
          const isLocked = currentLevel < reward.level;
          const isClaimed = claimedIds.includes(reward.id);

          return (
            <motion.div
              key={reward.id}
              whileHover={!isLocked ? { y: -4 } : {}}
              className={`bg-white rounded-3xl overflow-hidden border border-slate-100 flex flex-col justify-between shadow-[0_8px_24px_rgba(0,0,0,0.015)] relative ${
                isLocked ? 'opacity-85 bg-slate-50/50' : ''
              }`}
            >
              {/* Reward Image container */}
              <div className="relative h-28 w-full shrink-0">
                <img
                  src={reward.image}
                  alt={reward.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-xs text-white text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-md">
                  {reward.type}
                </span>

                {isLocked && (
                  <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center">
                    <div className="bg-white/95 text-slate-800 p-2 rounded-2xl flex flex-col items-center gap-0.5 text-center shadow-md">
                      <Lock size={14} className="text-red-500" />
                      <span className="text-[8px] font-black uppercase">Lvl {reward.level}+</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Reward info */}
              <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-800 line-clamp-1 leading-snug">
                    {reward.title}
                  </h4>
                  <div className="flex items-center justify-between mt-1 text-[9px] text-slate-400 font-bold">
                    <span>Level {reward.level}</span>
                    <span className="text-amber-600 font-extrabold">{reward.coins}</span>
                  </div>
                </div>

                {isClaimed ? (
                  <div className="w-full bg-slate-100 text-slate-400 font-black text-[10px] py-2 rounded-xl text-center flex items-center justify-center gap-1">
                    <CheckCircle size={12} className="text-emerald-500" /> Claimed
                  </div>
                ) : (
                  <button
                    disabled={isLocked}
                    onClick={() => handleClaim(reward)}
                    className={`w-full py-2 rounded-xl font-extrabold text-[10px] transition-all text-center select-none cursor-pointer ${
                      isLocked 
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                        : 'bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white shadow-md shadow-emerald-500/10'
                    }`}
                  >
                    Claim Reward
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
