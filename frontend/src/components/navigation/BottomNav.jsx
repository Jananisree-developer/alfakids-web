// import React from 'react';
// import { NavLink } from 'react-router-dom';
// import { Home, Award, Sparkles, Video, User } from 'lucide-react';

// export function BottomNav() {
//   const navs = [
//     { id: 'home', label: 'Home', icon: Home, to: '/home' },
//     { id: 'challenges', label: 'Challenge', icon: Award, to: '/challenges' },
//     { id: 'reels', label: 'Reels', icon: Video, to: '/reels' },
//     { id: 'rewards', label: 'Rewards', icon: Sparkles, to: '/rewards' },
//     { id: 'profile', label: 'Profile', icon: User, to: '/profile' }
//   ];

//   return (
//     <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200/80 p-2 flex justify-around items-center z-40 lg:hidden shadow-lg">
//       {navs.map((n) => {
//         const Icon = n.icon;
//         return (
//           <NavLink
//             key={n.id}
//             to={n.to}
//             className={({ isActive }) => `flex flex-col items-center gap-1 p-2 rounded-xl transition-all cursor-pointer ${
//               isActive ? 'text-[#5B5FEF] font-black scale-105' : 'text-slate-400 font-bold hover:text-slate-600'
//             }`}
//           >
//             <Icon size={20} />
//             <span className="text-[10px]">{n.label}</span>
//           </NavLink>
//         );
//       })}
//     </nav>
//   );
// }

// export default BottomNav;
// import React from 'react';
// import { NavLink } from 'react-router-dom';
// import { Home, Trophy, PlusCircle, User } from 'lucide-react';

// // BottomNav.jsx — only the outer wrapper changes, nav items untouched
// export function BottomNav() {
//   const navs = [
//     { id: 'home', label: 'Home', icon: Home, to: '/home' },
//     { id: 'challenges', label: 'Challenge', icon: Trophy, to: '/challenges' },
//     { id: 'create', label: 'Create', icon: PlusCircle, to: '/create' },
//     { id: 'profile', label: 'Profile', icon: User, to: '/profile' }
//   ];

//   return (
//     <nav className="pointer-events-auto w-[92%] max-w-sm bg-white/95 backdrop-blur-md rounded-full p-2 flex justify-between items-center shadow-[0_12px_32px_rgba(0,0,0,0.14)] border border-slate-100">
//       {navs.map((n) => {
//         const Icon = n.icon;
//         return (
//           <NavLink
//             key={n.id}
//             to={n.to}
//             className={({ isActive }) =>
//               `flex flex-col items-center justify-center transition-all duration-300 ${
//                 isActive
//                   ? 'bg-[#7B46F6] text-white px-6 py-2 rounded-full shadow-md shadow-purple-500/30 scale-105'
//                   : 'text-slate-400 hover:text-[#7B46F6] px-3.5 py-1.5'
//               }`
//             }
//           >
//             <Icon size={18} strokeWidth={2.4} />
//             <span className="text-[10px] font-bold tracking-tight mt-0.5">{n.label}</span>
//           </NavLink>
//         );
//       })}
//     </nav>
//   );
// }

// export default BottomNav;


import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Home, Trophy, Users, User, Plus } from "lucide-react";

export default function BottomNav({ onOpenCreate }) {
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname;

  const navItems = [
    {
      id: "home",
      label: "Home",
      icon: Home,
      path: "/home",
      isActive: currentPath === "/home" || currentPath === "/",
    },
    {
      id: "challenges",
      label: "Challenges",
      icon: Trophy,
      path: "/challenges",
      isActive: currentPath === "/challenges",
    },
    // Center button placeholder is handled separately in layout
    {
      id: "community",
      label: "Community",
      icon: Users,
      path: "/leaderboard", // or /community
      isActive: currentPath === "/leaderboard" || currentPath === "/community",
    },
    {
      id: "profile",
      label: "Profile",
      icon: User,
      path: "/profile-status",
      isActive: currentPath === "/profile-status",
    },
  ];

  return (
    <div className="w-[calc(100%-2rem)] max-w-[440px] pointer-events-auto">
      {/* Floating White Pill Container */}
      <div className="relative bg-white/95 backdrop-blur-md rounded-[32px] px-3 py-2 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 flex items-center justify-between">
        
        {/* Left Item 1: Home */}
        <button
          onClick={() => navigate(navItems[0].path)}
          className="flex-1 flex flex-col items-center justify-center py-1 cursor-pointer transition-all group"
        >
          <Home
            size={24}
            className={`transition-colors ${
              navItems[0].isActive
                ? "text-[#6D28D9] fill-[#6D28D9]"
                : "text-slate-400 group-hover:text-slate-600"
            }`}
          />
          <span
            className={`text-[11px] font-bold mt-1 transition-colors ${
              navItems[0].isActive ? "text-[#6D28D9]" : "text-slate-500"
            }`}
          >
            {navItems[0].label}
          </span>
        </button>

        {/* Left Item 2: Challenges */}
        <button
          onClick={() => navigate(navItems[1].path)}
          className="flex-1 flex flex-col items-center justify-center py-1 cursor-pointer transition-all group"
        >
          <Trophy
            size={24}
            className={`transition-colors stroke-[2] ${
              navItems[1].isActive
                ? "text-[#6D28D9] fill-[#6D28D9]/10"
                : "text-slate-400 group-hover:text-slate-600"
            }`}
          />
          <span
            className={`text-[11px] font-bold mt-1 transition-colors ${
              navItems[1].isActive ? "text-[#6D28D9]" : "text-slate-500"
            }`}
          >
            {navItems[1].label}
          </span>
        </button>

        {/* CENTER FLOATING PLUS (+) BUTTON */}
        <div className="flex-1 flex justify-center items-center">
          <button
            onClick={onOpenCreate}
            className="relative  w-14 h-14 rounded-full bg-gradient-to-tr from-[#FF5757] via-[#FF3366] to-[#E02475] flex items-center justify-center text-white shadow-[0_8px_20px_rgba(255,51,102,0.45)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer border-4 border-white"
          >
            <Plus size={24} strokeWidth={3} className="text-white" />
          </button>
        </div>

        {/* Right Item 3: Community */}
        <button
          onClick={() => navigate(navItems[2].path)}
          className="flex-1 flex flex-col items-center justify-center py-1 cursor-pointer transition-all group"
        >
          <Users
            size={24}
            className={`transition-colors stroke-[2] ${
              navItems[2].isActive
                ? "text-[#6D28D9]"
                : "text-slate-400 group-hover:text-slate-600"
            }`}
          />
          <span
            className={`text-[11px] font-bold mt-1 transition-colors ${
              navItems[2].isActive ? "text-[#6D28D9]" : "text-slate-500"
            }`}
          >
            {navItems[2].label}
          </span>
        </button>

        {/* Right Item 4: Profile */}
        <button
          onClick={() => navigate(navItems[3].path)}
          className="flex-1 flex flex-col items-center justify-center py-1 cursor-pointer transition-all group"
        >
          <div
            className={`p-0.5 rounded-full border-2 transition-colors ${
              navItems[3].isActive ? "border-[#6D28D9]" : "border-slate-400"
            }`}
          >
            <User
              size={24}
              className={`transition-colors stroke-[2] ${
                navItems[3].isActive ? "text-[#6D28D9]" : "text-slate-400"
              }`}
            />
          </div>
          <span
            className={`text-[11px] font-bold mt-1 transition-colors ${
              navItems[3].isActive ? "text-[#6D28D9]" : "text-slate-500"
            }`}
          >
            {navItems[3].label}
          </span>
        </button>

      </div>
    </div>
  );
}