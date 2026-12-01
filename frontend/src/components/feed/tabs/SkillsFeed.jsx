
// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import {
//   Play,
//   Brain
// } from 'lucide-react';
// import {
//   MdOutlineChatBubbleOutline,
//   MdFavorite,
//   MdFavoriteBorder,
//   MdBookmark,
//   MdBookmarkBorder,
//   MdMoreHoriz,
//   MdVerified
// } from 'react-icons/md';
// import { GradientEye } from '@/frontend/src/data/icons';
// import { fetchFeed } from '../../../store/slices/feedSlice';

// // Gradient per category so cards still look distinct without per-post design data
// const SKILL_GRADIENTS = {
//   Coding: 'from-[#10B981] to-[#059669]',
//   Chess: 'from-[#6366F1] to-[#4338CA]',
//   Music: 'from-[#F59E0B] to-[#D97706]',
//   Science: 'from-[#06B6D4] to-[#0284C7]',
//   Art: 'from-[#EC4899] to-[#8B5CF6]',
//   Robotics: 'from-[#10B981] to-[#059669]',
// };
// const DEFAULT_GRADIENT = 'from-[#6366F1] to-[#4338CA]';

// // Turns "2026-09-15T06:41:05.160Z" into "8m ago" / "3h ago" / "2d ago"
// function timeAgo(dateString) {
//   if (!dateString) return '';
//   const diffMs = Date.now() - new Date(dateString).getTime();
//   const mins = Math.floor(diffMs / 60000);
//   if (mins < 1) return 'just now';
//   if (mins < 60) return `${mins}m ago`;
//   const hours = Math.floor(mins / 60);
//   if (hours < 24) return `${hours}h ago`;
//   const days = Math.floor(hours / 24);
//   return `${days}d ago`;
// }

// // Formats 1200 -> "1.2K"
// function formatCount(n) {
//   const num = Number(n) || 0;
//   if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
//   return String(num);
// }

// // Maps a raw challenge document from the API into the shape this card renders
// function mapChallengeToPost(challenge) {
//   return {
//     id: challenge._id,
//     user: {
//       name: challenge.userId?.name || 'AlfaKidz Member',
//       avatar:
//         challenge.userId?.avatar ||
//         `https://ui-avatars.com/api/?name=${encodeURIComponent(
//           challenge.userId?.name || 'AlfaKidz'
//         )}&background=6366F1&color=fff&bold=true`,
//       timeAgo: timeAgo(challenge.createddatetime),
//     },
//     skillBadge: challenge.category || 'Skill',
//     badgeGradient: SKILL_GRADIENTS[challenge.category] || DEFAULT_GRADIENT,
//     videoUrl: challenge.videoUrl || '',
//     title: challenge.title,
//     description: challenge.description,
//     tag: `#${(challenge.category || 'Skill').replace(/\s+/g, '')}`,
//     views: formatCount(challenge.viewsCount),
//     comments: challenge.commentsCount || 0,
//     likes: challenge.likesCount || 0,
//     isLiked: false,
//     isSaved: false,
//   };
// }

// export default function SkillsFeed() {
//   const dispatch = useDispatch();
//   const items = useSelector((state) => state.feed.byTab.skills);
//   const loading = useSelector((state) => state.feed.loading);

//   // Local optimistic overrides for like/save, keyed by post id.
//   // (Persisting these to the backend needs a like/save endpoint.)
//   const [overrides, setOverrides] = useState({});

//   useEffect(() => {
//     dispatch(fetchFeed('skills'));
//   }, [dispatch]);

//   const posts = items.map(mapChallengeToPost).map((post) => ({
//     ...post,
//     ...overrides[post.id],
//   }));

//   const toggleLike = (post) => {
//     setOverrides((prev) => {
//       const current = prev[post.id] || { isLiked: post.isLiked, likes: post.likes };
//       const nextLiked = !current.isLiked;
//       return {
//         ...prev,
//         [post.id]: {
//           isLiked: nextLiked,
//           likes: nextLiked ? current.likes + 1 : current.likes - 1,
//         },
//       };
//     });
//   };

//   const toggleSave = (post) => {
//     setOverrides((prev) => {
//       const current = prev[post.id] || { isSaved: post.isSaved };
//       return {
//         ...prev,
//         [post.id]: { ...current, isSaved: !current.isSaved },
//       };
//     });
//   };

//   if (posts.length === 0 && !loading) {
//     return (
//       <div className="w-full py-16 text-center text-sm text-slate-400">
//         No skill videos yet — check back soon! 🧠
//       </div>
//     );
//   }

//   return (
//     <div className="w-full space-y-3 pb-8">
//       {posts.map((post) => (
//         <div
//           key={post.id}
//           className="rounded-[24px] p-2.5 sm:p-3 border border-slate-100 shadow-[0_6px_20px_rgba(20,20,43,0.05)] w-full bg-white"
//         >
//           {/* Main Card Flex: 42% Image / 58% Content */}
//           <div className="flex flex-row items-stretch gap-2.5 sm:gap-3.5">

//             {/* --- LEFT: VIDEO THUMBNAIL --- */}
//             <div className="relative w-[42%] aspect-[1.15/1] rounded-[18px] overflow-hidden shrink-0 select-none">
//               {/* No thumbnail image comes from the API yet, so we render a
//                   category-colored gradient block instead of a broken <img> */}
//               <div className={`w-full h-full bg-gradient-to-br ${post.badgeGradient} opacity-90`} />

//               {/* Top-Left Skill Badge */}
//               <div className={`absolute top-1.5 left-1.5 flex items-center gap-1 bg-gradient-to-r ${post.badgeGradient} text-white text-[8.5px] font-bold px-2 py-0.5 rounded-full shadow-xs`}>
//                 <Brain size={10} fill="currentColor" />
//                 <span className="leading-none">{post.skillBadge}</span>
//               </div>

//               {/* Center Play Button Overlay — links to the challenge's video/tutorial */}
//               <a
//                 href={post.videoUrl || '#'}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="absolute inset-0 m-auto w-9 h-9 rounded-full bg-black/35 backdrop-blur-[2px] border border-white/70 flex items-center justify-center text-white shadow-xs cursor-pointer hover:scale-105 active:scale-95 transition-transform"
//               >
//                 <Play size={15} fill="currentColor" className="ml-0.5" />
//               </a>
//             </div>

//             {/* --- RIGHT: TEXT & DETAILS --- */}
//             <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">

//               {/* Top Row: User Info & Menu */}
//               <div>
//                 <div className="flex items-center justify-between mb-1">
//                   <div className="flex items-center gap-1.5 min-w-0">
//                     <img
//                       src={post.user.avatar}
//                       alt={post.user.name}
//                       className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover shrink-0"
//                     />
//                     <div className="min-w-0">
//                       <div className="flex items-center gap-1">
//                         <span className="text-h3">
//                           {post.user.name}
//                         </span>
//                         <MdVerified size={13} className="text-[#6C3CFF] shrink-0" />
//                       </div>
//                       <p className="text-[9.5px] text-[#5B5B75] leading-none  ">
//                         {post.user.timeAgo}
//                       </p>
//                     </div>
//                   </div>

//                   {/* More Options */}
//                   <button className="text-slate-800 hover:text-slate-600 p-0.5 shrink-0 cursor-pointer">
//                     <MdMoreHoriz size={18} />
//                   </button>
//                 </div>

//                 {/* Main Title */}
//                 <h3 className="text-h2">
//                   {post.title}
//                 </h3>

//                 {/* Description */}
//                 <p className="desc text-[10.5px] text-slate-500 font-medium line-clamp-2 mt-0.5 leading-snug text-left">
//                   {post.description}
//                 </p>

//                 {/* Skill Tag */}
//                 {post.tag && (
//                   <div className="mt-1.5 text-left">
//                     <span className="inline-block bg-[#F2EAFE] text-[#6C3CFF] text-[11px] font-bold px-2 py-0.5 rounded-md leading-none">
//                       {post.tag}
//                     </span>
//                   </div>
//                 )}
//               </div>

//               {/* Bottom Row: Metrics & Bookmark */}
//               <div className="flex items-center justify-between pt-1.5 border-t border-slate-100 mt-1.5">
//                 <div className="flex items-center gap-2.5 sm:gap-3.5">

//                   {/* 1. Views */}
//                   <div className="flex items-center gap-1 text-[#5B5B75]">
//                     <GradientEye size={20} />
//                     <div className="flex flex-col leading-none text-left">
//                       <span className="text-[12px] font-bold text-[#14142B]">{post.views}</span>
//                       <span className="text-[10px] text-slate-400">Views</span>
//                     </div>
//                   </div>

//                   {/* 2. Comments */}
//                   <div className="flex items-center gap-1">
//                     <MdOutlineChatBubbleOutline size={20} className="text-[#00D4FF] shrink-0" />
//                     <div className="flex flex-col leading-none text-left">
//                       <span className="text-[12px] font-bold text-[#14142B]">{post.comments}</span>
//                       <span className="text-[10px] text-slate-400">Comments</span>
//                     </div>
//                   </div>

//                   {/* 3. Likes */}
//                   <button
//                     type="button"
//                     onClick={() => toggleLike(post)}
//                     className="flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
//                   >
//                     {post.isLiked ? (
//                       <MdFavorite size={20} className="text-[#FF4DC4] shrink-0" />
//                     ) : (
//                       <MdFavoriteBorder size={20} className="text-[#FF4DC4] shrink-0" />
//                     )}
//                     <div className="flex flex-col leading-none text-left">
//                       <span className="text-[12px] font-bold text-[#14142B]">
//                         {post.likes}
//                       </span>
//                       <span className="text-[10px] text-slate-400">Likes</span>
//                     </div>
//                   </button>
//                 </div>

//                 {/* 4. Bookmark */}
//                 <button
//                   type="button"
//                   onClick={() => toggleSave(post)}
//                   className="p-0.5 text-slate-400 hover:text-[#6C3CFF] shrink-0 cursor-pointer transition-colors"
//                   title="Save Post"
//                 >
//                   {post.isSaved ? (
//                     <MdBookmark size={24} className="text-[#6C3CFF]" />
//                   ) : (
//                     <MdBookmarkBorder size={24} />
//                   )}
//                 </button>

//               </div>

//             </div>

//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }



import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Play, Brain } from 'lucide-react';
import { MdMoreHoriz, MdVerified } from 'react-icons/md';
import { fetchFeed } from '../../../store/slices/feedSlice';
import EngagementBar from '../shared/EngagementBar'; // adjust path if needed
import api from '../../../clientApi'; // your API client

// Gradient per category so cards still look distinct without per-post design data
const SKILL_GRADIENTS = {
  Coding: 'from-[#10B981] to-[#059669]',
  Chess: 'from-[#6366F1] to-[#4338CA]',
  Music: 'from-[#F59E0B] to-[#D97706]',
  Science: 'from-[#06B6D4] to-[#0284C7]',
  Art: 'from-[#EC4899] to-[#8B5CF6]',
  Robotics: 'from-[#10B981] to-[#059669]',
};
const DEFAULT_GRADIENT = 'from-[#6366F1] to-[#4338CA]';

// Turns "2026-09-15T06:41:05.160Z" into "8m ago" / "3h ago" / "2d ago"
function timeAgo(dateString) {
  if (!dateString) return '';
  const diffMs = Date.now() - new Date(dateString).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

// Formats 1200 -> "1.2K"
function formatCount(n) {
  const num = Number(n) || 0;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return String(num);
}

// Maps a raw challenge document from the API into the shape this card renders
function mapChallengeToPost(challenge) {
  return {
    id: challenge._id,
    user: {
      name: challenge.userId?.name || 'AlfaKidz Member',
      avatar:
        challenge.userId?.avatar ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(
          challenge.userId?.name || 'AlfaKidz'
        )}&background=6366F1&color=fff&bold=true`,
      timeAgo: timeAgo(challenge.createddatetime),
    },
    skillBadge: challenge.category || 'Skill',
    badgeGradient: SKILL_GRADIENTS[challenge.category] || DEFAULT_GRADIENT,
    videoUrl: challenge.videoUrl || '',
    title: challenge.title,
    description: challenge.description,
    tag: `#${(challenge.category || 'Skill').replace(/\s+/g, '')}`,
    views: formatCount(challenge.viewsCount),
    comments: challenge.commentsCount || 0,
    likes: challenge.likesCount || 0,
    isLiked: challenge.isLiked || false, // 👈 Preserves server like status
    isSaved: challenge.isSaved || false, // 👈 Preserves server save status
  };
}

export default function SkillsFeed() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.feed.byTab.skills) || [];
  const loading = useSelector((state) => state.feed.loading);

  const userState = useSelector((state) => state.user);
  const userId = userState?.id || userState?._id || userState?.user?.id || userState?.user?._id;

  useEffect(() => {
    dispatch(fetchFeed('skills'));
  }, [dispatch]);

  const posts = items.map(mapChallengeToPost);

  // Increments views on backend & opens video
  const handleContentClick = async (post) => {
    if (post.videoUrl) {
      window.open(post.videoUrl, '_blank', 'noopener,noreferrer');
    }

    try {
      await api.post('/update-views', {
        postdata: {
          postId: post.id,
          userId: userId,
        },
      });
    } catch (err) {
      console.error('Failed to update views:', err);
    }
  };

  if (posts.length === 0 && !loading) {
    return (
      <div className="w-full py-16 text-center text-sm text-slate-400">
        No skill videos yet — check back soon! 🧠
      </div>
    );
  }

  return (
    <div className="w-full space-y-3 pb-8">
      {posts.map((post) => (
        <div
          key={post.id}
          className="rounded-[24px] p-2.5 sm:p-3 border border-slate-100 shadow-[0_6px_20px_rgba(20,20,43,0.05)] w-full bg-white"
        >
          {/* Main Card Flex: 42% Image / 58% Content */}
          <div className="flex flex-row items-stretch gap-2.5 sm:gap-3.5">

            {/* --- LEFT: VIDEO THUMBNAIL --- */}
            <div className="relative w-[42%] aspect-[1.15/1] rounded-[18px] overflow-hidden shrink-0 select-none">
              <div className={`w-full h-full bg-gradient-to-br ${post.badgeGradient} opacity-90`} />

              {/* Top-Left Skill Badge */}
              <div className={`absolute top-1.5 left-1.5 flex items-center gap-1 bg-gradient-to-r ${post.badgeGradient} text-white text-[8.5px] font-bold px-2 py-0.5 rounded-full shadow-xs`}>
                <Brain size={10} fill="currentColor" />
                <span className="leading-none">{post.skillBadge}</span>
              </div>

              {/* Center Play Button Overlay */}
              <button
                type="button"
                onClick={() => handleContentClick(post)}
                className="absolute inset-0 m-auto w-9 h-9 rounded-full bg-black/35 backdrop-blur-[2px] border border-white/70 flex items-center justify-center text-white shadow-xs cursor-pointer hover:scale-105 active:scale-95 transition-transform"
              >
                <Play size={15} fill="currentColor" className="ml-0.5" />
              </button>
            </div>

            {/* --- RIGHT: TEXT & DETAILS --- */}
            <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">

              {/* Top Row: User Info & Menu */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <img
                      src={post.user.avatar}
                      alt={post.user.name}
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-h3">
                          {post.user.name}
                        </span>
                        <MdVerified size={13} className="text-[#6C3CFF] shrink-0" />
                      </div>
                      <p className="text-[9.5px] text-[#5B5B75] leading-none">
                        {post.user.timeAgo}
                      </p>
                    </div>
                  </div>

                  {/* More Options */}
                  <button className="text-slate-800 hover:text-slate-600 p-0.5 shrink-0 cursor-pointer">
                    <MdMoreHoriz size={18} />
                  </button>
                </div>

                {/* Main Title */}
                <h3 
                  onClick={() => handleContentClick(post)}
                  className="text-h2 cursor-pointer hover:text-[#6C3CFF] transition-colors"
                >
                  {post.title}
                </h3>

                {/* Description */}
                <p className="desc text-[10.5px] text-slate-500 font-medium line-clamp-2 mt-0.5 leading-snug text-left">
                  {post.description}
                </p>

                {/* Skill Tag */}
                {post.tag && (
                  <div className="mt-1.5 text-left">
                    <span className="inline-block bg-[#F2EAFE] text-[#6C3CFF] text-[11px] font-bold px-2 py-0.5 rounded-md leading-none">
                      {post.tag}
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom Row: Shared EngagementBar (Likes, Saves, Comments, Views) */}
              <EngagementBar post={post} />

            </div>

          </div>
        </div>
      ))}
    </div>
  );
}