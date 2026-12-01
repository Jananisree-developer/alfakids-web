import React from 'react';
import { motion } from 'motion/react';
import { Bell } from 'lucide-react';

export default function NotificationButton({ onClick, badgeCount = 1 }) {
  return (
    <motion.div className="relative shrink-0" id="alfakidz-notification-container">
      <motion.button
        id="alfakidz-notification-btn"
        whileHover={{ scale: 1.05, backgroundColor: '#F8FAFC' }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white flex items-center justify-center text-slate-700 transition-colors duration-200 border border-slate-100 shadow-sm hover:shadow-md focus:outline-none relative"
      >
        <Bell size={18} className="sm:w-[20px] sm:h-[20px]" />
        
        {badgeCount > 0 && (
          <span 
            className="absolute top-0.5 right-0.5 min-w-[16px] h-4 bg-red-500 text-white font-extrabold text-[9px] rounded-full flex items-center justify-center px-1 border-2 border-white animate-bounce"
            style={{ animationDuration: '2s' }}
          >
            {badgeCount}
          </span>
        )}
      </motion.button>
    </motion.div>
  );
}
