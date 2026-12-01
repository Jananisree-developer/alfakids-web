// import React from "react";
// import {
//   X,
//   ChevronRight,
//   Link2,
//   ShieldCheck,
//   Send,
//   Users,
//   Clock,
// } from "lucide-react";
// import { useLinkThumbnailModeration } from "../../hooks/Uselinkthumbnailmoderation";

// export default function SubmissionModal({
//   submissionModalOpen,
//   setSubmissionModalOpen,
//   selectedChallengeForEntry,
//   submissionTitle,
//   setSubmissionTitle,
//   submissionLink,
//   setSubmissionLink,
//   submissionDesc,
//   setSubmissionDesc,
//   handleVideoEntrySubmit,
// }) {
//   const {
//     status: modStatus,
//     result: modResult,
//     checkLink,
//     reset: resetModeration,
//   } = useLinkThumbnailModeration
//     ? useLinkThumbnailModeration()
//     : { status: "idle", result: null, checkLink: () => {}, reset: () => {} };

//   if (!submissionModalOpen) return null;

//   const challenge = selectedChallengeForEntry || {
//     title: "Sunrise Dance 🌅",
//     description:
//       "Start your day with energy and show off your best sunrise dance moves! Creativity, vibes and fun – that's what we want! Record your dance in the morning light and inspire others.",
//     image:
//       "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&auto=format&fit=crop&q=80",
//     views: "12.5K",
//     joinedCount: "2300",
//     endsIn: "12h 45m",
//   };

//   const displayImage =
//     challenge.image ||
//     challenge.imageUrl ||
//     "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&auto=format&fit=crop&q=80";

//   const handleSubmitWithModeration = async (e) => {
//     e.preventDefault();

//     let outcome = modResult;
//     if (!outcome || modStatus === "idle") {
//       if (checkLink) outcome = await checkLink(submissionLink);
//     }

//     if (outcome?.moderationStatus === "checked-flagged") {
//       alert("⚠️ This video cannot be submitted because it was flagged.");
//       return;
//     }

//     handleVideoEntrySubmit(e);
//   };

//   return (
//     <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200">
//       {/* Backdrop click to close */}
//       <div
//         className="absolute inset-0"
//         onClick={() => setSubmissionModalOpen(false)}
//       />

//       {/* Modal Card - Glued to bottom of phone frame */}
//       <div className="relative w-full max-h-[88%]  bg-white rounded-t-[32px] px-5 pt-3 pb-4 shadow-2xl z-10 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
//         {/* Grey Top Pull Handle */}
//         <div
//           className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-2 cursor-pointer shrink-0"
//           onClick={() => setSubmissionModalOpen(false)}
//         />

//         {/* Header Close Button */}
//         <div className="relative flex justify-end shrink-0 pb-1">
//           <button
//             type="button"
//             onClick={() => setSubmissionModalOpen(false)}
//             className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
//           >
//             <X size={16} />
//           </button>
//         </div>

//         {/* Scrollable Form */}
//         <form
//           onSubmit={handleSubmitWithModeration}
//           className="flex flex-col flex-1 min-h-0 overflow-hidden text-left"
//         >
//           <div className="flex-1 min-h-0 overflow-y-auto space-y-3.5 p-1 [scrollbar-width:thin] text-left">
//             {/* Top Challenge Card with Image, Badges & Stats */}
//             <div className="flex items-start gap-3.5">
//               <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 shadow-xs bg-slate-100">
//                 <img
//                   src={displayImage}
//                   alt={challenge.title}
//                   onError={(e) => {
//                     e.currentTarget.src =
//                       "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&auto=format&fit=crop&q=80";
//                   }}
//                   className="w-full h-full object-cover"
//                 />
//                 <span className="absolute top-1.5 left-1.5 bg-[#FF4500] text-white text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-xs">
//                   🔥 Hot
//                 </span>
//                 <span className="absolute bottom-1.5 left-1.5 bg-black/60 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-1">
//                   👁 {challenge.views || "12.5K"}
//                 </span>
//               </div>

//               {/* Title & Stats */}
//               <div className="flex-1 min-w-0 pt-0.5">
//                 <h3 className="text-lg font-black text-slate-900 leading-tight truncate">
//                   {challenge.title}
//                 </h3>
//                 <p className="text-[11px] text-slate-500 font-medium mt-1 leading-snug line-clamp-2">
//                   {challenge.description ||
//                     "Show us your best sunrise dance move!"}
//                 </p>

//                 {/* Joined & Time */}
//                 <div className="flex items-center gap-2 mt-2 text-[#E11D48] text-xs font-extrabold">
//                   <span className="flex items-center gap-1">
//                     <Users size={13} className="stroke-[2.5]" />
//                     {challenge.joinedCount || "2300"} joined
//                   </span>
//                   <span className="text-slate-300 font-normal">|</span>
//                   <span className="flex items-center gap-1">
//                     <Clock size={13} className="stroke-[2.5]" />
//                     {challenge.endsIn || "12h 45m"}
//                   </span>
//                 </div>

//                 {/* Avatars */}
//                 <div className="flex items-center mt-2">
//                   <div className="flex -space-x-1.5">
//                     <img
//                       className="w-5 h-5 rounded-full border-2 border-white object-cover"
//                       src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80"
//                       alt="avatar"
//                     />
//                     <img
//                       className="w-5 h-5 rounded-full border-2 border-white object-cover"
//                       src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80"
//                       alt="avatar"
//                     />
//                     <img
//                       className="w-5 h-5 rounded-full border-2 border-white object-cover"
//                       src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=80"
//                       alt="avatar"
//                     />
//                   </div>
//                   <span className="text-[10px] font-black text-slate-600 bg-slate-100 rounded-full px-2 py-0.5 ml-2">
//                     +1.3K
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* About this challenge Box */}
//             <div className="bg-[#F6F4FE] rounded-2xl p-3 border border-purple-100/60">
//               <div className="flex items-center justify-between pb-1">
//                 <div className="flex items-center gap-1.5 text-xs font-black text-slate-800">
//                   <span className="text-purple-600 text-sm">📄</span>
//                   <span>About this challenge</span>
//                 </div>
//                 <button
//                   type="button"
//                   className="text-purple-600 text-xs font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
//                 >
//                   View Rules <ChevronRight size={13} />
//                 </button>
//               </div>
//               <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-medium">
//                 {challenge.description ||
//                   "Start your day with energy and show off your best moves! Creativity, vibes, and fun."}
//               </p>
//             </div>

//             {/* Section Header */}
//             <div>
//               <h4 className="text-sm font-black text-slate-900">
//                 Submit Your Entry
//               </h4>
//             </div>

//             {/* Title */}
//             <div className="space-y-1">
//               <label className="text-xs font-black text-slate-800 block">
//                 Title <span className="text-red-500">*</span>
//               </label>
//               <div className="relative flex items-center">
//                 <input
//                   type="text"
//                   required
//                   maxLength={60}
//                   placeholder="Enter a catchy title for your video"
//                   value={submissionTitle}
//                   onChange={(e) => setSubmissionTitle(e.target.value)}
//                   className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3 pr-12 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400"
//                 />
//                 <span className="absolute right-3 text-[10px] font-medium text-slate-400">
//                   {submissionTitle.length}/60
//                 </span>
//               </div>
//             </div>

//             {/* Video Link */}
//             <div className="space-y-1">
//               <label className="text-xs font-black text-slate-800 block">
//                 Upload Video Link <span className="text-red-500">*</span>
//               </label>
//               <div className="relative flex items-center">
//                 <Link2 size={15} className="absolute left-3 text-slate-400" />
//                 <input
//                   type="url"
//                   required
//                   placeholder="Paste your video link here (YouTube, Instagram, etc.)"
//                   value={submissionLink}
//                   onChange={(e) => {
//                     setSubmissionLink(e.target.value);
//                     if (resetModeration) resetModeration();
//                   }}
//                   onBlur={() =>
//                     submissionLink && checkLink && checkLink(submissionLink)
//                   }
//                   className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-8 pr-3 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400"
//                 />
//               </div>
//               <p className="text-[10px] text-slate-400 mt-0.5">
//                 Make sure your video is public so others can view it.
//               </p>

//               {/* Moderation Feedback */}
//               {modStatus === "checking" && (
//                 <p className="text-[11px] text-purple-500 pl-1 font-semibold">
//                   Checking link…
//                 </p>
//               )}
//               {modResult?.moderationStatus === "checked-safe" && (
//                 <p className="text-[11px] text-emerald-600 pl-1 font-semibold">
//                   ✓ Thumbnail passed check
//                 </p>
//               )}
//               {modResult?.moderationStatus === "checked-flagged" && (
//                 <p className="text-[11px] text-red-600 pl-1 font-semibold">
//                   ✗ This video can't be submitted — flagged content
//                 </p>
//               )}
//             </div>

//             {/* Description */}
//             <div className="space-y-1">
//               <label className="text-xs font-black text-slate-800 block">
//                 Video Description <span className="text-red-500">*</span>
//               </label>
//               <div className="relative">
//                 <textarea
//                   required
//                   rows={3}
//                   maxLength={300}
//                   placeholder="Tell us about your entry, your inspiration, or anything you want to share..."
//                   value={submissionDesc}
//                   onChange={(e) => setSubmissionDesc(e.target.value)}
//                   className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400 resize-none"
//                 />
//                 <span className="block text-right text-[10px] font-medium text-slate-400 pr-1">
//                   {submissionDesc.length}/300
//                 </span>
//               </div>
//             </div>

//             {/* Confirmation Banner */}
//             <div className="bg-[#ECE7FE]/70 border border-purple-200/50 rounded-xl py-2 px-3 flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#6D28D9]">
//               <ShieldCheck size={16} className="text-purple-600 shrink-0" />
//               <span>
//                 By submitting, you confirm that this is your original work.
//               </span>
//             </div>
//           </div>

//           {/* Action Button */}
//           <div className="pt-2.5 shrink-0 bg-white">
//             <button
//               type="submit"
//               disabled={
//                 modResult?.moderationStatus === "checked-flagged" ||
//                 modStatus === "checking"
//               }
//               className="w-full bg-gradient-to-r from-[#FF2E56] via-[#FF5E36] to-[#FF8C00] hover:opacity-95 active:scale-98 text-white font-black text-xs py-3.5 rounded-2xl shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <Send size={14} className="rotate-45" />
//               <span>Submit Your Entry</span>
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// import React, { useState } from "react";
// import {
//   X,
//   ChevronRight,
//   ChevronDown,
//   Link2,
//   ShieldCheck,
//   Send,
//   Users,
//   Clock,
//   Award,
// } from "lucide-react";
// import { useLinkThumbnailModeration } from "../../hooks/Uselinkthumbnailmoderation";

// export default function SubmissionModal({
//   submissionModalOpen,
//   setSubmissionModalOpen,
//   selectedChallengeForEntry,
//   submissionTitle,
//   setSubmissionTitle,
//   submissionLink,
//   setSubmissionLink,
//   submissionDesc,
//   setSubmissionDesc,
//   handleVideoEntrySubmit,
// }) {
//   const [showRules, setShowRules] = useState(false);

//   const {
//     status: modStatus,
//     result: modResult,
//     checkLink,
//     reset: resetModeration,
//   } = useLinkThumbnailModeration
//     ? useLinkThumbnailModeration()
//     : { status: "idle", result: null, checkLink: () => {}, reset: () => {} };

//   if (!submissionModalOpen) return null;

//   const challenge = selectedChallengeForEntry || {};
//   const title = challenge.title || "Challenge Entry";
//   const description =
//     challenge.description || "Show us your best creative moves!";
//   const rules = challenge.rules || "1. Be original. 2. Positive & safe content.";
//   const duration = challenge.duration || "7 Days";
//   const participantsCount =
//     challenge.participantsCount || challenge.joinedCount || 0;
//   const participantLimit = challenge.participantLimit || 50;
//   const viewsCount = challenge.viewsCount || challenge.views || 0;
//   const prizeType = challenge.prizeType;
//   const prizeAmount = challenge.prizeAmount || 0;

//   // Image with category fallback
//   const displayImage =
//     challenge.image ||
//     challenge.imageUrl ||
//     (challenge.videoUrl && challenge.videoUrl.startsWith("http")
//       ? "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&auto=format&fit=crop&q=80"
//       : "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&auto=format&fit=crop&q=80");

//   const handleSubmitWithModeration = async (e) => {
//     e.preventDefault();

//     let outcome = modResult;
//     if (!outcome || modStatus === "idle") {
//       if (checkLink) outcome = await checkLink(submissionLink);
//     }

//     if (outcome?.moderationStatus === "checked-flagged") {
//       alert("⚠️ This video cannot be submitted because it was flagged.");
//       return;
//     }

//     handleVideoEntrySubmit(e);
//   };

//   return (
//     <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200">
//       {/* Backdrop click to close */}
//       <div
//         className="absolute inset-0"
//         onClick={() => setSubmissionModalOpen(false)}
//       />

//       {/* Modal Card */}
//       <div className="relative w-full max-h-[88%] bg-white rounded-t-[32px] px-5 pt-3 pb-4 shadow-2xl z-10 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
//         {/* Grey Top Pull Handle */}
//         <div
//           className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-2 cursor-pointer shrink-0"
//           onClick={() => setSubmissionModalOpen(false)}
//         />

//         {/* Header Close Button */}
//         <div className="relative flex justify-end shrink-0 pb-1">
//           <button
//             type="button"
//             onClick={() => setSubmissionModalOpen(false)}
//             className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
//           >
//             <X size={16} />
//           </button>
//         </div>

//         {/* Scrollable Form */}
//         <form
//           onSubmit={handleSubmitWithModeration}
//           className="flex flex-col flex-1 min-h-0 overflow-hidden text-left"
//         >
//           <div className="flex-1 min-h-0 overflow-y-auto space-y-3.5 p-1 [scrollbar-width:thin] text-left">
//             {/* Top Challenge Card */}
//             <div className="flex items-start gap-3.5">
//               <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 shadow-xs bg-slate-100">
//                 <img
//                   src={displayImage}
//                   alt={title}
//                   onError={(e) => {
//                     e.currentTarget.src =
//                       "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&auto=format&fit=crop&q=80";
//                   }}
//                   className="w-full h-full object-cover"
//                 />
//                 <span className="absolute top-1.5 left-1.5 bg-[#FF4500] text-white text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-xs">
//                   🔥 Active
//                 </span>
//                 <span className="absolute bottom-1.5 left-1.5 bg-black/60 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-1">
//                   👁 {viewsCount}
//                 </span>
//               </div>

//               {/* Title & Live Stats */}
//               <div className="flex-1 min-w-0 pt-0.5">
//                 <h3 className="text-lg font-black text-slate-900 leading-tight truncate">
//                   {title}
//                 </h3>
//                 <p className="text-[11px] text-slate-500 font-medium mt-1 leading-snug line-clamp-2">
//                   {description}
//                 </p>

//                 {/* Joined & Duration */}
//                 <div className="flex items-center gap-2 mt-2 text-[#E11D48] text-xs font-extrabold">
//                   <span className="flex items-center gap-1">
//                     <Users size={13} className="stroke-[2.5]" />
//                     {participantsCount}/{participantLimit} joined
//                   </span>
//                   <span className="text-slate-300 font-normal">|</span>
//                   <span className="flex items-center gap-1">
//                     <Clock size={13} className="stroke-[2.5]" />
//                     {duration}
//                   </span>
//                 </div>

//                 {/* Prize Badge if exists */}
//                 {prizeType && prizeType !== "None" && (
//                   <div className="flex items-center gap-1 mt-1.5 text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md w-fit">
//                     <Award size={12} />
//                     <span>
//                       {prizeType}: {prizeAmount > 0 ? `₹${prizeAmount}` : "Unlocked"}
//                     </span>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* About this challenge & Rules Toggle Box */}
//             <div className="bg-[#F6F4FE] rounded-2xl p-3 border border-purple-100/60">
//               <div className="flex items-center justify-between pb-1">
//                 <div className="flex items-center gap-1.5 text-xs font-black text-slate-800">
//                   <span className="text-purple-600 text-sm">📄</span>
//                   <span>About this challenge</span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => setShowRules(!showRules)}
//                   className="text-purple-600 text-xs font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
//                 >
//                   <span>{showRules ? "Hide Rules" : "View Rules"}</span>
//                   {showRules ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
//                 </button>
//               </div>

//               <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-medium">
//                 {description}
//               </p>

//               {/* 👈 Dynamic Rules Content */}
//               {showRules && (
//                 <div className="mt-2 pt-2 border-t border-purple-100/80 text-[11px] text-purple-900 bg-white/70 p-2 rounded-xl">
//                   <strong className="block mb-0.5 text-purple-700">Rules:</strong>
//                   <p className="whitespace-pre-line leading-relaxed">{rules}</p>
//                 </div>
//               )}
//             </div>

//             {/* Section Header */}
//             <div>
//               <h4 className="text-sm font-black text-slate-900">
//                 Submit Your Entry
//               </h4>
//             </div>

//             {/* Title Input */}
//             <div className="space-y-1">
//               <label className="text-xs font-black text-slate-800 block">
//                 Title <span className="text-red-500">*</span>
//               </label>
//               <div className="relative flex items-center">
//                 <input
//                   type="text"
//                   required
//                   maxLength={60}
//                   placeholder="Enter a catchy title for your video"
//                   value={submissionTitle}
//                   onChange={(e) => setSubmissionTitle(e.target.value)}
//                   className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3 pr-12 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400"
//                 />
//                 <span className="absolute right-3 text-[10px] font-medium text-slate-400">
//                   {submissionTitle.length}/60
//                 </span>
//               </div>
//             </div>

//             {/* Video Link Input */}
//             <div className="space-y-1">
//               <label className="text-xs font-black text-slate-800 block">
//                 Upload Video Link <span className="text-red-500">*</span>
//               </label>
//               <div className="relative flex items-center">
//                 <Link2 size={15} className="absolute left-3 text-slate-400" />
//                 <input
//                   type="url"
//                   required
//                   placeholder="Paste your video link here (YouTube, Instagram, MP4, etc.)"
//                   value={submissionLink}
//                   onChange={(e) => {
//                     setSubmissionLink(e.target.value);
//                     if (resetModeration) resetModeration();
//                   }}
//                   onBlur={() =>
//                     submissionLink && checkLink && checkLink(submissionLink)
//                   }
//                   className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-8 pr-3 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400"
//                 />
//               </div>
//               <p className="text-[10px] text-slate-400 mt-0.5">
//                 Make sure your video is public so others can view it.
//               </p>

//               {/* Moderation Feedback */}
//               {modStatus === "checking" && (
//                 <p className="text-[11px] text-purple-500 pl-1 font-semibold">
//                   Checking link…
//                 </p>
//               )}
//               {modResult?.moderationStatus === "checked-safe" && (
//                 <p className="text-[11px] text-emerald-600 pl-1 font-semibold">
//                   ✓ Content verified safe for AlfaKidz!
//                 </p>
//               )}
//               {modResult?.moderationStatus === "checked-flagged" && (
//                 <p className="text-[11px] text-red-600 pl-1 font-semibold">
//                   ✗ This video cannot be submitted — flagged content
//                 </p>
//               )}
//             </div>

//             {/* Description Input */}
//             <div className="space-y-1">
//               <label className="text-xs font-black text-slate-800 block">
//                 Video Description <span className="text-red-500">*</span>
//               </label>
//               <div className="relative">
//                 <textarea
//                   required
//                   rows={3}
//                   maxLength={300}
//                   placeholder="Tell us about your entry, your inspiration, or anything you want to share..."
//                   value={submissionDesc}
//                   onChange={(e) => setSubmissionDesc(e.target.value)}
//                   className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400 resize-none"
//                 />
//                 <span className="block text-right text-[10px] font-medium text-slate-400 pr-1">
//                   {submissionDesc.length}/300
//                 </span>
//               </div>
//             </div>

//             {/* Confirmation Banner */}
//             <div className="bg-[#ECE7FE]/70 border border-purple-200/50 rounded-xl py-2 px-3 flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#6D28D9]">
//               <ShieldCheck size={16} className="text-purple-600 shrink-0" />
//               <span>
//                 By submitting, you confirm that this is your original work.
//               </span>
//             </div>
//           </div>

//           {/* Action Button */}
//           <div className="pt-2.5 shrink-0 bg-white">
//             <button
//               type="submit"
//               disabled={
//                 modResult?.moderationStatus === "checked-flagged" ||
//                 modStatus === "checking"
//               }
//               className="w-full bg-gradient-to-r from-[#FF2E56] via-[#FF5E36] to-[#FF8C00] hover:opacity-95 active:scale-98 text-white font-black text-xs py-3.5 rounded-2xl shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <Send size={14} className="rotate-45" />
//               <span>Submit Your Entry</span>
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import {
  X,
  ChevronRight,
  ChevronDown,
  Link2,
  ShieldCheck,
  Send,
  Users,
  Clock,
  Award,
} from "lucide-react";
import { useLinkThumbnailModeration } from "../../hooks/Uselinkthumbnailmoderation";

export default function SubmissionModal({
  submissionModalOpen,
  setSubmissionModalOpen,
  selectedChallengeForEntry,
  submissionTitle,
  setSubmissionTitle,
  submissionLink,
  setSubmissionLink,
  submissionDesc,
  setSubmissionDesc,
  handleVideoEntrySubmit,
}) {
  const [showRules, setShowRules] = useState(false);

  const {
    status: modStatus,
    result: modResult,
    checkLink,
    reset: resetModeration,
  } = useLinkThumbnailModeration
    ? useLinkThumbnailModeration()
    : { status: "idle", result: null, checkLink: () => {}, reset: () => {} };

  if (!submissionModalOpen) return null;

  // 👈 1. FUNCTION TO CLOSE MODAL AND EMPTY ALL INPUTS
  const handleClose = () => {
    setSubmissionTitle("");
    setSubmissionLink("");
    setSubmissionDesc("");
    setShowRules(false);
    if (resetModeration) resetModeration();
    setSubmissionModalOpen(false);
  };

  const challenge = selectedChallengeForEntry || {};
  const title = challenge.title || "Challenge Entry";
  const description =
    challenge.description || "Show us your best creative moves!";
  const rules =
    challenge.rules || "1. Be original. 2. Positive & safe content.";
  const duration = challenge.duration || "7 Days";
  const participantsCount =
    challenge.participantsCount || challenge.joinedCount || 0;
  const participantLimit = challenge.participantLimit || 50;
  const viewsCount = challenge.viewsCount || challenge.views || 0;
  const prizeType = challenge.prizeType;
  const prizeAmount = challenge.prizeAmount || 0;

  const displayImage =
    challenge.image ||
    challenge.imageUrl ||
    (challenge.videoUrl && challenge.videoUrl.startsWith("http")
      ? "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400&auto=format&fit=crop&q=80"
      : "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&auto=format&fit=crop&q=80");

  // 👈 2. SUBMIT HANDLER: CHECKS MODERATION, CALLS API, CLOSES & EMPTIES FORM
  const handleSubmitWithModeration = async (e) => {
    e.preventDefault();

    let outcome = modResult;
    if (!outcome || modStatus === "idle") {
      if (checkLink) outcome = await checkLink(submissionLink);
    }

    if (outcome?.moderationStatus === "checked-flagged") {
      alert("⚠️ This video cannot be submitted because it was flagged.");
      return;
    }

    if (handleVideoEntrySubmit) {
      await handleVideoEntrySubmit(e);
    }

    // Immediately closes modal and wipes all inputs
    handleClose();
  };

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200">
      {/* Backdrop click to close & empty */}
      <div className="absolute inset-0" onClick={handleClose} />

      {/* Modal Card */}
      <div className="relative w-full max-h-[88%] bg-white rounded-t-[32px] px-5 pt-3 pb-4 shadow-2xl z-10 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
        {/* Grey Top Pull Handle */}
        <div
          className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-2 cursor-pointer shrink-0"
          onClick={handleClose}
        />

        {/* Header Close Button */}
        <div className="relative flex justify-end shrink-0 pb-1">
          <button
            type="button"
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Form */}
        <form
          onSubmit={handleSubmitWithModeration}
          className="flex flex-col flex-1 min-h-0 overflow-hidden text-left"
        >
          <div className="flex-1 min-h-0 overflow-y-auto space-y-3.5 p-1 [scrollbar-width:thin] text-left">
            {/* Top Challenge Card */}
            <div className="flex items-start gap-3.5">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 shadow-xs bg-slate-100">
                <img
                  src={displayImage}
                  alt={title}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&auto=format&fit=crop&q=80";
                  }}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-1.5 left-1.5 bg-[#FF4500] text-white text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-xs">
                  🔥 Active
                </span>
                <span className="absolute bottom-1.5 left-1.5 bg-black/60 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-1">
                  👁 {viewsCount}
                </span>
              </div>

              {/* Title & Live Stats */}
              <div className="flex-1 min-w-0 pt-0.5">
                <h3 className="text-lg font-black text-slate-900 leading-tight truncate">
                  {title}
                </h3>
                <p className="text-[11px] text-slate-500 font-medium mt-1 leading-snug line-clamp-2">
                  {description}
                </p>

                {/* Joined & Duration */}
                <div className="flex items-center gap-2 mt-2 text-[#E11D48] text-xs font-extrabold">
                  <span className="flex items-center gap-1">
                    <Users size={13} className="stroke-[2.5]" />
                    {participantsCount}/{participantLimit} joined
                  </span>
                  <span className="text-slate-300 font-normal">|</span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} className="stroke-[2.5]" />
                    {duration}
                  </span>
                </div>

                {/* Prize Badge if exists */}
                {prizeType && prizeType !== "None" && (
                  <div className="flex items-center gap-1 mt-1.5 text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md w-fit">
                    <Award size={12} />
                    <span>
                      {prizeType}:{" "}
                      {prizeAmount > 0 ? `₹${prizeAmount}` : "Unlocked"}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* About this challenge & Rules Toggle Box */}
            <div className="bg-[#F6F4FE] rounded-2xl p-3 border border-purple-100/60">
              <div className="flex items-center justify-between pb-1">
                <div className="flex items-center gap-1.5 text-xs font-black text-slate-800">
                  <span className="text-purple-600 text-sm">📄</span>
                  <span>About this challenge</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRules(!showRules)}
                  className="text-purple-600 text-xs font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  <span>{showRules ? "Hide Rules" : "View Rules"}</span>
                  {showRules ? (
                    <ChevronDown size={13} />
                  ) : (
                    <ChevronRight size={13} />
                  )}
                </button>
              </div>

              <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-medium">
                {description}
              </p>

              {showRules && (
                <div className="mt-2 pt-2 border-t border-purple-100/80 text-[11px] text-purple-900 bg-white/70 p-2 rounded-xl">
                  <strong className="block mb-0.5 text-purple-700">
                    Rules:
                  </strong>
                  <p className="whitespace-pre-line leading-relaxed">{rules}</p>
                </div>
              )}
            </div>

            {/* Section Header */}
            <div>
              <h4 className="text-sm font-black text-slate-900">
                Submit Your Entry
              </h4>
            </div>

            {/* Title Input */}
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-800 block">
                Title <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <input
                  type="text"
                  required
                  maxLength={60}
                  placeholder="Enter a catchy title for your video"
                  value={submissionTitle}
                  onChange={(e) => setSubmissionTitle(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3 pr-12 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400"
                />
                <span className="absolute right-3 text-[10px] font-medium text-slate-400">
                  {submissionTitle.length}/60
                </span>
              </div>
            </div>

            {/* Video Link Input */}
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-800 block">
                Upload Video Link <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <Link2 size={15} className="absolute left-3 text-slate-400" />
                <input
                  type="url"
                  required
                  placeholder="Paste your video link here (YouTube, Instagram, MP4, etc.)"
                  value={submissionLink}
                  onChange={(e) => {
                    setSubmissionLink(e.target.value);
                    if (resetModeration) resetModeration();
                  }}
                  onBlur={() =>
                    submissionLink && checkLink && checkLink(submissionLink)
                  }
                  className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-8 pr-3 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400"
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Make sure your video is public so others can view it.
              </p>

              {modStatus === "checking" && (
                <p className="text-[11px] text-purple-500 pl-1 font-semibold">
                  Checking link…
                </p>
              )}
              {modResult?.moderationStatus === "checked-safe" && (
                <p className="text-[11px] text-emerald-600 pl-1 font-semibold">
                  ✓ Content verified safe for AlfaKidz!
                </p>
              )}
              {modResult?.moderationStatus === "checked-flagged" && (
                <p className="text-[11px] text-red-600 pl-1 font-semibold">
                  ✗ This video cannot be submitted — flagged content
                </p>
              )}
            </div>

            {/* Description Input */}
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-800 block">
                Video Description <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <textarea
                  required
                  rows={3}
                  maxLength={300}
                  placeholder="Tell us about your entry, your inspiration, or anything you want to share..."
                  value={submissionDesc}
                  onChange={(e) => setSubmissionDesc(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400 resize-none"
                />
                <span className="block text-right text-[10px] font-medium text-slate-400 pr-1">
                  {submissionDesc.length}/300
                </span>
              </div>
            </div>

            {/* Confirmation Banner */}
            <div className="bg-[#ECE7FE]/70 border border-purple-200/50 rounded-xl py-2 px-3 flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#6D28D9]">
              <ShieldCheck size={16} className="text-purple-600 shrink-0" />
              <span>
                By submitting, you confirm that this is your original work.
              </span>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2.5 shrink-0 bg-white">
            <button
              type="submit"
              disabled={
                modResult?.moderationStatus === "checked-flagged" ||
                modStatus === "checking"
              }
              className="w-full bg-gradient-to-r from-[#FF2E56] via-[#FF5E36] to-[#FF8C00] hover:opacity-95 active:scale-98 text-white font-black text-xs py-3.5 rounded-2xl shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={14} className="rotate-45" />
              <span>Submit Your Entry</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
