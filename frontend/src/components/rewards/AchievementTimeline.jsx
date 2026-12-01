import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ShieldAlert, CheckCircle2, Lock } from 'lucide-react';

export default function AchievementTimeline({ currentLevel = 12 }) {
  const miles = [
    { lvl: 1, name: "Starter Kit", status: "Unlocked", icon: CheckCircle2, color: "text-emerald-500 bg-emerald-50" },
    { lvl: 5, name: "Bronze Master", status: "Unlocked", icon: CheckCircle2, color: "text-emerald-500 bg-emerald-50" },
    { lvl: 10, name: "Silver Explorer", status: "Unlocked", icon: CheckCircle2, color: "text-emerald-500 bg-emerald-50" },
    { lvl: 15, name: "Gold Creator", status: "Locked", icon: Lock, color: "text-slate-400 bg-slate-100" },
    { lvl: 20, name: "Ultimate Legend", status: "Locked", icon: Lock, color: "text-slate-400 bg-slate-100" }
  ];

  return (
    <div id="rewards-achievement-timeline" className="bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
          🚀 Level Milestone Timeline
        </h3>
        <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-2.5 py-1 rounded-full font-black uppercase">
          Roadmap
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative pt-2">
        {/* Connection line for desktop */}
        <div className="hidden md:block absolute left-4 right-4 top-[38px] h-0.5 bg-slate-100 -z-0" />

        {miles.map((item, idx) => {
          const isUnlocked = currentLevel >= item.lvl;
          const Icon = item.icon;

          return (
            <motion.div
              key={idx}
              whileHover={{ y: -3 }}
              className={`p-3 rounded-2xl border text-center flex flex-row md:flex-col items-center justify-between md:justify-center gap-3 relative bg-white z-10 ${
                isUnlocked 
                  ? 'border-emerald-100 bg-emerald-50/10' 
                  : 'border-slate-100 bg-slate-50/20 grayscale'
              }`}
            >
              {/* Milestone Icon */}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
                isUnlocked 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                  : 'bg-slate-100 border-slate-200 text-slate-400'
              }`}>
                {isUnlocked ? "✅" : "🔒"}
              </div>

              <div className="text-left md:text-center flex-1 md:flex-none">
                <div className="text-xs font-black text-slate-800">
                  Level {item.lvl} Milestone
                </div>
                <div className="text-[10px] text-slate-400 font-semibold leading-tight">
                  {item.name}
                </div>
              </div>

              <div>
                <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full border ${
                  isUnlocked 
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200' 
                    : 'bg-slate-100 text-slate-400 border-slate-200'
                }`}>
                  {isUnlocked ? "Unlocked" : "Locked"}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
