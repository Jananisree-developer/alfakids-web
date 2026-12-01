import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Users, Calendar, Check } from 'lucide-react';

export default function ChallengeCarousel() {
  const [joinedChallengeIds, setJoinedChallengeIds] = useState([]);

  const challenges = [
    {
      id: 1,
      name: "Sunrise Dance 🌅",
      prize: "🏆 100 XP + Gold Badge",
      participants: "348 joined",
      daysLeft: "2 days left",
      image: "https://images.unsplash.com/photo-1545601445-4d6a0a051a3a?w=400&auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      name: "Art Explosion 🎨",
      prize: "🏆 150 XP + Star Badge",
      participants: "522 joined",
      daysLeft: "4 days left",
      image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&auto=format&fit=crop&q=80"
    },
    {
      id: 3,
      name: "Skate life! 🛹",
      prize: "🏆 200 XP + Pro Badge",
      participants: "192 joined",
      daysLeft: "5 days left",
      image: "https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=400&auto=format&fit=crop&q=80"
    },
    {
      id: 4,
      name: "Math Whiz Quiz 🧠",
      prize: "🏆 80 XP + Brain Medal",
      participants: "810 joined",
      daysLeft: "1 day left",
      image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=400&auto=format&fit=crop&q=80"
    }
  ];

  const toggleJoin = (id) => {
    if (joinedChallengeIds.includes(id)) {
      setJoinedChallengeIds(joinedChallengeIds.filter(cid => cid !== id));
    } else {
      setJoinedChallengeIds([...joinedChallengeIds, id]);
    }
  };

  return (
    <div id="rewards-challenges-carousel" className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
          ⚡ Current Live Challenges
        </h3>
        <span className="text-[10px] bg-indigo-50 text-[#5B5FEF] px-2.5 py-1 rounded-full font-black uppercase">
          Active Now
        </span>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-3 pt-1 snap-x scrollbar-none px-1">
        {challenges.map((ch) => {
          const hasJoined = joinedChallengeIds.includes(ch.id);
          return (
            <motion.div
              key={ch.id}
              whileHover={{ y: -5 }}
              className="w-[280px] shrink-0 bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-[0_8px_24px_rgba(0,0,0,0.02)] snap-start flex flex-col justify-between"
            >
              <div>
                {/* Challenge Header Image */}
                <div className="relative h-32 w-full">
                  <img
                    src={ch.image}
                    alt={ch.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  
                  {/* Tags */}
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="bg-amber-400 text-slate-900 text-[8px] font-black uppercase px-2 py-0.5 rounded-full">
                      Hot
                    </span>
                    <span className="bg-black/60 text-white text-[8px] font-black uppercase px-2 py-0.5 rounded-full backdrop-blur-xs flex items-center gap-1">
                      <Calendar size={10} /> {ch.daysLeft}
                    </span>
                  </div>

                  <h4 className="absolute bottom-3 left-3 right-3 text-white text-xs font-black drop-shadow-sm truncate">
                    {ch.name}
                  </h4>
                </div>

                {/* Challenge Stats */}
                <div className="p-4 space-y-2 text-[11px]">
                  <div className="flex items-center justify-between text-slate-500 font-bold">
                    <span className="flex items-center gap-1.5">
                      <Users size={12} className="text-indigo-500" /> {ch.participants}
                    </span>
                    <span className="text-slate-400 font-extrabold">{ch.daysLeft}</span>
                  </div>
                  
                  <div className="bg-[#5B5FEF]/5 border border-[#5B5FEF]/10 p-2.5 rounded-xl text-center text-[10px] font-extrabold text-[#5B5FEF]">
                    {ch.prize}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-4 pb-4">
                <button
                  onClick={() => toggleJoin(ch.id)}
                  className={`w-full py-2.5 rounded-xl font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    hasJoined 
                      ? 'bg-slate-100 text-slate-500 border border-slate-200' 
                      : 'bg-[#5B5FEF] hover:bg-indigo-600 text-white shadow-md shadow-indigo-500/10 active:scale-95'
                  }`}
                >
                  {hasJoined ? (
                    <>
                      <Check size={14} strokeWidth={2.5} /> Joined!
                    </>
                  ) : (
                    "Join Challenge ⚡"
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
