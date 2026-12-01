import React from 'react';
import { motion } from 'motion/react';

export default function ProfileAvatar({ src, onClick, isOnline = true }) {
  const defaultAvatar = "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=150&auto=format&fit=crop&q=80";

  return (
    <motion.button
      id="alfakidz-profile-avatar"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-[#5B5FEF]/20 hover:border-[#5B5FEF]/40 cursor-pointer focus:outline-none shrink-0"
    >
      <img
        src={src || defaultAvatar}
        alt="User profile"
        className="w-full h-full rounded-full object-cover bg-slate-50"
      />
      
      {isOnline && (
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm" />
      )}
    </motion.button>
  );
}
