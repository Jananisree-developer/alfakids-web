import React from 'react';
import { motion } from 'motion/react';
import { Lightbulb, CheckCircle, ArrowUpCircle } from 'lucide-react';

export default function TipsCard() {
  const tips = [
    { text: "Complete Daily Tasks", desc: "Gain up to 300 XP every single day with fresh goals.", emoji: "🎯", color: "bg-amber-50 border-amber-100 text-amber-800" },
    { text: "Maintain Streak", desc: "Unlock double XP multipliers on 7+ day logins.", emoji: "🔥", color: "bg-orange-50 border-orange-100 text-orange-800" },
    { text: "Join Challenges", desc: "Test your skills against other kids and win badges.", emoji: "🏆", color: "bg-indigo-50 border-indigo-100 text-indigo-800" },
    { text: "Upload Videos", desc: "Show your creative solutions to earn positive feedback.", emoji: "🎬", color: "bg-pink-50 border-pink-100 text-pink-800" },
    { text: "Invite Friends", desc: "Learn together! Get 5 points for every friend who joins.", emoji: "👥", color: "bg-emerald-50 border-emerald-100 text-emerald-800" },
    { text: "Watch Learning Content", desc: "Boost your brain power and complete future skill hubs.", emoji: "📚", color: "bg-blue-50 border-blue-100 text-blue-800" }
  ];

  return (
    <div id="rewards-tips-card" className="bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-1.5">
          💡 How to Level Up Faster
        </h3>
        <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-100 px-2.5 py-1 rounded-full font-black uppercase">
          Pro Tips
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {tips.map((tip, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -3, backgroundColor: '#FAF5FF' }}
            className="p-4 rounded-2xl border border-slate-50 hover:border-[#5B5FEF]/10 flex gap-3 transition-all select-none"
          >
            <span className="text-2xl mt-0.5 shrink-0">{tip.emoji}</span>
            <div className="space-y-1">
              <h4 className="text-xs font-black text-slate-800">{tip.text}</h4>
              <p className="text-[10px] text-slate-400 font-semibold leading-normal">{tip.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
