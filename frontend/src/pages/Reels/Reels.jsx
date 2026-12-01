import { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import { submissionsData } from '../../data';
import { Heart, MessageCircle, Share2, Bookmark, Check, Play, UserPlus, Flame, Award } from 'lucide-react';

export default function ReelsFeed({ onJoinChallenge }) {
  const [submissions, setSubmissions] = useState(submissionsData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedList, setLikedList] = useState({});
  const [savedList, setSavedList] = useState({});
  const [followingList, setFollowingList] = useState({});
  const [isPlaying, setIsPlaying] = useState(true);
  
  // Custom comments state
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [activeComments, setActiveComments] = useState([
    { user: "CoolCoder7", text: "Wow, those moves are incredible!" },
    { user: "SuperSkate", text: "Is that at the local plaza? Let's skate together!" },
    { user: "ArtKid_11", text: "Amazing video description, super clear!" }
  ]);
  const [newComment, setNewComment] = useState("");

  const currentReel = submissions[currentIndex];

  const handleLike = (id) => {
    const wasLiked = likedList[id];
    setLikedList(prev => ({ ...prev, [id]: !wasLiked }));
    setSubmissions(prev => prev.map(sub => {
      if (sub.id === id) {
        return { ...sub, likes: wasLiked ? sub.likes - 1 : sub.likes + 1 };
      }
      return sub;
    }));
  };

  const handleSave = (id) => {
    setSavedList(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFollow = (handle) => {
    setFollowingList(prev => ({ ...prev, [handle]: !prev[handle] }));
  };

  const handleNext = () => {
    if (currentIndex < submissions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsPlaying(true);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setIsPlaying(true);
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setActiveComments(prev => [...prev, { user: "You", text: newComment }]);
    setSubmissions(prev => prev.map(sub => {
      if (sub.id === currentReel.id) {
        return { ...sub, comments: sub.comments + 1 };
      }
      return sub;
    }));
    setNewComment("");
  };

  return (
    <div className="max-w-lg mx-auto px-4 bg-slate-950 min-h-full pt-4 relative select-none">
      <SEO 
        title={`${currentReel?.title || "Kids Learning Reels"} | Trending Kids Videos`}
        description={currentReel?.description || "Watch creative, educational short video reels by young learners on AlfaKidz."}
        keywords={`kids reels, ${currentReel?.challengeName || "challenges"}, short videos, creative learning, AlfaKidz`}
        image={currentReel?.imageUrl}
        type="video.other"
        schemaType="VideoObject"
        schemaData={{
          title: currentReel?.title,
          description: currentReel?.description,
          thumbnailUrl: currentReel?.imageUrl,
          uploadDate: currentReel?.timestamp
        }}
      />
      
      {/* Top filter tabs */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-10 flex gap-4 text-sm font-semibold">
        <button className="text-white border-b-2 border-[#5B5FEF] pb-1 font-bold">For You</button>
        <button className="text-white/60 hover:text-white pb-1">Friends</button>
        <button className="text-white/60 hover:text-white pb-1">Trending</button>
      </div>

      {/* Main vertical card player container */}
      <div className="relative w-full h-[70vh] rounded-3xl overflow-hidden shadow-2xl bg-slate-900 border border-white/10 mt-10">
        
        {/* Simulated looping video or cover image */}
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900" onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? (
            <video
              src={currentReel.videoUrl}
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <div className="relative w-full h-full">
              <img
                src={currentReel.imageUrl}
                alt={currentReel.title}
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-4 bg-black/60 rounded-full text-white">
                  <Play size={40} className="fill-current ml-1" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Floating gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 pointer-events-none" />

        {/* Right Action Bar */}
        <div className="absolute right-4 bottom-24 flex flex-col items-center gap-5 z-10">
          {/* Creator Avatar & Follow button */}
          <div className="relative mb-2">
            <img
              src={currentReel.creator.avatar}
              alt={currentReel.creator.name}
              className="w-12 h-12 rounded-full border-2 border-[#5B5FEF] object-cover bg-white"
            />
            <button
              onClick={() => handleFollow(currentReel.creator.handle || "")}
              className={`absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center text-white shadow-md transition-all ${
                followingList[currentReel.creator.handle || ""] ? 'bg-emerald-500' : 'bg-[#5B5FEF]'
              }`}
            >
              {followingList[currentReel.creator.handle || ""] ? <Check size={10} /> : <UserPlus size={10} />}
            </button>
          </div>

          {/* Like */}
          <button
            onClick={() => handleLike(currentReel.id)}
            className="flex flex-col items-center group active:scale-95 transition-all text-white"
          >
            <div className={`p-3 rounded-full backdrop-blur-md transition-all ${
              likedList[currentReel.id] ? 'bg-rose-500 text-white' : 'bg-black/40 hover:bg-black/60 text-white'
            }`}>
              <Heart size={22} className={likedList[currentReel.id] ? 'fill-current' : ''} />
            </div>
            <span className="text-xs font-bold mt-1 text-shadow-sm">{currentReel.likes}</span>
          </button>

          {/* Comment */}
          <button
            onClick={() => setCommentsOpen(true)}
            className="flex flex-col items-center active:scale-95 transition-all text-white"
          >
            <div className="p-3 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md">
              <MessageCircle size={22} />
            </div>
            <span className="text-xs font-bold mt-1 text-shadow-sm">{currentReel.comments}</span>
          </button>

          {/* Save / Bookmark */}
          <button
            onClick={() => handleSave(currentReel.id)}
            className="flex flex-col items-center active:scale-95 transition-all text-white"
          >
            <div className={`p-3 rounded-full backdrop-blur-md transition-all ${
              savedList[currentReel.id] ? 'bg-amber-500 text-white' : 'bg-black/40 hover:bg-black/60 text-white'
            }`}>
              <Bookmark size={22} className={savedList[currentReel.id] ? 'fill-current' : ''} />
            </div>
            <span className="text-xs font-bold mt-1 text-shadow-sm">Save</span>
          </button>

          {/* Share */}
          <button className="flex flex-col items-center text-white active:scale-95 transition-all">
            <div className="p-3 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md">
              <Share2 size={22} />
            </div>
            <span className="text-xs font-bold mt-1 text-shadow-sm">Share</span>
          </button>
        </div>

        {/* Bottom Details (Title, Description, Challenge Tag) */}
        <div className="absolute left-4 bottom-4 right-20 text-white z-10 pointer-events-auto">
          {/* Active Challenge Indicator */}
          <button
            onClick={() => onJoinChallenge(currentReel.challengeName)}
            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-md hover:from-amber-600 hover:to-orange-600 active:scale-95 transition-all mb-3 w-fit"
          >
            <Award size={14} />
            Challenge: #{currentReel.challengeName}
            <span className="ml-1 px-1.5 py-0.2 bg-white/20 rounded-md text-[10px]">JOIN</span>
          </button>

          <h2 className="font-bold text-base flex items-center gap-2">
            {currentReel.creator.name}
            <span className="text-xs font-normal text-white/60">{currentReel.creator.handle}</span>
          </h2>
          
          <p className="text-sm font-semibold mt-1 leading-relaxed line-clamp-2">
            {currentReel.title}
          </p>
          <p className="text-xs text-white/80 mt-1 line-clamp-2">
            {currentReel.description}
          </p>
          
          <div className="flex items-center gap-4 text-xs text-white/50 mt-2 font-mono">
            <span>👁️ {currentReel.views} views</span>
            <span>⏱️ {currentReel.timestamp}</span>
          </div>
        </div>

      </div>

      {/* Navigation buttons */}
      <div className="flex justify-between items-center mt-4 px-4">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="bg-slate-800 text-white hover:bg-slate-700 disabled:opacity-40 py-2.5 px-5 rounded-2xl text-xs font-bold transition-all"
        >
          &larr; Prev Reel
        </button>
        <span className="text-xs text-slate-400 font-bold">
          Reel {currentIndex + 1} of {submissions.length}
        </span>
        <button
          onClick={handleNext}
          className="bg-[#5B5FEF] text-white hover:bg-indigo-600 py-2.5 px-5 rounded-2xl text-xs font-bold transition-all"
        >
          Next Reel &rarr;
        </button>
      </div>

      {/* Simulated Live Feed Stats Alert banner */}
      <div className="mt-4 p-4 rounded-3xl bg-slate-900 border border-slate-800 flex items-center gap-3">
        <div className="p-2.5 bg-rose-500/20 text-rose-500 rounded-2xl">
          <Flame size={20} className="animate-pulse" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-white">Daily Reels Streak Goal</h4>
          <p className="text-[11px] text-slate-400 mt-0.5">Watch 3 community reels to claim <span className="text-yellow-400 font-bold">+10 XP</span>. You are currently at <span className="text-white font-bold">2/3</span>!</p>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1.5">
            <div className="h-full bg-rose-500 rounded-full" style={{ width: '66.6%' }} />
          </div>
        </div>
      </div>

      {/* Comments Bottom Sheet Overlay */}
      {commentsOpen && (
        <div className="absolute inset-x-0 bottom-0 bg-slate-900 rounded-t-[2rem] border-t border-slate-800 p-6 z-50 text-white max-h-[80vh] flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Comments ({activeComments.length})</h3>
            <button
              onClick={() => setCommentsOpen(false)}
              className="text-slate-400 hover:text-white font-bold text-sm bg-slate-800 px-3 py-1.5 rounded-full"
            >
              Close
            </button>
          </div>

          {/* Comments List */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-2 max-h-[40vh]">
            {activeComments.map((comment, idx) => (
              <div key={idx} className="bg-slate-800/60 p-3 rounded-2xl border border-slate-800">
                <div className="text-xs font-bold text-indigo-400">{comment.user}</div>
                <div className="text-xs text-slate-200 mt-1">{comment.text}</div>
              </div>
            ))}
          </div>

          {/* Add Comment Input Form */}
          <form onSubmit={handleAddComment} className="mt-4 flex gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add your awesome comment..."
              className="flex-1 bg-slate-800 border border-slate-700 text-xs text-white rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#5B5FEF]"
            />
            <button
              type="submit"
              className="bg-[#5B5FEF] text-white font-bold text-xs px-5 py-3 rounded-2xl hover:bg-indigo-600 transition-all active:scale-95"
            >
              Post
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
