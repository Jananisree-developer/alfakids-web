import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Flame, Trophy, Play, Award, HelpCircle } from 'lucide-react';

export default function DailyMission() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Watch 5 Reels", current: 3, total: 5, xp: 20, done: false },
    { id: 2, text: "Join Challenge", current: 1, total: 1, xp: 50, done: true },
    { id: 3, text: "Invite Friend", current: 0, total: 1, xp: 80, done: false },
    { id: 4, text: "Complete Quiz", current: 2, total: 2, xp: 40, done: true },
    { id: 5, text: "Upload Reel", current: 0, total: 1, xp: 100, done: false }
  ]);

  const [claimStatus, setClaimStatus] = useState("idle"); // idle, ready, claimed

  const handleSimulate = (id) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const nextCurrent = t.current >= t.total ? 0 : t.current + 1;
        return {
          ...t,
          current: nextCurrent,
          done: nextCurrent === t.total
        };
      }
      return t;
    }));
  };

  const completedCount = tasks.filter(t => t.current >= t.total).length;
  const isAllDone = completedCount === tasks.length;

  const handleClaimReward = () => {
    if (completedCount === 0) {
      alert("Complete at least one task to claim partial rewards!");
      return;
    }
    setClaimStatus("claimed");
    setTimeout(() => {
      setClaimStatus("idle");
      // Reset tasks partially
      setTasks(tasks.map(t => ({
        ...t,
        current: Math.floor(Math.random() * (t.total + 1)),
        done: false
      })));
    }, 3000);
  };

  return (
    <div id="rewards-daily-missions" className="bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-1.5">
            🎯 Daily Missions
          </h3>
          <p className="text-[10px] text-slate-400 font-bold mt-0.5">Complete missions to earn high XP rewards!</p>
        </div>
        <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-100 px-2.5 py-1 rounded-full font-black uppercase">
          {completedCount} / {tasks.length} Done
        </span>
      </div>

      {/* Task Checklist list */}
      <div className="space-y-2.5">
        {tasks.map((task) => {
          const isTaskDone = task.current >= task.total;
          const percent = Math.min((task.current / task.total) * 100, 100);

          return (
            <div 
              key={task.id} 
              onClick={() => handleSimulate(task.id)}
              className="group bg-slate-50/50 hover:bg-slate-50 border border-slate-100/50 p-3 rounded-2xl flex items-center justify-between gap-3 transition-all cursor-pointer select-none"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all shrink-0 ${
                  isTaskDone 
                    ? 'bg-emerald-500 border-emerald-500 text-white' 
                    : 'bg-white border-slate-200 text-slate-400 group-hover:border-[#5B5FEF]'
                }`}>
                  {isTaskDone && <Check size={14} strokeWidth={3} />}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-xs font-black text-slate-700 gap-2">
                    <span className={`truncate ${isTaskDone ? 'line-through text-slate-400' : ''}`}>
                      {task.text}
                    </span>
                    <span className="text-[10px] text-slate-400 font-extrabold whitespace-nowrap shrink-0">
                      {task.current}/{task.total}
                    </span>
                  </div>

                  {/* Progress Line */}
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1.5">
                    <div 
                      className={`h-full rounded-full transition-all duration-300 ${isTaskDone ? 'bg-emerald-500' : 'bg-[#5B5FEF]'}`} 
                      style={{ width: `${percent}%` }} 
                    />
                  </div>
                </div>
              </div>

              {/* XP Pill */}
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-md shrink-0 border ${
                isTaskDone 
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-700' 
                  : 'bg-indigo-50 border-indigo-100 text-[#5B5FEF]'
              }`}>
                +{task.xp} XP
              </span>
            </div>
          );
        })}
      </div>

      {/* Claim Rewards */}
      <div>
        {claimStatus === "claimed" ? (
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="w-full bg-emerald-500 text-white font-black text-xs py-3.5 rounded-2xl text-center shadow-lg"
          >
            🎉 Rewards Claimed! +{completedCount * 30} XP Earned!
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: completedCount > 0 ? 1.02 : 1 }}
            whileTap={{ scale: completedCount > 0 ? 0.98 : 1 }}
            disabled={completedCount === 0}
            onClick={handleClaimReward}
            className={`w-full font-black text-xs py-3.5 rounded-2xl transition-all shadow-md cursor-pointer text-center select-none ${
              completedCount > 0 
                ? 'bg-gradient-to-tr from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-slate-900 shadow-orange-500/10' 
                : 'bg-slate-100 text-slate-400 border border-slate-200/50 cursor-not-allowed'
            }`}
          >
            Claim Daily Mission Reward ⭐
          </motion.button>
        )}
        <p className="text-center text-[9px] text-slate-400 font-semibold mt-2">
          💡 Click tasks above to simulate completing them!
        </p>
      </div>
    </div>
  );
}
