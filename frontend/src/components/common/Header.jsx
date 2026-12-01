import React from 'react';
import { Sparkles, Bell, Search, Menu } from 'lucide-react';

export function Header({ onMenuClick, onSearchClick, onNotificationClick, points = 1250, streak = 12 }) {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-30 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={onMenuClick}
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-tr from-[#7C3AED] to-[#5B5FEF] rounded-xl flex items-center justify-center text-white font-black shadow-md">
              A
            </div>
            <span className="font-black text-slate-900 tracking-tight hidden sm:inline">AlfaKidz</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={onSearchClick}
            className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200/80 text-slate-500 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <Search size={14} />
            <span className="hidden md:inline">Search challenges...</span>
          </button>

          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200/60 px-3 py-1.5 rounded-xl">
            <span className="text-sm">🔥</span>
            <span className="text-xs font-black text-amber-700">{streak} Days</span>
          </div>

          <div className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-200/60 px-3 py-1.5 rounded-xl">
            <Sparkles size={14} className="text-indigo-600" />
            <span className="text-xs font-black text-indigo-700">{points} XP</span>
          </div>

          <button 
            onClick={onNotificationClick}
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl relative transition-all cursor-pointer"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
