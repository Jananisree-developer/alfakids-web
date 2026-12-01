import React, { useState } from 'react';
import { 
  Play, 
  Radio, 
  Users 
} from 'lucide-react';
import {
  MdOutlineChatBubbleOutline,   
  MdFavorite,                  
  MdFavoriteBorder,             
  MdBookmark,
  MdBookmarkBorder,            
  MdMoreHoriz,                 
  MdVerified                   
} from 'react-icons/md';
import { GradientEye } from '@/frontend/src/data/icons';

const LIVE_POSTS_DATA = [
  {
    id: 'live-1',
    user: {
      name: 'Kai S.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      timeAgo: 'Started 12m ago',
    },
    liveBadge: 'LIVE NOW',
    viewersCount: '1.2K watching',
    thumbnail: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
    title: 'Live Rover Build: Coding AI vision sensors! 🤖⚡',
    description: 'We are assembling the camera module live! Type your questions in the chat! 💬',
    tag: '#RoboticsLive',
    views: '1.2K',
    comments: 342,
    likes: 512,
    isLiked: false,
    isSaved: false,
  },
  {
    id: 'live-2',
    user: {
      name: 'Mia T.',
      avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80',
      timeAgo: 'Started 25m ago',
    },
    liveBadge: 'LIVE NOW',
    viewersCount: '890 watching',
    thumbnail: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=80',
    title: '15-Minute Speed Paint Challenge: Aurora Galaxy! 🎨🌌',
    description: 'Watch the timer count down while I blend watercolors live on canvas! ✨',
    tag: '#ArtStream',
    views: '890',
    comments: 189,
    likes: 380,
    isLiked: true,
    isSaved: false,
  },
  {
    id: 'live-3',
    user: {
      name: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      timeAgo: 'Started 5m ago',
    },
    liveBadge: 'LIVE NOW',
    viewersCount: '2.1K watching',
    thumbnail: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=800&auto=format&fit=crop&q=80',
    title: 'Live Blitz Chess Arena: Challenging Viewers! ♟️🏆',
    description: 'Enter your username in chat to play a 3-minute blitz game against me right now! ⚔️',
    tag: '#ChessBattle',
    views: '2.1K',
    comments: 420,
    likes: 740,
    isLiked: false,
    isSaved: true,
  },
  {
    id: 'live-4',
    user: {
      name: 'Zara K.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      timeAgo: 'Started 18m ago',
    },
    liveBadge: 'LIVE NOW',
    viewersCount: '1.7K watching',
    thumbnail: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&auto=format&fit=crop&q=80',
    title: 'Sunrise Dance Finals: Live Community Showcase! 💃🌅',
    description: 'Reviewing top submissions live and announcing winner points in 20 minutes! 🎉',
    tag: '#SunriseDance',
    views: '1.7K',
    comments: 310,
    likes: 620,
    isLiked: true,
    isSaved: true,
  },
  {
    id: 'live-5',
    user: {
      name: 'Leo M.',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      timeAgo: 'Started 40m ago',
    },
    liveBadge: 'LIVE NOW',
    viewersCount: '950 watching',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&auto=format&fit=crop&q=80',
    title: 'Science Lab: DIY Liquid Nitrogen Ice Cream! 🧪🍦',
    description: 'Freezing fresh strawberry cream in under 60 seconds! Does it taste delicious? 🍓',
    tag: '#LiveScience',
    views: '950',
    comments: 165,
    likes: 415,
    isLiked: false,
    isSaved: false,
  },
];

export default function LiveFeed() {
  const [posts, setPosts] = useState(LIVE_POSTS_DATA);

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const toggleSave = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, isSaved: !post.isSaved } : post
      )
    );
  };

  return (
    <div className="w-full space-y-3 pb-8">
      {posts.map((post) => (
        <div
          key={post.id}
          className="rounded-[24px] p-2.5 sm:p-3 border border-slate-100 shadow-[0_6px_20px_rgba(20,20,43,0.05)] w-full bg-white"
        >
          {/* Main Card Flex: 42% Image / 58% Content */}
          <div className="flex flex-row items-stretch gap-2.5 sm:gap-3.5">
            
            {/* --- LEFT: LIVE BROADCAST THUMBNAIL --- */}
            <div className="relative w-[42%] aspect-[1.15/1] rounded-[18px] overflow-hidden bg-slate-900 shrink-0 select-none">
              <img
                src={post.thumbnail}
                alt={post.title}
                className="w-full h-full object-cover opacity-90"
              />

              {/* Pulsing Red LIVE Badge */}
              <div className="absolute top-1.5 left-1.5 flex items-center gap-1.5 bg-[#FF0033] text-white text-[8.5px] font-black px-2 py-0.5 rounded-full shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                <span className="leading-none tracking-wider">{post.liveBadge}</span>
              </div>

              {/* Center Stream Join Play Overlay */}
              <div className="absolute inset-0 m-auto w-9 h-9 rounded-full bg-red-600/80 backdrop-blur-[2px] border border-white/80 flex items-center justify-center text-white shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-transform">
                <Radio size={15} className="animate-pulse" />
              </div>

              {/* Bottom-Right Live Viewers Pill */}
              <div className="absolute bottom-1.5 right-1.5 bg-black/75 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm leading-none flex items-center gap-1">
                <Users size={9} className="text-red-400" />
                <span>{post.viewersCount}</span>
              </div>
            </div>

            {/* --- RIGHT: TEXT & DETAILS --- */}
            <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
              
              {/* Top Row: Broadcaster Info & Menu */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div className="relative">
                      <img
                        src={post.user.avatar}
                        alt={post.user.name}
                        className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover shrink-0 ring-2 ring-red-500/80"
                      />
                      <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-red-500 ring-1 ring-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-[12px] font-bold text-[#14142B] truncate">
                          {post.user.name}
                        </span>
                        <MdVerified size={13} className="text-[#6C3CFF] shrink-0" />
                      </div>
                      <p className=" text-red-500 text-caption">
                        {post.user.timeAgo}
                      </p>
                    </div>
                  </div>

                  {/* More Options */}
                  <button className="text-slate-800 hover:text-slate-600 p-0.5 shrink-0 cursor-pointer">
                    <MdMoreHoriz size={18} />
                  </button>
                </div>

                {/* Main Title */}
                <h3 className="text-h2">
                  {post.title}
                </h3>

                {/* Description */}
                <p className="text-body-2">
                  {post.description}
                </p>

                {/* Live Tag */}
                {post.tag && (
                  <div className="mt-1.5 text-left">
                    <span className="text-btn-md bg-red-50 text-red-600  px-2 py-0.5 rounded-md leading-none border border-red-100">
                      {post.tag}
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom Row: Metrics & Bookmark */}
              <div className="flex items-center justify-between pt-1.5 border-t border-slate-100 mt-1.5">
                <div className="flex items-center gap-2.5 sm:gap-3.5">
                  
                  {/* 1. Live Viewers */}
                  <div className="flex items-center gap-1 text-[#5B5B75]">
                    <GradientEye size={20} />
                    <div className="flex flex-col leading-none text-left">
                      <span className="text-[12px] font-bold text-[#14142B]">{post.views}</span>
                      <span className="text-[10px] text-slate-400">Watching</span>
                    </div>
                  </div>

                  {/* 2. Live Chat Comments */}
                  <div className="flex items-center gap-1">
                    <MdOutlineChatBubbleOutline size={20} className="text-[#00D4FF] shrink-0" />
                    <div className="flex flex-col leading-none text-left">
                      <span className="text-[12px] font-bold text-[#14142B]">{post.comments}</span>
                      <span className="text-[10px] text-slate-400">Chats</span>
                    </div>
                  </div>

                  {/* 3. Likes */}
                  <button
                    type="button"
                    onClick={() => toggleLike(post.id)}
                    className="flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
                  >
                    {post.isLiked ? (
                      <MdFavorite size={20} className="text-[#FF4DC4] shrink-0" />
                    ) : (
                      <MdFavoriteBorder size={20} className="text-[#FF4DC4] shrink-0" />
                    )}
                    <div className="flex flex-col leading-none text-left">
                      <span className="text-[12px] font-bold text-[#14142B]">
                        {post.likes}
                      </span>
                      <span className="text-[10px] text-slate-400">Likes</span>
                    </div>
                  </button>
                </div>

                {/* 4. Bookmark */}
                <button
                  type="button"
                  onClick={() => toggleSave(post.id)}
                  className="p-0.5 text-slate-400 hover:text-[#6C3CFF] shrink-0 cursor-pointer transition-colors"
                  title="Save Stream"
                >
                  {post.isSaved ? (
                    <MdBookmark size={24} className="text-[#6C3CFF]" />
                  ) : (
                    <MdBookmarkBorder size={24} />
                  )}
                </button>

              </div>

            </div>

          </div>
        </div>
      ))}
    </div>
  );
}