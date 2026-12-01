import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Bell, Sparkles } from 'lucide-react';

export default function RewardsHeader({ 
  onBack, 
  userAvatar = "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=150&auto=format&fit=crop&q=80",
  notificationCount = 3,
  onNotificationClick,
  onProfileClick
}) {
  return (
    <div id="rewards-header-nav" className="bg-white rounded-[24px] border border-slate-100 p-4 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex items-center justify-between gap-3 select-none">
      {/* Back Button & Title */}
      <div className="flex items-center gap-3 min-w-0">
        <motion.button
          id="rewards-back-btn"
          whileHover={{ scale: 1.05, backgroundColor: '#F1F5F9' }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 transition-colors shrink-0 cursor-pointer"
        >
          <ArrowLeft size={18} strokeWidth={2.5} />
        </motion.button>
        
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h1 className="text-sm sm:text-base md:text-lg font-black text-slate-800 tracking-tight leading-none flex items-center gap-1 font-display">
              Level Up & Rewards <Sparkles size={16} className="text-amber-500 fill-amber-400" />
            </h1>
          </div>
          <p className="text-[9px] sm:text-[10px] md:text-xs text-slate-400 font-extrabold tracking-wide uppercase mt-1 leading-none font-sans">
            Play • Learn • Earn • Level Up 🚀
          </p>
        </div>
      </div>

      {/* Right Actions: Notifications & Avatar */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Notification Bell */}
        <motion.button
          id="rewards-bell-btn"
          whileHover={{ scale: 1.05, backgroundColor: '#F8FAFC' }}
          whileTap={{ scale: 0.95 }}
          onClick={onNotificationClick}
          className="w-10 h-10 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center text-slate-600 relative cursor-pointer"
        >
          <Bell size={18} />
          {notificationCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white font-black text-[8px] rounded-full flex items-center justify-center border-2 border-white animate-pulse">
              {notificationCount}
            </span>
          )}
        </motion.button>

        {/* Profile Avatar */}
        <motion.button
          id="rewards-profile-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onProfileClick}
          className="relative w-10 h-10 rounded-full border-2 border-[#5B5FEF]/20 cursor-pointer"
        >
          <img
            src={userAvatar}
            alt="User avatar"
            className="w-full h-full rounded-full object-cover"
          />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
        </motion.button>
      </div>
    </div>
  );
}
