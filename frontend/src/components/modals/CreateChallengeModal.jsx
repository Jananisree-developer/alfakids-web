import React, { useState } from "react";
import {
  Sparkles,
  X,
  ChevronRight,
  ChevronDown,
  Check,
  Zap,
} from "lucide-react";
import { dancer } from "../../assets/images";

export function CreateChallengeScreen({ onClose }) {
  const [type, setType] = useState("private");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [prize, setPrize] = useState("");
  const [currency, setCurrency] = useState("USD");

  const types = [
    {
      id: "private",
      icon: "🔒",
      name: "Private",
      line: "Only your friends can join",
      sub: "Invite-only challenge for your friends",
      colorText: "text-purple-600",
      activeBg: "bg-[#FAF7FF] border-purple-500 ring-2 ring-purple-200",
    },
    {
      id: "public",
      icon: "🌍",
      name: "Public",
      line: "All users can join & participate",
      sub: "Open to everyone on AlfaKidz",
      colorText: "text-blue-600",
      activeBg: "bg-[#F4F9FF] border-blue-500 ring-2 ring-blue-200",
    },
    {
      id: "prize",
      icon: "🏆",
      name: "Prize Winning",
      line: "Best entries win exciting prizes",
      sub: "Top entries will be rewarded",
      colorText: "text-amber-600",
      activeBg: "bg-[#FFFDF4] border-amber-500 ring-2 ring-amber-200",
    },
  ];

  const helperChips = [
    { label: "What to do?", icon: "🎯" },
    { label: "Judging Criteria", icon: "🏆" },
    { label: "Duration", icon: "📅" },
    { label: "Rules", icon: "📢" },
  ];

  return (
    <div className="relative w-full max-h-[100vh] bg-white rounded-t-[36px] shadow-2xl z-10 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300 select-none text-left">
      {/* Top Pull Handle */}
      <div className="pt-3 pb-1 flex justify-center bg-gradient-to-b from-purple-50/60 to-transparent">
        <div className="w-12 h-1.5 bg-slate-300 rounded-full" />
      </div>

      {/* Header with Jumping Dancer */}
      <div className="relative px-5 pt-1 pb-3 flex items-start justify-between">
        <div className="max-w-[70%] z-10">
          <h1 className="text-h2 flex items-center gap-1.5">
            <span className="text-amber-400 text-lg">✨</span>
            <span className="bg-gradient-to-r from-purple-700 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              What do you want to create?
            </span>
          </h1>
          <p className="text-body-h2">
            Share your talent, start a challenge and inspire others!
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-400 flex items-center justify-center transition-colors cursor-pointer z-20"
        >
          <X size={15} strokeWidth={2.5} />
        </button>

        {/* Top-Right Kid Image & Sparkles */}
        <div className="absolute right-3 -top-1 pointer-events-none">
          <img
            src={
              dancer ||
              "https://images.unsplash.com/photo-1545601445-4d6a0a051a3a?w=150&auto=format&fit=crop&q=80"
            }
            alt="Celebrating kid"
            className="w-20 h-20 object-contain drop-shadow-md"
          />
        </div>
      </div>

      {/* Scrollable Form Body */}
      <div className="px-5 pb-6 space-y-4 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {/* "Create Reel" Action Card */}
        <div className="relative overflow-hidden bg-gradient-to-r from-purple-50/90 via-pink-50/50 to-purple-50/90 border border-purple-100/90 rounded-2xl p-3 flex items-center justify-between shadow-2xs hover:shadow-xs transition-all cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white shadow-xs border border-purple-100 flex items-center justify-center text-2xl shrink-0">
              🎬
            </div>
            <div>
              <h4 className="text-h3 flex items-center gap-1">Create Reel</h4>
              <p className="text-body-3 mt-0.5 max-w-[220px]">
                Record or upload a video, add music, effects and share your
                talent!
              </p>
            </div>
          </div>
          <div className="w-7 h-7 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white flex items-center justify-center shadow-xs shrink-0">
            <ChevronRight size={15} strokeWidth={2.5} />
          </div>
        </div>

        {/* Section: Challenge Type */}
        <div className="space-y-1.5">
          <div>
            <label className="text-h3 flex items-center gap-1">
              <span>🎯</span>
              <span>Challenge Type</span>
              <span className="text-rose-500">*</span>
            </label>
            <p className="text-caption">
              Choose who can see and join your challenge
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {types.map((t) => {
              const isSelected = type === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() => setType(t.id)}
                  className={`relative rounded-2xl p-2.5 flex flex-col items-center text-center cursor-pointer transition-all border ${
                    isSelected
                      ? t.activeBg
                      : "bg-white border-slate-200/70 hover:border-slate-300"
                  }`}
                >
                  {/* Top-Right Check or Radio */}
                  <div className="absolute top-2 right-2">
                    {isSelected ? (
                      <span className="w-4 h-4 rounded-full bg-[#7C3AED] text-white flex items-center justify-center text-[10px] font-black shadow-2xs">
                        ✓
                      </span>
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-slate-300 bg-white block" />
                    )}
                  </div>

                  {/* 3D Icon */}
                  <div className="text-3xl my-1 select-none">{t.icon}</div>

                  {/* Title */}
                  <span className="text-xs font-black text-slate-900 mt-1">
                    {t.name}
                  </span>

                  {/* Highlight sentence */}
                  <span
                    className={`text-[9px] font-bold leading-tight mt-0.5 ${t.colorText}`}
                  >
                    {t.line}
                  </span>

                  {/* Subtext */}
                  <span className="text-[8px] text-slate-400 font-medium leading-tight mt-1">
                    {t.sub}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section: Challenge Title */}
        <div className="space-y-1">
          <label className="text-h3 flex items-center gap-1">
            <span className="text-purple-600 font-bold">T</span>
            <span>Challenge Title</span>
            <span className="text-rose-500">*</span>
          </label>
          <div className="relative flex items-center">
            <input
              type="text"
              maxLength={60}
              placeholder="e.g. Best Dance Move 💃"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-2xl tabsolute right-3.5 text-desc py-3 pl-4 pr-12 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 shadow-2xs"
            />
            <span className="absolute right-3.5 text-desc">
              {title.length}/60
            </span>
          </div>
        </div>

        {/* Section: Description */}
        <div className="space-y-1.5">
          <label className="text-h3 flex items-center gap-1">
            <span className="text-purple-500 ">📄</span>
            <span>Description</span>
            <span className="text-rose-500">*</span>
          </label>

          <div className="relative">
            <textarea
              rows={3}
              maxLength={300}
              placeholder="Describe your challenge..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-2xl text-desc p-3 pb-6 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 shadow-2xs resize-none"
            />
            <span className="absolute right-3.5 bottom-2 text-[10px] text-slate-400 font-medium">
              {description.length}/300
            </span>
          </div>

          {/* Quick Helper Chips */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {helperChips.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() =>
                  setDescription(
                    (prev) => prev + (prev ? " " : "") + `[${c.label}]: `,
                  )
                }
                className="bg-[#FAF8FF] hover:bg-purple-100/70 border border-purple-100 text-purple-700 text-body-h2 px-2.5 py-1 rounded-full flex items-center gap-1 transition-all cursor-pointer"
              >
                <span>{c.icon}</span>
                <span>{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Section: Prize Amount */}
        <div className="space-y-1.5">
          <div>
            <label className="text-h3 flex items-center gap-1">
              <span>🎁</span>
              <span>Prize Amount</span>
              <span className="text-slate-400 font-semibold text-[10px]">
                (Optional)
              </span>
            </label>
            <p className="text-body-3">
              Add a prize amount to make your challenge more exciting!
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 flex items-center">
              <span className="absolute left-3 w-5 h-5 rounded-full bg-amber-400 text-white font-bold text-xs flex items-center justify-center shadow-2xs">
                $
              </span>
              <input
                type="text"
                placeholder="e.g. 500"
                value={prize}
                onChange={(e) => setPrize(e.target.value.replace(/\D/g, ""))}
                className="w-full bg-white border border-slate-200 rounded-2xl text-xs text-slate-800 font-bold py-2.5 pl-10 pr-3 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 shadow-2xs"
              />
            </div>

            {/* Currency Selector */}
            <div className="relative">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="appearance-none bg-slate-50 border border-slate-200 text-slate-800 font-black text-xs py-2.5 pl-3 pr-8 rounded-2xl cursor-pointer focus:outline-none focus:ring-1 focus:ring-purple-400"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="INR">INR</option>
              </select>
              <ChevronDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Promo Tag */}
          <div className="bg-[#FFF8F8] border border-pink-100 rounded-xl px-3 py-1.5 flex items-center gap-1.5 text-body-2">
            <span>🎁</span>
            <span>Attract more participants with exciting prizes! ✨</span>
          </div>
        </div>

        {/* 4 Trust / Value Props Grid */}
        <div className="grid grid-cols-4 gap-1.5 bg-[#FAF9FE] p-2.5 rounded-2xl border border-purple-50 text-center">
          {[
            {
              icon: "🛡️",
              title: "Safe & Fun",
              desc: "We keep it safe for everyone",
            },
            {
              icon: "👥",
              title: "More Participants",
              desc: "Well-set challenges get more entries",
            },
            {
              icon: "⚡",
              title: "More Engagement",
              desc: "Exciting challenges get more likes",
            },
            {
              icon: "🏆",
              title: "Recognize Talent",
              desc: "Celebrate creativity and skills",
            },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="text-sm mb-0.5">{item.icon}</span>
              <h5 className="text-body-2 font-bold">{item.title}</h5>
              <p className="text-body-3">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <button
          type="button"
          onClick={() => {
            if (!title.trim()) {
              alert("Please enter a challenge title!");
              return;
            }
            alert(`🎉 Challenge "${title}" Created Successfully!`);
            onClose && onClose();
          }}
          className="w-full bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#F97316] hover:opacity-95 active:scale-95 text-white font-black text-sm py-3.5 rounded-full shadow-lg shadow-pink-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all mt-2"
        >
          <span>✨</span>
          <span className="text-btn-lg">Create Challenge</span>
          <span>⚡</span>
        </button>
      </div>
    </div>
  );
}
