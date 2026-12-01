

// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { X, Send } from "lucide-react";
// import { fetchComments, addComment } from "../../../store/slices/commentsSlice";

// export default function CommentsSheet({ postId, isOpen, onClose, onCommentAdded }) {
//   const dispatch = useDispatch();
//   const userState = useSelector((state) => state.user);
//   const userId = userState?.id || userState?._id || userState?.user?.id || userState?.user?._id;

//   const thread = useSelector((state) => state.comments.byPost[postId]);
//   const [text, setText] = useState("");

//   useEffect(() => {
//     if (isOpen && postId) {
//       dispatch(fetchComments(postId));
//     }
//   }, [isOpen, postId, dispatch]);

//   if (!isOpen) return null;

//   const items = thread?.items || [];
//   const loading = thread?.loading;

//   const handleSend = () => {
//     const trimmed = text.trim();
//     if (!trimmed || !userId) return;

//     dispatch(addComment({ postId, userId, comments: trimmed }));
//     if (onCommentAdded) onCommentAdded();
//     setText("");
//   };

//   return (
//     /* Changed back to absolute inset-0 so it locks directly inside the mobile screen */
//     <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px]">
//       <div className="absolute inset-0" onClick={onClose} />

//       {/* Removed 'max-w-md' and kept 'w-full' so it spans edge-to-edge exactly like Image 1 */}
//       <div className="relative w-full max-h-[75%] bg-white rounded-t-[28px] px-4 pt-3 pb-3 shadow-2xl z-10 flex flex-col overflow-hidden">
        
//         {/* Top Drag Handle */}
//         <div
//           className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-2 cursor-pointer shrink-0"
//           onClick={onClose}
//         />

//         {/* Header */}
//         <div className="flex items-center justify-between pb-2 border-b border-slate-100 shrink-0">
//           <h3 className="text-sm font-bold text-slate-800">Comments</h3>
//           <button
//             onClick={onClose}
//             className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-200 transition-colors"
//           >
//             <X size={15} />
//           </button>
//         </div>

//         {/* Comments List */}
//         <div className="flex-1 overflow-y-auto py-2 space-y-3">
//           {loading && (
//             <p className="text-xs text-slate-400 text-center py-4">Loading comments...</p>
//           )}

//           {!loading && items.length === 0 && (
//             <p className="text-xs text-slate-400 text-center py-8">
//               No comments yet — be the first! 💬
//             </p>
//           )}

//           {items.map((c) => (
//             <div key={c._id} className="flex items-start gap-2">
//               <img
//                 src={
//                   c.userId?.avatar ||
//                   c.userId?.profilepicture ||
//                   `https://ui-avatars.com/api/?name=${encodeURIComponent(
//                     c.userId?.name || "User"
//                   )}`
//                 }
//                 alt=""
//                 className="w-7 h-7 rounded-full object-cover shrink-0"
//               />
//               <div className="bg-slate-50 rounded-xl px-3 py-2 flex-1">
//                 <p className="text-xs font-bold text-slate-800">{c.userId?.name || "Member"}</p>
//                 <p className="text-xs text-slate-600 mt-0.5">{c.comments}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Composer */}
//         <div className="pt-2 border-t border-slate-100 shrink-0 flex items-center gap-2">
//           <input
//             type="text"
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleSend()}
//             placeholder="Add a comment..."
//             className="flex-1 bg-[#F6F4FE] border-none text-xs rounded-full py-2.5 px-4 focus:outline-none focus:ring-1 focus:ring-orange-400"
//           />
//           <button
//             onClick={handleSend}
//             disabled={!text.trim()}
//             className="w-9 h-9 rounded-full bg-gradient-to-r from-orange-500 to-pink-600 text-white flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer"
//           >
//             <Send size={15} />
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, Send, CornerDownRight, Smile } from "lucide-react";
import { fetchComments, addComment } from "../../../store/slices/commentsSlice";

// Popular quick emojis
const QUICK_EMOJIS = ["❤️", "🔥", "👏", "😂", "😍", "🎉", "🙌", "✨", "💯"];

export default function CommentsSheet({ postId, isOpen, onClose, onCommentAdded }) {
  const dispatch = useDispatch();
  const inputRef = useRef(null);
  
  const userState = useSelector((state) => state.user);
  const userId = userState?.id || userState?._id;

  const thread = useSelector((state) => state.comments.byPost[postId]);
  const [text, setText] = useState("");
  const [replyingTo, setReplyingTo] = useState(null); // { commentId, name }
  const [showEmojis, setShowEmojis] = useState(true); // Toggle emoji bar

  useEffect(() => {
    if (isOpen && postId) {
      dispatch(fetchComments(postId));
    }
  }, [isOpen, postId, dispatch]);

  if (!isOpen) return null;

  const items = thread?.items || [];
  const loading = thread?.loading;

  const handleReplyClick = (comment) => {
    setReplyingTo({
      commentId: comment._id,
      name: comment.userId?.name || "User",
    });
    inputRef.current?.focus();
  };

  const cancelReply = () => {
    setReplyingTo(null);
  };

  // 👈 Add Emoji to text
  const handleEmojiClick = (emoji) => {
    setText((prev) => prev + emoji);
    inputRef.current?.focus();
  };

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || !userId) return;

    dispatch(
      addComment({
        postId,
        userId,
        comments: trimmed,
        parentId: replyingTo ? replyingTo.commentId : null,
      })
    );

    if (onCommentAdded) onCommentAdded();
    setText("");
    setReplyingTo(null);
  };

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px]">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-h-[82%] bg-white rounded-t-[28px] px-4 pt-3 pb-3 shadow-2xl z-10 flex flex-col overflow-hidden">
        
        {/* Drag Handle */}
        <div
          className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-2 cursor-pointer shrink-0"
          onClick={onClose}
        />

        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 shrink-0">
          <h3 className="text-sm font-bold text-slate-800">Comments</h3>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Comments & Replies List */}
        <div className="flex-1 overflow-y-auto py-2 space-y-3">
          {loading && (
            <p className="text-xs text-slate-400 text-center py-4">Loading comments...</p>
          )}

          {!loading && items.length === 0 && (
            <p className="text-xs text-slate-400 text-center py-8">
              No comments yet — be the first! 💬
            </p>
          )}

          {items.map((c) => (
            <div key={c._id} className="space-y-2">
              {/* Main Comment */}
              <div className="flex items-start gap-2.5">
                <img
                  src={
                    c.userId?.profilepicture ||
                    c.userId?.avatar ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(c.userId?.name || "User")}`
                  }
                  alt=""
                  className="w-8 h-8 rounded-full object-cover shrink-0 border border-slate-100"
                />
                <div className="flex-1">
                  <div className="bg-slate-50 rounded-2xl px-3.5 py-2.5">
                    <p className="text-xs font-bold text-slate-800">{c.userId?.name || "Member"}</p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{c.comments}</p>
                  </div>
                  <button
                    onClick={() => handleReplyClick(c)}
                    className="text-[11px] font-semibold text-slate-400 hover:text-orange-500 mt-1 ml-2 transition-colors"
                  >
                    Reply
                  </button>
                </div>
              </div>

              {/* Nested Replies */}
              {c.replies && c.replies.length > 0 && (
                <div className="ml-9 space-y-2 border-l-2 border-slate-100 pl-3">
                  {c.replies.map((reply) => (
                    <div key={reply._id} className="flex items-start gap-2">
                      <img
                        src={
                          reply.userId?.profilepicture ||
                          reply.userId?.avatar ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(reply.userId?.name || "User")}`
                        }
                        alt=""
                        className="w-6 h-6 rounded-full object-cover shrink-0 border border-slate-100"
                      />
                      <div className="bg-slate-50/80 rounded-xl px-3 py-1.5 flex-1">
                        <p className="text-[11px] font-bold text-slate-800">{reply.userId?.name || "Member"}</p>
                        <p className="text-xs text-slate-600 leading-snug">{reply.comments}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Replying Banner */}
        {replyingTo && (
          <div className="flex items-center justify-between px-3 py-1.5 bg-orange-50 rounded-lg text-xs text-orange-700 mb-2 shrink-0">
            <span className="flex items-center gap-1.5 text-[11px]">
              <CornerDownRight size={13} />
              Replying to <span className="font-bold">@{replyingTo.name}</span>
            </span>
            <button onClick={cancelReply} className="hover:opacity-75">
              <X size={13} />
            </button>
          </div>
        )}

        {/* 👈 Quick Emoji Bar */}
        {showEmojis && (
          <div className="flex items-center justify-between py-1.5 px-2 bg-slate-50 rounded-xl mb-2 shrink-0 overflow-x-auto no-scrollbar">
            {QUICK_EMOJIS.map((emoji, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleEmojiClick(emoji)}
                className="text-lg hover:scale-125 active:scale-95 transition-transform duration-150 p-1"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}

        {/* Input Box */}
        <div className="pt-2 border-t border-slate-100 shrink-0 flex items-center gap-2">
          {/* Toggle Emoji Bar */}
          <button
            type="button"
            onClick={() => setShowEmojis(!showEmojis)}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              showEmojis ? "text-orange-500 bg-orange-50" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Smile size={18} />
          </button>

          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder={replyingTo ? `Reply to ${replyingTo.name}...` : "Add a comment..."}
            className="flex-1 bg-[#F6F4FE] border-none text-xs rounded-full py-2.5 px-4 focus:outline-none focus:ring-1 focus:ring-orange-400"
          />
          <button
            onClick={handleSend}
            disabled={!text.trim()}
            className="w-9 h-9 rounded-full bg-gradient-to-r from-orange-500 to-pink-600 text-white flex items-center justify-center shrink-0 disabled:opacity-40 cursor-pointer shadow-sm hover:opacity-95"
          >
            <Send size={15} />
          </button>
        </div>

      </div>
    </div>
  );
}