// import { useState } from 'react';
// import { leaderboardUsers } from '../data';
// import { Trophy, Award, Search, Sparkles, TrendingUp } from 'lucide-react';

// export default function Leaderboards() {
//   const [activeTab, setActiveTab] = useState('global');
//   const [search, setSearch] = useState('');

//   // Top 3 positions
//   const podium = [
//     { rank: 2, name: "Leo M.", pts: 10230, avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80", bg: "bg-slate-100", border: "border-slate-300", height: "h-32", prize: "🥈" },
//     { rank: 1, name: "Zara K.", pts: 12450, avatar: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=150&auto=format&fit=crop&q=80", bg: "bg-yellow-50", border: "border-yellow-400", height: "h-40", prize: "👑" },
//     { rank: 3, name: "Mia T.", pts: 8910, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80", bg: "bg-orange-50/50", border: "border-orange-300", height: "h-28", prize: "🥉" }
//   ];

//   return (
//     <div className="p-4 max-w-lg mx-auto pb-24 bg-[#F8FAFC]">

//       {/* Title */}
//       <div className="mb-6">
//         <h1 className=" flex items-center gap-2 text-h1">
//           <Trophy className="text-yellow-500" /> Leaderboard
//         </h1>
//         <p className="text-body-2">Compete with kids around your block and city!</p>
//       </div>

//       {/* Tabs */}
//       <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100 gap-1 mb-6">
//         <button
//           onClick={() => setActiveTab('global')}
//           className={`flex-1 py-3 text-btn-lg rounded-xl transition-all ${
//             activeTab === 'global' ? 'bg-[#5B5FEF] text-white shadow-md' : 'text-[#6B7280] hover:bg-slate-50'
//           }`}
//         >
//           🏆 Global
//         </button>
//         <button
//           onClick={() => setActiveTab('friends')}
//           className={`flex-1 py-3 text-btn-lg rounded-xl transition-all ${
//             activeTab === 'friends' ? 'bg-[#5B5FEF] text-white shadow-md' : 'text-[#6B7280] hover:bg-slate-50'
//           }`}
//         >
//           👥 Friends & School
//         </button>
//       </div>

//       {/* Top 3 Podium (Visual block) */}
//       <div className="flex items-end justify-center gap-4 mb-8 pt-6 relative">
//         {/* Background glow effects */}
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />

//         {podium.map((user) => (
//           <div key={user.rank} className="flex flex-col items-center flex-1 z-10">
//             {/* Avatar & badge */}
//             <div className="relative">
//               <img
//                 src={user.avatar}
//                 alt={user.name}
//                 className={`w-16 h-16 rounded-full object-cover border-4 ${
//                   user.rank === 1 ? 'border-yellow-400 ring-4 ring-yellow-200 shadow-xl' : 'border-slate-200'
//                 }`}
//               />
//               <span className="absolute -top-3 -right-2 text-2xl">{user.prize}</span>
//               <span className={`absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 text-[10px] font-extrabold text-white px-2 py-0.5 rounded-full ${
//                 user.rank === 1 ? 'bg-yellow-500' : user.rank === 2 ? 'bg-slate-400' : 'bg-orange-500'
//               }`}>
//                 #{user.rank}
//               </span>
//             </div>

//             {/* Name & Pts */}
//             <div className="text-center mt-3 mb-1 min-w-0">
//               <h3 className="text-h2">{user.name}</h3>
//               <p className="text-h3 text-primary-purple">⭐ {user.pts.toLocaleString()}</p>
//             </div>

//             {/* Podium pedestal block */}
//             <div className={`w-full ${user.height} ${user.bg} border-t-2 ${user.border} rounded-t-2xl flex flex-col justify-end items-center pb-4 shadow-xs`}>
//               <span className={`text-2xl font-extrabold ${
//                 user.rank === 1 ? 'text-yellow-600' : user.rank === 2 ? 'text-slate-500' : 'text-orange-600'
//               }`}>
//                 {user.rank}
//               </span>
//               <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Place</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Leaderboard Ranking List */}
//       <div className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-3">
//         <h3 className="text-h3 uppercase tracking-wider mb-2 flex items-center gap-1.5">
//           <TrendingUp size={14} className="text-[#5B5FEF]" /> Complete Rankings
//         </h3>

//         {leaderboardUsers.map((user) => (
//           <div
//             key={user.rank}
//             className={`p-3 rounded-2xl flex items-center justify-between gap-3 border ${
//               user.isCurrentUser
//                 ? 'bg-purple-50/70 border-purple-200 ring-2 ring-purple-100'
//                 : 'bg-slate-50/50 border-slate-100'
//             }`}
//           >
//             <div className="flex items-center gap-3 min-w-0">
//               <span className={`text-xs font-extrabold w-6 text-center ${
//                 user.rank <= 3 ? 'text-[#5B5FEF]' : 'text-slate-400'
//               }`}>
//                 #{user.rank}
//               </span>

//               <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />

//               <div className="truncate">
//                 <h4 className="text-h3 flex items-center gap-1">
//                   {user.name}
//                   {user.isCurrentUser && <span className="bg-[#5B5FEF] text-white text-[9px] px-1.5 py-0.2 rounded font-bold uppercase">You</span>}
//                 </h4>
//                 <p className="text-caption">AlfaKidz Member</p>
//               </div>
//             </div>

//             <div className="text-right shrink-0">
//               <span className="text-xs font-bold text-slate-800">⭐ {user.pts.toLocaleString()}</span>
//               <p className="text-[9px] text-[#22C55E] font-semibold mt-0.5">Level {user.rank === 12 ? 12 : user.rank === 1 ? 15 : 14}</p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Daily Motivation banner */}
//       <div className="mt-4 p-4 rounded-3xl bg-amber-50 border border-amber-100 flex items-center gap-3">
//         <div className="p-2.5 bg-amber-500 text-white rounded-2xl">
//           <Sparkles size={18} />
//         </div>
//         <div>
//           <h4 className="text-h3 text-amber-900">Unlock Master Titles</h4>
//           <p className="text-desc text-amber-800 mt-0.5">Join more challenges to climb from **Silver League** to **Super Challenger Elite**!</p>
//         </div>
//       </div>

//     </div>
//   );
// }
import { useState } from "react";
import { leaderboardUsers } from "../data";
import {
  Trophy,
  Award,
  Search,
  Sparkles,
  TrendingUp,
  School,
  Flame,
  Swords,
  Heart,
} from "lucide-react";

export default function Leaderboards() {
  const [activeTab, setActiveTab] = useState("global");
  const [search, setSearch] = useState("");
  const [cheeredIds, setCheeredIds] = useState([]);

  // Mock Friends & School Data
  const friendsAndSchoolData = [
    {
      id: 1,
      rank: 1,
      name: "Kabir Mehta",
      school: "Oakridge International",
      grade: "Grade 6",
      avatar:
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
      pts: 9850,
      streak: 6,
      isCurrentUser: false,
    },
    {
      id: 2,
      rank: 2,
      name: "Zara K.",
      school: "Greenwood High",
      grade: "Grade 5",
      avatar:
        "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=150&auto=format&fit=crop&q=80",
      pts: 9420,
      streak: 12,
      isCurrentUser: true, // You
    },
    {
      id: 3,
      rank: 3,
      name: "Rohan V.",
      school: "Oakridge International",
      grade: "Grade 6",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      pts: 8930,
      streak: 4,
      isCurrentUser: false,
    },
    {
      id: 4,
      rank: 4,
      name: "Ananya Sen",
      school: "Delhi Public School",
      grade: "Grade 5",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      pts: 7420,
      streak: 2,
      isCurrentUser: false,
    },
    {
      id: 5,
      rank: 5,
      name: "Dev Patel",
      school: "Oakridge International",
      grade: "Grade 7",
      avatar:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
      pts: 6910,
      streak: 5,
      isCurrentUser: false,
    },
  ];

  // Top 3 positions for Global Podium
  const podium = [
    {
      rank: 2,
      name: "Leo M.",
      pts: 10230,
      avatar:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
      bg: "bg-slate-100",
      border: "border-slate-300",
      height: "h-32",
      prize: "🥈",
    },
    {
      rank: 1,
      name: "Zara K.",
      pts: 12450,
      avatar:
        "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=150&auto=format&fit=crop&q=80",
      bg: "bg-yellow-50",
      border: "border-yellow-400",
      height: "h-40",
      prize: "👑",
    },
    {
      rank: 3,
      name: "Mia T.",
      pts: 8910,
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      bg: "bg-orange-50/50",
      border: "border-orange-300",
      height: "h-28",
      prize: "🥉",
    },
  ];

  const filteredFriends = friendsAndSchoolData.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.school.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleCheer = (id) => {
    setCheeredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="p-4 max-w-lg mx-auto bg-[#F8FAFC]">
      {/* Title */}
      <div className="mb-5">
        <h1 className="flex items-center gap-2 text-h1">
          <Trophy className="text-yellow-500" /> Leaderboard
        </h1>
        <p className="text-body-2 mt-0.5">
          Compete with kids around your block and school!
        </p>
      </div>

      {/* Tabs */}
      <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100 gap-1 mb-5">
        <button
          onClick={() => setActiveTab("global")}
          className={`flex-1 py-2.5 text-btn-lg rounded-xl transition-all cursor-pointer ${
            activeTab === "global"
              ? "bg-[#5B5FEF] text-white shadow-sm"
              : "text-[#6B7280] hover:bg-slate-50"
          }`}
        >
          🏆 Global
        </button>
        <button
          onClick={() => setActiveTab("friends")}
          className={`flex-1 py-2.5 text-btn-lg rounded-xl transition-all cursor-pointer ${
            activeTab === "friends"
              ? "bg-[#5B5FEF] text-white shadow-sm"
              : "text-[#6B7280] hover:bg-slate-50"
          }`}
        >
          👥 Friends & School
        </button>
      </div>

      {/* ================= GLOBAL TAB CONTENT ================= */}
      {activeTab === "global" && (
        <>
          {/* Top 3 Podium */}
          <div className="flex items-end justify-center gap-4 mb-7 pt-4 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />

            {podium.map((user) => (
              <div
                key={user.rank}
                className="flex flex-col items-center flex-1 z-10"
              >
                <div className="relative">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className={`w-16 h-16 rounded-full object-cover border-4 ${
                      user.rank === 1
                        ? "border-yellow-400 ring-4 ring-yellow-200 shadow-xl"
                        : "border-slate-200"
                    }`}
                  />
                  <span className="absolute -top-3 -right-2 text-2xl">
                    {user.prize}
                  </span>
                  <span
                    className={`absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 text-[10px] font-extrabold text-white px-2 py-0.5 rounded-full ${
                      user.rank === 1
                        ? "bg-yellow-500"
                        : user.rank === 2
                          ? "bg-slate-400"
                          : "bg-orange-500"
                    }`}
                  >
                    #{user.rank}
                  </span>
                </div>

                <div className="text-center mt-3 mb-1 min-w-0">
                  <h3 className="text-h2 truncate">{user.name}</h3>
                  <p className="text-h3 text-[#5B5FEF]">
                    ⭐ {user.pts.toLocaleString()}
                  </p>
                </div>

                <div
                  className={`w-full ${user.height} ${user.bg} border-t-2 ${user.border} rounded-t-2xl flex flex-col justify-end items-center pb-4 shadow-xs`}
                >
                  <span
                    className={`text-2xl font-extrabold ${
                      user.rank === 1
                        ? "text-yellow-600"
                        : user.rank === 2
                          ? "text-slate-500"
                          : "text-orange-600"
                    }`}
                  >
                    {user.rank}
                  </span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                    Place
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Leaderboard Global Ranking List */}
          <div className="bg-white rounded-3xl border border-slate-100 p-4 shadow-xs space-y-2.5">
            <h3 className="text-h3 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <TrendingUp size={14} className="text-[#5B5FEF]" /> Complete
              Rankings
            </h3>

            {leaderboardUsers.map((user) => (
              <div
                key={user.rank}
                className={`p-3 rounded-2xl flex items-center justify-between gap-3 border transition-all ${
                  user.isCurrentUser
                    ? "bg-purple-50/70 border-purple-200 ring-2 ring-purple-100"
                    : "bg-slate-50/50 border-slate-100"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`text-xs font-extrabold w-6 text-center ${
                      user.rank <= 3 ? "text-[#5B5FEF]" : "text-slate-400"
                    }`}
                  >
                    #{user.rank}
                  </span>

                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                  />

                  <div className="truncate">
                    <h4 className="text-h3 flex items-center gap-1 truncate">
                      {user.name}
                      {user.isCurrentUser && (
                        <span className="bg-[#5B5FEF] text-white text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">
                          You
                        </span>
                      )}
                    </h4>
                    <p className="text-caption">AlfaKidz Member</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-slate-800">
                    ⭐ {user.pts.toLocaleString()}
                  </span>
                  <p className="text-[9px] text-[#22C55E] font-semibold mt-0.5">
                    Level {user.rank === 12 ? 12 : user.rank === 1 ? 15 : 14}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Daily Motivation banner */}
          <div className="mt-4 p-4 rounded-3xl bg-amber-50 border border-amber-100 flex items-center gap-3">
            <div className="p-2.5 bg-amber-500 text-white rounded-2xl shrink-0">
              <Sparkles size={18} />
            </div>
            <div>
              <h4 className="text-h3 text-amber-900">Unlock Master Titles</h4>
              <p className="text-desc text-amber-800 mt-0.5">
                Join more challenges to climb from **Silver League** to **Super
                Challenger Elite**!
              </p>
            </div>
          </div>
        </>
      )}

      {/* ================= FRIENDS & SCHOOL TAB CONTENT ================= */}
      {activeTab === "friends" && (
        <div className="space-y-3.5">
          {/* Quick Search */}
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search by friend or school name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-slate-200/80 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]/30"
            />
          </div>

          {/* School Network Highlight Banner */}
          <div className="bg-gradient-to-r from-[#EDE9FE] via-[#F3E8FF] to-[#FAE8FF] p-3 rounded-2xl border border-purple-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0">
                <School size={16} />
              </div>
              <div>
                <p className="text-xs font-bold text-purple-950">
                  Oakridge & Connected Schools
                </p>
                <p className="text-[10px] text-purple-700">
                  18 Friends active today
                </p>
              </div>
            </div>
            <span className="text-[10px] font-extrabold bg-white text-purple-700 px-2.5 py-1 rounded-full shadow-2xs">
              Batch '25
            </span>
          </div>

          {/* Compact Friends Ranking List */}
          <div className="bg-white rounded-3xl border border-slate-100 p-3 shadow-xs space-y-2">
            <div className="flex items-center justify-between px-1 mb-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Friend Ranking
              </span>
              {/* <span className="text-[11px] font-bold text-slate-400">
                Weekly Points
              </span> */}
            </div>

            {filteredFriends.length === 0 ? (
              <p className="text-center text-xs text-slate-400 py-6">
                No friends or classmates found.
              </p>
            ) : (
              filteredFriends.map((friend) => {
                const isCheered = cheeredIds.includes(friend.id);

                return (
                  <div
                    key={friend.id}
                    className={`p-2.5 rounded-2xl flex items-center justify-between gap-2.5 transition-all border ${
                      friend.isCurrentUser
                        ? "bg-[#F5F3FF] border-purple-200 ring-2 ring-purple-100 shadow-2xs"
                        : "bg-white hover:bg-slate-50/70 border-slate-100"
                    }`}
                  >
                    {/* Left: Rank, Avatar, Name & School */}
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* Rank Badge */}
                      <span
                        className={`text-xs font-black w-5 text-center shrink-0 ${
                          friend.rank === 1
                            ? "text-yellow-500"
                            : friend.rank === 2
                              ? "text-slate-400"
                              : friend.rank === 3
                                ? "text-amber-600"
                                : "text-slate-400 font-bold"
                        }`}
                      >
                        {friend.rank === 1
                          ? "🥇"
                          : friend.rank === 2
                            ? "🥈"
                            : friend.rank === 3
                              ? "🥉"
                              : `#${friend.rank}`}
                      </span>

                      {/* Avatar with Streak Badge */}
                      <div className="relative shrink-0">
                        <img
                          src={friend.avatar}
                          alt={friend.name}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200"
                        />
                        <span className="absolute -bottom-1 -right-1 bg-white border border-slate-200 text-[9px] font-extrabold text-orange-500 px-1 rounded-full flex items-center shadow-2xs">
                          <Flame
                            size={10}
                            className="fill-orange-500 text-orange-500 mr-0.5"
                          />
                          {friend.streak}
                        </span>
                      </div>

                      {/* Info */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-bold text-slate-800 truncate">
                            {friend.name}
                          </h4>
                          {friend.isCurrentUser && (
                            <span className="bg-[#5B5FEF] text-white text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase">
                              You
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1 text-[10px] text-slate-500 truncate mt-0.5">
                          <span className="truncate max-w-[120px]">
                            {friend.school}
                          </span>
                          <span>•</span>
                          <span className="text-purple-600 font-semibold shrink-0">
                            {friend.grade}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Points & Quick Action */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="text-right">
                        <span className="text-xs font-extrabold text-slate-800">
                          ⭐ {friend.pts.toLocaleString()}
                        </span>
                      </div>

                      {/* Cheer button or Current User Tag */}
                      {!friend.isCurrentUser ? (
                        <button
                          type="button"
                          onClick={() => toggleCheer(friend.id)}
                          className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                            isCheered
                              ? "bg-rose-50 border border-rose-200 text-rose-500 shadow-2xs"
                              : "bg-slate-100 hover:bg-slate-200 text-slate-500"
                          }`}
                          title={isCheered ? "Cheered!" : "Send Cheer"}
                        >
                          <Heart
                            size={14}
                            className={
                              isCheered ? "fill-rose-500 text-rose-500" : ""
                            }
                          />
                        </button>
                      ) : (
                        <div className="w-8 h-8 rounded-xl bg-purple-100 text-[#5B5FEF] flex items-center justify-center">
                          <Trophy size={14} />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
