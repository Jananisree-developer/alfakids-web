import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Medal, Star } from 'lucide-react';

export default function LeaderboardPreview({ onSeeAll }) {
  const topUsers = [
    { rank: 1, name: "Liam Chen", handle: "liam_creative", level: 16, xp: 14200, points: 42500, avatar: "https://images.unsplash.com/photo-1545601445-4d6a0a051a3a?w=150&auto=format&fit=crop&q=80", status: "🏆" },
    { rank: 2, name: "Sienna Miller", handle: "sienna_art", level: 15, xp: 12100, points: 36200, avatar: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=150&auto=format&fit=crop&q=80", status: "🥈" },
    { rank: 3, name: "Alex Rivera", handle: "alex_vibe", level: 12, xp: 8450, points: 24500, avatar: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=150&auto=format&fit=crop&q=80", status: "🥉" },
    { rank: 4, name: "Mikael Lindqvist", handle: "mikael_code", level: 11, xp: 7900, points: 23100, avatar: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=150&auto=format&fit=crop&q=80", status: "🌟" }
  ];

  return (
    <div id="rewards-leaderboard-preview" className="bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
          🏆 Leaderboard Preview
        </h3>
        <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-2.5 py-1 rounded-full font-black uppercase">
          Top Stars
        </span>
      </div>

      <div className="space-y-2.5">
        {topUsers.map((user) => (
          <div 
            key={user.rank}
            className={`flex items-center justify-between p-3 rounded-2xl border transition-all text-xs ${
              user.name === "Alex Rivera"
                ? 'bg-indigo-50/50 border-[#5B5FEF]/30 ring-1 ring-indigo-100'
                : 'bg-slate-50/50 border-slate-100/50'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              {/* Rank indicator */}
              <div className="w-6 h-6 rounded-lg flex items-center justify-center font-black text-xs shrink-0">
                {user.rank === 1 ? "🥇" : user.rank === 2 ? "🥈" : user.rank === 3 ? "🥉" : "4️⃣"}
              </div>

              {/* Avatar and name */}
              <div className="relative shrink-0">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-9 h-9 rounded-full object-cover border border-white shadow-xs"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <h4 className="font-extrabold text-slate-800 truncate">{user.name}</h4>
                  {user.name === "Alex Rivera" && <span className="text-[8px] bg-[#5B5FEF] text-white px-1.5 rounded-md font-bold shrink-0">YOU</span>}
                </div>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Level {user.level}</p>
              </div>
            </div>

            {/* XP Points */}
            <div className="text-right shrink-0">
              <span className="font-black text-slate-800 block">{user.points.toLocaleString()} pts</span>
              <span className="text-[9px] text-slate-400 font-bold">{user.xp.toLocaleString()} XP</span>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={onSeeAll}
        className="w-full bg-slate-50 hover:bg-[#5B5FEF] hover:text-white text-slate-700 font-black text-xs py-3 rounded-2xl border border-slate-200 hover:border-[#5B5FEF] transition-all text-center block"
      >
        See Full Leaderboard &rarr;
      </button>
    </div>
  );
}
