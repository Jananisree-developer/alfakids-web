// import React, { useState } from 'react';
// import {
//   ChevronLeft, Share2, Settings, Flame, Crown, Pencil,
//   Play, Users, Eye, Trophy, Shield, Target, Zap,
//   Gift, TrendingUp, CheckCircle, Upload, Film, ChevronRight, Check
// } from 'lucide-react';

// import { banner4 } from '@/frontend/src/assets/images';

// const ProfileStatus = () => {
//   const [activeTab, setActiveTab] = useState('My Videos');

//   const videoList = [
//     {
//       id: 1,
//       views: '12.5K',
//       image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&auto=format&fit=crop&q=80',
//     },
//     {
//       id: 2,
//       views: '8.4K',
//       image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&auto=format&fit=crop&q=80',
//     },
//     {
//       id: 3,
//       views: '15.7K',
//       image: 'https://images.unsplash.com/photo-1545601445-4d6a0a051a3a?w=400&auto=format&fit=crop&q=80',
//     },
//     {
//       id: 4,
//       views: '9.1K',
//       image: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=400&auto=format&fit=crop&q=80',
//     },
//     {
//       id: 5,
//       views: '11.2K',
//       image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&auto=format&fit=crop&q=80',
//     },
//   ];

//   return (
//     <div className="w-full max-w-md mx-auto min-h-screen bg-gradient-to-b from-[#6C3CFF] via-[#FF4DC4] to-[#FA5D29] text-white relative pb-10 overflow-hidden font-sans">
      
//       {/* Decorative Background Accents */}
//       <div className="absolute top-14 left-10 text-yellow-400 opacity-60 text-lg select-none">✨</div>
//       <div className="absolute top-24 left-6 text-pink-400 opacity-40 text-sm select-none">🎉</div>
//       <div className="absolute top-10 right-20 text-yellow-300 opacity-50 text-xl select-none">⚡</div>
//       <div className="absolute top-36 right-8 text-yellow-400 opacity-60 text-sm select-none">★</div>
//           <div className="absolute top-44 left-12 text-cyan-400 opacity-50 text-xs select-none">⚡</div>
          

//       {/* 1. Header Navigation */}
//       <div className="flex items-center justify-between px-5 pt-4">
//         <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer">
//           <ChevronLeft size={22} className="text-white" />
//         </button>
//         <div className="flex items-center gap-3">
//           <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer">
//             <Share2 size={18} className="text-white" />
//           </button>
//           <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer">
//             <Settings size={18} className="text-white" />
//           </button>
//         </div>
//       </div>

//       {/* 2. Top Profile Hero Row */}
//       <div className="px-4 pt-2">
//         <div className="flex items-start justify-between">
          
//           {/* Left: Level 12 Card */}
//           <div className="bg-[#100628]/60 backdrop-blur-md border border-white/10 rounded-2xl p-2.5 w-[100px] shadow-lg flex flex-col justify-between">
//             <div className="flex items-center gap-1 text-[11px] font-black text-white">
//               <span className="text-orange-500">🔥</span>
//               <span>Level 12</span>
//             </div>
//             <p className="text-[9px] text-amber-300 font-bold mt-0.5 leading-tight">
//               Super Challenger
//             </p>
//             {/* Progress Bar */}
//             <div className="w-full bg-slate-700/60 h-1.5 rounded-full overflow-hidden my-1.5">
//               <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full w-[68%] rounded-full" />
//             </div>
//             <p className="text-[8px] text-slate-300 font-medium text-center">
//               820 / 1200 XP
//             </p>
//           </div>

//           {/* Center: Glowing Avatar */}
//           <div className="relative flex flex-col items-center">
//             <div className="relative p-1 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-pink-500 shadow-[0_0_20px_rgba(251,191,36,0.5)]">
//               <img
//                 src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80"
//                 alt="Alex Rivera"
//                 className="w-20 h-20 rounded-full object-cover border-2 border-white"
//               />
//               {/* Pencil Edit Icon */}
//               <button className="absolute bottom-0 right-0 w-6 h-6 bg-[#7C3AED] hover:bg-[#6D28D9] rounded-full border-2 border-[#1E0B3C] flex items-center justify-center text-white shadow-md cursor-pointer transition-all">
//                 <Pencil size={11} />
//               </button>
//             </div>
//           </div>

//           {/* Right: Top 8% Rank Card */}
//           <div className="bg-[#100628]/60 backdrop-blur-md border border-white/10 rounded-2xl p-2.5 w-[100px] shadow-lg flex flex-col items-center text-center">
//             <div className="flex items-center gap-1 text-[11px] font-black text-amber-300">
//               <span>👑</span>
//               <span>Top 8%</span>
//             </div>
//             <p className="text-[9px] text-slate-300 font-medium mt-0.5 leading-tight">
//               Rank in Community
//             </p>
//             <button className="mt-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[9px] font-extrabold px-2 py-1 rounded-lg w-full transition-all cursor-pointer">
//               View Leaderboard
//             </button>
//           </div>
//         </div>

//         {/* Name, Tagline & Edit Profile */}
//         <div className="text-center mt-2">
//           <h1 className=" flex items-center justify-center gap-1 text-white text-h1">
//             Alex Rivera
//             <span className="w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center text-[#1E0B3C] text-[10px] font-black shadow-xs">
//               ✓
//             </span>
//           </h1>
//           <p className="text-desc">
//             @alex_does · Passionate Creator
//           </p>
//           {/* <button className="mt-2 px-5 py-1 rounded-full border border-rose-500 bg-white/10 hover:bg-white/20 text-white text-xs font-bold backdrop-blur-xs transition-all cursor-pointer">
//             Edit Profile
//           </button> */}
                  
//                   <button
//   style={{
//     background: 'linear-gradient(#1D063A, #1D063A) padding-box, linear-gradient(to right, #8B5CF6, #EC4899, #F43F5E) border-box',
//     border: '1.5px solid transparent',
//   }}
//   className="mt-2.5 px-5 py-1 rounded-full text-white text-btn-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-md shadow-purple-950/50"
// >
//   Edit Profile
// </button>
//         </div>
//       </div>

//       {/* 3. Quick Stats White Card */}
//       <div className="px-4 mt-4">
//         <div className="bg-white rounded-3xl p-3 shadow-xl grid grid-cols-4 divide-x divide-slate-100 text-center">
          
//           <div className="flex flex-col items-center">
//             <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-1">
//               <Play size={14} className="fill-purple-600" />
//             </div>
//             <span className="text-h2 text-neutral-dark">47</span>
//             <span className="text-body-3 text-neutral-dark">Videos</span>
//           </div>

//           <div className="flex flex-col items-center">
//             <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-500 mb-1">
//               <Users size={14} />
//             </div>
//             <span className="text-h2 text-neutral-dark">284</span>
//             <span className="text-body-3 text-neutral-dark">Friends</span>
//           </div>

//           <div className="flex flex-col items-center">
//             <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 mb-1">
//               <Flame size={14} />
//             </div>
//             <span className="text-h2 text-neutral-dark">12</span>
//             <span className="text-body-3 text-neutral-dark">Day Streak</span>
//           </div>

//           <div className="flex flex-col items-center">
//             <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-500 mb-1">
//               <Eye size={14} />
//             </div>
//             <span className="text-h2 text-neutral-dark">98.6K</span>
//             <span className="text-body-3 text-neutral-dark">Total Views</span>
//           </div>

//         </div>
//       </div>

//       {/* 4. Current Challenge Banner */}
//       {/* <div className="px-4 mt-3">
//         <div className="relative bg-gradient-to-r from-[#FF3B30] via-[#FF851B] to-[#FFAC1C] rounded-3xl p-4 shadow-xl overflow-hidden flex items-center justify-between">
          

//           <div className="absolute -right-4 -bottom-6 w-36 h-36 bg-yellow-300/20 rounded-full blur-xl pointer-events-none" />

        
//           <div className="relative z-10 min-w-0 pr-2">
//             <div className="flex items-center gap-1 text-[10px] font-extrabold text-white/90 uppercase tracking-wider">
//               <span>🔥</span> Current Challenge
//             </div>
//             <h2 className="text-lg font-black text-white leading-snug mt-0.5">
//               Sunrise Dance 🌅
//             </h2>
//             <p className="text-[11px] text-white/90 font-medium line-clamp-1 mt-0.5">
//               Show us your best sunrise dance move!
//             </p>

//             <div className="flex items-center gap-3 text-[10px] font-extrabold text-white/90 mt-2.5">
//               <span className="flex items-center gap-1">
//                 <Users size={12} /> 1.2K joined
//               </span>
//               <span className="flex items-center gap-1">
//                 ⏱ 8h left
//               </span>
//             </div>
//           </div>

        
//           <div className="relative shrink-0 flex flex-col items-center justify-center">
//             <img
//               src={banner4}
//               alt="Dancer kid"
//               className="w-20 h-20 object-cover rounded-2xl shadow-md border-2 border-white/60 mb-2 transform rotate-3"
//             />
//             <button className="bg-white hover:bg-slate-50 text-orange-600 text-xs font-black px-5 py-1.5 rounded-full shadow-md active:scale-95 transition-all cursor-pointer">
//               Join
//             </button>
//           </div>

//         </div>
//       </div> */}
          
//           <div className="px-4 mt-3">
//   <div className="relative bg-gradient-to-r from-[#FF3366] via-[#FF6B35] to-[#FFA216] rounded-3xl p-3.5 px-4 shadow-xl overflow-hidden flex items-center justify-between min-h-[92px]">
    
//     {/* Background Sunburst & Glow Effect (Matching Image 1) */}
//     <div className="absolute right-20 -bottom-8 w-36 h-36 bg-yellow-300/30 rounded-full blur-xl pointer-events-none" />
//     <div className="absolute right-28 top-2 text-yellow-200/40 text-sm pointer-events-none select-none">☀️</div>

//     {/* Left Details */}
//     <div className="relative z-10 min-w-0 pr-2 max-w-[55%]">
//       <div className="flex items-center gap-1 text-body-2 text-white">
//         <span>🔥</span> Current Challenge
//       </div>
      
//       <h2 className="t text-white text-h1">
//         Sunrise Dance
//       </h2>
      
//       <p className="text-body-h2">
//         Show us your best sunrise dance move!
//       </p>

//       <div className="flex items-center gap-3 text-caption mt-2">
//         <span className="flex items-center gap-1">
//           <Users size={12} /> 1.2K joined
//         </span>
//         <span className="flex items-center gap-1">
//           ⏱ 8h left
//         </span>
//       </div>
//     </div>

//     {/* Center/Right: Kid Character (Floating without square border) */}
//     <div className="absolute right-20 bottom-0 top-0 flex items-center justify-center pointer-events-none z-10">
//       <img
//         src={banner4}
//         alt="Dancer kid"
//         className="h-24 w-auto object-contain drop-shadow-md select-none"
//       />
//     </div>

//     {/* Far Right: "Join" Button (Centered horizontally on the right) */}
//     <div className="relative z-20 shrink-0">
//       <button
//         type="button"
//         className="bg-white hover:bg-slate-50 active:scale-95 text-[#FF3366] text-btn-lg px-5 py-2 rounded-full shadow-md transition-all cursor-pointer"
//       >
//         Join
//       </button>
//     </div>

//   </div>
// </div>

//       {/* 5. Points & Achievements Card */}
//       <div className="px-4 mt-3">
//         <div className="bg-[#180A3E]/90 backdrop-blur-md rounded-3xl p-4 border border-white/10 shadow-xl">
          
//           <div className="flex items-center justify-between mb-3 cursor-pointer">
//             <div className="flex items-center gap-1.5 text-xs font-black text-white">
//               <span className="text-amber-400">⭐</span>
//               <span className='text-h2'>Points & Achievements</span>
//             </div>
//             <ChevronRight size={16} className="text-slate-400" />
//           </div>

//           <div className="grid grid-cols-5 gap-1 text-center">
            
//             <div className="flex flex-col items-center">
//               <div className="w-9 h-9 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-400 mb-1">
//                 <Trophy size={18} />
//               </div>
//               <span className="text-xs font-black text-white">3,450</span>
//               <span className="text-body-3">Total Points</span>
//             </div>

//             <div className="flex flex-col items-center">
//               <div className="w-9 h-9 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-1">
//                 <Shield size={18} />
//               </div>
//               <span className="text-xs font-black text-white">28</span>
//               <span className="text-body-3">Badges</span>
//             </div>

//             <div className="flex flex-col items-center">
//               <div className="w-9 h-9 rounded-2xl bg-rose-500/20 flex items-center justify-center text-rose-400 mb-1">
//                 <Target size={18} />
//               </div>
//               <span className="text-xs font-black text-white">15</span>
//               <span className="text-body-3">Challenges Won</span>
//             </div>

//             <div className="flex flex-col items-center">
//               <div className="w-9 h-9 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400 mb-1">
//                 <Zap size={18} />
//               </div>
//               <span className="text-xs font-black text-white">12</span>
//               <span className="text-body-3">Perfect Scores</span>
//             </div>

//             <div className="flex flex-col items-center">
//               <div className="w-9 h-9 rounded-2xl bg-pink-500/20 flex items-center justify-center text-pink-400 mb-1">
//                 <Gift size={18} />
//               </div>
//               <span className="text-xs font-black text-white">5</span>
//               <span className="text-body-3">Rewards</span>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* 6. My Performance Card */}
//       <div className="px-4 mt-3">
//         <div className="bg-white rounded-3xl p-4 shadow-xl text-slate-900">
          
//           <div className="flex items-center justify-between mb-3">
//             <div className="flex items-center gap-1.5 text-h2">
//               <TrendingUp size={16} className="text-blue-600" />
//               <span>My Performance</span>
//             </div>
//             <button className="text-body-h2 text-primary-purple hover:text-purple-700 flex items-center gap-0.5">
//               <span>View Details</span>
//               <ChevronRight size={12} />
//             </button>
//           </div>

//           <div className="grid grid-cols-5 gap-1 text-center">
            
//             <div className="flex flex-col items-center">
//               <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-1">
//                 <Check size={16} strokeWidth={3} />
//               </div>
//               <span className="text-xs font-black text-slate-900">56</span>
//               <span className="text-[10px] font-bold text-slate-400 leading-tight">Challenges Accepted</span>
//             </div>

//             <div className="flex flex-col items-center">
//               <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-1">
//                 <Upload size={16} />
//               </div>
//               <span className="text-xs font-black text-slate-900">43</span>
//               <span className="text-[10px] font-bold text-slate-400 leading-tight">Videos Uploaded</span>
//             </div>

//             <div className="flex flex-col items-center">
//               <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 mb-1">
//                 <Flame size={16} />
//               </div>
//               <span className="text-xs font-black text-slate-900">12</span>
//               <span className="text-[10px] font-bold text-slate-400 leading-tight">Streaks Completed</span>
//             </div>

//             <div className="flex flex-col items-center">
//               <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-1">
//                 <Film size={16} />
//               </div>
//               <span className="text-xs font-black text-slate-900">78</span>
//               <span className="text-[10px] font-bold text-slate-400 leading-tight">Reels Posted</span>
//             </div>

//             <div className="flex flex-col items-center">
//               <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 mb-1">
//                 <Eye size={16} />
//               </div>
//               <span className="text-xs font-black text-slate-900">56.2K</span>
//               <span className="text-[10px] font-bold text-slate-400 leading-tight">Max Views on a Reel</span>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* 7. Gallery Tabs */}
//       <div className="px-4 mt-4 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//         {['My Videos', 'Challenges', 'Liked', 'Saved'].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-4 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
//               activeTab === tab
//                 ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-900/40'
//                 : 'bg-white/80 text-slate-700 hover:bg-white'
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* 8. Media / Videos Horizontal Grid */}
//       <div className="px-4 mt-3 grid grid-cols-5 gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//         {videoList.map((item) => (
//           <div
//             key={item.id}
//             className="relative rounded-2xl overflow-hidden aspect-3/4 shadow-md group cursor-pointer"
//           >
//             <img
//               src={item.image}
//               alt="Video Thumbnail"
//               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//             />

//             {/* Top-Right Star Badge */}
//             <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 border border-white flex items-center justify-center text-[8px] text-white shadow-xs">
//               ★
//             </div>

//             {/* Bottom Views Badge */}
//             <div className="absolute bottom-1 left-1 bg-black/50 backdrop-blur-xs px-1.5 py-0.5 rounded-full flex items-center gap-0.5 text-[8px] font-black text-white">
//               <Play size={8} className="fill-white" />
//               <span>{item.views}</span>
//             </div>
//           </div>
//         ))}
//       </div>

//     </div>
//   );
// };

// export default ProfileStatus;


import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, Share2, Settings, Flame, Crown, Pencil, 
  Play, Users, Eye, Trophy, Shield, Target, Zap, 
  Gift, TrendingUp, CheckCircle, Upload, Film, ChevronRight, Check
} from 'lucide-react';

import { banner4 } from '@/frontend/src/assets/images';
import { GetbaseUrl_Url } from '@/frontend/src/api';


const ProfileStatus = () => {
  const [activeTab, setActiveTab] = useState('My Videos');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch User Profile from API
  const getUserProfile = async () => {
    try {
      setLoading(true);
      const userid = localStorage.getItem('AKuserId');
      if (!userid) {
        setLoading(false);
        return;
      }

      const response = await fetch(GetbaseUrl_Url('get-user-profile'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ postdata: { userid } }),
      });

      const result = await response.json();
      if (result.success && result.data) {
        setProfile(result.data);
      }
    } catch (err) {
      console.warn('API connection fallback to defaults:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserProfile();
  }, []);

  // Safe defaults mapped directly to API response
  const displayName =
    profile?.profile?.name ||
    (profile?.name ? `${profile.name} ${profile.lastname || ''}`.trim() : 'Alex Rivera');

  const displayHandle =
    profile?.profile?.username || profile?.username || 'alex_does';

  const displayAvatar =
    profile?.profilepicture ||
    profile?.profile?.profilePicture ||
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80';

  // Gamification & XP
  const level = profile?.gamification?.level ?? 12;
  const xp = profile?.gamification?.xp ?? 820;
  const maxXp = 1200;
  const xpPercentage = Math.min(Math.round((xp / maxXp) * 100), 100) || 68;

  // Stats Card
  const totalVideos = profile?.stats?.videos ?? profile?.postscount ?? 47;
  const totalFriends = profile?.stats?.friends ?? profile?.followerscount ?? 284;
  const totalStreak = profile?.stats?.streak ?? 12;
  const totalViews = profile?.stats?.views ? `${profile.stats.views}` : '98.6K';

  // Points & Achievements
  const totalPoints = profile?.gamification?.points
    ? profile.gamification.points.toLocaleString()
    : '3,450';
  const totalBadges = profile?.achievements?.badges ?? 28;
  const challengesWon = profile?.achievements?.challengesWon ?? 15;
  const totalRewards = profile?.achievements?.rewards ?? 5;

  const videoList = [
    {
      id: 1,
      views: '12.5K',
      image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 2,
      views: '8.4K',
      image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 3,
      views: '15.7K',
      image: 'https://images.unsplash.com/photo-1545601445-4d6a0a051a3a?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 4,
      views: '9.1K',
      image: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 5,
      views: '11.2K',
      image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&auto=format&fit=crop&q=80',
    },
  ];

  return (
    <div className="w-full max-w-md mx-auto min-h-full bg-gradient-to-b from-[#6C3CFF] via-[#FF4DC4] to-[#FA5D29] text-white relative overflow-hidden font-sans">
      
      {/* Decorative Background Accents */}
      <div className="absolute top-14 left-10 text-yellow-400 opacity-60 text-lg select-none">✨</div>
      <div className="absolute top-24 left-6 text-pink-400 opacity-40 text-sm select-none">🎉</div>
      <div className="absolute top-10 right-20 text-yellow-300 opacity-50 text-xl select-none">⚡</div>
      <div className="absolute top-36 right-8 text-yellow-400 opacity-60 text-sm select-none">★</div>
      <div className="absolute top-44 left-12 text-cyan-400 opacity-50 text-xs select-none">⚡</div>

      {/* 1. Header Navigation */}
      <div className="flex items-center justify-between px-5 pt-4">
        <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer">
          <ChevronLeft size={22} className="text-white" />
        </button>
        <div className="flex items-center gap-3">
          <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer">
            <Share2 size={18} className="text-white" />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer">
            <Settings size={18} className="text-white" />
          </button>
        </div>
      </div>

      {/* 2. Top Profile Hero Row */}
      <div className="px-4 pt-2">
        <div className="flex items-start justify-between">
          
          {/* Left: Level Card */}
          <div className="bg-[#100628]/60 backdrop-blur-md border border-white/10 rounded-2xl p-2.5 w-[100px] shadow-lg flex flex-col justify-between">
            <div className="flex items-center gap-1 text-[11px] font-black text-white">
              <span className="text-orange-500">🔥</span>
              <span>Level {level}</span>
            </div>
            <p className="text-[9px] text-amber-300 font-bold mt-0.5 leading-tight">
              Super Challenger
            </p>
            {/* Progress Bar */}
            <div className="w-full bg-slate-700/60 h-1.5 rounded-full overflow-hidden my-1.5">
              <div 
                className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${xpPercentage}%` }}
              />
            </div>
            <p className="text-[8px] text-slate-300 font-medium text-center">
              {xp} / {maxXp} XP
            </p>
          </div>

          {/* Center: Glowing Avatar */}
          <div className="relative flex flex-col items-center">
            <div className="relative p-1 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-pink-500 shadow-[0_0_20px_rgba(251,191,36,0.5)]">
              <img
                src={displayAvatar}
                alt={displayName}
                className="w-20 h-20 rounded-full object-cover border-2 border-white bg-slate-200"
              />
              {/* Pencil Edit Icon */}
              <button className="absolute bottom-0 right-0 w-6 h-6 bg-[#7C3AED] hover:bg-[#6D28D9] rounded-full border-2 border-[#1E0B3C] flex items-center justify-center text-white shadow-md cursor-pointer transition-all">
                <Pencil size={11} />
              </button>
            </div>
          </div>

          {/* Right: Top 8% Rank Card */}
          <div className="bg-[#100628]/60 backdrop-blur-md border border-white/10 rounded-2xl p-2.5 w-[100px] shadow-lg flex flex-col items-center text-center">
            <div className="flex items-center gap-1 text-[11px] font-black text-amber-300">
              <span>👑</span>
              <span>Top 8%</span>
            </div>
            <p className="text-[9px] text-slate-300 font-medium mt-0.5 leading-tight">
              Rank in Community
            </p>
            <button className="mt-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[9px] font-extrabold px-2 py-1 rounded-lg w-full transition-all cursor-pointer">
              View Leaderboard
            </button>
          </div>
        </div>

        {/* Name, Tagline & Edit Profile */}
        <div className="text-center mt-2">
          <h1 className="flex items-center justify-center gap-1 text-white text-h1">
            {displayName}
            <span className="w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center text-[#1E0B3C] text-[10px] font-black shadow-xs">
              ✓
            </span>
          </h1>
          <p className="text-desc">
            @{displayHandle} · Passionate Creator
          </p>
                  
          <button 
            style={{
              background: 'linear-gradient(#1D063A, #1D063A) padding-box, linear-gradient(to right, #8B5CF6, #EC4899, #F43F5E) border-box',
              border: '1.5px solid transparent',
            }}
            className="mt-2.5 px-5 py-1 rounded-full text-white text-btn-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-md shadow-purple-950/50"
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* 3. Quick Stats White Card */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-3xl p-3 shadow-xl grid grid-cols-4 divide-x divide-slate-100 text-center">
          
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-1">
              <Play size={14} className="fill-purple-600" />
            </div>
            <span className="text-h2 text-neutral-dark">{totalVideos}</span>
            <span className="text-body-3 text-neutral-dark">Videos</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-500 mb-1">
              <Users size={14} />
            </div>
            <span className="text-h2 text-neutral-dark">{totalFriends}</span>
            <span className="text-body-3 text-neutral-dark">Friends</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 mb-1">
              <Flame size={14} />
            </div>
            <span className="text-h2 text-neutral-dark">{totalStreak}</span>
            <span className="text-body-3 text-neutral-dark">Day Streak</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-500 mb-1">
              <Eye size={14} />
            </div>
            <span className="text-h2 text-neutral-dark">{totalViews}</span>
            <span className="text-body-3 text-neutral-dark">Total Views</span>
          </div>

        </div>
      </div>

      {/* 4. Current Challenge Banner */}
      <div className="px-4 mt-3">
        <div className="relative bg-gradient-to-r from-[#FF3366] via-[#FF6B35] to-[#FFA216] rounded-3xl p-3.5 px-4 shadow-xl overflow-hidden flex items-center justify-between min-h-[92px]">
          
          {/* Background Sunburst & Glow Effect */}
          <div className="absolute right-20 -bottom-8 w-36 h-36 bg-yellow-300/30 rounded-full blur-xl pointer-events-none" />
          <div className="absolute right-28 top-2 text-yellow-200/40 text-sm pointer-events-none select-none">☀️</div>

          {/* Left Details */}
          <div className="relative z-10 min-w-0 pr-2 max-w-[55%]">
            <div className="flex items-center gap-1 text-body-2 text-white">
              <span>🔥</span> Current Challenge
            </div>
            
            <h2 className="text-white text-h1">
              Sunrise Dance
            </h2>
            
            <p className="text-body-h2">
              Show us your best sunrise dance move!
            </p>

            <div className="flex items-center gap-3 text-caption mt-2">
              <span className="flex items-center gap-1">
                <Users size={12} /> 1.2K joined
              </span>
              <span className="flex items-center gap-1">
                ⏱ 8h left
              </span>
            </div>
          </div>

          {/* Center/Right: Kid Character */}
          <div className="absolute right-20 bottom-0 top-0 flex items-center justify-center pointer-events-none z-10">
            <img
              src={banner4}
              alt="Dancer kid"
              className="h-24 w-auto object-contain drop-shadow-md select-none"
            />
          </div>

          {/* Far Right: "Join" Button */}
          <div className="relative z-20 shrink-0">
            <button 
              type="button"
              className="bg-white hover:bg-slate-50 active:scale-95 text-[#FF3366] text-btn-lg px-5 py-2 rounded-full shadow-md transition-all cursor-pointer"
            >
              Join
            </button>
          </div>

        </div>
      </div>

      {/* 5. Points & Achievements Card */}
      <div className="px-4 mt-3">
        <div className="bg-[#180A3E]/90 backdrop-blur-md rounded-3xl p-4 border border-white/10 shadow-xl">
          
          <div className="flex items-center justify-between mb-3 cursor-pointer">
            <div className="flex items-center gap-1.5 text-xs font-black text-white">
              <span className="text-amber-400">⭐</span>
              <span className='text-h2'>Points & Achievements</span>
            </div>
            <ChevronRight size={16} className="text-slate-400" />
          </div>

          <div className="grid grid-cols-5 gap-1 text-center">
            
            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-400 mb-1">
                <Trophy size={18} />
              </div>
              <span className="text-xs font-black text-white">{totalPoints}</span>
              <span className="text-body-3">Total Points</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-1">
                <Shield size={18} />
              </div>
              <span className="text-xs font-black text-white">{totalBadges}</span>
              <span className="text-body-3">Badges</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-2xl bg-rose-500/20 flex items-center justify-center text-rose-400 mb-1">
                <Target size={18} />
              </div>
              <span className="text-xs font-black text-white">{challengesWon}</span>
              <span className="text-body-3">Challenges Won</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400 mb-1">
                <Zap size={18} />
              </div>
              <span className="text-xs font-black text-white">12</span>
              <span className="text-body-3">Perfect Scores</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-2xl bg-pink-500/20 flex items-center justify-center text-pink-400 mb-1">
                <Gift size={18} />
              </div>
              <span className="text-xs font-black text-white">{totalRewards}</span>
              <span className="text-body-3">Rewards</span>
            </div>

          </div>
        </div>
      </div>

      {/* 6. My Performance Card */}
      <div className="px-4 mt-3">
        <div className="bg-white rounded-3xl p-4 shadow-xl text-slate-900">
          
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5 text-h2">
              <TrendingUp size={16} className="text-blue-600" />
              <span>My Performance</span>
            </div>
            <button className="text-body-h2 text-primary-purple hover:text-purple-700 flex items-center gap-0.5">
              <span>View Details</span>
              <ChevronRight size={12} />
            </button>
          </div>

          <div className="grid grid-cols-5 gap-1 text-center">
            
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-1">
                <Check size={16} strokeWidth={3} />
              </div>
              <span className="text-xs font-black text-slate-900">56</span>
              <span className="text-[10px] font-bold text-slate-400 leading-tight">Challenges Accepted</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-1">
                <Upload size={16} />
              </div>
              <span className="text-xs font-black text-slate-900">{totalVideos}</span>
              <span className="text-[10px] font-bold text-slate-400 leading-tight">Videos Uploaded</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 mb-1">
                <Flame size={16} />
              </div>
              <span className="text-xs font-black text-slate-900">{totalStreak}</span>
              <span className="text-[10px] font-bold text-slate-400 leading-tight">Streaks Completed</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-1">
                <Film size={16} />
              </div>
              <span className="text-xs font-black text-slate-900">78</span>
              <span className="text-[10px] font-bold text-slate-400 leading-tight">Reels Posted</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 mb-1">
                <Eye size={16} />
              </div>
              <span className="text-xs font-black text-slate-900">56.2K</span>
              <span className="text-[10px] font-bold text-slate-400 leading-tight">Max Views on a Reel</span>
            </div>

          </div>
        </div>
      </div>

      {/* 7. Gallery Tabs */}
      <div className="px-4 mt-4 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {['My Videos', 'Challenges', 'Liked', 'Saved'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              activeTab === tab
                ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-900/40'
                : 'bg-white/80 text-slate-700 hover:bg-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 8. Media / Videos Horizontal Grid */}
      <div className="px-4 mt-3 grid grid-cols-5 gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {videoList.map((item) => (
          <div
            key={item.id}
            className="relative rounded-2xl overflow-hidden aspect-3/4 shadow-md group cursor-pointer"
          >
            <img
              src={item.image}
              alt="Video Thumbnail"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />

            {/* Top-Right Star Badge */}
            <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 border border-white flex items-center justify-center text-[8px] text-white shadow-xs">
              ★
            </div>

            {/* Bottom Views Badge */}
            <div className="absolute bottom-1 left-1 bg-black/50 backdrop-blur-xs px-1.5 py-0.5 rounded-full flex items-center gap-0.5 text-[8px] font-black text-white">
              <Play size={8} className="fill-white" />
              <span>{item.views}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default ProfileStatus;