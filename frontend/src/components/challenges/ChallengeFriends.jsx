
import React, { useState, useRef, useEffect } from "react";
import {
  Check,
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Users,
  Zap,
} from "lucide-react";
import api from "../../clientApi"; // 👈 Your API client path

export default function ChallengeFriendsView({ onOpenCreationModal }) {
  // 1. Ref for the Carousel Scroll Container & Friends Section
  const carouselRef = useRef(null);
  const friendsSectionRef = useRef(null);
  const [isFriendsVisible, setIsFriendsVisible] = useState(false);

  // 2. Carousel Challenges Data
  const carouselChallenges = [
    {
      id: "sunrise",
      title: "Sunrise Dance",
      icon: "💃",
      desc: "Show us your best sunrise dance move!",
      joined: "1.2K",
    },
    {
      id: "art",
      title: "Art Explosion",
      icon: "🎨",
      desc: "Create the most colorful artwork!",
      joined: "892",
    },
    {
      id: "sing",
      title: "Sing It Loud",
      icon: "🎤",
      desc: "Pick your favorite song and sing!",
      joined: "654",
    },
    {
      id: "football",
      title: "Freestyle Football",
      icon: "⚽",
      desc: "Show off your football skills!",
      joined: "1.1K",
    },
    {
      id: "sketch",
      title: "Quick Sketch",
      icon: "✏️",
      desc: "Draw an animal in 60 seconds!",
      joined: "430",
    },
  ];

  // 👈 3. REAL FRIENDS STATE & API CALL
  const [friendsList, setFriendsList] = useState([]);
  const [loadingFriends, setLoadingFriends] = useState(true);

  useEffect(() => {
    const fetchFriends = async () => {
      const userId = localStorage.getItem("AKuserId");
      if (!userId) {
        setLoadingFriends(false);
        return;
      }

      try {
        const res = await api.post("get-friends", {
          postdata: { userid: userId },
        });

        // Handles both array or { data: [...] } structure
        const data = Array.isArray(res.data) ? res.data : res.data?.data || [];

        setFriendsList(data);
      } catch (err) {
        console.error("Failed to fetch friends:", err);
      } finally {
        setLoadingFriends(false);
      }
    };

    fetchFriends();
  }, []);

  const [selectedChallenge, setSelectedChallenge] = useState("sunrise");
  const [selectedFriends, setSelectedFriends] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDot, setActiveDot] = useState(0);

  // Intersection observer for floating bar
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setIsFriendsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFriendsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    const currentRef = friendsSectionRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  // Smooth Carousel Arrow Scroll
  const handleScroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 130;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setActiveDot((prev) =>
        direction === "left" ? Math.max(0, prev - 1) : Math.min(3, prev + 1),
      );
    }
  };

  // Toggle selection for a friend
  const toggleSelectFriend = (id) => {
    setSelectedFriends((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedChallengeObj =
    carouselChallenges.find((c) => c.id === selectedChallenge) ||
    carouselChallenges[0];

  // 👈 Filter real friends
  const filteredFriends = friendsList.filter(
    (f) =>
      (f.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (f.username || "").toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="space-y-4 pb-20 text-left">
      {/* ======================================================== */}
      {/* 1. TOP CAROUSEL: PICK A CHALLENGE                        */}
      {/* ======================================================== */}
      <div>
        <h3 className="text-h2 mb-2 flex items-center gap-1.5">
          Pick a challenge to challenge your friends!
          <span className="text-base">🤪</span>
        </h3>

        <div className="relative group">
          <button
            type="button"
            onClick={() => handleScroll("left")}
            className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center text-slate-700 z-20 hover:bg-slate-50 hover:scale-110 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft size={16} strokeWidth={2.5} />
          </button>

          <div
            ref={carouselRef}
            className="flex gap-2 overflow-x-auto px-1 py-2 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {carouselChallenges.map((ch) => {
              const isSelected = selectedChallenge === ch.id;

              return (
                <div
                  key={ch.id}
                  onClick={() => setSelectedChallenge(ch.id)}
                  className={`relative w-[116px] sm:w-[122px] shrink-0 p-2.5 rounded-2xl bg-white border flex flex-col justify-between cursor-pointer transition-all duration-200 select-none ${
                    isSelected
                      ? "border-[#FF6B6B] bg-[#FFFBFB] shadow-sm ring-1 ring-[#FF6B6B]/40"
                      : "border-slate-100 shadow-2xs hover:border-slate-200 hover:shadow-xs"
                  }`}
                >
                  {isSelected && (
                    <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#6C3CFF] text-white flex items-center justify-center shadow-xs">
                      <Check size={12} strokeWidth={3} />
                    </div>
                  )}

                  <div className="h-8 flex items-center justify-center text-2xl mb-1">
                    {ch.icon}
                  </div>

                  <div className="text-center">
                    <h4 className="text-h3 font-bold">{ch.title}</h4>
                    <p className="text-body-2 line-clamp-2 mt-0.5 leading-tight">
                      {ch.desc}
                    </p>
                  </div>

                  <div className="mt-2 pt-1.5 border-t border-slate-50 flex items-center justify-center gap-1 text-[9px] font-bold text-slate-500">
                    <Users size={14} className="text-neutral-dark" />
                    <span className="text-body-3 text-neutral-dark">
                      {ch.joined} joined
                    </span>
                  </div>
                </div>
              );
            })}

            <div className="w-10 shrink-0 flex flex-col items-center justify-center cursor-pointer text-[#6C3CFF] hover:opacity-80">
              <div className="w-7 h-7 rounded-full bg-purple-50 flex items-center justify-center mb-1 shadow-2xs">
                <LayoutGrid size={15} />
              </div>
              <span className="text-[10px] font-bold">All</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleScroll("right")}
            className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center text-slate-700 z-20 hover:bg-slate-50 hover:scale-110 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex justify-center items-center gap-1 mt-1.5">
          {[0, 1, 2, 3].map((dot) => (
            <div
              key={dot}
              className={`transition-all h-1 rounded-full ${
                activeDot === dot ? "w-5 bg-[#FF416C]" : "w-1.5 bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. MIDDLE BANNER: CREATE YOUR OWN CHALLENGE               */}
      {/* ======================================================== */}
      <div className="relative overflow-hidden rounded-[26px] p-4 bg-gradient-to-r from-[#6B11FF] via-[#A811DA] to-[#F12776] text-white shadow-md flex items-center justify-between">
        <div className="relative z-10 flex items-center">
          <span className="text-5xl select-none">👧</span>
          <span className="absolute -top-1.5 right-0 text-xl animate-bounce select-none">
            💡
          </span>
        </div>

        <div className="relative z-10 flex-1 ml-3 max-w-[68%] text-left">
          <h3 className="text-h2">Create your own challenge</h3>
          <p className="text-body-2 leading-snug">
            Have an idea? Turn it into a challenge and invite your friends!
          </p>

          <button
            type="button"
            onClick={onOpenCreationModal}
            className="mt-2 bg-white text-btn-md text-primary-purple hover:bg-slate-50 active:scale-95 px-3.5 py-1.5 rounded-full shadow-md transition-all flex items-center gap-1 cursor-pointer"
          >
            <span className="font-black leading-none">+</span>
            <span>Create Challenge</span>
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. FRIENDS SECTION (REAL FRIENDS LIST)                   */}
      {/* ======================================================== */}
      <div ref={friendsSectionRef} className="space-y-2.5">
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5 text-h2 text-primary-purple">
            <Users size={18} />
            <span>Friends ({friendsList.length})</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex items-center">
              <Search size={13} className="absolute left-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search friends"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-50 border border-slate-200/80 rounded-full text-body-3 pl-7 pr-3 py-1.5 w-32 sm:w-36 focus:outline-none focus:ring-1 focus:ring-[#6C3CFF]"
              />
            </div>

            <button className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer">
              <SlidersHorizontal size={14} />
            </button>
          </div>
        </div>

        {/* Loading Indicator */}
        {loadingFriends && (
          <p className="text-xs text-slate-400 text-center py-6">
            Loading friends...
          </p>
        )}

        {/* Empty State */}
        {!loadingFriends && filteredFriends.length === 0 && (
          <p className="text-xs text-slate-400 text-center py-6">
            No friends found.
          </p>
        )}

        {/* 👈 Friends Card List */}
        <div className="space-y-2.5">
          {!loadingFriends &&
            filteredFriends.map((friend) => {
              const isChecked = selectedFriends.includes(friend._id);

              return (
                <div
                  key={friend._id}
                  className="bg-white rounded-2xl p-2.5 border border-slate-100 shadow-2xs hover:shadow-xs transition-all flex items-center justify-between gap-2"
                >
                  {/* Left: Checkbox + Avatar + Info */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      onClick={() => toggleSelectFriend(friend._id)}
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                        isChecked
                          ? "bg-primary-purple border-primary-purple text-white"
                          : "border-primary-purple bg-white"
                      }`}
                    >
                      {isChecked && <Check size={13} strokeWidth={3} />}
                    </div>

                    <div className="p-[1.5px] rounded-full bg-gradient-to-tr from-purple-400 to-indigo-500 shrink-0">
                      <img
                        src={
                          friend.profilepicture ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            friend.name || "User",
                          )}`
                        }
                        alt={friend.name}
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-white"
                      />
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-h2 truncate">
                        {friend.name || friend.username}
                      </h4>
                      <p className="text-caption text-primary-purple truncate">
                        @{friend.username || "user"}
                      </p>
                      <p className="text-[10px] font-bold text-amber-500 flex items-center gap-1 mt-0.5">
                        <span>⭐</span>
                        <span>{friend.pts || "500"} pts</span>
                      </p>
                    </div>
                  </div>

                  {/* Middle: Selected Challenge Chip */}
                  <div className="hidden xs:flex items-center gap-1 bg-[#FAF7FF] border border-purple-100/60 text-[#4338CA] px-2 py-1 rounded-full text-[10px] font-bold shrink-0">
                    <span>{selectedChallengeObj.icon}</span>
                    <span className="truncate max-w-[85px]">
                      {selectedChallengeObj.title}
                    </span>
                  </div>

                  {/* Right: Action Button */}
                  <div className="flex flex-col items-center shrink-0">
                    {!isChecked ? (
                      <button
                        type="button"
                        onClick={() => toggleSelectFriend(friend._id)}
                        className="bg-gradient-to-r from-[#FF3366] to-[#FF9020] text-white font-black text-[11px] px-3.5 py-1.5 rounded-full shadow-xs active:scale-95 flex items-center gap-1 cursor-pointer"
                      >
                        <Zap size={12} fill="currentColor" />
                        <span className="text-btn-md">Challenge</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleSelectFriend(friend._id)}
                        className="bg-[#F5F1FF] text-[#7C3AED] hover:bg-purple-100 font-black text-[11px] px-4 py-1.5 rounded-full active:scale-95 flex items-center gap-1 cursor-pointer"
                      >
                        <Zap size={12} fill="currentColor" />
                        <span className="text-btn-md">Send</span>
                      </button>
                    )}

                    <button className="text-[9px] font-bold text-[#6C3CFF] hover:underline mt-0.5 cursor-pointer">
                      View Profile
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 4. FLOATING BOTTOM BAR                                   */}
      {/* ======================================================== */}
      {selectedFriends.length > 0 && isFriendsVisible && (
        <div className="sticky bottom-2 z-30 bg-[#FAF7FF]/95 backdrop-blur-md border border-purple-200/80 rounded-3xl p-2.5 shadow-xl flex items-center justify-between gap-2 mt-4 animate-in slide-in-from-bottom duration-200">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex -space-x-2">
              {selectedFriends.slice(0, 3).map((id) => {
                const friend = friendsList.find((f) => f._id === id);
                if (!friend) return null;
                return (
                  <img
                    key={id}
                    src={
                      friend.profilepicture ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        friend.name || "User",
                      )}`
                    }
                    alt={friend.name}
                    className="w-7 h-7 rounded-full border-2 border-white object-cover"
                  />
                );
              })}
            </div>
            <span className="text-h3">{selectedFriends.length} Selected</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSelectedFriends([])}
              className="text-xs font-bold text-[#6C3CFF] underline cursor-pointer"
            >
              Clear All
            </button>

            <button
              type="button"
              onClick={() =>
                alert(
                  `🏆 Challenged ${selectedFriends.length} friends to "${selectedChallengeObj.title}"!`,
                )
              }
              className="bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#8B5CF6] hover:opacity-95 active:scale-95 text-white text-btn-md px-4 py-2 rounded-full shadow-md flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Challenge {selectedFriends.length} Friends</span>
              <span>⚡</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
