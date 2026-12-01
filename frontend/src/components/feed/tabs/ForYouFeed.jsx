import React from "react";
import {
  Flame,
  Play,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  User,
  Star,
  Check,
} from "lucide-react";
import useChallengeCategories, {
  formatCount,
} from "../../../hooks/useChallengeCategories"; // 👈 adjust path to where you saved the hook

/* ------------------------------------------------------------------
   Trending Challenges now come from the API (priority order, active only).
   If a category has no image, the 🏆 emoji is shown instead.
------------------------------------------------------------------- */

const TOP_USERS = [
  {
    rank: 1,
    name: "Zara K.",
    points: "12,450",
    medal: "bg-[#F5B301]",
    avatar:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?w=120&auto=format&fit=crop&q=80",
  },
  {
    rank: 2,
    name: "Leo",
    points: "10,230",
    medal: "bg-[#FF8A00]",
    avatar:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&auto=format&fit=crop&q=80",
  },
  {
    rank: 3,
    name: "Mia",
    points: "8,910",
    medal: "bg-[#F43F5E]",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80",
  },
  {
    rank: 12,
    name: "Alex (You)",
    points: "3,210",
    isUser: true,
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80",
  },
];

const TASKS = [
  { id: 1, title: "Watch 3 Reels", progress: 2, total: 3, reward: "+10" },
  { id: 2, title: "Post a Reel", progress: 0, total: 1, reward: "+20" },
  { id: 3, title: "Comment on 5 Reels", progress: 3, total: 5, reward: "+15" },
];

const BADGES = [
  { id: 1, icon: "🥉", image: "" },
  { id: 2, icon: "⚡", image: "" },
  { id: 3, icon: "⭐", image: "" },
  { id: 4, icon: "💎", image: "" },
];

const WEEK_DAYS = [
  { label: "M", done: true },
  { label: "T", done: true },
  { label: "W", done: true },
  { label: "T", done: true },
  { label: "F", done: true },
  { label: "S", done: true },
  { label: "S", done: true },
];

/* Shows the image if given, otherwise the emoji */
function Art({ image, icon, alt = "", className = "", emojiClass = "" }) {
  return image ? (
    <img src={image} alt={alt} draggable={false} className={className} />
  ) : (
    <span aria-hidden="true" className={emojiClass}>
      {icon}
    </span>
  );
}

function CoinStar() {
  return (
    <Star
      size={13}
      className="shrink-0 fill-primary-yellow text-primary-orange"
    />
  );
}

export default function ForYouFeed() {
  // 👈 Trending categories from API
  const { items: trending, loading: trendingLoading } =
    useChallengeCategories(10);

  return (
    <div className="w-full space-y-4 px-4 pb-8 font-display text-neutral-dark select-none">
      {/* ===================== 1. TRENDING CHALLENGES ===================== */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-1.5 text-h2 font-bold">
            <span aria-hidden="true">🔥</span> Trending Challenges
          </h2>
          <button
            type="button"
            className="text-caption font-bold text-primary-purple hover:underline cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1">
          {trendingLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-28 w-[88px] shrink-0 animate-pulse rounded-2xl bg-slate-200"
                />
              ))
            : trending.map((item) => (
                <div
                  key={item._id}
                  className="relative h-28 w-[88px] shrink-0 cursor-pointer overflow-hidden rounded-2xl p-2.5 text-white shadow-md transition-transform hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${item.color}, color-mix(in srgb, ${item.color} 70%, black))`,
                  }}
                >
                  <h3 className="relative z-10 text-body-3 font-bold leading-tight line-clamp-2">
                    {item.name}
                  </h3>

                  {/* artwork: centered */}
                  {item.image && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center pt-6">
                      <img
                        src={item.image}
                        alt={item.name}
                        draggable={false}
                        className="h-12 w-12 object-contain drop-shadow-md"
                      />
                    </div>
                  )}

                  <div className="absolute bottom-2 left-2.5 z-10 flex items-center gap-1 text-caption font-semibold">
                    <User size={11} />
                    <span>{formatCount(item.participantsCount)}</span>
                  </div>
                </div>
              ))}
        </div>
      </section>

      {/* ===================== 2. MAIN GRID ===================== */}
      <div className="flex flex-col gap-2.5">
        {/* -------- 1. SPOTLIGHT VIDEO (full width) -------- */}
        <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-neutral-light bg-neutral-white shadow-md">
          <div className="relative aspect-video w-full bg-neutral-bg sm:aspect-[16/8]">
            <img
              src="https://images.unsplash.com/photo-1547153760-18fc86324498?w=800&auto=format&fit=crop&q=80"
              alt="Spotlight dance"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Spotlight badge */}
            <div className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FF2442] to-primary-orange px-2.5 py-1 text-white shadow-sm">
              <Flame size={11} fill="currentColor" />
              <span className="text-caption font-bold">Spotlight</span>
            </div>

            {/* Play */}
            <button
              type="button"
              aria-label="Play video"
              className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-black/35 text-white backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Play size={20} fill="currentColor" className="ml-0.5" />
            </button>

            {/* Creator */}
            <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 text-white">
              <img
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=100&auto=format&fit=crop&q=80"
                alt="Zara K."
                className="h-8 w-8 rounded-full border-2 border-white object-cover"
              />
              <div className="leading-tight">
                <span className="block text-body-3 font-bold">Zara K.</span>
                <span className="block text-caption text-white/80">2h ago</span>
              </div>
            </div>
          </div>

          {/* White section */}
          <div className="space-y-2.5 p-3">
            <p className="text-body-2 font-semibold leading-snug">
              Nailed the #SunriseDance challenge! 🌅✨
            </p>
            <div className="flex items-center justify-between text-body-3 font-semibold text-neutral-gray">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Heart
                    size={16}
                    className="fill-primary-pink text-primary-pink"
                  />{" "}
                  2.3K
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle size={16} /> 87
                </span>
                <span className="flex items-center gap-1">
                  <Share2 size={16} /> 126
                </span>
              </div>
              <button
                type="button"
                aria-label="Save"
                className="cursor-pointer text-neutral-placeholder hover:text-neutral-dark"
              >
                <Bookmark size={16} />
              </button>
            </div>
          </div>
        </article>

        {/* -------- 2. LEADERBOARD (compact: top 3 in a row + your rank) -------- */}
        <section className="w-full rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#4F25CC] p-3 text-white shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-1.5 text-body-2 font-bold">
              <span aria-hidden="true">🏆</span> Leaderboard
            </h3>
            <button
              type="button"
              className="cursor-pointer text-caption text-white/80 hover:text-white"
            >
              View all
            </button>
          </div>

          {/* TOP 3 */}
          <ul className="mt-3 grid grid-cols-3 gap-2">
            {TOP_USERS.filter((u) => !u.isUser)
              .slice(0, 3)
              .map((user) => (
                <li
                  key={user.rank}
                  className="flex min-w-0 flex-col items-center gap-1 rounded-xl bg-white/10 px-1.5 py-2 text-center"
                >
                  <div className="relative">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-10 w-10 rounded-full border-2 border-white/70 object-cover sm:h-12 sm:w-12"
                    />
                    <span
                      className={`absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full text-[9px] font-bold text-white ${
                        user.medal || "bg-white/30"
                      }`}
                    >
                      {user.rank}
                    </span>
                  </div>

                  <span className="w-full truncate text-body-3 font-semibold">
                    {user.name}
                  </span>

                  <span className="flex items-center gap-0.5 text-caption font-bold">
                    <CoinStar /> {user.points}
                  </span>
                </li>
              ))}
          </ul>

          {/* YOUR RANK */}
          {TOP_USERS.filter((u) => u.isUser).map((user) => (
            <div
              key={user.rank}
              className="mt-2 flex items-center gap-2 rounded-xl bg-white/25 px-2.5 py-1.5"
            >
              <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-white/30 px-1 text-[10px] font-bold">
                {user.rank}
              </span>
              <img
                src={user.avatar}
                alt={user.name}
                className="h-7 w-7 shrink-0 rounded-full border border-white/60 object-cover"
              />
              <span className="min-w-0 flex-1 truncate text-body-3 font-bold">
                {user.name}
              </span>
              <span className="flex shrink-0 items-center gap-1 text-body-3 font-bold">
                <CoinStar /> {user.points}
              </span>
            </div>
          ))}
        </section>

        {/* -------- 3. DAILY TASKS + 7 DAY STREAK (equal height) -------- */}
        <div className="grid grid-cols-2 items-stretch gap-2.5">
          {/* DAILY TASKS */}
          <section className="flex min-w-0 flex-col rounded-2xl border border-neutral-light bg-neutral-white p-3 shadow-md">
            <div className="flex items-center justify-between gap-1">
              <h3 className="flex min-w-0 items-center gap-1 text-body-2 font-bold">
                <span aria-hidden="true">🎯</span>
                <span className="truncate">Daily Tasks</span>
              </h3>
              <button
                type="button"
                className="shrink-0 cursor-pointer text-caption font-semibold text-neutral-gray hover:text-primary-purple"
              >
                View all
              </button>
            </div>

            <ul className="mt-3 flex flex-1 flex-col justify-between gap-2.5">
              {TASKS.map((task) => (
                <li key={task.id} className="min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-1 text-caption">
                    <span className="min-w-0 truncate font-semibold">
                      {task.title}
                    </span>
                    <span className="flex shrink-0 items-center gap-0.5 font-bold text-neutral-dark">
                      +{task.reward} <CoinStar />
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-light">
                      <div
                        className="h-full rounded-full bg-primary-purple"
                        style={{
                          width: `${(task.progress / task.total) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="shrink-0 text-[10px] font-semibold text-neutral-gray">
                      {task.progress}/{task.total}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* 7 DAY STREAK */}
          <section className="relative flex min-w-0 flex-col justify-between gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#C026D3] p-3 text-white shadow-md">
            {/* Top: big number + label */}
            <div className="flex items-start justify-between gap-1">
              <div className="min-w-0 leading-tight">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black leading-none">7</span>
                  <span className="text-body-3 font-bold">Day Streak!</span>
                </div>
                <p className="mt-1 text-caption leading-snug text-white/85">
                  You're on fire! Keep it up!
                </p>
              </div>
              <span
                className="shrink-0 text-2xl leading-none"
                aria-hidden="true"
              >
                🔥
              </span>
            </div>

            {/* Week dots */}
            <div className="grid grid-cols-7 gap-1">
              {WEEK_DAYS.map((day, index) => (
                <div key={index} className="flex flex-col items-center gap-0.5">
                  <span
                    className={`grid aspect-square w-full max-w-5 place-items-center rounded-full ${
                      day.done
                        ? "bg-white text-[#7C3AED]"
                        : "border border-white/50 text-transparent"
                    }`}
                  >
                    <Check size={10} strokeWidth={3.5} />
                  </span>
                  <span className="text-[9px] font-semibold text-white/80">
                    {day.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom: bonus */}
            <div className="flex items-center justify-between gap-1 rounded-xl bg-white/20 px-2 py-1.5">
              <span className="truncate text-caption font-semibold">
                Today's bonus
              </span>
              <span className="flex shrink-0 items-center gap-0.5 text-caption font-bold">
                +50 <CoinStar />
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* ===================== 3. LEVEL UP BANNER ===================== */}
      <section className="relative flex items-center justify-between gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-[#3B1287] via-[#5A24B8] to-[#7C3AED] p-3 text-white shadow-md">
        <span className="pointer-events-none absolute right-24 top-2 text-white/30 select-none">
          ✦
        </span>
        <span className="pointer-events-none absolute bottom-2 right-8 text-white/25 select-none">
          ✦
        </span>

        <div className="z-10 flex min-w-0 items-center gap-2.5">
          <span className="shrink-0 text-4xl drop-shadow-md" aria-hidden="true">
            🏆
          </span>
          <div className="min-w-0 space-y-1">
            <h3 className="text-body-2 font-bold leading-tight">
              Level Up, Unlock Rewards!
            </h3>
            <p className="text-caption leading-snug text-white/85">
              Complete challenges, earn badges and climb the ranks!
            </p>
            <button
              type="button"
              className="mt-0.5 rounded-full bg-white px-3.5 py-1 text-caption font-bold text-primary-purple shadow-sm transition-transform active:scale-95 cursor-pointer"
            >
              Start Now
            </button>
          </div>
        </div>

        <div className="z-10 flex shrink-0 items-center -space-x-1">
          {BADGES.map((b) => (
            <Art
              key={b.id}
              image={b.image}
              icon={b.icon}
              className="h-9 w-9 object-contain drop-shadow-md"
              emojiClass="text-2xl drop-shadow-md"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
