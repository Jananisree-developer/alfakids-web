

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Play,
  Eye,
  MessageCircle,
  Heart,
  Bookmark,
  MoreHorizontal,
  Flame,
} from "lucide-react";
import {
  MdOutlineVisibility,
  MdOutlineChatBubbleOutline,
  MdFavorite,
  MdFavoriteBorder,
  MdBookmark,
  MdBookmarkBorder,
  MdMoreHoriz,
  MdVerified,
} from "react-icons/md";
import { GradientEye } from "@/frontend/src/data/icons";
import { fetchTrending } from "../../../store/slices/Trendingslice";
import useInfiniteScroll from "../../../hooks/Useinfinitescroll";
import EngagementBar from "../shared/EngagementBar";
import api from "../../../clientApi";
// Turns "2026-09-15T06:41:05.160Z" into "8m ago" / "3h ago" / "2d ago"
function timeAgo(dateString) {
  if (!dateString) return "";
  const diffMs = Date.now() - new Date(dateString).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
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
  console.log("challenge", challenge);

  return {
    id: challenge._id,
    user: {
      name: challenge.userId?.name || "AlfaKidz Member",
      avatar:
        challenge.userId?.avatar ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(
          challenge.userId?.name || "AlfaKidz",
        )}&background=FF5E00&color=fff&bold=true`,
      timeAgo: timeAgo(challenge.createddatetime),
    },
    challengeBadge: challenge.category || "Trending",
    videoUrl: challenge.videoUrl || "",
    title: challenge.title,
    description: challenge.description,
    tag: `#${(challenge.category || "Challenge").replace(/\s+/g, "")}`,
    views: formatCount(challenge.viewsCount),
    comments: challenge.commentsCount || 0,
    likes: challenge.likesCount || 0,
    isLiked: challenge.isLiked || false,
    isSaved: challenge.isSaved || false,
  };
}

export default function TrendingFeed() {
  const dispatch = useDispatch();
  const { items, nextCursor, hasMore, loading } = useSelector(
    (state) => state.trending,
  );

  // Initial load — first 10 trending challenges, once on mount.
  useEffect(() => {
    dispatch(fetchTrending());
  }, [dispatch]);

  const loadMore = () => {
    if (loading || !hasMore) return;
    dispatch(fetchTrending(nextCursor)); // next 10
  };

  // Sentinel div at the bottom of the list — loadMore() fires once
  // it scrolls into view.
  const sentinelRef = useInfiniteScroll(loadMore, {
    enabled: hasMore && !loading,
  });

  const posts = items.map(mapChallengeToPost);

  // Inside export default function TrendingFeed() {
  const userState = useSelector((state) => state.user);
  const userId =
    userState?.id ||
    userState?._id ||
    userState?.user?.id ||
    userState?.user?._id;

  // Handler for when content is clicked
  const handleContentClick = async (post) => {
    // 1. Open the video / challenge link
    if (post.videoUrl) {
      window.open(post.videoUrl, "_blank", "noopener,noreferrer");
    }

    // 2. Call the API in background to increment views
    try {
      await api.post("/update-views", {
        postdata: {
          postId: post.id,
          userId: userId,
        },
      });
    } catch (err) {
      console.error("Failed to record view:", err);
    }
  };

  if (posts.length === 0 && !loading) {
    return (
      <div className="w-full py-16 text-center text-sm text-slate-400">
        Nothing trending yet — check back soon! 🔥
      </div>
    );
  }

  return (
    /* 1. REMOVED ALL OUTER HORIZONTAL PADDING (Edge-to-Edge) */
    <div className="w-full space-y-3 pb-8">
      {posts.map((post) => (
        <div
          key={post.id}
          /* 2. COMPACT INNER PADDING: p-2.5 gives maximum room to content */
          className="rounded-[24px] p-2.5 sm:p-3 border border-slate-100 shadow-[0_6px_20px_rgba(20,20,43,0.05)] w-full"
        >
          {/* Main Card Flex: 42% Image / 58% Content */}
          <div className="flex flex-row items-stretch gap-2.5 sm:gap-3.5">
            {/* --- LEFT: VIDEO THUMBNAIL --- */}
            <div className="relative w-[42%] aspect-[1.15/1] rounded-[18px] overflow-hidden shrink-0 select-none">
              {/* No thumbnail image comes from the API yet, so we render a
                  trending-colored gradient block instead of a broken <img> */}
              <div className="w-full h-full bg-gradient-to-br from-[#FF2442] via-[#FF5E00] to-[#FFA600] opacity-90" />

              {/* Top-Left Trending Badge */}
              <div className="absolute top-1.5 left-1.5 flex items-center gap-1 bg-gradient-to-r from-[#FF2442] via-[#FF5E00] to-[#FFA600] text-white text-[8.5px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                <Flame size={10} fill="currentColor" />
                <span className="leading-none">{post.challengeBadge}</span>
              </div>

              {/* Center Play Button Overlay — links to the challenge's video/tutorial */}
              {/* <a
                href={post.videoUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 m-auto w-9 h-9 rounded-full bg-black/35 backdrop-blur-[2px] border border-white/70 flex items-center justify-center text-white shadow-xs cursor-pointer hover:scale-105 active:scale-95 transition-transform"
              >
                <Play size={15} fill="currentColor" className="ml-0.5" />
              </a> */}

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
                        <span className="text-h3">{post.user.name}</span>
                        {/* Material Design Verified Badge */}
                        <MdVerified
                          size={13}
                          className="text-[#6C3CFF] shrink-0"
                        />
                      </div>
                      <p className="text-caption leading-none">
                        {post.user.timeAgo}
                      </p>
                    </div>
                  </div>

                  {/* MD More Options */}
                  <button className="text-slate-800 hover:text-slate-600 p-0.5 shrink-0 cursor-pointer">
                    <MdMoreHoriz size={18} />
                  </button>
                </div>

                {/* Main Title */}
                <h3 className="text-h2">{post.title}</h3>

                {/* Description */}
                <p className="text-body-2">{post.description}</p>

                {/* Hashtag Tag */}
                {post.tag && (
                  <div className="mt-1.5">
                    <span className="inline-block bg-[#F2EAFE] text-[#6C3CFF] text-[12px] font-bold px-2 py-1 rounded-md leading-none">
                      {post.tag}
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom Row: Metrics & Bookmark — now shared across every feed tab */}
              <EngagementBar post={post} />
            </div>
          </div>
        </div>
      ))}

      {/* Sentinel — invisible, triggers loadMore() when scrolled into view */}
      {hasMore && (
        <div ref={sentinelRef} className="h-4 flex items-center justify-center">
          {loading && (
            <span className="text-xs text-slate-400">Loading more...</span>
          )}
        </div>
      )}
    </div>
  );
}
