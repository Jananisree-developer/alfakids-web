import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, XCircle, Gift } from 'lucide-react';

export default function RewardHistory() {
  const history = [
    { id: 1, title: "$5 Amazon Gift Card", date: "July 12, 2026", status: "Claimed", color: "text-emerald-600 bg-emerald-50 border-emerald-100", icon: CheckCircle2 },
    { id: 2, title: "Robotics Kits Pack", date: "July 10, 2026", status: "Pending", color: "text-amber-600 bg-amber-50 border-amber-100", icon: Clock },
    { id: 3, title: "STEM Star Certificate", date: "July 08, 2026", status: "Claimed", color: "text-emerald-600 bg-emerald-50 border-emerald-100", icon: CheckCircle2 },
    { id: 4, title: "Superstar Badge", date: "June 28, 2026", status: "Claimed", color: "text-emerald-600 bg-emerald-50 border-emerald-100", icon: CheckCircle2 },
    { id: 5, title: "McDonald's Happy Coupon", date: "June 15, 2026", status: "Expired", color: "text-rose-600 bg-rose-50 border-rose-100", icon: XCircle }
  ];

  return (
    <div id="rewards-reward-history" className="bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
          🕒 Reward Claim History
        </h3>
        <span className="text-[10px] bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full font-black uppercase">
          Timeline
        </span>
      </div>

      <div className="relative border-l-2 border-slate-100 pl-4 ml-3 space-y-5">
        {history.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Point indicator */}
              <div className="absolute -left-[25px] top-0.5 bg-white p-1 rounded-full border-2 border-[#5B5FEF] text-white">
                <div className="w-1.5 h-1.5 bg-[#5B5FEF] rounded-full" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-100/50 p-3 rounded-2xl transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#5B5FEF]/10 text-[#5B5FEF] flex items-center justify-center shrink-0">
                    <Gift size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-800">{item.title}</h4>
                    <p className="text-[10px] text-slate-400 font-semibold">{item.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 self-start sm:self-center">
                  <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-full border flex items-center gap-1 ${item.color}`}>
                    <Icon size={12} /> {item.status}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
