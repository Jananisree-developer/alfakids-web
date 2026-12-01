// import React, { useEffect, useState } from "react";
// import { createPortal } from "react-dom";
// import { useNavigate, useParams } from "react-router-dom";
// import {
//   Settings,
//   Edit2,
//   Play,
//   Trophy,
//   ArrowLeft,
//   Search,
//   X,
//   Check,
//   UserPlus,
// } from "lucide-react";
// import { GetbaseUrl_Url } from "../api";

// export default function UserProfileView() {
//   const navigate = useNavigate();
//   const { userId: routeUserId } = useParams();

//   const currentUserId = localStorage.getItem("AKuserId") || "current_user";
//   const isOwnProfile = !routeUserId || routeUserId === currentUserId;

//   const [activeTab, setActiveTab] = useState("videos");
//   const [editingProfile, setEditingProfile] = useState(false);
//   const [profile, setProfile] = useState(null);
//   const [mounted, setMounted] = useState(false);

//   // Profile Data
//   const [profileName, setProfileName] = useState("jeyamani");
//   const [profileHandle, setProfileHandle] = useState("jeyamani");

//   // Stats
//   const [stats, setStats] = useState({
//     videos: 47,
//     followers: 1240,
//     following: 348,
//     streak: 12,
//   });

//   // Modal States
//   const [followModalOpen, setFollowModalOpen] = useState(false);
//   const [followModalTab, setFollowModalTab] = useState("followers");
//   const [searchQuery, setSearchQuery] = useState("");

//   const [followersList, setFollowersList] = useState([
//     {
//       id: "u1",
//       name: "Mia Sunshine",
//       username: "mia_dance",
//       avatar:
//         "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
//       tag: "✨ Dancer",
//       online: true,
//       isFollowingBack: true,
//     },
//     {
//       id: "u2",
//       name: "Lucas Craft",
//       username: "lucas_lego",
//       avatar:
//         "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
//       tag: "🧱 Lego Star",
//       online: false,
//       isFollowingBack: false,
//     },
//     {
//       id: "u3",
//       name: "Emma Watson",
//       username: "emma_magic",
//       avatar:
//         "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
//       tag: "🎨 Artist",
//       online: true,
//       isFollowingBack: true,
//     },
//     {
//       id: "u4",
//       name: "Kai Gamer",
//       username: "kai_vibe",
//       avatar:
//         "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
//       tag: "🎮 Top Player",
//       online: true,
//       isFollowingBack: false,
//     },

//   ]);

//   const [followingList, setFollowingList] = useState([
//     {
//       id: "u5",
//       name: "Super Leo",
//       username: "leo_gamer",
//       avatar:
//         "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
//       tag: "🚀 Creator",
//       online: true,
//       isFollowingBack: true,
//     },
//     {
//       id: "u6",
//       name: "Bella Arts",
//       username: "bella_draws",
//       avatar:
//         "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
//       tag: "🖌️ Animator",
//       online: false,
//       isFollowingBack: true,
//     },
//     {
//       id: "u7",
//       name: "Noah Beats",
//       username: "noah_music",
//       avatar:
//         "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
//       tag: "🎵 DJ Star",
//       online: true,
//       isFollowingBack: true,
//     },
//   ]);

//   const sampleVideos = [
//     {
//       id: 1,
//       image:
//         "https://images.unsplash.com/photo-1545601445-4d6a0a051a3a?w=400&auto=format&fit=crop&q=80",
//       badge: "🏆",
//       views: "1.2k",
//     },
//     {
//       id: 2,
//       image:
//         "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&auto=format&fit=crop&q=80",
//       badge: null,
//       views: "840",
//     },
//     {
//       id: 3,
//       image:
//         "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&auto=format&fit=crop&q=80",
//       badge: null,
//       views: "2.1k",
//     },
//     {
//       id: 4,
//       image:
//         "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&auto=format&fit=crop&q=80",
//       badge: "✨",
//       views: "950",
//     },
//   ];

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   const getUserProfile = async () => {
//     try {
//       const targetUserId = routeUserId || currentUserId;
//       if (!targetUserId) return;

//       const response = await fetch(GetbaseUrl_Url("get-user-profile"), {
//         method: "POST",
//         headers: { "Content-Type": "application/json", Accept: "application/json" },
//         body: JSON.stringify({ postdata: { userid: targetUserId, viewerId: currentUserId } }),
//       });

//       const result = await response.json();
//       if (result.success && result.data) {
//         setProfile(result.data);
//         setProfileName(result.data.name || "jeyamani");
//         setProfileHandle(result.data.username || "jeyamani");
//         setStats({
//           videos: result.data.videosCount ?? 47,
//           followers: result.data.followersCount ?? 1240,
//           following: result.data.followingCount ?? 348,
//           streak: result.data.streakCount ?? 12,
//         });
//       }
//     } catch (err) {
//       console.warn("API fallback to defaults:", err);
//     }
//   };

//   useEffect(() => {
//     getUserProfile();
//   }, [routeUserId]);

//   const handleOpenFollowModal = (tabName) => {
//     setFollowModalTab(tabName);
//     setSearchQuery("");
//     setFollowModalOpen(true);
//   };

//   const handleToggleListFollow = async (targetUser) => {
//     const isCurrentlyFollowing = targetUser.isFollowingBack;

//     const updateList = (list) =>
//       list.map((u) =>
//         u.id === targetUser.id ? { ...u, isFollowingBack: !isCurrentlyFollowing } : u
//       );

//     setFollowersList(updateList);
//     setFollowingList(updateList);

//     if (isOwnProfile) {
//       setStats((prev) => ({
//         ...prev,
//         following: !isCurrentlyFollowing ? prev.following + 1 : Math.max(0, prev.following - 1),
//       }));
//     }

//     try {
//       await fetch(GetbaseUrl_Url("toggle-follow"), {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           postdata: { followerId: currentUserId, followingId: targetUser.id },
//         }),
//       });
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const currentList = followModalTab === "followers" ? followersList : followingList;
//   const filteredUsers = currentList.filter(
//     (u) =>
//       u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       u.username.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   // Teleports the modal directly into your central phone frame: max-w-[480px]
//   const phoneContainer =
//     typeof document !== "undefined"
//       ? document.querySelector(".max-w-\\[480px\\]") || document.body
//       : null;

//   return (
//     <div className="w-full text-slate-800 select-none">
//       {/* =====================================================
//           TOP APP BAR
//       ===================================================== */}
//       <div className="flex items-center justify-between mb-4">
//         {isOwnProfile ? (
//           <>
//             <h1 className="text-xl font-black text-slate-900 tracking-tight">My Profile</h1>
//             <button
//               onClick={() => navigate("/settings")}
//               className="p-2 rounded-full hover:bg-slate-100 text-slate-700 hover:text-purple-600 transition-colors cursor-pointer"
//             >
//               <Settings size={22} />
//             </button>
//           </>
//         ) : (
//           <>
//             <button
//               onClick={() => navigate(-1)}
//               className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
//             >
//               <ArrowLeft size={22} />
//             </button>
//             <h1 className="text-lg font-black text-slate-800 tracking-tight">@{profileHandle}</h1>
//             <div className="w-8" />
//           </>
//         )}
//       </div>

//       {/* =====================================================
//           PROFILE AVATAR + ACTIONS
//       ===================================================== */}
//       <div className="flex flex-col items-center">
//         <div className="relative">
//           <div className="w-24 h-24 rounded-full p-[3px] bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 shadow-md flex items-center justify-center">
//             <img
//               src={
//                 profile?.profilepicture ||
//                 "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
//               }
//               alt="Profile"
//               className="w-full h-full rounded-full object-cover border-2 border-white bg-slate-100"
//             />
//           </div>

//           {isOwnProfile && (
//             <button
//               onClick={() => setEditingProfile(true)}
//               className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#6D28D9] text-white flex items-center justify-center border-2 border-white shadow-sm cursor-pointer active:scale-95 transition-transform"
//             >
//               <Edit2 size={12} />
//             </button>
//           )}
//         </div>

//         <div className="text-center mt-3 w-full px-4">
//           <h2 className="text-xl font-black text-slate-900 leading-tight">
//             {profileName || "jeyamani"}
//           </h2>
//           <p className="text-xs text-slate-500 font-semibold mt-0.5">
//             @{profileHandle} · KidsVibe Creator
//           </p>

//           {isOwnProfile && (
//             <button
//               onClick={() => setEditingProfile(true)}
//               className="mt-3 px-6 py-1.5 rounded-full border border-purple-200 bg-purple-50/60 text-purple-700 hover:bg-purple-100 text-xs font-bold transition-all active:scale-95 shadow-xs cursor-pointer"
//             >
//               Edit Profile
//             </button>
//           )}
//         </div>
//       </div>

//       {/* =====================================================
//           STATS CARD (CLICKABLE FOLLOWERS & FOLLOWING)
//       ===================================================== */}
//       <div className="mt-5 bg-white rounded-3xl p-3.5 shadow-sm border border-slate-100/90">
//         <div className="grid grid-cols-4 divide-x divide-slate-100 text-center">
//           <div className="flex flex-col items-center justify-center px-1">
//             <span className="text-purple-500 text-xs mb-1">▶</span>
//             <div className="text-base font-black text-slate-900">{stats.videos}</div>
//             <div className="text-[11px] font-semibold text-slate-400">Videos</div>
//           </div>

//           {/* Followers Button */}
//           <button
//             onClick={() => handleOpenFollowModal("followers")}
//             className="flex flex-col items-center justify-center px-1 hover:bg-purple-50/60 rounded-2xl py-1 transition-all cursor-pointer active:scale-95"
//           >
//             <span className="text-amber-500 text-xs mb-1">🌟</span>
//             <div className="text-base font-black text-slate-900">{stats.followers}</div>
//             <div className="text-[11px] font-bold text-purple-700">Followers</div>
//           </button>

//           {/* Following Button */}
//           <button
//             onClick={() => handleOpenFollowModal("following")}
//             className="flex flex-col items-center justify-center px-1 hover:bg-purple-50/60 rounded-2xl py-1 transition-all cursor-pointer active:scale-95"
//           >
//             <span className="text-amber-400 text-xs mb-1">🤝</span>
//             <div className="text-base font-black text-slate-900">{stats.following}</div>
//             <div className="text-[11px] font-bold text-purple-700">Following</div>
//           </button>

//           <div className="flex flex-col items-center justify-center px-1">
//             <span className="text-orange-500 text-xs mb-1">🔥</span>
//             <div className="text-base font-black text-slate-900 flex items-center justify-center">
//               {stats.streak}
//             </div>
//             <div className="text-[11px] font-semibold text-slate-400">Streak</div>
//           </div>
//         </div>
//       </div>

//       {/* =====================================================
//           DAILY CHALLENGE BANNER
//       ===================================================== */}
//       <div className="mt-4 bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400 rounded-3xl p-4 text-white shadow-md relative overflow-hidden">
//         <div className="flex items-center justify-between">
//           <div className="flex-1 pr-3">
//             <span className="inline-flex items-center gap-1 bg-white/25 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1.5 backdrop-blur-xs">
//               ⚡ Daily Challenge
//             </span>
//             <h3 className="text-base font-black leading-snug">Sunrise Dance 🌅</h3>
//             <p className="text-xs text-white/90 mt-0.5 line-clamp-1">
//               Show us your best sunrise dance move!
//             </p>
//             <div className="flex items-center gap-3 text-[11px] font-semibold text-white/95 mt-2">
//               <span>👥 1,240 kids joined</span>
//               <span>⏱️ 8h left</span>
//             </div>
//           </div>

//           <button
//             onClick={() => navigate("/challenges")}
//             className="bg-white text-orange-600 text-xs font-black px-4 py-2 rounded-full shadow-sm hover:bg-orange-50 active:scale-95 transition-all shrink-0 cursor-pointer"
//           >
//             Join!
//           </button>
//         </div>
//       </div>

//       {/* =====================================================
//           TABS & VIDEOS GRID
//       ===================================================== */}
//       <div className="mt-5 flex items-center gap-2">
//         {["videos", "challenges", "saved"].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-4 py-1.5 rounded-full text-xs font-extrabold capitalize transition-all cursor-pointer ${
//               activeTab === tab
//                 ? "bg-[#6D28D9] text-white shadow-sm"
//                 : "bg-transparent text-slate-400 hover:text-slate-600"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {activeTab === "videos" && (
//         <div className="mt-3 grid grid-cols-2 gap-3">
//           {sampleVideos.map((video) => (
//             <div
//               key={video.id}
//               className="relative h-44 rounded-3xl overflow-hidden shadow-xs bg-slate-200 cursor-pointer group"
//             >
//               <img
//                 src={video.image}
//                 alt="Video thumbnail"
//                 className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
//               />
//               {video.badge && (
//                 <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-rose-500 text-white text-xs flex items-center justify-center shadow-sm">
//                   {video.badge}
//                 </span>
//               )}
//               <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-full flex items-center gap-1">
//                 <Play size={10} fill="white" /> {video.views}
//               </span>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* =========================================================================
//           🔥 TELEPORTED BOTTOM SHEET (EXACT SAME AS CREATIONMODAL & SUBMISSIONMODAL)
//       ========================================================================= */}
//       {followModalOpen && mounted && phoneContainer &&
//         createPortal(
//           <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200">
//             {/* Backdrop click dismiss */}
//             <div
//               className="absolute inset-0"
//               onClick={() => setFollowModalOpen(false)}
//             />

//             {/* Bottom Sheet Drawer inside the phone column */}
//             <div className="relative w-full max-h-[85vh] bg-[#FFFDF7] rounded-t-[36px] px-6 pt-3 pb-8 shadow-2xl z-10 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
//               {/* Drag Handle */}
//               <div
//                 className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-3 cursor-pointer shrink-0"
//                 onClick={() => setFollowModalOpen(false)}
//               />

//               {/* Header */}
//               <div className="flex items-center justify-between pb-3 border-b border-slate-100/80 mb-3 shrink-0">
//                 <div className="flex items-center gap-2">
//                   <h3 className="text-xl font-black text-slate-900 tracking-tight">
//                     {followModalTab === "followers" ? "Followers" : "Following"}
//                   </h3>
//                   <span className="text-[11px] font-black bg-purple-100 text-purple-700 px-2.5 py-0.5 rounded-full">
//                     {followModalTab === "followers" ? stats.followers : stats.following}
//                   </span>
//                 </div>

//                 <button
//                   onClick={() => setFollowModalOpen(false)}
//                   className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-400 flex items-center justify-center transition-colors cursor-pointer shrink-0"
//                 >
//                   <X size={16} />
//                 </button>
//               </div>

//               {/* Segmented Pill Tabs */}
//               <div className="flex bg-[#ECE7FE] p-1 rounded-2xl text-xs font-black mb-3 shrink-0 gap-1">
//                 <button
//                   onClick={() => setFollowModalTab("followers")}
//                   className={`flex-1 py-2 rounded-xl transition-all cursor-pointer text-center ${
//                     followModalTab === "followers"
//                       ? "bg-white text-purple-700 shadow-xs font-black"
//                       : "text-purple-500 hover:text-purple-800"
//                   }`}
//                 >
//                   🌟 Followers ({stats.followers})
//                 </button>
//                 <button
//                   onClick={() => setFollowModalTab("following")}
//                   className={`flex-1 py-2 rounded-xl transition-all cursor-pointer text-center ${
//                     followModalTab === "following"
//                       ? "bg-white text-purple-700 shadow-xs font-black"
//                       : "text-purple-500 hover:text-purple-800"
//                   }`}
//                 >
//                   🤝 Following ({stats.following})
//                 </button>
//               </div>

//               {/* Search Bar */}
//               <div className="bg-[#F6F4FE] border-none rounded-2xl px-3.5 py-2.5 flex items-center gap-2 mb-3 shrink-0">
//                 <Search size={15} className="text-slate-400 shrink-0" />
//                 <input
//                   type="text"
//                   placeholder="Search by name or @username..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="bg-transparent w-full text-xs text-slate-800 placeholder-slate-400 font-semibold focus:outline-none"
//                 />
//                 {searchQuery && (
//                   <button onClick={() => setSearchQuery("")}>
//                     <X size={14} className="text-slate-400 hover:text-slate-600" />
//                   </button>
//                 )}
//               </div>

//               {/* User List with no scrollbar */}
//               <div className="space-y-2.5 overflow-y-auto pr-1 flex-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//                 {filteredUsers.length > 0 ? (
//                   filteredUsers.map((person) => (
//                     <div
//                       key={person.id}
//                       className="p-2.5 bg-white hover:bg-purple-50/40 border border-slate-100 rounded-2xl flex items-center justify-between transition-all"
//                     >
//                       <div
//                         onClick={() => {
//                           setFollowModalOpen(false);
//                           navigate(`/profile/${person.id}`);
//                         }}
//                         className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
//                       >
//                         <div className="relative shrink-0">
//                           <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600">
//                             <img
//                               src={person.avatar}
//                               alt={person.name}
//                               className="w-full h-full rounded-full object-cover border-2 border-white"
//                             />
//                           </div>
//                           {person.online && (
//                             <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
//                           )}
//                         </div>

//                         <div className="min-w-0 pr-2">
//                           <div className="flex items-center gap-1.5">
//                             <h4 className="text-xs font-black text-slate-900 truncate">
//                               {person.name}
//                             </h4>
//                             {person.tag && (
//                               <span className="text-[9px] font-bold bg-purple-100 text-purple-700 px-1.5 py-0.2 rounded-md shrink-0">
//                                 {person.tag}
//                               </span>
//                             )}
//                           </div>
//                           <p className="text-[11px] font-medium text-slate-400 truncate mt-0.5">
//                             @{person.username}
//                           </p>
//                         </div>
//                       </div>

//                       <button
//                         onClick={() => handleToggleListFollow(person)}
//                         className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all active:scale-95 cursor-pointer shrink-0 flex items-center gap-1 ${
//                           person.isFollowingBack
//                             ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
//                             : "bg-[#6D28D9] text-white hover:bg-purple-800 shadow-xs"
//                         }`}
//                       >
//                         {person.isFollowingBack ? (
//                           <>
//                             <Check size={13} className="stroke-[3]" /> Following
//                           </>
//                         ) : (
//                           <>
//                             <UserPlus size={13} /> Follow
//                           </>
//                         )}
//                       </button>
//                     </div>
//                   ))
//                 ) : (
//                   <div className="py-8 text-center text-xs font-bold text-slate-400">
//                     No users found for "{searchQuery}"
//                   </div>
//                 )}
//               </div>

//               {/* Bottom Tip Box */}
//               <div className="mt-3 bg-[#F4F3FF] border border-purple-100 rounded-2xl p-3 text-xs text-indigo-950 font-medium flex items-center gap-2 shrink-0">
//                 <span className="text-base shrink-0">🚀</span>
//                 <span>
//                   Follow friends to see their challenges and unlock special reward points!
//                 </span>
//               </div>
//             </div>
//           </div>,
//           phoneContainer
//         )}
//     </div>
//   );
// }

import React, { useEffect, useState, useMemo } from "react";
import { createPortal } from "react-dom";
import { useNavigate, useParams } from "react-router-dom";
import {
  Settings,
  Edit2,
  Play,
  ArrowLeft,
  Search,
  X,
  Check,
  UserPlus,
  Loader2,
  UserMinus,
  Sparkles,
  Users,
} from "lucide-react";
import { GetbaseUrl_Url } from "../api";

export default function UserProfileView() {
  const navigate = useNavigate();
  const { userId: routeUserId } = useParams();

  const currentUserId = localStorage.getItem("AKuserId") || "";
  const token = localStorage.getItem("token") || "";

  const isOwnProfile = !routeUserId || routeUserId === currentUserId;
  const targetUserId = routeUserId || currentUserId;

  const [activeTab, setActiveTab] = useState("videos");
  const [editingProfile, setEditingProfile] = useState(false);
  const [profile, setProfile] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [savedList, setSavedList] = useState([]);

  // Profile Information
  const [profileName, setProfileName] = useState("jeyamani");
  const [profileHandle, setProfileHandle] = useState("jeyamani");

  // Dynamic Live Counts from MongoDB
  const [stats, setStats] = useState({
    videos: 0,
    followers: 0,
    following: 0,
    streak: 0,
  });

  // Modal & Search States
  const [followModalOpen, setFollowModalOpen] = useState(false);
  const [followModalTab, setFollowModalTab] = useState("followers"); // 'followers' | 'following' | 'discover'
  const [searchQuery, setSearchQuery] = useState("");
  const [loadingList, setLoadingList] = useState(false);
  const [processingUser, setProcessingUser] = useState(null);

  const [followersList, setFollowersList] = useState([]);
  const [followingList, setFollowingList] = useState([]);
  const [discoverList, setDiscoverList] = useState([]);
  const [videosList, setVideosList] = useState([]);

  // Video Grid
  const sampleVideos = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1545601445-4d6a0a051a3a?w=400&auto=format&fit=crop&q=80",
      badge: "🏆",
      views: "1.2k",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&auto=format&fit=crop&q=80",
      badge: null,
      views: "840",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&auto=format&fit=crop&q=80",
      badge: null,
      views: "2.1k",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&auto=format&fit=crop&q=80",
      badge: "✨",
      views: "950",
    },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  });

  /* -------------------------------------------------------
     1. GET PROFILE INFO
  ------------------------------------------------------- */
  const getUserProfile = async () => {
    try {
      if (!targetUserId) return;

      const response = await fetch(GetbaseUrl_Url("get-user-profile"), {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({ postdata: { userid: targetUserId } }),
      });

      const result = await response.json();
      if (result.success && result.data) {
        setProfile(result.data);
        setProfileName(result.data.name || result.data.username || "jeyamani");
        setProfileHandle(result.data.username || "jeyamani");
      }
    } catch (err) {
      console.warn("API profile fallback:", err);
    }
  };

  /* -------------------------------------------------------
     2. GET FOLLOWERS FROM MONGODB (/getfollowers)
  ------------------------------------------------------- */
  const fetchFollowers = async () => {
    try {
      if (!targetUserId) return;
      setLoadingList(true);

      const response = await fetch(GetbaseUrl_Url("getfollowers"), {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          postdata: {
            userid: targetUserId,
            username: profileHandle || undefined,
            getfollowers: 1,
          },
        }),
      });

      const result = await response.json();
      if (result.success && Array.isArray(result.data)) {
        setFollowersList(result.data);
        setStats((prev) => ({
          ...prev,
          followers: result.count ?? result.data.length,
        }));
      } else {
        setFollowersList([]);
      }
    } catch (error) {
      console.error("Error fetching followers:", error);
      setFollowersList([]);
    } finally {
      setLoadingList(false);
    }
  };

  /* -------------------------------------------------------
     3. GET FOLLOWINGS FROM MONGODB (/getfollowings)
  ------------------------------------------------------- */
  const fetchFollowings = async () => {
    try {
      if (!targetUserId) return;
      setLoadingList(true);

      const response = await fetch(GetbaseUrl_Url("getfollowings"), {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          postdata: {
            userid: targetUserId,
            username: profileHandle || undefined,
            getfollowings: 1,
          },
        }),
      });

      const result = await response.json();
      if (result.success && Array.isArray(result.data)) {
        setFollowingList(result.data);
        setStats((prev) => ({
          ...prev,
          following: result.count ?? result.data.length,
        }));
      } else {
        setFollowingList([]);
      }
    } catch (error) {
      console.error("Error fetching followings:", error);
      setFollowingList([]);
    } finally {
      setLoadingList(false);
    }
  };

  /* -------------------------------------------------------
     4. GET REAL USERS FROM `clients` COLLECTION
  ------------------------------------------------------- */
  const fetchDiscoverUsers = async () => {
    try {
      if (!currentUserId) return;
      setLoadingList(true);

      const response = await fetch(GetbaseUrl_Url("get-discover-users"), {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          postdata: {
            userid: currentUserId,
          },
        }),
      });

      const result = await response.json();
      if (result.success && Array.isArray(result.data)) {
        setDiscoverList(result.data);
      } else {
        setDiscoverList([]);
      }
    } catch (error) {
      console.error("Error fetching discover users:", error);
      setDiscoverList([]);
    } finally {
      setLoadingList(false);
    }
  };

  const fetchSavedPosts = async () => {
    try {
      if (!targetUserId) return;
      const response = await fetch(GetbaseUrl_Url("get-saved"), {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({ postdata: { userid: targetUserId } }),
      });
      const result = await response.json();
      if (result.success && Array.isArray(result.data)) {
        setSavedList(result.data);
      }
    } catch (error) {
      console.error("Error fetching saved items:", error);
    }
  };


  const fetchUserVideos = async () => {
  try {
    if (!targetUserId) return;
    const response = await fetch(GetbaseUrl_Url("get-user-videos"), {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ postdata: { userid: targetUserId } }),
    });
    const result = await response.json();
    if (result.success && Array.isArray(result.data)) {
      setVideosList(result.data);
      // Update the videos counter dynamically
      setStats((prev) => ({ ...prev, videos: result.data.length }));
    }
  } catch (error) {
    console.error("Error fetching user videos:", error);
  }
};

  useEffect(() => {
    getUserProfile();
    fetchFollowers();
    fetchFollowings();
    fetchDiscoverUsers();
    fetchSavedPosts();
    fetchUserVideos();
  }, [targetUserId]);

  /* -------------------------------------------------------
     5. TOGGLE FOLLOW (/update-follower)
  ------------------------------------------------------- */
  const handleToggleFollow = async (targetPerson) => {
    const targetUsername = targetPerson.username;
    if (!targetUsername || !currentUserId) return;

    setProcessingUser(targetUsername);

    const isCurrentlyFollowing = followingList.some(
      (f) => f.username === targetUsername,
    );

    // Optimistic UI updates
    if (isCurrentlyFollowing) {
      setFollowingList((prev) =>
        prev.filter((u) => u.username !== targetUsername),
      );
      if (isOwnProfile) {
        setStats((prev) => ({
          ...prev,
          following: Math.max(0, prev.following - 1),
        }));
      }
    } else {
      const newFollowItem = {
        username: targetUsername,
        name: targetPerson.name || targetUsername,
        profilepicture: targetPerson.profilepicture,
      };
      setFollowingList((prev) => [...prev, newFollowItem]);
      if (isOwnProfile) {
        setStats((prev) => ({ ...prev, following: prev.following + 1 }));
      }
    }

    try {
      const response = await fetch(GetbaseUrl_Url("update-follower"), {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          postdata: {
            follower: currentUserId,
            following: targetUsername,
          },
        }),
      });

      const result = await response.json();
      if (!result.success) {
        fetchFollowings();
      }
    } catch (err) {
      console.error("Failed to update follow status:", err);
      fetchFollowings();
    } finally {
      setProcessingUser(null);
    }
  };

  /* -------------------------------------------------------
     6. REMOVE FOLLOWER (/remove-follower)
  ------------------------------------------------------- */
  const handleRemoveFollower = async (targetUsername) => {
    if (!isOwnProfile) return;

    setFollowersList((prev) =>
      prev.filter((u) => u.username !== targetUsername),
    );
    setStats((prev) => ({
      ...prev,
      followers: Math.max(0, prev.followers - 1),
    }));

    try {
      await fetch(GetbaseUrl_Url("remove-follower"), {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          postdata: {
            currentuser: currentUserId,
            myfollower: targetUsername,
          },
        }),
      });
    } catch (err) {
      console.error("Failed to remove follower:", err);
      fetchFollowers();
    }
  };

  const handleOpenFollowModal = (tabName) => {
    setFollowModalTab(tabName);
    setSearchQuery("");
    setFollowModalOpen(true);
    if (tabName === "followers") fetchFollowers();
    else if (tabName === "following") fetchFollowings();
    else fetchDiscoverUsers();
  };

  const followingUsernamesSet = useMemo(() => {
    return new Set(followingList.map((u) => u.username));
  }, [followingList]);

  // Current active list depending on selected tab
  let activeRawList = [];
  if (followModalTab === "followers") activeRawList = followersList;
  else if (followModalTab === "following") activeRawList = followingList;
  else activeRawList = discoverList;

  const filteredUsers = activeRawList.filter((person) => {
    const name = (person.username || person.name || "").toLowerCase();
    return name.includes(searchQuery.toLowerCase());
  });

  const phoneContainer =
    typeof document !== "undefined"
      ? document.querySelector(".max-w-\\[480px\\]") || document.body
      : null;

  return (
    <div className="w-full text-slate-800 select-none">
      {/* =====================================================
          TOP APP BAR
      ===================================================== */}
      <div className="flex items-center justify-between mb-4">
        {isOwnProfile ? (
          <>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">
              My Profile
            </h1>
            <button
              onClick={() => navigate("/settings")}
              className="p-2 rounded-full hover:bg-slate-100 text-slate-700 hover:text-purple-600 transition-colors cursor-pointer"
            >
              <Settings size={22} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
            >
              <ArrowLeft size={22} />
            </button>
            <h1 className="text-lg font-black text-slate-800 tracking-tight">
              @{profileHandle}
            </h1>
            <div className="w-8" />
          </>
        )}
      </div>

      {/* =====================================================
          PROFILE AVATAR + ACTIONS
      ===================================================== */}
      <div className="flex flex-col items-center">
        <div className="relative">
          <div className="w-24 h-24 rounded-full p-[3px] bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 shadow-md flex items-center justify-center">
            <img
              src={
                profile?.profilepicture ||
                `https://api.dicebear.com/7.x/bottts/svg?seed=${profileHandle || "default"}`
              }
              alt="Profile"
              className="w-full h-full rounded-full object-cover border-2 border-white bg-slate-100"
            />
          </div>

          {isOwnProfile && (
            <button
              onClick={() => setEditingProfile(true)}
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#6D28D9] text-white flex items-center justify-center border-2 border-white shadow-sm cursor-pointer active:scale-95 transition-transform"
            >
              <Edit2 size={12} />
            </button>
          )}
        </div>

        <div className="text-center mt-3 w-full px-4">
          <h2 className="text-xl font-black text-slate-900 leading-tight">
            {profileName || profileHandle || "jeyamani"}
          </h2>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">
            @{profileHandle} · AlfaKidz Creator
          </p>

          {isOwnProfile ? (
            <button
              onClick={() => setEditingProfile(true)}
              className="mt-3 px-6 py-1.5 rounded-full border border-purple-200 bg-purple-50/60 text-purple-700 hover:bg-purple-100 text-xs font-bold transition-all active:scale-95 shadow-xs cursor-pointer"
            >
              Edit Profile
            </button>
          ) : (
            <button
              onClick={() => handleToggleFollow({ username: profileHandle })}
              className={`mt-3 px-6 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 shadow-xs cursor-pointer ${
                followingUsernamesSet.has(profileHandle)
                  ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  : "bg-[#6D28D9] text-white hover:bg-purple-800"
              }`}
            >
              {followingUsernamesSet.has(profileHandle)
                ? "Following"
                : "Follow"}
            </button>
          )}
        </div>
      </div>

      {/* =====================================================
          STATS CARD (FOLLOWERS & FOLLOWING COUNTERS)
      ===================================================== */}
      <div className="mt-5 bg-white rounded-3xl p-3.5 shadow-sm border border-slate-100/90">
        <div className="grid grid-cols-4 divide-x divide-slate-100 text-center">
          <div className="flex flex-col items-center justify-center px-1">
            <span className="text-purple-500 text-xs mb-1">▶</span>
            <div className="text-base font-black text-slate-900">
              {stats.videos}
            </div>
            <div className="text-[11px] font-semibold text-slate-400">
              Videos
            </div>
          </div>

          {/* Followers Button */}
          <button
            onClick={() => handleOpenFollowModal("followers")}
            className="flex flex-col items-center justify-center px-1 hover:bg-purple-50/60 rounded-2xl py-1 transition-all cursor-pointer active:scale-95"
          >
            <span className="text-amber-500 text-xs mb-1">🌟</span>
            <div className="text-base font-black text-slate-900">
              {stats.followers}
            </div>
            <div className="text-[11px] font-bold text-purple-700">
              Followers
            </div>
          </button>

          {/* Following Button */}
          <button
            onClick={() => handleOpenFollowModal("following")}
            className="flex flex-col items-center justify-center px-1 hover:bg-purple-50/60 rounded-2xl py-1 transition-all cursor-pointer active:scale-95"
          >
            <span className="text-amber-400 text-xs mb-1">🤝</span>
            <div className="text-base font-black text-slate-900">
              {stats.following}
            </div>
            <div className="text-[11px] font-bold text-purple-700">
              Following
            </div>
          </button>

          <div className="flex flex-col items-center justify-center px-1">
            <span className="text-orange-500 text-xs mb-1">🔥</span>
            <div className="text-base font-black text-slate-900 flex items-center justify-center">
              {stats.streak}
            </div>
            <div className="text-[11px] font-semibold text-slate-400">
              Streak
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          DAILY CHALLENGE BANNER
      ===================================================== */}
      <div className="mt-4 bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400 rounded-3xl p-4 text-white shadow-md relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex-1 pr-3">
            <span className="inline-flex items-center gap-1 bg-white/25 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1.5 backdrop-blur-xs">
              ⚡ Daily Challenge
            </span>
            <h3 className="text-base font-black leading-snug">
              Sunrise Dance 🌅
            </h3>
            <p className="text-xs text-white/90 mt-0.5 line-clamp-1">
              Show us your best sunrise dance move!
            </p>
            <div className="flex items-center gap-3 text-[11px] font-semibold text-white/95 mt-2">
              <span>👥 1,240 kids joined</span>
              <span>⏱️ 8h left</span>
            </div>
          </div>

          <button
            onClick={() => navigate("/challenges")}
            className="bg-white text-orange-600 text-xs font-black px-4 py-2 rounded-full shadow-sm hover:bg-orange-50 active:scale-95 transition-all shrink-0 cursor-pointer"
          >
            Join!
          </button>
        </div>
      </div>

      {/* =====================================================
          TABS & VIDEO GRID
      ===================================================== */}
      <div className="mt-5 flex items-center gap-2">
        {["videos", "challenges", "saved"].map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              if (tab === "saved") fetchSavedPosts();
               if (tab === "videos") fetchUserVideos();
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-extrabold capitalize transition-all cursor-pointer ${
              activeTab === tab
                ? "bg-[#6D28D9] text-white shadow-sm"
                : "bg-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            {tab} {tab === "saved" && `(${savedList.length})`}
          </button>
        ))}
      </div>
{/* 
      {activeTab === "videos" && (
        <div className="mt-3 grid grid-cols-2 gap-3">
          {sampleVideos.map((video) => (
            <div
              key={video.id}
              className="relative h-44 rounded-3xl overflow-hidden shadow-xs bg-slate-200 cursor-pointer group"
            >
              <img
                src={video.image}
                alt="Video thumbnail"
                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
              />
              {video.badge && (
                <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-rose-500 text-white text-xs flex items-center justify-center shadow-sm">
                  {video.badge}
                </span>
              )}
              <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                <Play size={10} fill="white" /> {video.views}
              </span>
            </div>
          ))}
        </div>
      )} */}

      {/* =====================================================
    SAVED TAB (USES YOUR EXACT BACKEND RESPONSE)
===================================================== */}
      {activeTab === "saved" && (
        <div className="mt-3">
          {savedList.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {savedList.map((item) => (
                <div
                  key={item._id}
                  onClick={() =>
                    item.videoUrl && window.open(item.videoUrl, "_blank")
                  }
                  className="relative h-44 rounded-3xl overflow-hidden shadow-xs bg-slate-900 cursor-pointer group"
                >
                  {/* Background Thumbnail Image */}
                  <img
                    src=""
                    alt={item.category}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />

                  {/* Category Badge (Top Left) */}
                  <span className="absolute top-2.5 left-2.5 bg-black/40 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {item.category}
                  </span>

                  {/* Views Pill (Bottom Left - Matching your image) */}
                  <div className="absolute bottom-2.5 left-2.5 bg-black/60 backdrop-blur-xs text-white text-[11px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Play size={10} fill="currentColor" />
                    <span>{item.viewsCount || 0}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-xs font-bold text-slate-400 bg-white rounded-3xl border border-slate-100">
              No saved posts found.
            </div>
          )}
        </div>
      )}

      {activeTab === "videos" && (
  <div className="mt-3">
    {videosList.length > 0 ? (
      <div className="grid grid-cols-2 gap-3">
        {videosList.map((video) => (
          <div
            key={video._id}
            onClick={() => video.videoUrl && window.open(video.videoUrl, "_blank")}
            className="relative h-44 rounded-3xl overflow-hidden shadow-xs bg-slate-900 cursor-pointer group"
          >
            {/* Video or poster/thumbnail */}
            <video
              src={video.videoUrl}
              className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
              muted
              playsInline
              preload="metadata"
            />

            {/* Category / Prize Badge (Top Right) */}
            {video.prizeType && (
              <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-rose-500 text-white text-xs flex items-center justify-center shadow-sm">
                🏆
              </span>
            )}

            {/* Category Tag (Top Left) */}
            {video.category && (
              <span className="absolute top-2.5 left-2.5 bg-black/40 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {video.category}
              </span>
            )}

            {/* Views Pill (Bottom Left) */}
            <div className="absolute bottom-2.5 left-2.5 bg-black/60 backdrop-blur-xs text-white text-[11px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <Play size={10} fill="currentColor" />
              <span>{video.viewsCount || 0}</span>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="py-12 text-center text-xs font-bold text-slate-400 bg-white rounded-3xl border border-slate-100">
        No videos uploaded yet.
      </div>
    )}
  </div>
)}

      {/* =========================================================================
          🔥 TELEPORTED BOTTOM SHEET (100% REAL DATABASE DATA - ZERO MOCK DATA)
      ========================================================================= */}
      {followModalOpen &&
        mounted &&
        phoneContainer &&
        createPortal(
          <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200">
            <div
              className="absolute inset-0"
              onClick={() => setFollowModalOpen(false)}
            />

            <div className="relative w-full max-h-[85vh] bg-[#FFFDF7] rounded-t-[38px] px-5 pt-3 pb-6 shadow-[0_-12px_45px_rgba(0,0,0,0.25)] z-10 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
              {/* Drag Handle */}
              <div
                className="w-12 h-1.5 bg-slate-300/90 hover:bg-slate-400 rounded-full mx-auto mb-2.5 cursor-pointer transition-colors shrink-0"
                onClick={() => setFollowModalOpen(false)}
              />

              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100/80 mb-3 shrink-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-black text-slate-900 tracking-tight capitalize">
                    {followModalTab === "discover"
                      ? "Discover Friends"
                      : followModalTab}
                  </h3>
                  <span className="text-[11px] font-black bg-purple-100 text-purple-700 px-2.5 py-0.5 rounded-full">
                    {followModalTab === "followers"
                      ? stats.followers
                      : followModalTab === "following"
                        ? stats.following
                        : discoverList.length}
                  </span>
                </div>

                <button
                  onClick={() => setFollowModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              {/* 3-Tab Selector */}
              <div className="flex bg-[#ECE7FE] p-1 rounded-2xl text-xs font-black mb-3 shrink-0 gap-1">
                <button
                  onClick={() => handleOpenFollowModal("followers")}
                  className={`flex-1 py-2 rounded-xl transition-all cursor-pointer text-center ${
                    followModalTab === "followers"
                      ? "bg-white text-purple-700 shadow-xs font-black"
                      : "text-purple-500 hover:text-purple-800"
                  }`}
                >
                  Followers ({stats.followers})
                </button>
                <button
                  onClick={() => handleOpenFollowModal("following")}
                  className={`flex-1 py-2 rounded-xl transition-all cursor-pointer text-center ${
                    followModalTab === "following"
                      ? "bg-white text-purple-700 shadow-xs font-black"
                      : "text-purple-500 hover:text-purple-800"
                  }`}
                >
                  Following ({stats.following})
                </button>
                <button
                  onClick={() => handleOpenFollowModal("discover")}
                  className={`px-3 py-2 rounded-xl transition-all cursor-pointer text-center flex items-center justify-center gap-1 ${
                    followModalTab === "discover"
                      ? "bg-white text-purple-700 shadow-xs font-black"
                      : "text-purple-500 hover:text-purple-800"
                  }`}
                >
                  <Sparkles size={12} className="fill-purple-500" /> Discover (
                  {discoverList.length})
                </button>
              </div>

              {/* Live Search Bar */}
              <div className="bg-[#F6F4FE] border-none rounded-2xl px-3.5 py-2.5 flex items-center gap-2 mb-3 shrink-0">
                <Search size={15} className="text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search by @username..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent w-full text-xs text-slate-800 placeholder-slate-400 font-semibold focus:outline-none"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")}>
                    <X
                      size={14}
                      className="text-slate-400 hover:text-slate-600"
                    />
                  </button>
                )}
              </div>

              {/* User List: ONLY REAL DATA OR CLEAN EMPTY STATE */}
              <div className="space-y-2.5 overflow-y-auto pr-1 flex-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {loadingList ? (
                  <div className="py-12 flex flex-col items-center justify-center text-slate-400 gap-2">
                    <Loader2
                      size={24}
                      className="animate-spin text-purple-600"
                    />
                    <p className="text-xs font-bold">
                      Loading from database...
                    </p>
                  </div>
                ) : filteredUsers.length > 0 ? (
                  filteredUsers.map((person) => {
                    const isFollowedByMe = followingUsernamesSet.has(
                      person.username,
                    );
                    const isSelf = person.username === profileHandle;
                    const isOperating = processingUser === person.username;

                    return (
                      <div
                        key={person.username || person._id}
                        className="p-2.5 bg-white hover:bg-purple-50/50 border border-slate-100 rounded-2xl flex items-center justify-between transition-all group shadow-2xs"
                      >
                        <div
                          onClick={() => {
                            setFollowModalOpen(false);
                            navigate(`/profile/${person.username}`);
                          }}
                          className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
                        >
                          <div className="relative shrink-0">
                            <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600">
                              <img
                                src={
                                  person.profilepicture
                                    ? person.profilepicture.startsWith("http")
                                      ? person.profilepicture
                                      : GetbaseUrl_Url(
                                          `uploads/user/${person.profilepicture}`,
                                        )
                                    : `https://api.dicebear.com/7.x/bottts/svg?seed=${person.username}`
                                }
                                alt={person.username}
                                className="w-full h-full rounded-full object-cover border-2 border-white bg-slate-100"
                                onError={(e) => {
                                  e.target.src = `https://api.dicebear.com/7.x/bottts/svg?seed=${person.username}`;
                                }}
                              />
                            </div>
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
                          </div>

                          <div className="min-w-0 pr-2">
                            <div className="flex items-center gap-1.5">
                              <h4 className="text-xs font-black text-slate-900 truncate">
                                @{person.username}
                              </h4>
                              <span className="text-[9px] font-bold bg-purple-100 text-purple-700 px-1.5 py-0.2 rounded-md shrink-0">
                                ✨ Student
                              </span>
                            </div>
                            <p className="text-[10px] font-semibold text-slate-400 mt-0.5 truncate">
                              {person.name || "AlfaKidz Creator"}
                            </p>
                          </div>
                        </div>

                        {!isSelf && (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              disabled={isOperating}
                              onClick={() => handleToggleFollow(person)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all active:scale-95 cursor-pointer flex items-center gap-1 ${
                                isFollowedByMe
                                  ? "bg-slate-100 text-slate-600 hover:bg-slate-200 shadow-2xs"
                                  : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-sm shadow-purple-500/25"
                              }`}
                            >
                              {isOperating ? (
                                <Loader2 size={12} className="animate-spin" />
                              ) : isFollowedByMe ? (
                                <>
                                  <Check size={12} className="stroke-[3]" />{" "}
                                  Following
                                </>
                              ) : (
                                <>
                                  <UserPlus size={12} /> Follow
                                </>
                              )}
                            </button>

                            {isOwnProfile && followModalTab === "followers" && (
                              <button
                                title="Remove follower"
                                onClick={() =>
                                  handleRemoveFollower(person.username)
                                }
                                className="p-1.5 text-slate-300 hover:text-rose-500 rounded-full hover:bg-rose-50 transition-colors"
                              >
                                <UserMinus size={14} />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  /* =========================================================
                     ✅ CLEAN EMPTY STATE (ZERO FAKE MOCK PROFILES)
                  ========================================================= */
                  <div className="py-12 text-center space-y-2">
                    <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto text-lg">
                      <Users size={22} />
                    </div>
                    <p className="text-sm font-black text-slate-800">
                      {searchQuery
                        ? `No results for "${searchQuery}"`
                        : followModalTab === "followers"
                          ? "No followers yet!"
                          : followModalTab === "following"
                            ? "Not following anyone yet!"
                            : "No creators found."}
                    </p>
                    <p className="text-xs text-slate-400 font-medium max-w-xs mx-auto">
                      {searchQuery
                        ? "Try searching with a different username."
                        : followModalTab === "followers"
                          ? "When other kids follow your profile, they will show up here."
                          : followModalTab === "following"
                            ? "Check the Discover tab to find real students to follow!"
                            : "Real registered users will appear here."}
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Tip Box */}
              <div className="mt-3 bg-[#F4F3FF] border border-purple-100 rounded-2xl p-3 text-xs text-indigo-950 font-medium flex items-center gap-2 shrink-0 shadow-2xs">
                <span className="text-base shrink-0">🚀</span>
                <span>
                  Follow friends to see their challenges and unlock special
                  reward points!
                </span>
              </div>
            </div>
          </div>,
          phoneContainer,
        )}

      {/* =====================================================
          EDIT PROFILE MODAL
      ===================================================== */}
      {editingProfile && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 backdrop-blur-[3px] p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-xl space-y-4 animate-in fade-in duration-150">
            <h3 className="font-extrabold text-base text-slate-800">
              Edit Profile
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEditingProfile(false);
              }}
              className="space-y-3"
            >
              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  className="flex-1 bg-slate-100 text-slate-600 font-bold text-xs py-2.5 rounded-2xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#6D28D9] text-white font-bold text-xs py-2.5 rounded-2xl cursor-pointer shadow-sm"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
