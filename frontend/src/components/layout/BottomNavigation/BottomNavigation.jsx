import React from 'react';
import { Home, Award, Brain, Trophy, Sparkles } from 'lucide-react';

export function BottomNav({ activeTab, setActiveTab }) {
  const navs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'challenges', label: 'Challenges', icon: Award },
    { id: 'skills', label: 'Skills', icon: Brain },
    { id: 'leaderboard', label: 'Ranks', icon: Trophy },
    { id: 'rewards', label: 'Rewards', icon: Sparkles }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200/80 p-2 flex justify-around items-center z-40 lg:hidden shadow-lg">
      {navs.map((n) => {
        const Icon = n.icon;
        const isActive = activeTab === n.id;
        return (
          <button
            key={n.id}
            onClick={() => setActiveTab(n.id)}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all cursor-pointer ${
              isActive ? 'text-[#5B5FEF] font-black scale-105' : 'text-slate-400 font-bold hover:text-slate-600'
            }`}
          >
            <Icon size={20} />
            <span className="text-[10px]">{n.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default BottomNav;
