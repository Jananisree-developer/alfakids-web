import React, { useRef, useState } from "react";
import {
  ArrowLeft,
  Star,
  Shield,
  Flame,
  Gift,
  Users,
  Eye,
  Trophy,
  Play,
  Bookmark,
  Home,
  LayoutGrid,
  Plus,
  MessageCircle,
  User,
  ChevronRight,
  Crown,
  Rocket,
  Sparkles,
  Megaphone,
} from "lucide-react";

// ---------------------------------------------
// AlfaKidz brand tokens (from style guide)
// ---------------------------------------------
const C = {
  bg: "#160F3B",
  bgDeep: "#0D0A26",
  card: "rgba(255,255,255,0.05)",
  cardBorder: "rgba(255,255,255,0.08)",
  purple: "#7C5CFC",
  purpleDeep: "#5B3DF5",
  pink: "#F14C9B",
  gold: "#FBBF24",
  orange: "#FB923C",
  text: "#F5F3FF",
  textDim: "#9B96C4",
};

const earnPoints = [
  { icon: Shield, label: "Badges", caption: "Earn badges for your activity", tint: C.purple },
  { icon: Trophy, label: "Challenge Won", caption: "10% challenge streak bonus", tint: C.orange },
  { icon: Flame, label: "Streak", caption: "Perfect score streak bonus", tint: C.orange },
  { icon: Gift, label: "Rewards", caption: "Unlock rewards & get points", tint: C.pink },
  { icon: Users, label: "Friends", caption: "10 friends = 1 Point", tint: C.purple },
  { icon: Eye, label: "Views", caption: "100 views = 1 Point", tint: C.purpleDeep },
];

const pointsRules = [
  { icon: Play, text: "Every 10 Reels", reward: "1 Badge", rewardIcon: Shield, tint: C.purple },
  { icon: Trophy, text: "Participating in 3 Challenges", reward: "1 Reward Point", rewardIcon: Gift, tint: C.gold },
  { icon: Flame, text: "Streak 5 Points — every 7 day streak", reward: "5 Points", rewardIcon: Flame, tint: C.orange },
  { icon: Users, text: "10 New Friends in a Month", reward: "1 Point", rewardIcon: Flame, tint: C.purple },
  { icon: Eye, text: "100 Views on Reel or Challenge", reward: "1 Point", rewardIcon: Star, tint: C.orange },
];

const friendChallenges = [
  { name: "Zara K.", title: "Sunrise Dance 💃", from: "#F0466F", to: "#7B3FE4" },
  { name: "Leo", title: "Skate Life 🛹", from: "#3E63E0", to: "#5B3DF5" },
  { name: "Mia", title: "Beat Sync 🎤", from: "#B23FE0", to: "#F0466F" },
];

const leaderboard = [
  { rank: 1, name: "Zara K.", level: 18, pts: "12,450", medal: "#FBBF24" },
  { rank: 2, name: "Leo", level: 17, pts: "9,820", medal: "#C7CBD4" },
  { rank: 3, name: "Mia", level: 16, pts: "8,410", medal: "#E08A4B" },
  { rank: 4, name: "Kai", level: 15, pts: "6,780", medal: null },
  { rank: 5, name: "Aarav", level: 15, pts: "5,990", medal: null },
  { rank: 23, name: "You", level: 12, pts: "3,450", medal: null, you: true },
];

const contentStats = [
  { icon: Play, label: "My Videos", value: "12 Videos", tint: C.purple },
  { icon: Trophy, label: "Challenges Participated", value: "18 Challenges", tint: C.gold },
  { icon: Bookmark, label: "Saved Videos", value: "24 Saved", tint: C.pink },
];

const navItems = [
  { icon: Home, label: "Home", active: true },
  { icon: LayoutGrid, label: "Challenge" },
  { icon: Plus, label: "", isAdd: true },
  { icon: MessageCircle, label: "Community" },
  { icon: User, label: "Profile" },
];

function SectionLabel({ icon: Icon, children, action }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-1.5">
        {Icon && <Icon size={13} color={C.gold} strokeWidth={2.5} />}
        <h3
          className="text-[11px] font-extrabold tracking-wide"
          style={{ color: C.text }}
        >
          {children}
        </h3>
      </div>
      {action && (
        <button
          className="text-[10px] font-bold flex items-center gap-0.5"
          style={{ color: C.textDim }}
        >
          View All
        </button>
      )}
    </div>
  );
}

export default function LevelUpRewards() {
  const scrollerRef = useRef(null);

  const scrollNext = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.firstChild ? el.firstChild.offsetWidth + 10 : 150;
    el.scrollBy({ left: cardWidth, behavior: "smooth" });
  };

  return (
    <div
      className="w-full max-w-sm mx-auto overflow-hidden"
      style={{
        fontFamily: "'Poppins', sans-serif",
        background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bgDeep} 100%)`,
      }}
    >
      {/* ---------------- Header (scrolls with content, not fixed) ---------------- */}
      <div className="px-2 pt-5 pb-4 relative overflow-hidden">
        <div
          className="absolute -top-10 -right-6 w-40 h-40 rounded-full opacity-25 blur-2xl pointer-events-none"
          style={{ background: C.purple }}
        />
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center relative z-10"
          style={{ background: C.card, border: `1px solid ${C.cardBorder}` }}
        >
          <ArrowLeft size={15} color={C.text} />
        </button>

        <div className="flex items-start justify-between mt-3 relative z-10">
          <div>
            <h1 className="text-xl font-black leading-tight" style={{ color: C.text }}>
              Level Up &<br />
              <span className="inline-flex items-center gap-1">
                <Star size={14} fill={C.gold} color={C.gold} />
                <span
                  style={{
                    background: `linear-gradient(90deg, ${C.purple}, ${C.pink})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Unlock Rewards
                </span>
                <Star size={14} fill={C.gold} color={C.gold} />
              </span>
            </h1>
            <p className="text-[10.5px] font-semibold mt-1.5" style={{ color: C.textDim }}>
              Play · Create · Earn · Level Up 🚀
            </p>
          </div>
          <div className="relative shrink-0 ml-2">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
              style={{ background: `linear-gradient(145deg, ${C.purple}33, ${C.pink}22)` }}
            >
              🧑‍🎤
            </div>
            <div
              className="absolute -bottom-1 -left-1 w-6 h-6 rounded-full flex items-center justify-center border-2"
              style={{ background: C.purpleDeep, borderColor: C.bg }}
            >
              <Star size={10} fill="#fff" color="#fff" />
            </div>
          </div>
        </div>
      </div>

      <div className="px-2 pb-5 space-y-4">
        {/* ---------------- How you earn points ---------------- */}
        <div className="rounded-3xl p-4" style={{ background: C.card, border: `1px solid ${C.cardBorder}` }}>
          <SectionLabel icon={Star}>HOW YOU EARN POINTS</SectionLabel>

          <div className="flex items-center justify-between">
            {earnPoints.map(({ icon: Icon, label, tint }, i) => (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center gap-1 w-11">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: `${tint}33` }}
                  >
                    <Icon size={14} color={tint} strokeWidth={2.5} />
                  </div>
                  <span className="text-[7.5px] font-bold text-center leading-tight" style={{ color: C.text }}>
                    {label}
                  </span>
                </div>
                <span className="text-[10px] font-bold shrink-0" style={{ color: C.textDim }}>
                  {i < earnPoints.length - 1 ? "+" : "="}
                </span>
              </React.Fragment>
            ))}
            <div className="flex flex-col items-center gap-1 w-11">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: `${C.gold}33` }}
              >
                <Sparkles size={14} color={C.gold} strokeWidth={2.5} />
              </div>
              <span className="text-[7.5px] font-bold" style={{ color: C.gold }}>
                Points
              </span>
            </div>
          </div>

          <div
            className="mt-3.5 rounded-2xl py-2.5 px-3 text-center text-[10px] font-extrabold flex items-center justify-center gap-2 flex-wrap"
            style={{
              background: `linear-gradient(90deg, ${C.purpleDeep}, ${C.pink})`,
              color: "#fff",
            }}
          >
            <span>1000 Points = 1 XP</span>
            <ChevronRight size={12} strokeWidth={3} style={{ opacity: 0.7 }} />
            <ChevronRight size={12} strokeWidth={3} style={{ opacity: 0.7, marginLeft: "-10px" }} />
            <span className="flex items-center gap-1">
              1000 XP = 1 Level Up <Rocket size={12} />
            </span>
          </div>
        </div>

        {/* ---------------- Points rules ---------------- */}
        <div className="rounded-3xl p-4" style={{ background: C.card, border: `1px solid ${C.cardBorder}` }}>
          <SectionLabel icon={Trophy}>POINTS RULES</SectionLabel>
          <div className="space-y-2.5">
            {pointsRules.map(({ icon: Icon, text, reward, rewardIcon: RewardIcon, tint }) => (
              <div key={text} className="flex items-center gap-2.5">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: `${tint}22` }}
                >
                  <Icon size={13} color={tint} strokeWidth={2.5} />
                </div>
                <p className="text-[10px] font-semibold flex-1" style={{ color: C.text }}>
                  {text}
                </p>
                <span
                  className="text-[9.5px] font-bold flex items-center gap-1 shrink-0"
                  style={{ color: tint }}
                >
                  = {reward} <RewardIcon size={11} color={tint} />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ---------------- Current challenges from friends (carousel) ---------------- */}
        <div>
          <SectionLabel icon={Megaphone} action>
            CURRENT CHALLENGES FROM FRIENDS
          </SectionLabel>

          <div className="relative">
            <div
              ref={scrollerRef}
              className="flex gap-2.5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1"
              style={{ scrollbarWidth: "none" }}
            >
              {friendChallenges.map(({ name, title, from, to }) => (
                <div
                  key={name}
                  className="rounded-2xl p-3 w-32 shrink-0 snap-start flex flex-col justify-between h-36"
                  style={{ background: `linear-gradient(160deg, ${from}, ${to})` }}
                >
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-white/30 flex items-center justify-center text-[9px] font-bold text-white shrink-0">
                      {name[0]}
                    </div>
                    <span className="text-[8.5px] font-bold text-white/90 leading-tight">
                      {name} challenged you!
                    </span>
                  </div>
                  <div>
                    <p className="text-[11.5px] font-extrabold text-white leading-tight">{title}</p>
                    <button className="mt-1.5 w-full bg-white/25 backdrop-blur text-white text-[8.5px] font-bold py-1.5 rounded-full">
                      Join Challenge
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={scrollNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 w-7 h-7 rounded-full flex items-center justify-center shadow-lg"
              style={{ background: C.text }}
              aria-label="Next challenge"
            >
              <ChevronRight size={14} color={C.bgDeep} strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* ---------------- Leaderboard ---------------- */}
        <div className="rounded-3xl p-4" style={{ background: C.card, border: `1px solid ${C.cardBorder}` }}>
          <SectionLabel icon={Crown} action>
            LEADERBOARD
          </SectionLabel>
          <div className="space-y-1">
            {leaderboard.map(({ rank, name, level, pts, medal, you }) => (
              <div
                key={rank}
                className="flex items-center gap-2.5 rounded-xl px-2 py-1.5"
                style={{
                  background: you ? `linear-gradient(90deg, ${C.purpleDeep}55, ${C.pink}55)` : "transparent",
                }}
              >
                <span
                  className="text-[10px] font-black w-4 text-center shrink-0"
                  style={{ color: medal || C.textDim }}
                >
                  {rank}
                </span>
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0"
                  style={{ background: `linear-gradient(145deg, ${C.purple}, ${C.pink})` }}
                >
                  {name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10.5px] font-bold truncate" style={{ color: C.text }}>
                    {name}
                  </p>
                  <p className="text-[8.5px] font-semibold" style={{ color: C.textDim }}>
                    Level {level}
                  </p>
                </div>
                <span className="text-[10px] font-extrabold shrink-0" style={{ color: C.gold }}>
                  {pts} PTS
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ---------------- Your content ---------------- */}
        <div>
          <SectionLabel icon={Play}>YOUR CONTENT</SectionLabel>
          <div className="grid grid-cols-3 gap-2.5">
            {contentStats.map(({ icon: Icon, label, value, tint }) => (
              <div
                key={label}
                className="rounded-2xl p-2.5 flex flex-col items-center gap-1.5 text-center"
                style={{ background: C.text }}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ background: `${tint}22` }}
                >
                  <Icon size={14} color={tint} strokeWidth={2.5} fill={label === "My Videos" ? tint : "none"} />
                </div>
                <span className="text-[8.5px] font-bold leading-tight" style={{ color: C.bgDeep }}>
                  {label}
                </span>
                <span className="text-[7.5px] font-semibold" style={{ color: "#6B6580" }}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}