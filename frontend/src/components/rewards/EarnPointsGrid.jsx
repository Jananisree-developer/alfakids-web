import React from 'react';
import { motion } from 'motion/react';
import { 
  Award, Flame, Trophy, Lock, Users, Play, 
  Heart, MessageSquare, Share2, Film, CheckCircle, BookOpen 
} from 'lucide-react';

export default function EarnPointsGrid() {
  const ways = [
    { title: "Earn Badge", desc: "Unlock special achievements", reward: "+10 XP", icon: Award, color: "from-pink-500 to-rose-500", bgLight: "bg-pink-50" },
    { title: "Win Challenge", desc: "Get top place in contests", reward: "+5 Points", icon: Trophy, color: "from-amber-400 to-orange-500", bgLight: "bg-amber-50" },
    { title: "Daily Streak", desc: "Login and complete daily goals", reward: "+3 Points", icon: Flame, color: "from-orange-500 to-red-500", bgLight: "bg-orange-50" },
    { title: "Unlock Reward", desc: "Trade points for items", reward: "+1 Badge", icon: Lock, color: "from-indigo-500 to-blue-500", bgLight: "bg-indigo-50" },
    { title: "Invite Friends", desc: "Learn together with buddies", reward: "+5 Points", icon: Users, color: "from-emerald-400 to-teal-500", bgLight: "bg-emerald-50" },
    { title: "Video Views", desc: "Watch interesting reels", reward: "+1 XP", icon: Play, color: "from-blue-400 to-sky-500", bgLight: "bg-blue-50" },
    { title: "Likes", desc: "Double tap your favorite videos", reward: "+1 Point", icon: Heart, color: "from-rose-400 to-red-500", bgLight: "bg-rose-50" },
    { title: "Comments", desc: "Add encouraging feedback", reward: "+1 Point", icon: MessageSquare, color: "from-teal-400 to-emerald-500", bgLight: "bg-teal-50" },
    { title: "Shares", desc: "Invite others to join the fun", reward: "+2 XP", icon: Share2, color: "from-purple-400 to-indigo-500", bgLight: "bg-purple-50" },
    { title: "Upload Reels", desc: "Post your active video entry", reward: "+8 Points", icon: Film, color: "from-fuchsia-400 to-pink-500", bgLight: "bg-fuchsia-50" },
    { title: "Complete Tasks", desc: "Finish your personal checklist", reward: "+5 XP", icon: CheckCircle, color: "from-violet-400 to-purple-500", bgLight: "bg-violet-50" },
    { title: "Finish Learning", desc: "Watch or read training guides", reward: "+10 XP", icon: BookOpen, color: "from-cyan-400 to-blue-500", bgLight: "bg-cyan-50" }
  ];

  return (
    <div id="rewards-earn-points" className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
          ⚡ How to Earn Points
        </h3>
        <span className="text-[10px] font-bold text-[#5B5FEF] bg-[#5B5FEF]/10 px-2.5 py-1 rounded-full uppercase">
          12 Ways
        </span>
      </div>

      {/* Responsive Grid container - no horizontal scroll */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pt-1">
        {ways.map((way, idx) => {
          const Icon = way.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white/70 backdrop-blur-md border border-slate-200/50 rounded-3xl p-4 shadow-[0_8px_24px_rgba(0,0,0,0.01)] flex flex-col justify-between hover:bg-white/90 hover:border-slate-300/80 transition-all duration-300"
            >
              <div className="space-y-3">
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${way.color} text-white flex items-center justify-center shadow-md shadow-indigo-100`}>
                  <Icon size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-800">{way.title}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold leading-relaxed mt-0.5">{way.desc}</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100/50 flex items-center justify-between">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Reward</span>
                <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                  {way.reward}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
