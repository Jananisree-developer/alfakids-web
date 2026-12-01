import React from 'react';
import { motion } from 'motion/react';
import { Award, Lock, Sparkles } from 'lucide-react';

export default function BadgeCollection() {
  const badges = [
    { title: "Rookie", emoji: "🌱", desc: "First step on AlfaKidz", unlocked: true, color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
    { title: "Explorer", emoji: "🧭", desc: "Viewed 10 videos", unlocked: true, color: "bg-blue-50 text-blue-700 border-blue-100" },
    { title: "Creator", emoji: "🎨", desc: "Posted first custom Reel", unlocked: true, color: "bg-pink-50 text-pink-700 border-pink-100" },
    { title: "Winner", emoji: "🏆", desc: "Won a premium contest", unlocked: true, color: "bg-amber-50 text-amber-700 border-amber-100" },
    { title: "Champion", emoji: "🥇", desc: "Ranked top 3 in quiz", unlocked: true, color: "bg-yellow-50 text-yellow-700 border-yellow-100" },
    { title: "Mentor", emoji: "🤝", desc: "Helped a peer with a task", unlocked: true, color: "bg-indigo-50 text-indigo-700 border-indigo-100" },
    { title: "Community Hero", emoji: "🦸‍♂️", desc: "10 positive helper stars", unlocked: false, color: "bg-slate-100 text-slate-400 border-slate-200" },
    { title: "Legend", emoji: "👑", desc: "Reached Level 20 in app", unlocked: false, color: "bg-slate-100 text-slate-400 border-slate-200" },
    { title: "Streak Master", emoji: "🔥", desc: "Maintained a 30-day streak", unlocked: false, color: "bg-slate-100 text-slate-400 border-slate-200" },
    { title: "Diamond Player", emoji: "💎", desc: "Earned 50,000 total points", unlocked: false, color: "bg-slate-100 text-slate-400 border-slate-200" },
    { title: "Golden Brain", emoji: "🧠", desc: "Completed all Future Skills", unlocked: false, color: "bg-slate-100 text-slate-400 border-slate-200" },
    { title: "Top Performer", emoji: "⚡", desc: "Weekly leaderboard winner", unlocked: false, color: "bg-slate-100 text-slate-400 border-slate-200" }
  ];

  return (
    <div id="rewards-badge-collection" className="bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
          🏅 My Badges Portfolio
        </h3>
        <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-1 rounded-full font-black uppercase">
          {badges.filter(b => b.unlocked).length} / {badges.length} Unlocked
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3.5">
        {badges.map((badge, idx) => (
          <motion.div
            key={idx}
            whileHover={badge.unlocked ? { scale: 1.05, y: -2 } : {}}
            className={`border rounded-2xl p-3.5 text-center flex flex-col items-center justify-between transition-all select-none relative ${
              badge.unlocked 
                ? 'bg-slate-50/50 hover:bg-slate-50 hover:shadow-md cursor-pointer border-slate-100' 
                : 'bg-slate-50/20 grayscale border-slate-100'
            }`}
          >
            {/* Lock indicator */}
            {!badge.unlocked && (
              <span className="absolute top-2 right-2 text-slate-400">
                <Lock size={10} />
              </span>
            )}

            <div className="space-y-2">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-inner mx-auto ${
                badge.unlocked ? badge.color : 'bg-slate-100 text-slate-300'
              }`}>
                {badge.emoji}
              </div>
              <div>
                <h4 className="text-[11px] font-black text-slate-800 truncate">{badge.title}</h4>
                <p className="text-[9px] text-slate-400 font-semibold leading-relaxed mt-0.5 max-h-[28px] overflow-hidden line-clamp-2">
                  {badge.desc}
                </p>
              </div>
            </div>

            <div className="mt-2.5 pt-2 border-t border-slate-50/60 w-full">
              <span className={`text-[8px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                badge.unlocked 
                  ? 'bg-emerald-50 text-emerald-700' 
                  : 'bg-slate-100 text-slate-400'
              }`}>
                {badge.unlocked ? "Unlocked" : "Locked"}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
