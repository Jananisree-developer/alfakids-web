import React from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';

export default function SearchButton({ onClick }) {
  return (
    <motion.button
      id="alfakidz-search-btn"
      whileHover={{ scale: 1.05, backgroundColor: '#F8FAFC' }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white flex items-center justify-center text-slate-700 transition-colors duration-200 border border-slate-100 shadow-sm hover:shadow-md focus:outline-none shrink-0"
    >
      <Search size={18} className="sm:w-[20px] sm:h-[20px]" />
    </motion.button>
  );
}
