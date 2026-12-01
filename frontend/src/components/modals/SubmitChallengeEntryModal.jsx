import React, { useState } from "react";
import {
  X,
  FileText,
  ChevronRight,
  Link2,
  ShieldCheck,
  Send,
  Users,
  Clock,
} from "lucide-react";

export default function SubmitChallengeEntryModal({
  isOpen,
  onClose,
  onSubmit,
  challenge = {
    title: "Sunrise Dance 🌅",
    tagline: "Show us your best sunrise dance move!",
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&auto=format&fit=crop&q=80",
    views: "12.5K",
    joinedCount: "1.7K",
    endsIn: "8h left",
    description:
      "Start your day with energy and show off your best sunrise dance moves! Creativity, vibes and fun – that's what we want! Record your dance in the morning light and inspire others.",
  },
}) {
  const [title, setTitle] = useState("");
  const [videoLink, setVideoLink] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert("Please enter a title!");
      return;
    }
    onSubmit({
      title,
      videoLink,
      description,
      challenge,
    });
    // Reset
    setTitle("");
    setVideoLink("");
    setDescription("");
  };

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card - mb-20 lifts above phone bezel on mobile, lg:mb-4 on desktop */}
      <div className="relative w-full max-h-[90%]  bg-white rounded-t-[32px] px-5 pt-3 pb-4 shadow-2xl z-10 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
        {/* Grey Top Pull Handle */}
        <div
          className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-2 cursor-pointer shrink-0"
          onClick={onClose}
        />

        {/* Header with Close Button */}
        <div className="relative flex justify-end shrink-0 pb-1">
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Content */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col flex-1 min-h-0 overflow-hidden text-left"
        >
          <div className="flex-1 min-h-0 overflow-y-auto space-y-3.5 pr-1 [scrollbar-width:thin] text-left">
            {/* Top Challenge Info Card (Matches Image Exactly) */}
            <div className="flex items-start gap-3.5">
              {/* Thumbnail Image with Badges */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0 shadow-xs">
                <img
                  src={
                    challenge.image ||
                    "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400&auto=format&fit=crop&q=80"
                  }
                  alt={challenge.title}
                  className="w-full h-full object-cover"
                />
                {/* Hot Badge */}
                <span className="absolute top-1.5 left-1.5 bg-[#FF4500] text-white text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-xs">
                  🔥 Hot
                </span>
                {/* Views Badge */}
                <span className="absolute bottom-1.5 left-1.5 bg-black/60 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-1">
                  👁 {challenge.views || "12.5K"}
                </span>
              </div>

              {/* Title & Meta Info */}
              <div className="flex-1 min-w-0 pt-0.5">
                <h3 className="text-lg font-black text-slate-900 leading-tight">
                  {challenge.title || "Sunrise Dance 🌅"}
                </h3>
                <p className="text-[11px] text-slate-500 font-medium mt-1 leading-snug">
                  {challenge.tagline || "Show us your best sunrise dance move!"}
                </p>

                {/* Joined & Time Stats */}
                <div className="flex items-center gap-2 mt-2 text-[#E11D48] text-xs font-extrabold">
                  <span className="flex items-center gap-1">
                    <Users size={13} className="stroke-[2.5]" />
                    {challenge.joinedCount || "1.7K"} joined
                  </span>
                  <span className="text-slate-300 font-normal">|</span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} className="stroke-[2.5]" />
                    {challenge.endsIn || "8h left"}
                  </span>
                </div>

                {/* Avatars Stack */}
                <div className="flex items-center mt-2">
                  <div className="flex -space-x-1.5">
                    <img
                      className="w-5 h-5 rounded-full border-2 border-white object-cover"
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80"
                      alt="avatar"
                    />
                    <img
                      className="w-5 h-5 rounded-full border-2 border-white object-cover"
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80"
                      alt="avatar"
                    />
                    <img
                      className="w-5 h-5 rounded-full border-2 border-white object-cover"
                      src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=80"
                      alt="avatar"
                    />
                    <img
                      className="w-5 h-5 rounded-full border-2 border-white object-cover"
                      src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80"
                      alt="avatar"
                    />
                  </div>
                  <span className="text-[10px] font-black text-slate-600 bg-slate-100 rounded-full px-2 py-0.5 ml-2">
                    +1.3K
                  </span>
                </div>
              </div>
            </div>

            {/* About this challenge Box */}
            <div className="bg-[#F6F4FE] rounded-2xl p-3 border border-purple-100/60">
              <div className="flex items-center justify-between pb-1">
                <div className="flex items-center gap-1.5 text-xs font-black text-slate-800">
                  <span className="text-purple-600 text-sm">📄</span>
                  <span>About this challenge</span>
                </div>
                <button
                  type="button"
                  className="text-purple-600 text-xs font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  View Rules <ChevronRight size={13} />
                </button>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-medium">
                {challenge.description ||
                  "Start your day with energy and show off your best sunrise dance moves! Creativity, vibes and fun – that's what we want! Record your dance in the morning light and inspire others."}
              </p>
            </div>

            {/* Form Section Header */}
            <div>
              <h4 className="text-sm font-black text-slate-900">
                Submit Your Entry
              </h4>
            </div>

            {/* Title Field */}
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
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3 pr-12 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400"
                />
                <span className="absolute right-3 text-[10px] font-medium text-slate-400">
                  {title.length}/60
                </span>
              </div>
            </div>

            {/* Upload Video Link Field */}
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-800 block">
                Upload Video Link <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center">
                <Link2 size={15} className="absolute left-3 text-slate-400" />
                <input
                  type="url"
                  required
                  placeholder="Paste your video link here (YouTube, Instagram, etc.)"
                  value={videoLink}
                  onChange={(e) => setVideoLink(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-8 pr-3 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400"
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Make sure your video is public so others can view it.
              </p>
            </div>

            {/* Video Description Field */}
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
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-purple-400 placeholder:text-slate-400 resize-none"
                />
                <span className="block text-right text-[10px] font-medium text-slate-400 pr-1">
                  {description.length}/300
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

          {/* Pinned Action Button (Bright Orange-Red Gradient) */}
          <div className="pt-2.5 shrink-0 bg-white">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#FF2E56] via-[#FF5E36] to-[#FF8C00] hover:opacity-95 active:scale-98 text-white font-black text-xs py-3.5 rounded-2xl shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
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
