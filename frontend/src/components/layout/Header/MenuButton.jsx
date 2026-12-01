import React from 'react';
import { motion } from 'motion/react';
import { Menu } from 'lucide-react';

export default function MenuButton({ onClick }) {
  return (
    <motion.button
      id="alfakidz-menu-btn"
      whileHover={{ scale: 1.05, backgroundColor: '#EEF2F6' }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-50 flex items-center justify-center text-slate-700 transition-colors duration-200 border border-slate-100 shadow-xs focus:outline-none shrink-0"
    >
      <Menu size={18} className="sm:w-[20px] sm:h-[20px]" />
    </motion.button>
  );
}
