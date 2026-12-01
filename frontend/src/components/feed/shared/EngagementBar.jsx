// import React, { useState } from "react";
// import { useSelector } from "react-redux";
// import {
//   MdOutlineChatBubbleOutline,
//   MdFavorite,
//   MdFavoriteBorder,
//   MdBookmark,
//   MdBookmarkBorder,
// } from "react-icons/md";
// import { GradientEye } from "@/frontend/src/data/icons";
// import api from "../../../clientApi"; // your axios/api client
// import CommentsSheet from "./CommentsSheet";

// function formatCount(n) {
//   const num = Number(n) || 0;
//   if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
//   return String(num);
// }

// export default function EngagementBar({ post }) {
//   const { id: userId } = useSelector((state) => state.user);

//   // Local state initialized with post values
//   const [isLiked, setIsLiked] = useState(post.isLiked || false);
//   const [likesCount, setLikesCount] = useState(post.likes || 0);
//   const [isSaved, setIsSaved] = useState(post.isSaved || false);
//   const [commentsOpen, setCommentsOpen] = useState(false);
//   const [isLiking, setIsLiking] = useState(false);

//   const handleLike = async () => {
//     if (!userId || isLiking) return;

//     // 1. Optimistic Update (Immediate UI response)
//     const prevLiked = isLiked;
//     const prevCount = likesCount;

//     setIsLiked(!prevLiked);
//     setLikesCount((prev) => (prevLiked ? prev - 1 : prev + 1));
//     setIsLiking(true);

//     try {
//       // 2. Call API matching your payload structure
//       const payload = {
//         postdata: {
//           postId: post.id,
//           userId: userId,
//         },
//       };

//       const res = await api.post("/update-likes", payload);

//       // 3. Sync with exact server response if returned
//       if (res?.data?.data) {
//         setIsLiked(res.data.data.isLiked);
//         setLikesCount(res.data.data.likesCount);
//       }
//     } catch (err) {
//       // Revert if API fails
//       setIsLiked(prevLiked);
//       setLikesCount(prevCount);
//       console.error("Like request failed:", err);
//     } finally {
//       setIsLiking(false);
//     }
//   };

//   return (
//     <>
//       <div className="flex items-center justify-between pt-1.5 border-t border-slate-100 mt-1.5">
//         <div className="flex items-center gap-2.5 sm:gap-3.5">
//           {/* Views */}
//           <div className="flex items-center gap-1 text-[#5B5B75]">
//             <GradientEye size={20} />
//             <div className="flex flex-col leading-none">
//               <span className="text-[12px] font-bold text-[#14142B]">
//                 {formatCount(post.views)}
//               </span>
//               <span className="text-[10px] text-slate-400">Views</span>
//             </div>
//           </div>

//           {/* Comments */}
//           <button
//             type="button"
//             onClick={() => setCommentsOpen(true)}
//             className="flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
//           >
//             <MdOutlineChatBubbleOutline size={20} className="text-[#00D4FF] shrink-0" />
//             <div className="flex flex-col leading-none text-left">
//               <span className="text-[12px] font-bold text-[#14142B]">{post.comments}</span>
//               <span className="text-[10px] text-slate-400">Comments</span>
//             </div>
//           </button>

//     {/* Likes */}
// <button
//   type="button"
//   onClick={handleLike}
//   className="flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
// >
//   {/* Active = Filled Pink Heart, Inactive = Grey Outline Heart */}
//   {isLiked ? (
//     <MdFavorite size={20} className="text-[#FF2442] shrink-0" />
//   ) : (
//     <MdFavoriteBorder size={20} className="text-slate-400 hover:text-[#FF2442] shrink-0" />
//   )}

//   <div className="flex flex-col leading-none text-left">
//     {/* Active = Pink text, Inactive = Dark text */}
//     <span className={`text-[12px] font-bold ${isLiked ? "text-[#FF2442]" : "text-[#14142B]"}`}>
//       {likesCount}
//     </span>
//     <span className="text-[10px] text-slate-400">Likes</span>
//   </div>
// </button>
//         </div>

//         {/* Save Button */}
//         <button
//           type="button"
//           onClick={() => setIsSaved(!isSaved)}
//           className="p-0.5 text-slate-400 hover:text-[#6C3CFF] shrink-0 cursor-pointer transition-colors"
//           title="Save Post"
//         >
//           {isSaved ? (
//             <MdBookmark size={24} className="text-[#6C3CFF]" />
//           ) : (
//             <MdBookmarkBorder size={24} />
//           )}
//         </button>
//       </div>

//       <CommentsSheet
//         postId={post.id}
//         isOpen={commentsOpen}
//         onClose={() => setCommentsOpen(false)}
//       />
//     </>
//   );
// }

import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  MdOutlineChatBubbleOutline,
  MdFavorite,
  MdFavoriteBorder,
  MdBookmark,
  MdBookmarkBorder,
} from "react-icons/md";
import { GradientEye } from "@/frontend/src/data/icons";
import api from "../../../clientApi";
import CommentsSheet from "./CommentsSheet";

function formatCount(n) {
  const num = Number(n) || 0;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return String(num);
}

export default function EngagementBar({ post }) {
  const userState = useSelector((state) => state.user);
  const userId =
    userState?.id ||
    userState?._id ||
    userState?.user?.id ||
    userState?.user?._id;

  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likesCount, setLikesCount] = useState(post.likes || 0);
  const [isSaved, setIsSaved] = useState(post.isSaved || false);
  const [commentsCount, setCommentsCount] = useState(post.comments || 0);
  const [commentsOpen, setCommentsOpen] = useState(false);

  useEffect(() => {
    setIsLiked(Boolean(post.isLiked));
    setIsSaved(Boolean(post.isSaved));
    setLikesCount(post.likes || 0);
    setCommentsCount(post.comments || 0);
  }, [post]);

  // Handle Like
  const handleLike = async () => {
    if (!userId) return;
    const nextLiked = !isLiked;
    setIsLiked(nextLiked);
    setLikesCount((prev) => (nextLiked ? prev + 1 : Math.max(0, prev - 1)));

    try {
      const res = await api.post("/update-likes", {
        postdata: { postId: post.id, userId },
      });
      if (res?.data?.data) {
        setIsLiked(res.data.data.isLiked);
        setLikesCount(res.data.data.likesCount);
      }
    } catch {
      setIsLiked(!nextLiked);
      setLikesCount((prev) => (!nextLiked ? prev + 1 : Math.max(0, prev - 1)));
    }
  };

  // Handle Save
  //   const handleSave = async () => {
  //     if (!userId) return;
  //     const nextSaved = !isSaved;
  //     setIsSaved(nextSaved); // Instant UI change

  //     try {
  //       const res = await api.post("/update-saves", {
  //         postdata: { postId: post.id, userId },
  //       });
  //       if (res?.data?.data) {
  //         setIsSaved(res.data.data.isSaved);
  //       }
  //     } catch (err) {
  //       setIsSaved(!nextSaved); // Revert on failure
  //       console.error("Save error:", err);
  //     }
  //   };

  // Save handler
  const handleSave = async () => {
    if (!userId) return;

    const nextSaved = !isSaved;
    setIsSaved(nextSaved); // Instant active color toggle

    try {
      const res = await api.post("/update-saves", {
        postdata: { postId: post.id, userId },
      });
      if (res?.data?.data) {
        setIsSaved(res.data.data.isSaved);
      }
    } catch (err) {
      setIsSaved(!nextSaved); // Revert if failed
      console.error("Save error:", err);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between pt-1.5 border-t border-slate-100 mt-1.5">
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Views */}
          <div className="flex items-center gap-1 text-[#5B5B75]">
            <GradientEye size={20} />
            <div className="flex flex-col leading-none">
              <span className="text-[12px] font-bold text-[#14142B]">
                {formatCount(post.views)}
              </span>
              <span className="text-[10px] text-slate-400">Views</span>
            </div>
          </div>

          {/* Comments */}
          <button
            type="button"
            onClick={() => setCommentsOpen(true)}
            className="flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
          >
            <MdOutlineChatBubbleOutline
              size={20}
              className="text-[#00D4FF] shrink-0"
            />
            <div className="flex flex-col leading-none text-left">
              <span className="text-[12px] font-bold text-[#14142B]">
                {commentsCount}
              </span>
              <span className="text-[10px] text-slate-400">Comments</span>
            </div>
          </button>

          {/* Likes */}
          <button
            type="button"
            onClick={handleLike}
            className="flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
          >
            {isLiked ? (
              <MdFavorite size={20} className="text-[#FF2442] shrink-0" />
            ) : (
              <MdFavoriteBorder
                size={20}
                className="text-slate-400 hover:text-[#FF2442] shrink-0"
              />
            )}
            <div className="flex flex-col leading-none text-left">
              <span
                className={`text-[12px] font-bold ${isLiked ? "text-[#FF2442]" : "text-[#14142B]"}`}
              >
                {likesCount}
              </span>
              <span className="text-[10px] text-slate-400">Likes</span>
            </div>
          </button>
        </div>

        {/* Save Button (Turns purple #6C3CFF when active) */}
        {/* <button
          type="button"
          onClick={handleSave}
          className="p-0.5 text-slate-400 hover:text-[#6C3CFF] shrink-0 cursor-pointer transition-colors"
          title="Save Post"
        >
          {isSaved ? (
            <MdBookmark size={24} className="text-[#6C3CFF]" />
          ) : (
            <MdBookmarkBorder size={24} />
          )}
        </button> */}

        {/* Save Button */}
        <button
          type="button"
          onClick={handleSave}
          className="p-0.5 shrink-0 cursor-pointer transition-colors"
          title="Save Post"
        >
          {isSaved ? (
            <MdBookmark size={24} className="text-[#6C3CFF]" />
          ) : (
            <MdBookmarkBorder
              size={24}
              className="text-slate-400 hover:text-[#6C3CFF]"
            />
          )}
        </button>
      </div>

      <CommentsSheet
        postId={post.id}
        isOpen={commentsOpen}
        onClose={() => setCommentsOpen(false)}
        onCommentAdded={() => setCommentsCount((prev) => prev + 1)}
      />
    </>
  );
}
