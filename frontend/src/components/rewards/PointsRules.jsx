import React from 'react';
import { motion } from 'motion/react';
import { 
  Award, Eye, Users, Flame, Video, PlusCircle, 
  ThumbsUp, CheckSquare, Calendar, Compass, GraduationCap, Gift 
} from 'lucide-react';

export default function PointsRules() {
  const rules = [
    { id: 1, action: "Every Challenge Win", reward: "+5 Points", icon: Award, color: "text-amber-500 bg-amber-50 border-amber-100" },
    { id: 2, action: "100 Video Views", reward: "+1 Point", icon: Eye, color: "text-blue-500 bg-blue-50 border-blue-100" },
    { id: 3, action: "10 Friends Joined", reward: "+1 Point", icon: Users, color: "text-emerald-500 bg-emerald-50 border-emerald-100" },
    { id: 4, action: "7 Day Streak", reward: "+10 Points", icon: Flame, color: "text-orange-500 bg-orange-50 border-orange-100" },
    { id: 5, action: "Upload 5 Reels", reward: "+1 Badge", icon: Video, color: "text-pink-500 bg-pink-50 border-pink-100" },
    { id: 6, action: "Create 10 Challenges", reward: "+1 Badge", icon: PlusCircle, color: "text-purple-500 bg-purple-50 border-purple-100" },
    { id: 7, action: "Like 50 Videos", reward: "+1 Point", icon: ThumbsUp, color: "text-red-500 bg-red-50 border-red-100" },
    { id: 8, action: "Complete Daily Task", reward: "+2 Points", icon: CheckSquare, color: "text-teal-500 bg-teal-50 border-teal-100" },
    { id: 9, action: "Finish Weekly Challenge", reward: "+10 Points", icon: Calendar, color: "text-indigo-500 bg-indigo-50 border-indigo-100" },
    { id: 10, action: "Join Community", reward: "+1 Point", icon: Compass, color: "text-cyan-500 bg-cyan-50 border-cyan-100" },
    { id: 11, action: "Invite Teacher", reward: "+5 Points", icon: Users, color: "text-rose-500 bg-rose-50 border-rose-100" },
    { id: 12, action: "Earn Certificate", reward: "+15 Points", icon: GraduationCap, color: "text-violet-500 bg-violet-50 border-violet-100" }
  ];

  return (
    <div id="rewards-points-rules" className="bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
          📜 Points & Badges Rules
        </h3>
        <span className="text-[10px] bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full font-black uppercase">
          Full Catalog
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[360px] overflow-y-auto pr-1">
        {rules.map((rule) => {
          const Icon = rule.icon;
          return (
            <motion.div
              key={rule.id}
              whileHover={{ x: 3, backgroundColor: '#F8FAFC' }}
              className="flex items-center justify-between p-3 rounded-2xl border border-slate-50 hover:border-slate-100 transition-all text-xs"
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center border ${rule.color}`}>
                  <Icon size={16} />
                </div>
                <span className="font-extrabold text-slate-700">{rule.action}</span>
              </div>
              <span className="font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full text-[10px]">
                {rule.reward}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
