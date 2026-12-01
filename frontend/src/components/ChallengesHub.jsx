// import React, { useCallback, useEffect, useRef, useState } from "react";
// import { Search, X, LayoutGrid, Bookmark, Users, Clock } from "lucide-react";
// import PromoBannerCarousel from "./challenges/PromoBannerCarousel";
// import ChallengeFriendsView from "./challenges/ChallengeFriends";
// import SubmissionModal from "./modals/Submissionmodal";
// import api from "../clientApi";
// import useChallengeCategories from "../hooks/useChallengeCategories"; // 👈 adjust path if needed
// import { useDispatch, useSelector } from "react-redux";
// import { createChallenge } from "../store/slices/Challengeslice";

// const PER_PAGE = 10;

// // works whether api returns the JSON body or an axios-style { data: body }
// const unwrap = (res) => (res?.data?.success !== undefined ? res.data : res);

// // "2026-12-09T13:02" -> "3 Days left"
// const timeLeft = (end) => {
//   if (!end) return "";
//   const diff = new Date(end).getTime() - Date.now();
//   if (isNaN(diff)) return "";
//   if (diff <= 0) return "Ended";
//   const mins = Math.floor(diff / 60000);
//   const days = Math.floor(mins / 1440);
//   if (days >= 1) return `${days} Day${days > 1 ? "s" : ""} left`;
//   const hours = Math.floor(mins / 60);
//   if (hours >= 1) return `${hours} Hour${hours > 1 ? "s" : ""} left`;
//   return `${Math.max(mins, 1)} Min left`;
// };

// export default function ChallengesHub() {
//   const dispatch = useDispatch();
//   const { id } = useSelector((state) => state.user);
//   const { loading: isCreating } = useSelector((state) => state.challenge || {});

//   const [activeTab, setActiveTab] = useState("active");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("All"); // "All" or category _id

//   // 1. Categories from API (chips)
//   const { items: categoryItems } = useChallengeCategories(20);

//   // 2. Challenges from API (10 per page, infinite scroll)
//   const [challengesList, setChallengesList] = useState([]);
//   const [totalCount, setTotalCount] = useState(0);
//   const [page, setPage] = useState(1);
//   const [loadingChallenges, setLoadingChallenges] = useState(true);
//   const [loadingMore, setLoadingMore] = useState(false);
//   const requestIdRef = useRef(0);
//   const busyRef = useRef(false);
//   const sentinelRef = useRef(null);

//   const hasMore = challengesList.length < totalCount;

//   // debounce search so we don't call the API on every key press
//   useEffect(() => {
//     const t = setTimeout(() => setDebouncedSearch(searchQuery.trim()), 400);
//     return () => clearTimeout(t);
//   }, [searchQuery]);

//   const fetchChallenges = useCallback(
//     async (pageNo = 1) => {
//       const reqId = ++requestIdRef.current; // ignore stale responses
//       busyRef.current = true;
//       if (pageNo === 1) setLoadingChallenges(true);
//       else setLoadingMore(true);

//       try {
//         const userId = localStorage.getItem("AKuserId") || id;

//         const res = unwrap(
//           await api.post("getchallengesbycategory", {
//             postdata: {
//               userid: userId || undefined,
//               categoryid:
//                 selectedCategory !== "All" ? selectedCategory : undefined,
//               search: debouncedSearch || undefined,
//               page: pageNo,
//               perpage: PER_PAGE,
//             },
//           }),
//         );

//         if (reqId !== requestIdRef.current) return;

//         if (res?.success) {
//           const rows = res.data || [];
//           setChallengesList((prev) =>
//             pageNo === 1 ? rows : [...prev, ...rows],
//           );
//           setTotalCount(res.count || 0);
//           setPage(pageNo);
//         }
//       } catch (err) {
//         console.error("Failed to load challenges:", err);
//       } finally {
//         if (reqId === requestIdRef.current) {
//           busyRef.current = false;
//           setLoadingChallenges(false);
//           setLoadingMore(false);
//         }
//       }
//     },
//     [id, selectedCategory, debouncedSearch],
//   );

//   // first page: on mount and whenever category / search changes
//   useEffect(() => {
//     fetchChallenges(1);
//   }, [fetchChallenges]);

//   // next page: when the bottom sentinel scrolls into view
//   useEffect(() => {
//     if (activeTab !== "active") return;
//     const el = sentinelRef.current;
//     if (!el) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting && hasMore && !busyRef.current) {
//           fetchChallenges(page + 1);
//         }
//       },
//       { rootMargin: "200px" },
//     );

//     observer.observe(el);
//     return () => observer.disconnect();
//   }, [activeTab, hasMore, page, fetchChallenges, challengesList.length]);

//   // 3. Create Modal State
//   const [createModalOpen, setCreateModalOpen] = useState(false);
//   const [challengeType, setChallengeType] = useState("Prize Winning");
//   const [challengeTitle, setChallengeTitle] = useState("");
//   const [challengeDesc, setChallengeDesc] = useState("");
//   const [challengePrize, setChallengePrize] = useState("");
//   const [challengeRules, setChallengeRules] = useState("");
//   const [challengeDuration, setChallengeDuration] = useState("3 Days");
//   const [mediaPreview, setMediaPreview] = useState(null);
//   const [mediaType, setMediaType] = useState("image");
//   const [invitedFriends, setInvitedFriends] = useState([]);

//   // 4. Real Friends List for Invite Section
//   const [friendsList, setFriendsList] = useState([]);

//   useEffect(() => {
//     if (createModalOpen) {
//       const fetchFriends = async () => {
//         const currentUserId = localStorage.getItem("AKuserId") || id;
//         if (!currentUserId) return;
//         try {
//           const res = await api.post("get-friends", {
//             postdata: { userid: currentUserId },
//           });
//           const list = Array.isArray(res.data)
//             ? res.data
//             : res.data?.data || [];
//           setFriendsList(list);
//         } catch (err) {
//           console.error("Failed to load friends:", err);
//         }
//       };
//       fetchFriends();
//     }
//   }, [createModalOpen, id]);

//   // 5. Submission Modal State for Joining
//   const [submissionModalOpen, setSubmissionModalOpen] = useState(false);
//   const [selectedChallengeForEntry, setSelectedChallengeForEntry] =
//     useState(null);
//   const [submissionTitle, setSubmissionTitle] = useState("");
//   const [submissionLink, setSubmissionLink] = useState("");
//   const [submissionDesc, setSubmissionDesc] = useState("");

//   // Submit Challenge Entry
//   const handleVideoEntrySubmit = async (e) => {
//     e.preventDefault();

//     const currentUserId = localStorage.getItem("AKuserId") || id;
//     if (!currentUserId) {
//       alert("Please login first!");
//       return;
//     }

//     try {
//       const res = await api.post("join-challenge", {
//         postdata: {
//           challengeId: selectedChallengeForEntry?._id,
//           userId: currentUserId,
//           title: submissionTitle,
//           videoUrl: submissionLink,
//           description: submissionDesc,
//         },
//       });

//       if (res.data?.success) {
//         alert(`🌟 Success! You joined "${selectedChallengeForEntry?.title}"!`);
//         setSubmissionModalOpen(false);
//         setSubmissionTitle("");
//         setSubmissionLink("");
//         setSubmissionDesc("");
//         fetchChallenges(1); // refresh joined count immediately
//       }
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to join challenge.");
//     }
//   };

//   // Create Challenge Handler
//   const handleCreateChallenge = async (e) => {
//     e.preventDefault();

//     if (!challengeTitle.trim()) {
//       alert("Please enter a challenge title!");
//       return;
//     }

//     if (
//       challengeType === "Prize Winning" &&
//       (!challengePrize || Number(challengePrize) <= 0)
//     ) {
//       alert("Please enter a valid Prize Amount greater than 0!");
//       return;
//     }

//     const currentUserId = localStorage.getItem("AKuserId") || id;

//     const typeEnumMap = {
//       Private: "private",
//       Public: "public",
//       "Prize Winning": "prize",
//     };

//     const payload = {
//       userId: currentUserId,
//       author: currentUserId,
//       type: typeEnumMap[challengeType] || "private",
//       title: challengeTitle.slice(0, 60),
//       description: challengeDesc.slice(0, 300) || "Join my challenge!",
//       prizeAmount:
//         challengeType === "Prize Winning" ? Number(challengePrize) || 0 : 0,
//       currency: "INR",
//       rules: challengeRules,
//       duration: challengeDuration,
//       invitedFriends: invitedFriends,
//     };

//     await dispatch(createChallenge(payload));
//     setCreateModalOpen(false);

//     setChallengeTitle("");
//     setChallengeDesc("");
//     setChallengePrize("");
//     setChallengeRules("");
//     setMediaPreview(null);
//     setInvitedFriends([]);
//     fetchChallenges(1);
//   };

//   // chips: "All" + categories from API
//   const categories = [{ _id: "All", name: "All" }, ...categoryItems];

//   return (
//     <div className="w-full min-h-full px-4 pt-3 bg-[#F8FAFC]">
//       {/* 1. Top Header Row */}
//       <div className="mb-5 space-y-3.5">
//         <div className="flex justify-between items-center gap-2">
//           <div className="flex items-center gap-1.5 sm:gap-1 min-w-0">
//             <div className="shrink-0">
//               <svg
//                 className="w-6 h-6 sm:w-7 sm:h-7"
//                 viewBox="0 0 24 24"
//                 fill="none"
//               >
//                 <defs>
//                   <linearGradient
//                     id="boltGradientCompact"
//                     x1="0%"
//                     y1="0%"
//                     x2="100%"
//                     y2="100%"
//                   >
//                     <stop offset="0%" stopColor="#FFD60A" />
//                     <stop offset="100%" stopColor="#FF9F1C" />
//                   </linearGradient>
//                 </defs>
//                 <path
//                   d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
//                   fill="url(#boltGradientCompact)"
//                   stroke="#FF9F1C"
//                   strokeWidth="0.5"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </div>

//             <div className="min-w-0">
//               <h1 className="text-h1 bg-gradient-to-r from-[#14142B] via-[#4338CA] to-[#6C3CFF] bg-clip-text text-transparent">
//                 Challenges
//               </h1>
//               <p className="text-body-2 mt-0.5">Express. Compete. Grow.🚀</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-1.5 shrink-0">
//             <button
//               onClick={() => setCreateModalOpen(true)}
//               className="bg-gradient-to-r from-[#4F46E5] via-[#6366F1] to-[#7C3AED] hover:opacity-95 active:scale-95 text-white text-[11px] sm:text-xs font-bold px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_3px_10px_rgba(99,102,241,0.35)] flex items-center gap-1 transition-all whitespace-nowrap cursor-pointer"
//             >
//               <span className="text-xs font-black leading-none">+</span>
//               <span>Create Challenge</span>
//             </button>

//             <div className="bg-white border border-[#FF9F1C] text-[#FF9F1C] text-[11px] sm:text-xs font-bold px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full flex items-center gap-1 shadow-2xs whitespace-nowrap">
//               <span>🔥</span>
//               <span className="text-body-3">{totalCount} Active</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* 2. Pill Tab Toggle Bar */}
//       <div className="bg-[#F4F3FB] p-1 rounded-full flex items-center mb-5">
//         <button
//           onClick={() => setActiveTab("active")}
//           className={`flex-1 py-2 sm:py-2.5 px-4 text-h3 rounded-full transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
//             activeTab === "active"
//               ? "bg-gradient-to-r from-[#6C3CFF] to-[#8040FF] text-white shadow-sm"
//               : "text-h3"
//           }`}
//         >
//           <span>Active Challenges</span>
//           <span
//             className={`min-w-5 h-5 px-1 rounded-full text-body-2 font-black flex items-center justify-center transition-colors ${
//               activeTab === "active"
//                 ? "bg-white text-[#6C3CFF]"
//                 : "bg-slate-200 text-slate-600"
//             }`}
//           >
//             {totalCount}
//           </span>
//         </button>

//         <button
//           onClick={() => setActiveTab("friends")}
//           className={`flex-1 py-2 sm:py-2.5 px-4 text-h3 rounded-full transition-all duration-200 flex items-center justify-center cursor-pointer ${
//             activeTab === "friends"
//               ? "bg-gradient-to-r from-[#6C3CFF] to-[#8040FF] text-white shadow-sm"
//               : "text-h3"
//           }`}
//         >
//           Challenge Friends
//         </button>
//       </div>

//       {/* 3. Search Bar */}
//       <div className="relative mb-5">
//         <Search
//           className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//           size={16}
//         />
//         <input
//           type="text"
//           placeholder={
//             activeTab === "active"
//               ? "Search for exciting challenges..."
//               : "Search friends..."
//           }
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200/80 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5B5FEF] shadow-xs text-body-2"
//         />
//       </div>

//       {/* 4. ACTIVE TAB CONTENT */}
//       {activeTab === "active" && (
//         <div className="space-y-5">
//           {/* Category Chips (from API) */}
//           <div className="flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar">
//             {categories.map((cat) => {
//               const isSelected = selectedCategory === cat._id;
//               return (
//                 <button
//                   key={cat._id}
//                   onClick={() => setSelectedCategory(cat._id)}
//                   className={`flex flex-col items-center justify-center min-w-[64px] h-[68px] px-2 py-1.5 rounded-2xl transition-all cursor-pointer shrink-0 ${
//                     isSelected
//                       ? "bg-[#FAF8FF] border-[1.5px] border-[#6C3CFF] shadow-xs"
//                       : "bg-white border border-slate-100 hover:border-slate-200 shadow-2xs"
//                   }`}
//                 >
//                   <span
//                     className={`h-7 flex items-center justify-center text-xl mb-0.5 ${
//                       isSelected && cat._id === "All"
//                         ? "text-[#6C3CFF]"
//                         : "text-slate-500"
//                     }`}
//                   >
//                     {cat._id === "All" ? (
//                       <LayoutGrid size={20} />
//                     ) : (
//                       cat.image && (
//                         <img
//                           src={cat.image}
//                           alt={cat.name}
//                           draggable={false}
//                           className="h-7 w-7 object-contain"
//                         />
//                       )
//                     )}
//                   </span>
//                   <span
//                     className={`text-body-2 ${
//                       isSelected ? "text-[#6C3CFF]" : "text-[#5B5B75]"
//                     }`}
//                   >
//                     {cat.name}
//                   </span>
//                 </button>
//               );
//             })}
//           </div>

//           <PromoBannerCarousel />

//           {/* First-load Indicator */}
//           {loadingChallenges && (
//             <p className="text-center text-xs text-slate-400 py-6">
//               Loading challenges...
//             </p>
//           )}

//           {/* Empty State */}
//           {!loadingChallenges && challengesList.length === 0 && (
//             <p className="text-center text-xs text-slate-400 py-6">
//               No challenges found.
//             </p>
//           )}

//           {/* Challenge Cards List */}
//           {!loadingChallenges && challengesList.length > 0 && (
//             <div className="space-y-3.5">
//               {challengesList.map((ch, idx) => {
//                 const badges = [
//                   {
//                     text: "Hot",
//                     icon: "🔥",
//                     grad: "from-orange-500 to-rose-500",
//                   },
//                   {
//                     text: "Trending",
//                     icon: "⭐",
//                     grad: "from-amber-400 to-orange-500",
//                   },
//                   {
//                     text: "New",
//                     icon: "🔮",
//                     grad: "from-purple-500 to-indigo-600",
//                   },
//                 ];
//                 const badge = badges[idx % badges.length];
//                 const left = timeLeft(ch.enddatetime);

//                 return (
//                   <div
//                     key={ch._id}
//                     className="bg-white rounded-[26px] p-3 border border-slate-100/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-md transition-all flex gap-3 sm:gap-3.5 items-stretch"
//                   >
//                     {/* Left: Thumbnail & Badges */}
//                     <div className="relative w-[124px] h-[124px] sm:w-[136px] sm:h-[136px] shrink-0 rounded-[20px] overflow-hidden bg-slate-100">
//                       {ch.image && (
//                         <img
//                           src={ch.image}
//                           alt={ch.title}
//                           className="w-full h-full object-cover"
//                         />
//                       )}
//                       <span
//                         className={`absolute top-2 left-2 bg-gradient-to-r ${badge.grad} text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1`}
//                       >
//                         <span>{badge.icon}</span>
//                         <span>{badge.text}</span>
//                       </span>
//                       {Number(ch.prize) > 0 && (
//                         <span className="absolute bottom-2 left-2 bg-black/40 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
//                           <span>🏆</span>
//                           <span>₹{ch.prize}</span>
//                         </span>
//                       )}
//                     </div>

//                     {/* Right: Info & Actions */}
//                     <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
//                       <div>
//                         <div className="flex items-start justify-between gap-1.5">
//                           <h3 className="text-h2 truncate">{ch.title}</h3>
//                           <button className="text-[#8B5CF6] hover:text-[#7C3AED] transition-transform cursor-pointer shrink-0">
//                             <Bookmark size={18} strokeWidth={2} />
//                           </button>
//                         </div>

//                         <p className="text-body-2 line-clamp-2">
//                           {ch.description}
//                         </p>
//                       </div>

//                       {/* Participant Limit & Time left */}
//                       <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 my-1">
//                         <span className="flex items-center gap-1">
//                           <Users size={12} />
//                           <span className="text-body-3">
//                             {ch.limit > 0 ? `${ch.limit} limit` : "No limit"}
//                           </span>
//                         </span>
//                         {left && (
//                           <>
//                             <span className="text-slate-300 font-normal">
//                               |
//                             </span>
//                             <span className="flex items-center gap-1 text-slate-500">
//                               <Clock size={12} />
//                               <span className="text-body-3">{left}</span>
//                             </span>
//                           </>
//                         )}
//                       </div>

//                       {/* BOTTOM ROW: joined count + join button */}
//                       <div className="flex items-center justify-between gap-2 mt-0.5">
//                         <div className="flex items-center min-w-0">
//                           {ch.joinedcount > 0 ? (
//                             <span className="bg-[#EDE9FE] text-[#6D28D9] text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">
//                               +{ch.joinedcount} joined
//                             </span>
//                           ) : (
//                             <span className="text-[10px] text-slate-400 font-medium italic">
//                               0 joined
//                             </span>
//                           )}
//                         </div>

//                         <button
//                           type="button"
//                           onClick={() => {
//                             setSelectedChallengeForEntry(ch);
//                             setSubmissionModalOpen(true);
//                           }}
//                           className="bg-gradient-to-r from-[#FF3366] to-[#FF8008] hover:opacity-95 active:scale-95 text-h3 text-white px-3.5 py-1.5 rounded-full shadow-sm shadow-orange-500/20 whitespace-nowrap transition-all cursor-pointer shrink-0"
//                         >
//                           Join Challenge
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}

//               {/* Infinite scroll sentinel: when this appears, the next page loads */}
//               <div ref={sentinelRef} className="h-1" />

//               {loadingMore && (
//                 <p className="text-center text-xs text-slate-400 py-3">
//                   Loading more...
//                 </p>
//               )}

//               {!hasMore && !loadingMore && (
//                 <p className="text-center text-[11px] text-slate-400 py-3">
//                   You're all caught up 🎉
//                 </p>
//               )}
//             </div>
//           )}
//         </div>
//       )}

//       {/* 5. FRIENDS TAB CONTENT */}
//       {activeTab === "friends" && (
//         <ChallengeFriendsView
//           onOpenCreationModal={() => setCreateModalOpen(true)}
//         />
//       )}

//       {/* 6. CREATE MODAL POPUP */}
//       {createModalOpen && (
//         <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-[2px]">
//           <div
//             className="absolute inset-0"
//             onClick={() => setCreateModalOpen(false)}
//           />

//           <div className="relative w-full max-h-[88vh] bg-[#FFFDF7] rounded-t-[36px] px-6 pt-3 pb-8 shadow-2xl z-10 overflow-y-auto no-scrollbar">
//             <div
//               className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-3 cursor-pointer shrink-0"
//               onClick={() => setCreateModalOpen(false)}
//             />

//             <div className="flex items-center justify-between mb-3 text-left">
//               <div>
//                 <h3 className="text-h1 flex items-center gap-1.5">
//                   <span className="text-pink-500 text-lg">✨</span>
//                   <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
//                     Create Challenge
//                   </span>
//                 </h3>
//                 <p className="text-body-2 mt-0.5">
//                   Set up your challenge and invite your friends!
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setCreateModalOpen(false)}
//                 className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200"
//               >
//                 <X size={15} />
//               </button>
//             </div>

//             <form
//               onSubmit={handleCreateChallenge}
//               className="space-y-3.5 text-left"
//             >
//               <div className="space-y-1">
//                 <label className="text-h3">Challenge Type *</label>
//                 <div className="grid grid-cols-3 gap-2">
//                   {[
//                     { id: "Private", icon: "🔒", label: "Private" },
//                     { id: "Public", icon: "🌍", label: "Public" },
//                     { id: "Prize Winning", icon: "🏆", label: "Prize" },
//                   ].map((t) => (
//                     <div
//                       key={t.id}
//                       onClick={() => setChallengeType(t.id)}
//                       className={`p-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all border ${
//                         challengeType === t.id
//                           ? "bg-[#F3EFFF] border-purple-400 text-purple-700 shadow-2xs font-black"
//                           : "bg-[#F6F4FE] border-transparent text-slate-600 font-bold"
//                       }`}
//                     >
//                       <span className="text-sm">{t.icon}</span>
//                       <span className="text-[11px]">{t.label}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <div className="space-y-1">
//                 <div className="flex justify-between items-center">
//                   <label className="text-h3">1. Title *</label>
//                   <span className="text-[10px] text-slate-400">
//                     {challengeTitle.length}/60
//                   </span>
//                 </div>
//                 <input
//                   type="text"
//                   required
//                   maxLength={60}
//                   placeholder="e.g. Best Sunrise Dance 💃"
//                   value={challengeTitle}
//                   onChange={(e) => setChallengeTitle(e.target.value)}
//                   className="w-full bg-[#F6F4FE] border-none text-xs text-slate-800 font-medium rounded-xl py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-purple-400"
//                 />
//               </div>

//               <div className="space-y-1">
//                 <div className="flex justify-between items-center">
//                   <label className="text-h3">2. Description *</label>
//                   <span className="text-[10px] text-slate-400">
//                     {challengeDesc.length}/300
//                   </span>
//                 </div>
//                 <textarea
//                   required
//                   maxLength={300}
//                   rows={2}
//                   placeholder="Describe your challenge..."
//                   value={challengeDesc}
//                   onChange={(e) => setChallengeDesc(e.target.value)}
//                   className="w-full bg-[#F6F4FE] border-none text-xs text-slate-800 font-medium rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none"
//                 />
//               </div>

//               {challengeType === "Prize Winning" && (
//                 <div className="space-y-1 animate-in fade-in duration-200">
//                   <div className="flex justify-between items-center">
//                     <label className="text-h3 text-orange-600 font-bold">
//                       Prize Amount (INR ₹) *
//                     </label>
//                     <span className="text-[10px] font-bold text-orange-500">
//                       Required
//                     </span>
//                   </div>
//                   <input
//                     type="number"
//                     required
//                     min="1"
//                     placeholder="Enter reward amount (e.g. 500)"
//                     value={challengePrize}
//                     onChange={(e) => setChallengePrize(e.target.value)}
//                     className="w-full bg-[#F6F4FE] border border-orange-200 text-xs text-slate-800 font-medium rounded-xl py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-orange-400"
//                   />
//                 </div>
//               )}

//               <div className="space-y-1">
//                 <label className="text-h3">Upload Image / Video</label>
//                 {mediaPreview ? (
//                   <div className="relative w-full h-24 rounded-xl overflow-hidden border border-purple-200 bg-slate-100 flex items-center justify-center">
//                     {mediaType === "video" ? (
//                       <video
//                         src={mediaPreview}
//                         className="w-full h-full object-cover"
//                       />
//                     ) : (
//                       <img
//                         src={mediaPreview}
//                         alt="preview"
//                         className="w-full h-full object-cover"
//                       />
//                     )}
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setMediaPreview(null);
//                         setMediaType("image");
//                       }}
//                       className="absolute top-1.5 right-1.5 bg-black/60 text-white rounded-full p-1 text-xs hover:bg-black/80 transition-colors"
//                     >
//                       ✕
//                     </button>
//                   </div>
//                 ) : (
//                   <label className="w-full py-2.5 px-3 bg-[#F6F4FE] border border-dashed border-purple-200 hover:border-purple-400 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors">
//                     <span className="text-purple-600 text-sm">📷</span>
//                     <span className="text-[11px] font-bold text-slate-600">
//                       Tap to upload photo or short video
//                     </span>
//                     <input
//                       type="file"
//                       accept="image/*,video/*"
//                       onChange={(e) => {
//                         const file = e.target.files?.[0];
//                         if (file) {
//                           setMediaType(
//                             file.type.startsWith("video") ? "video" : "image",
//                           );
//                           setMediaPreview(URL.createObjectURL(file));
//                         }
//                       }}
//                       className="hidden"
//                     />
//                   </label>
//                 )}
//               </div>

//               <div className="space-y-1">
//                 <label className="text-h3">3. Define Rules</label>
//                 <textarea
//                   rows={2}
//                   placeholder="e.g. 1. Be original  2. Under 30 seconds"
//                   value={challengeRules}
//                   onChange={(e) => setChallengeRules(e.target.value)}
//                   className="w-full bg-[#F6F4FE] border-none text-xs text-slate-800 font-medium rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none"
//                 />
//               </div>

//               <div className="space-y-1">
//                 <label className="text-h3">4. Set Duration</label>
//                 <div className="grid grid-cols-4 gap-1.5">
//                   {["24 Hours", "3 Days", "7 Days", "2 Weeks"].map((dur) => (
//                     <button
//                       key={dur}
//                       type="button"
//                       onClick={() => setChallengeDuration(dur)}
//                       className={`py-1.5 text-[10px] font-bold rounded-xl border transition-all cursor-pointer ${
//                         challengeDuration === dur
//                           ? "bg-purple-600 text-white border-purple-600 shadow-2xs"
//                           : "bg-[#F6F4FE] text-slate-600 border-transparent hover:bg-slate-100"
//                       }`}
//                     >
//                       {dur}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="space-y-1">
//                 <div className="flex justify-between items-center">
//                   <label className="text-h3">5. Invite Friends</label>
//                   <span className="text-[10px] text-purple-600 font-bold">
//                     {invitedFriends.length} selected
//                   </span>
//                 </div>

//                 <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
//                   {friendsList.length === 0 ? (
//                     <p className="text-[11px] text-slate-400 py-1">
//                       No friends found
//                     </p>
//                   ) : (
//                     friendsList.map((f) => {
//                       const isSelected = invitedFriends.includes(f._id);
//                       return (
//                         <div
//                           key={f._id}
//                           onClick={() =>
//                             setInvitedFriends((prev) =>
//                               prev.includes(f._id)
//                                 ? prev.filter((fid) => fid !== f._id)
//                                 : [...prev, f._id],
//                             )
//                           }
//                           className={`flex flex-col items-center justify-center p-1.5 rounded-xl min-w-[58px] border cursor-pointer transition-all shrink-0 ${
//                             isSelected
//                               ? "bg-purple-100/70 border-purple-500 shadow-2xs"
//                               : "bg-white border-slate-200"
//                           }`}
//                         >
//                           <div className="relative">
//                             <img
//                               src={
//                                 f.profilepicture ||
//                                 `https://ui-avatars.com/api/?name=${encodeURIComponent(
//                                   f.name || "User",
//                                 )}`
//                               }
//                               alt=""
//                               className="w-8 h-8 rounded-full object-cover border border-slate-100"
//                             />
//                             {isSelected && (
//                               <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-[9px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-black">
//                                 ✓
//                               </span>
//                             )}
//                           </div>
//                           <span className="text-[9px] font-bold text-slate-700 mt-1 truncate max-w-[52px]">
//                             {f.name || f.username}
//                           </span>
//                         </div>
//                       );
//                     })
//                   )}
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 disabled={isCreating}
//                 className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-btn-lg py-3 rounded-xl shadow-md active:scale-95 transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50 mt-2"
//               >
//                 {isCreating ? "Creating Challenge..." : "+ Create Challenge"}
//               </button>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* 7. Submission Modal */}
//       <SubmissionModal
//         submissionModalOpen={submissionModalOpen}
//         setSubmissionModalOpen={setSubmissionModalOpen}
//         selectedChallengeForEntry={selectedChallengeForEntry}
//         submissionTitle={submissionTitle}
//         setSubmissionTitle={setSubmissionTitle}
//         submissionLink={submissionLink}
//         setSubmissionLink={setSubmissionLink}
//         submissionDesc={submissionDesc}
//         setSubmissionDesc={setSubmissionDesc}
//         handleVideoEntrySubmit={handleVideoEntrySubmit}
//       />
//     </div>
//   );
// }
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Search, X, LayoutGrid, Bookmark, Users, Clock } from "lucide-react";
import PromoBannerCarousel from "./challenges/PromoBannerCarousel";
import ChallengeFriendsView from "./challenges/ChallengeFriends";
import SubmissionModal from "./modals/Submissionmodal";
import api from "../clientApi";
import useChallengeCategories from "../hooks/useChallengeCategories"; // 👈 adjust path if needed
import { useDispatch, useSelector } from "react-redux";
import { createChallenge } from "../store/slices/Challengeslice";

const PER_PAGE = 10;

// works whether api returns the JSON body or an axios-style { data: body }
const unwrap = (res) => (res?.data?.success !== undefined ? res.data : res);

// "2026-12-09T13:02" -> "3 Days left"
const timeLeft = (end) => {
  if (!end) return "";
  const diff = new Date(end).getTime() - Date.now();
  if (isNaN(diff)) return "";
  if (diff <= 0) return "Ended";
  const mins = Math.floor(diff / 60000);
  const days = Math.floor(mins / 1440);
  if (days >= 1) return `${days} Day${days > 1 ? "s" : ""} left`;
  const hours = Math.floor(mins / 60);
  if (hours >= 1) return `${hours} Hour${hours > 1 ? "s" : ""} left`;
  return `${Math.max(mins, 1)} Min left`;
};

export default function ChallengesHub() {
  const dispatch = useDispatch();
  const { id } = useSelector((state) => state.user);
  const { loading: isCreating } = useSelector((state) => state.challenge || {});

  const [activeTab, setActiveTab] = useState("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All"); // "All" or category _id

  // 1. Categories from API (chips)
  const { items: categoryItems } = useChallengeCategories(20);

  // 2. Challenges from API (10 per page, infinite scroll)
  const [challengesList, setChallengesList] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [loadingChallenges, setLoadingChallenges] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const requestIdRef = useRef(0);
  const busyRef = useRef(false);
  const sentinelRef = useRef(null);

  const hasMore = challengesList.length < totalCount;

  // debounce search so we don't call the API on every key press
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchQuery.trim()), 400);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const fetchChallenges = useCallback(
    async (pageNo = 1) => {
      const reqId = ++requestIdRef.current; // ignore stale responses
      busyRef.current = true;
      if (pageNo === 1) setLoadingChallenges(true);
      else setLoadingMore(true);

      try {
        const userId = localStorage.getItem("AKuserId") || id;

        const res = unwrap(
          await api.post("getchallengesbycategory", {
            postdata: {
              userid: userId || undefined,
              categoryid:
                selectedCategory !== "All" ? selectedCategory : undefined,
              search: debouncedSearch || undefined,
              page: pageNo,
              perpage: PER_PAGE,
            },
          }),
        );

        if (reqId !== requestIdRef.current) return;

        if (res?.success) {
          const rows = res.data || [];
          setChallengesList((prev) =>
            pageNo === 1 ? rows : [...prev, ...rows],
          );
          setTotalCount(res.count || 0);
          setPage(pageNo);
        }
      } catch (err) {
        console.error("Failed to load challenges:", err);
      } finally {
        if (reqId === requestIdRef.current) {
          busyRef.current = false;
          setLoadingChallenges(false);
          setLoadingMore(false);
        }
      }
    },
    [id, selectedCategory, debouncedSearch],
  );

  // first page: on mount and whenever category / search changes
  useEffect(() => {
    fetchChallenges(1);
  }, [fetchChallenges]);

  // next page: when the bottom sentinel scrolls into view
  useEffect(() => {
    if (activeTab !== "active") return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore && !busyRef.current) {
          fetchChallenges(page + 1);
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [activeTab, hasMore, page, fetchChallenges, challengesList.length]);

  // 3. Create Modal State
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [challengeType, setChallengeType] = useState("Prize Winning");
  const [challengeTitle, setChallengeTitle] = useState("");
  const [challengeDesc, setChallengeDesc] = useState("");
  const [challengePrize, setChallengePrize] = useState("");
  const [challengeRules, setChallengeRules] = useState("");
  const [challengeDuration, setChallengeDuration] = useState("3 Days");
  const [mediaPreview, setMediaPreview] = useState(null);
  const [mediaType, setMediaType] = useState("image");
  const [invitedFriends, setInvitedFriends] = useState([]);

  // 4. Real Friends List for Invite Section
  const [friendsList, setFriendsList] = useState([]);

  useEffect(() => {
    if (createModalOpen) {
      const fetchFriends = async () => {
        const currentUserId = localStorage.getItem("AKuserId") || id;
        if (!currentUserId) return;
        try {
          const res = await api.post("get-friends", {
            postdata: { userid: currentUserId },
          });
          const list = Array.isArray(res.data)
            ? res.data
            : res.data?.data || [];
          setFriendsList(list);
        } catch (err) {
          console.error("Failed to load friends:", err);
        }
      };
      fetchFriends();
    }
  }, [createModalOpen, id]);

  // 5. Submission Modal State for Joining
  const [submissionModalOpen, setSubmissionModalOpen] = useState(false);
  const [selectedChallengeForEntry, setSelectedChallengeForEntry] =
    useState(null);
  const [submissionTitle, setSubmissionTitle] = useState("");
  const [submissionLink, setSubmissionLink] = useState("");
  const [submissionDesc, setSubmissionDesc] = useState("");

  // Submit Challenge Entry
  const handleVideoEntrySubmit = async (e) => {
    e.preventDefault();

    const currentUserId = localStorage.getItem("AKuserId") || id;
    if (!currentUserId) {
      alert("Please login first!");
      return;
    }

    try {
      const res = await api.post("join-challenge", {
        postdata: {
          challengeId: selectedChallengeForEntry?._id,
          userId: currentUserId,
          title: submissionTitle,
          videoUrl: submissionLink,
          description: submissionDesc,
        },
      });

      if (res.data?.success) {
        alert(`🌟 Success! You joined "${selectedChallengeForEntry?.title}"!`);
        setSubmissionModalOpen(false);
        setSubmissionTitle("");
        setSubmissionLink("");
        setSubmissionDesc("");
        fetchChallenges(1); // refresh joined count immediately
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to join challenge.");
    }
  };

  // Create Challenge Handler
  const handleCreateChallenge = async (e) => {
    e.preventDefault();

    if (!challengeTitle.trim()) {
      alert("Please enter a challenge title!");
      return;
    }

    if (
      challengeType === "Prize Winning" &&
      (!challengePrize || Number(challengePrize) <= 0)
    ) {
      alert("Please enter a valid Prize Amount greater than 0!");
      return;
    }

    const currentUserId = localStorage.getItem("AKuserId") || id;

    const typeEnumMap = {
      Private: "private",
      Public: "public",
      "Prize Winning": "prize",
    };

    const payload = {
      userId: currentUserId,
      author: currentUserId,
      type: typeEnumMap[challengeType] || "private",
      title: challengeTitle.slice(0, 60),
      description: challengeDesc.slice(0, 300) || "Join my challenge!",
      prizeAmount:
        challengeType === "Prize Winning" ? Number(challengePrize) || 0 : 0,
      currency: "INR",
      rules: challengeRules,
      duration: challengeDuration,
      invitedFriends: invitedFriends,
    };

    await dispatch(createChallenge(payload));
    setCreateModalOpen(false);

    setChallengeTitle("");
    setChallengeDesc("");
    setChallengePrize("");
    setChallengeRules("");
    setMediaPreview(null);
    setInvitedFriends([]);
    fetchChallenges(1);
  };

  // chips: "All" + categories from API
  const categories = [{ _id: "All", name: "All" }, ...categoryItems];

  return (
    <div className="w-full min-h-full px-4 pt-3 bg-[#F8FAFC]">
      {/* 1. Top Header Row */}
      <div className="mb-5 space-y-3.5">
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-1.5 sm:gap-1 min-w-0">
            <div className="shrink-0">
              <svg
                className="w-6 h-6 sm:w-7 sm:h-7"
                viewBox="0 0 24 24"
                fill="none"
              >
                <defs>
                  <linearGradient
                    id="boltGradientCompact"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#FFD60A" />
                    <stop offset="100%" stopColor="#FF9F1C" />
                  </linearGradient>
                </defs>
                <path
                  d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
                  fill="url(#boltGradientCompact)"
                  stroke="#FF9F1C"
                  strokeWidth="0.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="min-w-0">
              <h1 className="text-h1 whitespace-nowrap leading-tight pb-0.5 bg-gradient-to-r from-[#14142B] via-[#4338CA] to-[#6C3CFF] bg-clip-text text-transparent">
                Challenges
              </h1>
              <p className="text-body-2 mt-0.5 truncate">
                Express. Compete. Grow.🚀
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setCreateModalOpen(true)}
              className="bg-gradient-to-r from-[#4F46E5] via-[#6366F1] to-[#7C3AED] hover:opacity-95 active:scale-95 text-white text-[11px] sm:text-xs font-bold px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full shadow-[0_3px_10px_rgba(99,102,241,0.35)] flex items-center gap-1 transition-all whitespace-nowrap cursor-pointer"
            >
              <span className="text-xs font-black leading-none">+</span>
              <span>Create Challenge</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Pill Tab Toggle Bar */}
      <div className="bg-[#F4F3FB] p-0.5 rounded-full flex items-center mb-4">
        <button
          onClick={() => setActiveTab("active")}
          className={`flex-1 py-1.5 px-2.5 text-xs font-bold whitespace-nowrap rounded-full transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === "active"
              ? "bg-gradient-to-r from-[#6C3CFF] to-[#8040FF] text-white shadow-sm"
              : "text-slate-600"
          }`}
        >
          <span>Active Challenges</span>
          <span
            className={`min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-black flex items-center justify-center transition-colors ${
              activeTab === "active"
                ? "bg-white text-[#6C3CFF]"
                : "bg-slate-200 text-slate-600"
            }`}
          >
            {totalCount}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("friends")}
          className={`flex-1 py-1.5 px-2.5 text-xs font-bold whitespace-nowrap rounded-full transition-all duration-200 flex items-center justify-center cursor-pointer ${
            activeTab === "friends"
              ? "bg-gradient-to-r from-[#6C3CFF] to-[#8040FF] text-white shadow-sm"
              : "text-slate-600"
          }`}
        >
          Challenge Friends
        </button>
      </div>

      {/* 3. Search Bar */}
      <div className="relative mb-5">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          size={16}
        />
        <input
          type="text"
          placeholder={
            activeTab === "active"
              ? "Search for exciting challenges..."
              : "Search friends..."
          }
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200/80 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5B5FEF] shadow-xs text-body-2"
        />
      </div>

      {/* 4. ACTIVE TAB CONTENT */}
      {activeTab === "active" && (
        <div className="space-y-5">
          {/* Category Chips (from API) */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat._id;
              return (
                <button
                  key={cat._id}
                  onClick={() => setSelectedCategory(cat._id)}
                  className={`flex flex-col items-center justify-center min-w-[64px] h-[68px] px-2 py-1.5 rounded-2xl transition-all cursor-pointer shrink-0 ${
                    isSelected
                      ? "bg-[#FAF8FF] border-[1.5px] border-[#6C3CFF] shadow-xs"
                      : "bg-white border border-slate-100 hover:border-slate-200 shadow-2xs"
                  }`}
                >
                  <span
                    className={`h-7 flex items-center justify-center text-xl mb-0.5 ${
                      isSelected && cat._id === "All"
                        ? "text-[#6C3CFF]"
                        : "text-slate-500"
                    }`}
                  >
                    {cat._id === "All" ? (
                      <LayoutGrid size={20} />
                    ) : (
                      cat.image && (
                        <img
                          src={cat.image}
                          alt={cat.name}
                          draggable={false}
                          className="h-7 w-7 object-contain"
                        />
                      )
                    )}
                  </span>
                  <span
                    className={`text-body-2 ${
                      isSelected ? "text-[#6C3CFF]" : "text-[#5B5B75]"
                    }`}
                  >
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          <PromoBannerCarousel />

          {/* First-load Indicator */}
          {loadingChallenges && (
            <p className="text-center text-xs text-slate-400 py-6">
              Loading challenges...
            </p>
          )}

          {/* Empty State */}
          {!loadingChallenges && challengesList.length === 0 && (
            <p className="text-center text-xs text-slate-400 py-6">
              No challenges found.
            </p>
          )}

          {/* Challenge Cards List */}
          {!loadingChallenges && challengesList.length > 0 && (
            <div className="space-y-3.5">
              {challengesList.map((ch, idx) => {
                const badges = [
                  {
                    text: "Hot",
                    icon: "🔥",
                    grad: "from-orange-500 to-rose-500",
                  },
                  {
                    text: "Trending",
                    icon: "⭐",
                    grad: "from-amber-400 to-orange-500",
                  },
                  {
                    text: "New",
                    icon: "🔮",
                    grad: "from-purple-500 to-indigo-600",
                  },
                ];
                const badge = badges[idx % badges.length];
                const left = timeLeft(ch.enddatetime);

                return (
                  <div
                    key={ch._id}
                    className="bg-white rounded-[26px] p-3 border border-slate-100/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-md transition-all flex gap-3 sm:gap-3.5 items-stretch"
                  >
                    {/* Left: Thumbnail & Badges */}
                    <div className="relative w-[124px] h-[124px] sm:w-[136px] sm:h-[136px] shrink-0 rounded-[20px] overflow-hidden bg-slate-100">
                      {ch.image && (
                        <img
                          src={ch.image}
                          alt={ch.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                      <span
                        className={`absolute top-2 left-2 bg-gradient-to-r ${badge.grad} text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1`}
                      >
                        <span>{badge.icon}</span>
                        <span>{badge.text}</span>
                      </span>
                      {Number(ch.prize) > 0 && (
                        <span className="absolute bottom-2 left-2 bg-black/40 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <span>🏆</span>
                          <span>₹{ch.prize}</span>
                        </span>
                      )}
                    </div>

                    {/* Right: Info & Actions */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                      <div>
                        <div className="flex items-start justify-between gap-1.5">
                          <h3 className="text-h2 line-clamp-2 leading-snug break-words">
                            {ch.title}
                          </h3>
                          <button className="text-[#8B5CF6] hover:text-[#7C3AED] transition-transform cursor-pointer shrink-0">
                            <Bookmark size={18} strokeWidth={2} />
                          </button>
                        </div>

                        <p className="text-body-2 line-clamp-2">
                          {ch.description}
                        </p>
                      </div>

                      {/* Participant Limit & Time left */}
                      <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 my-1">
                        <span className="flex items-center gap-1">
                          <Users size={12} />
                          <span className="text-body-3">
                            {ch.limit > 0 ? `${ch.limit} limit` : "No limit"}
                          </span>
                        </span>
                        {left && (
                          <>
                            <span className="text-slate-300 font-normal">
                              |
                            </span>
                            <span className="flex items-center gap-1 text-slate-500">
                              <Clock size={12} />
                              <span className="text-body-3">{left}</span>
                            </span>
                          </>
                        )}
                      </div>

                      {/* BOTTOM ROW: joined count + join button */}
                      <div className="flex items-center justify-between gap-2 mt-0.5">
                        <div className="flex items-center min-w-0">
                          {ch.joinedcount > 0 ? (
                            <span className="bg-[#EDE9FE] text-[#6D28D9] text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">
                              +{ch.joinedcount} joined
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-400 font-medium italic">
                              0 joined
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedChallengeForEntry(ch);
                            setSubmissionModalOpen(true);
                          }}
                          className="bg-gradient-to-r from-[#FF3366] to-[#FF8008] hover:opacity-95 active:scale-95 text-h3 text-white px-3.5 py-1.5 rounded-full shadow-sm shadow-orange-500/20 whitespace-nowrap transition-all cursor-pointer shrink-0"
                        >
                          Join Challenge
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Infinite scroll sentinel: when this appears, the next page loads */}
              <div ref={sentinelRef} className="h-1" />

              {loadingMore && (
                <p className="text-center text-xs text-slate-400 py-3">
                  Loading more...
                </p>
              )}

              {!hasMore && !loadingMore && (
                <p className="text-center text-[11px] text-slate-400 py-3">
                  You're all caught up 🎉
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* 5. FRIENDS TAB CONTENT */}
      {activeTab === "friends" && (
        <ChallengeFriendsView
          onOpenCreationModal={() => setCreateModalOpen(true)}
        />
      )}

      {/* 6. CREATE MODAL POPUP */}
      {createModalOpen && (
        <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-[2px]">
          <div
            className="absolute inset-0"
            onClick={() => setCreateModalOpen(false)}
          />

          <div className="relative w-full max-h-[88vh] bg-[#FFFDF7] rounded-t-[36px] px-6 pt-3 pb-8 shadow-2xl z-10 overflow-y-auto no-scrollbar">
            <div
              className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-3 cursor-pointer shrink-0"
              onClick={() => setCreateModalOpen(false)}
            />

            <div className="flex items-center justify-between mb-3 text-left">
              <div>
                <h3 className="text-h1 flex items-center gap-1.5">
                  <span className="text-pink-500 text-lg">✨</span>
                  <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                    Create Challenge
                  </span>
                </h3>
                <p className="text-body-2 mt-0.5">
                  Set up your challenge and invite your friends!
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCreateModalOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200"
              >
                <X size={15} />
              </button>
            </div>

            <form
              onSubmit={handleCreateChallenge}
              className="space-y-3.5 text-left"
            >
              <div className="space-y-1">
                <label className="text-h3">Challenge Type *</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "Private", icon: "🔒", label: "Private" },
                    { id: "Public", icon: "🌍", label: "Public" },
                    { id: "Prize Winning", icon: "🏆", label: "Prize" },
                  ].map((t) => (
                    <div
                      key={t.id}
                      onClick={() => setChallengeType(t.id)}
                      className={`p-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all border ${
                        challengeType === t.id
                          ? "bg-[#F3EFFF] border-purple-400 text-purple-700 shadow-2xs font-black"
                          : "bg-[#F6F4FE] border-transparent text-slate-600 font-bold"
                      }`}
                    >
                      <span className="text-sm">{t.icon}</span>
                      <span className="text-[11px]">{t.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-h3">1. Title *</label>
                  <span className="text-[10px] text-slate-400">
                    {challengeTitle.length}/60
                  </span>
                </div>
                <input
                  type="text"
                  required
                  maxLength={60}
                  placeholder="e.g. Best Sunrise Dance 💃"
                  value={challengeTitle}
                  onChange={(e) => setChallengeTitle(e.target.value)}
                  className="w-full bg-[#F6F4FE] border-none text-xs text-slate-800 font-medium rounded-xl py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-purple-400"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-h3">2. Description *</label>
                  <span className="text-[10px] text-slate-400">
                    {challengeDesc.length}/300
                  </span>
                </div>
                <textarea
                  required
                  maxLength={300}
                  rows={2}
                  placeholder="Describe your challenge..."
                  value={challengeDesc}
                  onChange={(e) => setChallengeDesc(e.target.value)}
                  className="w-full bg-[#F6F4FE] border-none text-xs text-slate-800 font-medium rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none"
                />
              </div>

              {challengeType === "Prize Winning" && (
                <div className="space-y-1 animate-in fade-in duration-200">
                  <div className="flex justify-between items-center">
                    <label className="text-h3 text-orange-600 font-bold">
                      Prize Amount (INR ₹) *
                    </label>
                    <span className="text-[10px] font-bold text-orange-500">
                      Required
                    </span>
                  </div>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="Enter reward amount (e.g. 500)"
                    value={challengePrize}
                    onChange={(e) => setChallengePrize(e.target.value)}
                    className="w-full bg-[#F6F4FE] border border-orange-200 text-xs text-slate-800 font-medium rounded-xl py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-orange-400"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-h3">Upload Image / Video</label>
                {mediaPreview ? (
                  <div className="relative w-full h-24 rounded-xl overflow-hidden border border-purple-200 bg-slate-100 flex items-center justify-center">
                    {mediaType === "video" ? (
                      <video
                        src={mediaPreview}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={mediaPreview}
                        alt="preview"
                        className="w-full h-full object-cover"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setMediaPreview(null);
                        setMediaType("image");
                      }}
                      className="absolute top-1.5 right-1.5 bg-black/60 text-white rounded-full p-1 text-xs hover:bg-black/80 transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <label className="w-full py-2.5 px-3 bg-[#F6F4FE] border border-dashed border-purple-200 hover:border-purple-400 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors">
                    <span className="text-purple-600 text-sm">📷</span>
                    <span className="text-[11px] font-bold text-slate-600">
                      Tap to upload photo or short video
                    </span>
                    <input
                      type="file"
                      accept="image/*,video/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setMediaType(
                            file.type.startsWith("video") ? "video" : "image",
                          );
                          setMediaPreview(URL.createObjectURL(file));
                        }
                      }}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-h3">3. Define Rules</label>
                <textarea
                  rows={2}
                  placeholder="e.g. 1. Be original  2. Under 30 seconds"
                  value={challengeRules}
                  onChange={(e) => setChallengeRules(e.target.value)}
                  className="w-full bg-[#F6F4FE] border-none text-xs text-slate-800 font-medium rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-h3">4. Set Duration</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {["24 Hours", "3 Days", "7 Days", "2 Weeks"].map((dur) => (
                    <button
                      key={dur}
                      type="button"
                      onClick={() => setChallengeDuration(dur)}
                      className={`py-1.5 text-[10px] font-bold rounded-xl border transition-all cursor-pointer ${
                        challengeDuration === dur
                          ? "bg-purple-600 text-white border-purple-600 shadow-2xs"
                          : "bg-[#F6F4FE] text-slate-600 border-transparent hover:bg-slate-100"
                      }`}
                    >
                      {dur}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-h3">5. Invite Friends</label>
                  <span className="text-[10px] text-purple-600 font-bold">
                    {invitedFriends.length} selected
                  </span>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
                  {friendsList.length === 0 ? (
                    <p className="text-[11px] text-slate-400 py-1">
                      No friends found
                    </p>
                  ) : (
                    friendsList.map((f) => {
                      const isSelected = invitedFriends.includes(f._id);
                      return (
                        <div
                          key={f._id}
                          onClick={() =>
                            setInvitedFriends((prev) =>
                              prev.includes(f._id)
                                ? prev.filter((fid) => fid !== f._id)
                                : [...prev, f._id],
                            )
                          }
                          className={`flex flex-col items-center justify-center p-1.5 rounded-xl min-w-[58px] border cursor-pointer transition-all shrink-0 ${
                            isSelected
                              ? "bg-purple-100/70 border-purple-500 shadow-2xs"
                              : "bg-white border-slate-200"
                          }`}
                        >
                          <div className="relative">
                            <img
                              src={
                                f.profilepicture ||
                                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                  f.name || "User",
                                )}`
                              }
                              alt=""
                              className="w-8 h-8 rounded-full object-cover border border-slate-100"
                            />
                            {isSelected && (
                              <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-[9px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-black">
                                ✓
                              </span>
                            )}
                          </div>
                          <span className="text-[9px] font-bold text-slate-700 mt-1 truncate max-w-[52px]">
                            {f.name || f.username}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isCreating}
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-btn-lg py-3 rounded-xl shadow-md active:scale-95 transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50 mt-2"
              >
                {isCreating ? "Creating Challenge..." : "+ Create Challenge"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 7. Submission Modal */}
      <SubmissionModal
        submissionModalOpen={submissionModalOpen}
        setSubmissionModalOpen={setSubmissionModalOpen}
        selectedChallengeForEntry={selectedChallengeForEntry}
        submissionTitle={submissionTitle}
        setSubmissionTitle={setSubmissionTitle}
        submissionLink={submissionLink}
        setSubmissionLink={setSubmissionLink}
        submissionDesc={submissionDesc}
        setSubmissionDesc={setSubmissionDesc}
        handleVideoEntrySubmit={handleVideoEntrySubmit}
      />
    </div>
  );
}
