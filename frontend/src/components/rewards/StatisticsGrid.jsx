import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, Database, Award, Gift, Trophy, ClipboardList, 
  Video, Users, UserCheck, Eye, ThumbsUp, MessageSquare 
} from 'lucide-react';

export default function StatisticsGrid() {
  const stats = [
    { title: "Total XP", val: "8,450", icon: Zap, color: "text-amber-500 bg-amber-50 border-amber-100" },
    { title: "Total Points", val: "24,500", icon: Database, color: "text-indigo-500 bg-indigo-50 border-indigo-100" },
    { title: "Badges Earned", val: "6", icon: Award, color: "text-pink-500 bg-pink-50 border-pink-100" },
    { title: "Rewards Claimed", val: "3", icon: Gift, color: "text-emerald-500 bg-emerald-50 border-emerald-100" },
    { title: "Challenges Won", val: "4", icon: Trophy, color: "text-yellow-500 bg-yellow-50 border-yellow-100" },
    { title: "Challenges Joined", val: "12", icon: ClipboardList, color: "text-blue-500 bg-blue-50 border-blue-100" },
    { title: "Videos Uploaded", val: "15", icon: Video, color: "text-purple-500 bg-purple-50 border-purple-100" },
    { title: "Followers", val: "1.2K", icon: Users, color: "text-teal-500 bg-teal-50 border-teal-100" },
    { title: "Friends Active", val: "48", icon: UserCheck, color: "text-rose-500 bg-rose-50 border-rose-100" },
    { title: "Total Views", val: "36.6K", icon: Eye, color: "text-cyan-500 bg-cyan-50 border-cyan-100" },
    { title: "Total Likes", val: "4.5K", icon: ThumbsUp, color: "text-red-500 bg-red-50 border-red-100" },
    { title: "Comments", val: "312", icon: MessageSquare, color: "text-fuchsia-500 bg-fuchsia-50 border-fuchsia-100" }
  ];

  return (
    <div id="rewards-statistics-dashboard" className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
          📊 Statistics Dashboard
        </h3>
        <span className="text-[10px] bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full font-black uppercase">
          Lifetime stats
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03, y: -2 }}
              className="bg-white border border-slate-100 p-3.5 rounded-2xl flex flex-col justify-between shadow-[0_4px_16px_rgba(0,0,0,0.01)] transition-all select-none"
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide leading-tight">
                  {item.title}
                </span>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center border shrink-0 -mt-1 -mr-1 ${item.color}`}>
                  <Icon size={14} />
                </div>
              </div>
              <div className="mt-2.5">
                <span className="text-sm sm:text-base md:text-lg font-black text-slate-800 leading-none block">
                  {item.val}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
