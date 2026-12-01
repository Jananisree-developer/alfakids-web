import React from 'react';
import { Home, Award, Brain, Trophy, Sparkles, Lock, User, Layout, LogOut } from 'lucide-react';

export function Sidebar({ activeTab, setActiveTab, onSignOut }) {
  const items = [
    { id: 'home', label: 'Home Feed', icon: Home },
    { id: 'challenges', label: 'Challenges Hub', icon: Award },
    { id: 'skills', label: 'Skills Hub', icon: Brain },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'rewards', label: 'Rewards Shop', icon: Sparkles },
    { id: 'parent', label: 'Parent Zone', icon: Lock, suffix: '🛡️' },
    { id: 'profile', label: 'My Profile', icon: User },
    // { id: 'design-system', label: 'UI Kit', icon: Layout, suffix: '🎨' }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-5 flex flex-col justify-between hidden lg:flex">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-[#7C3AED] to-[#5B5FEF] rounded-2xl flex items-center justify-center text-xl font-black shadow-lg">
            ⚡
          </div>
          <div>
            <h1 className="text-sm font-black tracking-wider">AlfaKidz</h1>
            {/* <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Creator Hub</p> */}
          </div>
        </div>

        <nav className="space-y-1.5 pt-4">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all active:scale-98 cursor-pointer ${
                  isActive 
                    ? 'bg-[#5B5FEF] text-white shadow-lg' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
                  <span>{item.label}</span>
                </div>
                {item.suffix && <span className="text-[10px]">{item.suffix}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      <button
        onClick={onSignOut}
        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 transition-all cursor-pointer"
      >
        <LogOut size={16} />
        <span>Sign Out</span>
      </button>
    </aside>
  );
}

export default Sidebar;
