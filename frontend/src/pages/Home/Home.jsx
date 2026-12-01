
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SEO from "../../components/SEO/SEO";
import {
  Home as HomeIcon,
  Award,
  Brain,
  Trophy,
  Sparkles,
  Lock,
  User,
  Video,
  Bookmark,
  Plus,
} from "lucide-react";
import { leaderboardUsers, dailyTasksData } from "../../data.js";
import DailyChallengeBanner from "../../components/home/DailyChallengeBanner.jsx";
import CategoryTabs from "../../components/feed/CategoryTabs.jsx";
import ForYouFeed from "../../components/feed/tabs/ForYouFeed.jsx";
import TrendingFeed from "../../components/feed/tabs/TrendingFeed.jsx";
import NewFeed from "../../components/feed/tabs/NewFeed.jsx";
import SkillsFeed from "../../components/feed/tabs/SkillsFeed.jsx";
import ReelsFeed from "../Reels/Reels.jsx";
import LiveFeed from "../../components/feed/tabs/LiveFeed.jsx";
import { GradientEye } from "../../data/icons.jsx";
import {
  MdFavorite,
  MdFavoriteBorder,
  MdOutlineChatBubbleOutline,
  MdBookmark,
  MdBookmarkBorder,
} from "react-icons/md";

import { fetchFeed } from "../../store/slices/Feedslice.js";
import { fetchChallenges } from "../../store/slices/Challengeslistslice.js";

export function HomePage({
  submissions = [],
  activeUser = {},
  challenges = [],
  leaderboardUsersProp = leaderboardUsers,
  dailyTasksProp = dailyTasksData,
  onLike,
  onOpenSubmissionModal,
  onOpenChallengeModal,
  onOpenCreationModal,
}) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [feedFilter, setFeedFilter] = useState("forYou");
  const [activeTab, setActiveTab] = useState("forYou");

  // NEW: pull fetched data from redux — byTab holds a separate list per tab
  const { byTab: fetchedByTab } = useSelector((state) => state.feed);
  const { items: fetchedChallenges } = useSelector(
    (state) => state.challengesList,
  );

  // NEW: fetch the banner challenges once on mount
  useEffect(() => {
    dispatch(fetchChallenges());
  }, [dispatch]);

  // NEW: fetch THIS tab's feed whenever the active tab changes
  // (covers first load AND every subsequent tab click)
  useEffect(() => {
    dispatch(fetchFeed(activeTab));
  }, [dispatch, activeTab]);

  // NEW: prefer API data for the current tab, fall back to props
  // (keeps the component working even before the API responds)
  const currentTabFeed = fetchedByTab[activeTab] || [];
  const finalSubmissions = currentTabFeed.length ? currentTabFeed : submissions;
  const finalChallenges = fetchedChallenges.length
    ? fetchedChallenges
    : challenges;

  const tabs = [
    {
      id: "forYou",
      label: "For You",
      icon: "https://api.iconify.design/solar:home-smile-angle-bold-duotone.svg?color=%236d28d9",
    },
    {
      id: "trending",
      label: "Trending",
      icon: "https://api.iconify.design/solar:flame-bold-duotone.svg?color=%237c3aed",
    },
    {
      id: "new",
      label: "New",
      badge: "New",
      icon: "https://api.iconify.design/solar:star-bold.svg?color=%23f59e0b",
    },
    {
      id: "skills",
      label: "Skills",
      icon: "https://api.iconify.design/solar:square-academic-cap-bold-duotone.svg?color=%234338ca",
    },
    {
      id: "reels",
      label: "Reels",
      icon: "https://api.iconify.design/solar:clapperboard-play-bold-duotone.svg?color=%237c3aed",
    },
    {
      id: "live",
      label: "Live",
      icon: "https://api.iconify.design/solar:tv-bold-duotone.svg?color=%230284c7",
    },
  ];

  const renderActiveFeed = () => {
    const feedProps = { submissions: finalSubmissions, onLike };

    switch (activeTab) {
      case "forYou":
        return <ForYouFeed {...feedProps} />;
      case "trending":
        return <TrendingFeed {...feedProps} />;
      case "new":
        return <NewFeed {...feedProps} />;
      case "skills":
        return <SkillsFeed {...feedProps} />;
      case "reels":
        return <ReelsFeed {...feedProps} />;
      case "live":
        return <LiveFeed {...feedProps} />;
      default:
        return <ForYouFeed {...feedProps} />;
    }
  };
  return (
    <div className="space-y-6 max-w-2xl mx-auto animate-in fade-in duration-200">
      <SEO
        title="Home Dashboard"
        description="Explore today's challenges, trending reels, rewards, and skill-building activities on AlfaKidz."
        keywords="home dashboard, kids challenges, trending reels, skill activities, AlfaKidz"
      />

      {/* Horizontal Stories circles */}
      <div className="px-4 py-2">
        <div className="flex items-start gap-4 overflow-x-auto pt-1 pb-2 scrollbar-none">
          {/* 1. Create Challenge Circle */}
          <div
            onClick={onOpenCreationModal}
            className="flex flex-col items-center shrink-0 cursor-pointer group w-[66px]"
          >
            {/* Exactly 64px x 64px with matching outer border and white gap */}
            <div className="w-16 h-16 rounded-full border-[2.5px] border-[#6D28D9] p-[2.5px] flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full rounded-full bg-[#6D28D9] flex items-center justify-center shadow-sm">
                <svg
                  className="w-6 h-6 text-white stroke-[2.5]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#141238] mt-1.5 text-center leading-tight">
              Create
              <br />
              Challenge
            </span>
          </div>

          {/* 2. Friend Story Circles */}
          {leaderboardUsersProp.slice(0, 5).map((user, idx) => {
            const styles = [
              {
                ring: "from-amber-400 via-orange-500 to-rose-500",
                dot: "bg-[#E11D48]",
              },
              {
                ring: "from-cyan-400 via-sky-500 to-blue-600",
                dot: "bg-[#7C3AED]",
              },
              {
                ring: "from-rose-500 via-red-500 to-orange-500",
                dot: "bg-[#F43F5E]",
              },
              {
                ring: "from-amber-500 via-orange-500 to-red-600",
                dot: "bg-[#6D28D9]",
              },
              { ring: "from-pink-500 to-purple-600", dot: "bg-[#2563EB]" },
            ];
            const currentStyle = styles[idx % styles.length];

            return (
              <div
                key={idx}
                onClick={() => navigate("/profile")}
                className="flex flex-col items-center shrink-0 cursor-pointer group w-[66px]"
              >
                {/* Container exactly 64px x 64px matching Create Challenge */}
                <div className="relative w-16 h-16">
                  {/* Outer Gradient Ring with uniform 2.5px thickness */}
                  <div
                    className={`w-full h-full rounded-full bg-gradient-to-tr ${currentStyle.ring} p-[2.5px] group-hover:scale-105 transition-transform duration-200`}
                  >
                    {/* Clean White Inner Gap */}
                    <div className="w-full h-full bg-white rounded-full p-[2px] flex items-center justify-center overflow-hidden">
                      <img
                        src={
                          user.avatar ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&bold=true`
                        }
                        alt={user.name}
                        className="w-full h-full rounded-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=FED7AA&color=C2410C&bold=true`;
                        }}
                      />
                    </div>
                  </div>

                  {/* Notification Dot: Exactly centered on the border rim */}
                  <span
                    className={`absolute bottom-[1px] right-[1px] w-3.5 h-3.5 rounded-full ${currentStyle.dot} ring-2 ring-white shadow-xs pointer-events-none`}
                  />
                </div>

                {/* User Name */}
                <span className="text-[11px] font-bold text-[#141238] mt-1.5 text-center truncate w-full">
                  {user.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* HERO BANNER: DAILY CHALLENGE */}
      {/* CHANGED: challenges -> finalChallenges */}
      <DailyChallengeBanner
        challenges={finalChallenges}
        onOpenChallengeModal={onOpenChallengeModal}
      />

      {/* XP PROGRESS STATUS CARD */}
      <div className="px-4 lg:hidden">
        <div className="bg-white border border-slate-100 rounded-3xl p-4 shadow-sm flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-50 text-[#5B5FEF] rounded-2xl">
              <Brain size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">
                Current Level Status
              </h4>
              <p className="text-[10px] text-slate-400">
                Level {activeUser.level || 12} • Super Challenger
              </p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs font-black text-indigo-600">
              ⭐ {activeUser.pointsTotal || 3450} pts
            </div>
            <span className="text-[9px] text-emerald-600 font-bold block mt-0.5">
              {activeUser.streakCount || 12} Days Streak 🔥
            </span>
          </div>
        </div>
      </div>

      {/* 2. HERE IS YOUR CLEAN CATEGORY TABS COMPONENT */}
      <CategoryTabs activeTab={activeTab} onSelectTab={setActiveTab} />

      {/* 3. DYNAMIC TAB CONTENT DISPLAY */}
      <div>{renderActiveFeed()}</div>

      {/* DAILY TASKS PANEL CHECKLIST */}
      <div className="px-4 lg:hidden">
        <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-3.5">
          <div className="flex justify-between items-center">
            <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider">
              🎯 Daily Tasks Checklist
            </h3>
            <span
              className="text-[10px] text-indigo-600 font-bold hover:underline cursor-pointer"
              onClick={() => navigate("/challenges")}
            >
              View All
            </span>
          </div>

          <div className="space-y-3">
            {dailyTasksProp.map((task) => (
              <div key={task.id} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      readOnly
                      checked={task.progress >= task.total}
                      className="accent-[#5B5FEF] w-3.5 h-3.5"
                    />
                    {task.title}
                  </span>
                  <span>
                    {task.progress}/{task.total}
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#5B5FEF] rounded-full"
                    style={{ width: `${(task.progress / task.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* REWARDS PREVIEW PROMO */}
      {/* <div className="px-4">
        <div className="bg-primary-orange text-white border border-amber-100 rounded-3xl p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-2xl">🎁</span>
            <h4 className="text-h2">
              Level Up, Unlock Rewards!
            </h4>
            <p className="text-body-2 ">
              Complete challenges, earn badges, and climb the ranks to unlock
              real prizes.
            </p>
          </div>
          <button
            onClick={() => navigate("/levelupreward")}
            className="bg-primary-yellow hover:bg-amber-600 text-white  text-xs px-4 py-2.5 text-btn-lg rounded-2xl shadow-md whitespace-nowrap active:scale-95 transition-all cursor-pointer"
          >
            Start Now
          </button>
        </div>
      </div> */}
    </div>
  );
}

export default HomePage;
