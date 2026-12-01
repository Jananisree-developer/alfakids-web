import React from "react";
import { X } from "lucide-react";

export default function CreateReelModal({
  isOpen,
  onClose,
  onSubmit,
  reelTitle,
  setReelTitle,
  reelCaption,
  setReelCaption,
  reelCategory,
  setReelCategory,
  reelSkillLevel,
  setReelSkillLevel,
  reelVisibility,
  setReelVisibility,
}) {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

     
      <div className="relative w-full max-h-[82%]  bg-[#FFFDF7] rounded-t-[32px] px-5 pt-3 pb-3 shadow-2xl z-10 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
        <div
          className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-2 cursor-pointer shrink-0"
          onClick={onClose}
        />

        {/* 1. Header (Fixed at top) */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 shrink-0">
          <div className="text-left">
            <h3 className="text-base font-black text-slate-800 flex items-center gap-1.5">
              <span>🎥</span>
              <span>Create New Reel</span>
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">
              Share your creativity with the community
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-400 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X size={15} />
          </button>
        </div>

        {/* 2. Form Container */}
        <form onSubmit={onSubmit} className="flex flex-col flex-1 min-h-0 overflow-hidden text-left">
          
          {/* Scrollable Fields */}
          <div className="flex-1 min-h-0 overflow-y-auto py-2 space-y-2.5 pr-1 [scrollbar-width:thin] text-left">
            
            {/* Upload Box */}
            <div className="space-y-1">
              <label className="text-[11px] font-black text-slate-700 block">
                Upload Video *
              </label>
              <div className="border-2 border-dashed border-purple-200 bg-[#F6F4FE] hover:bg-[#ECE7FE] rounded-2xl p-2.5 text-center cursor-pointer transition-all flex items-center justify-center gap-3">
                <span className="text-xl">📤</span>
                <div className="text-left">
                  <span className="text-xs font-bold text-purple-700 block leading-tight">
                    Click to select video
                  </span>
                  <span className="text-[9px] text-slate-400 block">
                    MP4, MOV (Max 100MB)
                  </span>
                </div>
              </div>
            </div>

            {/* Video Title */}
            <div className="space-y-1">
              <label className="text-[11px] font-black text-slate-700 block">
                Video Title *
              </label>
              <input
                type="text"
                required
                placeholder="Enter reel title"
                value={reelTitle}
                onChange={(e) => setReelTitle(e.target.value)}
                className="w-full bg-[#F6F4FE] border-none text-xs text-slate-800 font-medium rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-purple-400"
              />
            </div>

            {/* Caption */}
            <div className="space-y-1">
              <label className="text-[11px] font-black text-slate-700 block">
                Caption *
              </label>
              <textarea
                required
                rows={2}
                placeholder="Tell everyone about your reel..."
                value={reelCaption}
                onChange={(e) => setReelCaption(e.target.value)}
                className="w-full bg-[#F6F4FE] border-none text-xs text-slate-800 font-medium rounded-xl py-2 px-3 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none"
              />
            </div>

            {/* Category & Skill Level */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="text-[11px] font-black text-slate-700 block">
                  Category *
                </label>
                <select
                  value={reelCategory}
                  onChange={(e) => setReelCategory(e.target.value)}
                  className="w-full bg-[#F6F4FE] border-none text-xs text-slate-700 font-medium rounded-xl py-2 px-2.5 focus:outline-none focus:ring-1 focus:ring-purple-400 cursor-pointer"
                >
                  {["Coding", "Dance", "Art", "Music", "Science", "Chess", "Sports"].map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-black text-slate-700 block">
                  Skill Level *
                </label>
                <select
                  value={reelSkillLevel}
                  onChange={(e) => setReelSkillLevel(e.target.value)}
                  className="w-full bg-[#F6F4FE] border-none text-xs text-slate-700 font-medium rounded-xl py-2 px-2.5 focus:outline-none focus:ring-1 focus:ring-purple-400 cursor-pointer"
                >
                  {["Beginner", "Intermediate", "Advanced"].map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Visibility */}
            <div className="space-y-1">
              <label className="text-[11px] font-black text-slate-700 block">
                Visibility
              </label>
              <div className="flex gap-4 pt-0.5">
                {["Public", "Friends", "Private"].map((vis) => (
                  <label key={vis} className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold cursor-pointer">
                    <input
                      type="radio"
                      name="reelVisibility"
                      checked={reelVisibility === vis}
                      onChange={() => setReelVisibility(vis)}
                      className="accent-purple-600 cursor-pointer"
                    />
                    {vis}
                  </label>
                ))}
              </div>
            </div>

          </div>

          {/* 3. Action Buttons (shrink-0 makes sure buttons NEVER disappear) */}
          <div className="pt-2 pb-1 border-t border-slate-100 flex gap-2.5 shrink-0 bg-[#FFFDF7]">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs py-3 rounded-xl transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs py-3 rounded-xl shadow-md active:scale-95 hover:opacity-95 transition-all cursor-pointer"
            >
              🚀 Post Reel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}