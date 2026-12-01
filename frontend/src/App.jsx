import { useState, useEffect, lazy, Suspense } from "react";
import { useNavigate, useLocation, Route, Routes } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

import {
  Home,
  Award,
  PlusCircle,
  User,
  Brain,
  Heart,
  Calendar,
  Flame,
  TrendingUp,
  Users,
  MessageCircle,
  Bookmark,
  Send,
  Bell,
  Search,
  HelpCircle,
  LogOut,
  Settings,
  Camera,
  Sparkles,
  Trophy,
  Plus,
  X,
  Video,
  Lock,
  Mail,
  Eye,
  EyeOff,
  CheckCircle,
  FileText,
  Layout,
} from "lucide-react";

import {
  currentUser,
  challengesData,
  submissionsData,
  dailyTasksData,
  leaderboardUsers,
  rewardsData,
} from "./data";
import api from "./clientApi";

// Importing custom heavy child-views
import ChallengesHub from "./components/ChallengesHub";
import ReelsFeed from "./pages/Reels/Reels";
import SkillsHub from "./pages/Skills/Skills";
import Leaderboards from "./components/Leaderboards";
import RewardsShop from "./components/RewardsShop";
import ParentZone from "./components/ParentZone";
import UserProfileView from "./components/UserProfileView";
import Header from "./components/layout/Header/Header";
import RewardsPage from "./pages/Rewards/Rewards";
import DesignSystemPage from "./pages/DesignSystem/DesignSystemPage";
import AppRoutes from "./routes/AppRoutes";
import Sidebar from "./components/navigation/Sidebar";
import BottomNav from "./components/navigation/BottomNav";
import LandingPage from "./pages/Landing/Landing";
import Login from "./auth/Login";
import Register from "./auth/StudentRegister";
import SignOut from "./auth/Logout";
// import ForgotPassword from "./auth/ForgotPassword";
import PasswordResetFlow from "./auth/PasswordResetFlow";
import AuthIntro from "./auth/AuthIntro";
import TeacherRegister from "./auth/TeacherRegister";
import StudentRegister from "./auth/StudentRegister";
import { CreateChallengeScreen } from "./components/forms/CreateChallengeScreen";
import { checkVideoContentSafety } from "./utils/contentModeration";
import CreateReelModal from "./components/modals/CreateReelModal";
// import CreateChallengeModal from "./components/modals/CreateChallengeModal";
import SubmitChallengeEntryModal from "./components/modals/SubmitChallengeEntryModal";
import { fetchUserProfile } from "./store/slices/Userslice";
import { useDispatch } from "react-redux";
const AdminRoot = lazy(() => import("../admin/AdminRoot"));

function MainApp() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSidebarDrawerOpen(false);
        setSearchModalOpen(false);
        setSignOutModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Navigation / Page-Flow States
  // 'landing' | 'splash' | 'login' | 'register' | 'interests' | 'app'
  const [currentScreen, setCurrentScreen] = useState(() => {
    const userId = localStorage.getItem("AKuserId");

    return userId ? "app" : "landing";
  });

  // App active tab: 'home' | 'challenges' | 'reels' | 'skills' | 'rewards' | 'leaderboard' | 'parent' | 'profile'
  const [activeTab, setActiveTab] = useState("home");

  // Interactive app state variables
  const [challenges, setChallenges] = useState(challengesData);
  const [submissions, setSubmissions] = useState(submissionsData);
  const [rewards, setRewards] = useState(rewardsData);
  const [dailyTasks, setDailyTasks] = useState(dailyTasksData);
  const [activeUser, setActiveUser] = useState(currentUser);
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [feedFilter, setFeedFilter] = useState("forYou");
  const [isCreateSheetOpen, setIsCreateSheetOpen] = useState(false);
  const [friendsList, setFriendsList] = useState([]);

  // school
  const [Schooloptions, setSchooloptions] = useState([]);

  // Input states for login & registrations

  // Modals / Overlays
  const [creationModalOpen, setCreationModalOpen] = useState(false);
  const [submissionModalOpen, setSubmissionModalOpen] = useState(false);
  const [createReelModalOpen, setCreateReelModalOpen] = useState(false);
  const [createChallengeModalOpen, setCreateChallengeModalOpen] =
    useState(false);
  const [successToastMessage, setSuccessToastMessage] = useState(null);

  // Create Reel form state
  const [reelTitle, setReelTitle] = useState("");
  const [reelCaption, setReelCaption] = useState("");
  const [reelCategory, setReelCategory] = useState("Coding");
  const [reelSkillLevel, setReelSkillLevel] = useState("Beginner");
  const [reelVisibility, setReelVisibility] = useState("Public");

  // Create Challenge form state
  const [challengeTitle, setChallengeTitle] = useState("");
  const [challengeVideoUrl, setChallengeVideoUrl] = useState("");
  const [challengeDesc, setChallengeDesc] = useState("");
  const [challengeRules, setChallengeRules] = useState("");
  const [challengeCategory, setChallengeCategory] = useState("Dance");
  const [challengeDifficulty, setChallengeDifficulty] = useState("Medium");
  const [challengeDuration, setChallengeDuration] = useState("7 Days");
  const [challengeLimit, setChallengeLimit] = useState("50");
  const [challengePrize, setChallengePrize] = useState("Points");
  const [challengeFriends, setChallengeFriends] = useState([]);

  //video upload as an File Or Link state
  // Video input method: 'file' or 'link'
  const [videoInputMode, setVideoInputMode] = useState("file");
  const [submissionVideoFile, setSubmissionVideoFile] = useState(null);
  const [isVerifyingVideo, setIsVerifyingVideo] = useState(false);
  const [videoSafetyStatus, setVideoSafetyStatus] = useState(null); // null | 'safe' | 'unsafe'
  const [safetyErrorMessage, setSafetyErrorMessage] = useState("");

  const handlePostReel = (e) => {
    e.preventDefault();
    setCreateReelModalOpen(false);
    setSuccessToastMessage("🎉 Your Reel has been submitted successfully!");
    setTimeout(() => {
      setSuccessToastMessage(null);
      navigate("/");
    }, 2000);
  };

  const handlePublishChallenge = (e) => {
    e.preventDefault();
    setCreateChallengeModalOpen(false);
    setSuccessToastMessage("🏆 Challenge Published Successfully!");
    setTimeout(() => {
      setSuccessToastMessage(null);
      navigate("/challenges");
    }, 2000);
  };

  const [selectedChallengeForEntry, setSelectedChallengeForEntry] =
    useState(null);
  const [signOutModalOpen, setSignOutModalOpen] = useState(false);
  const [sidebarDrawerOpen, setSidebarDrawerOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Submission entry inputs
  const [submissionTitle, setSubmissionTitle] = useState("");
  const [submissionLink, setSubmissionLink] = useState("");
  const [submissionDesc, setSubmissionDesc] = useState("");

  // Notifications toggle
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Zara K. challenged you! ⚡",
      desc: "Sunrise Dance is waiting for your best moves.",
      read: false,
      time: "2m ago",
    },
    {
      id: 2,
      title: "Level Up! 🎉",
      desc: "You reached Level 12 and unlocked Roblox coupons.",
      read: true,
      time: "3h ago",
    },
  ]);

  // Interests listing for selection (Image 1)
  const interestsList = [
    { name: "Breakdance & HipHop 💃", id: "Dance" },
    { name: "Painting & Sculpting 🎨", id: "Art" },
    { name: "Skateboarding & Soccer ⚽", id: "Sports" },
    { name: "Singing & Musical Instruments 🎵", id: "Music" },
    { name: "Coding & STEM Robots 🐍", id: "Science" },
    { name: "Chess & Strategy Games ♟️", id: "DIY" },
  ];

  const handleInterestSelect = (id) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  // 1. Verify Video File
  const handleSubmissionVideoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsVerifyingVideo(true);
    setVideoSafetyStatus(null);
    setSafetyErrorMessage("");

    const result = await checkVideoContentSafety(file);
    setIsVerifyingVideo(false);

    if (!result.safe) {
      setVideoSafetyStatus("unsafe");
      setSafetyErrorMessage(result.reason);
      setSubmissionVideoFile(null);
      e.target.value = "";
    } else {
      setVideoSafetyStatus("safe");
      setSubmissionVideoFile(file);
    }
  };

  // 2. Verify Video Link (when user pastes a link)
  const handleSubmissionLinkChange = async (url) => {
    setSubmissionLink(url);
    if (!url.trim()) {
      setVideoSafetyStatus(null);
      return;
    }

    // If it's a YouTube/Vimeo link (already protected by family safety filters)
    if (
      url.includes("youtube.com") ||
      url.includes("youtu.be") ||
      url.includes("vimeo.com")
    ) {
      setVideoSafetyStatus("safe");
      setSafetyErrorMessage("");
      return;
    }

    // If it's a direct web video link (.mp4, .webm, etc.)
    if (url.match(/\.(mp4|webm|mov)(\?.*)?$/i)) {
      setIsVerifyingVideo(true);
      setVideoSafetyStatus(null);
      setSafetyErrorMessage("");

      const result = await checkVideoContentSafety(url);
      setIsVerifyingVideo(false);

      if (!result.safe) {
        setVideoSafetyStatus("unsafe");
        setSafetyErrorMessage(result.reason);
      } else {
        setVideoSafetyStatus("safe");
      }
    } else {
      // Other public links
      setVideoSafetyStatus("safe");
    }
  };

  // useEffect(() => {
  //   const loadFriends = async () => {
  //     const userId = localStorage.getItem("AKuserId");
  //     if (!userId) return;
  //     try {
  //       const res = await api.post("/get-friends", {
  //         postdata: { userid: userId },
  //       });
  //       if (res.data?.success) {
  //         setFriendsList(res.data.data);
  //       }
  //     } catch (err) {
  //       console.error("Failed to load friends:", err);
  //     }
  //   };
  //   loadFriends();
  // }, []);

  const handleAddChallenge = (newCh) => {
    setChallenges((prev) => [newCh, ...prev]);
  };

  // Submit Challenge Video Entry
  const handleVideoEntrySubmit = (e) => {
    e.preventDefault();

    if (!submissionTitle.trim()) {
      alert("Please enter a title!");
      return;
    }

    if (videoSafetyStatus === "unsafe" || isVerifyingVideo) {
      alert("⚠️ You cannot submit inappropriate content to AlfaKidz!");
      return;
    }

    // Create new submission
    const newSub = {
      id: `sub-${Date.now()}`,
      challengeId: selectedChallengeForEntry?.id || "challenge-1",
      challengeName:
        selectedChallengeForEntry?.title.split(" ")[0] || "Sunrise Dance",
      title: submissionTitle,
      videoUrl: submissionVideoFile
        ? URL.createObjectURL(submissionVideoFile)
        : submissionLink ||
          "https://assets.mixkit.co/videos/preview/mixkit-girl-dancing-happy-in-a-park-40121-large.mp4",
      imageUrl:
        selectedChallengeForEntry?.image ||
        "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=600&auto=format&fit=crop&q=80",
      description:
        submissionDesc || "My creative entry for this super challenge!",
      creator: {
        name: activeUser.name,
        avatar: activeUser.avatar,
        handle: `@${activeUser.handle}`,
      },
      likes: 0,
      comments: 0,
      shares: 0,
      views: "1",
      timestamp: "Just now",
    };

    // 1. Add to submissions list
    setSubmissions((prev) => [newSub, ...prev]);

    // 2. Award Points / XP
    setActiveUser((prev) => ({
      ...prev,
      pointsTotal:
        prev.pointsTotal + (selectedChallengeForEntry?.rewardPoints || 100),
      xpCurrent: prev.xpCurrent + 150,
      videosCount: prev.videosCount + 1,
    }));

    // 3. 🔥 RESET ALL INPUTS AND SAFETY STATUS
    resetSubmissionForm();

    // 4. Close modal
    setSubmissionModalOpen(false);

    alert(
      `🌟 Success! Your entry for "${selectedChallengeForEntry?.title}" has been posted! You earned +150 XP!`,
    );
  };

  // Function to completely clear and reset the entry form
  const resetSubmissionForm = () => {
    setSubmissionTitle("");
    setSubmissionDesc("");
    setSubmissionLink("");
    setSubmissionVideoFile(null);
    setVideoSafetyStatus(null);
    setSafetyErrorMessage("");
    setIsVerifyingVideo(false);
    setVideoInputMode("file");
  };

  const isAppActive = currentScreen === "app";

  if (currentScreen === "landing") {
    return (
      <LandingPage
        onAuthIntro={() => setCurrentScreen("AuthIntro")}
        onLogin={() => setCurrentScreen("login")}
        onRegister={() => setCurrentScreen("student-register")}
        onForgotPassword={() => setCurrentScreen("forgot-password")}
      />
    );
  }

  return (
    <div
      className={`min-h-[100dvh] transition-colors duration-300 flex justify-center items-center antialiased text-slate-800 ${
        isAppActive ? "bg-[#F8FAFC]" : "bg-[#F0F2F5]"
      }`}
    >
      {/* Phone container wrapper on mobile, full-screen dashboard layout on desktop when app is active */}
      <div
        className={`w-full transition-all duration-300 flex flex-col overflow-hidden ${
          isAppActive
            ? "max-w-md h-[100dvh] sm:h-[92dvh] rounded-[2rem] sm:rounded-[2.5rem] border-[6px] sm:border-[8px] border-slate-800 bg-white shadow-2xl relative lg:max-w-none lg:h-[100dvh] lg:rounded-none lg:border-0"
            : "max-w-md h-[100dvh] sm:h-[92dvh] rounded-[2rem] sm:rounded-[2.5rem] border-[6px] sm:border-[8px] border-slate-800 bg-white shadow-2xl relative"
        }`}
      >
        {/* Dynamic Screen Renderer */}
        <div
          className={`flex-1 ${isAppActive ? "min-h-0 overflow-hidden flex flex-row" : "overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] overflow-x-hidden"}`}
        >
          {/* SCREEN: SPLASH */}
          {currentScreen === "splash" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative h-full flex flex-col justify-between p-6 text-center bg-gradient-to-b from-[#7C3AED] via-[#5B5FEF] to-indigo-900 text-white"
            >
              <div className="pt-10 space-y-2">
                <div className="w-20 h-20 bg-white/10 rounded-3xl mx-auto flex items-center justify-center shadow-inner relative animate-pulse">
                  <span className="text-4xl">⚡</span>
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight font-display">
                  AlfaKidz
                </h1>
                <p className="text-sm text-purple-100 font-medium">
                  Gamified Learning & Creative Platform
                </p>
              </div>

              {/* Stacked kids photo grid visualization (Image 1) */}
              <div className="relative h-48 my-auto flex items-center justify-center">
                <div className="absolute w-32 h-44 bg-slate-200/20 rounded-3xl rotate-[-15deg] shadow-lg border border-white/10 overflow-hidden transform hover:scale-105 transition-all">
                  <img
                    src="https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=200&auto=format&fit=crop&q=80"
                    alt="kid"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute w-32 h-44 bg-slate-200/20 rounded-3xl rotate-[12deg] shadow-lg border border-white/10 overflow-hidden transform hover:scale-105 transition-all translate-x-12 translate-y-2">
                  <img
                    src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=200&auto=format&fit=crop&q=80"
                    alt="painting"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* <div className="absolute w-32 h-44 bg-slate-200/30 rounded-3xl shadow-xl border-2 border-white overflow-hidden transform hover:scale-110 transition-all translate-y-4">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80" alt="avatar" className="w-full h-full object-cover" />
                </div> */}
              </div>

              <div className="space-y-4 pb-8">
                <p className="text-xs text-purple-200/80 px-6 font-semibold">
                  Join challenges, learn coding, science, public speaking, and
                  share your creativity safely with friends!
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setCurrentScreen("login")}
                    className="bg-white text-indigo-900 font-extrabold text-sm py-4 rounded-2xl shadow-md active:scale-95 transition-all"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => setCurrentScreen("student-register")}
                    className="bg-indigo-600 border border-white/20 text-white font-extrabold text-sm py-4 rounded-2xl shadow-md active:scale-95 transition-all"
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* SCREEN: AUTH INTRO */}
          {currentScreen === "AuthIntro" && (
            <AuthIntro
              onBack={() => setCurrentScreen("landing")}
              onLogin={() => {
                setCurrentScreen("login");
              }}
              onStudentRegister={() => {
                setCurrentScreen("student-register");
              }}
              onTeacherRegister={() => {
                setCurrentScreen("teacher-register");
              }}
            />
          )}

          {/* SCREEN: LOGIN */}
          {currentScreen === "login" && (
            <Login
              onBack={() => setCurrentScreen("AuthIntro")}
              onRegister={() => setCurrentScreen("student-register")}
              onForgotPassword={() => setCurrentScreen("forgot-password")}
              onLoginSuccess={() => setCurrentScreen("app")}
            />
          )}

          {/* SCREEN: STUDENT REGISTER */}
          {currentScreen === "student-register" && (
            <StudentRegister
              onBack={() => setCurrentScreen("AuthIntro")}
              onLogin={() => setCurrentScreen("login")}
              onRegisterSuccess={() => setCurrentScreen("login")}
            />
          )}

          {/* SCREEN: TEACHER REGISTER */}
          {currentScreen === "teacher-register" && (
            <TeacherRegister
              onBack={() => setCurrentScreen("AuthIntro")}
              onLogin={() => setCurrentScreen("login")}
              onRegisterSuccess={() => setCurrentScreen("login")}
            />
          )}

          {/* SCREEN: FORGOT PASSWORD */}
          {currentScreen === "forgot-password" && (
            <PasswordResetFlow onBack={() => setCurrentScreen("login")} />
          )}

          {/* SCREEN: INTERESTS SELECTION */}
          {currentScreen === "interests" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-6 h-full flex flex-col justify-between bg-white"
            >
              <div className="space-y-4">
                <div className="text-center space-y-1.5">
                  <span className="text-3xl">🎯</span>
                  <h2 className="text-xl font-extrabold text-slate-800">
                    Select Interests
                  </h2>
                  <p className="text-desc">
                    Tell us what you love to do so we can customize your
                    challenges!
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 pt-4 max-h-[50vh] overflow-y-auto pr-1">
                  {interestsList.map((interest) => {
                    const isSelected = selectedInterests.includes(interest.id);
                    return (
                      <button
                        key={interest.id}
                        onClick={() => handleInterestSelect(interest.id)}
                        className={`p-4 rounded-2xl border text-left text-xs font-bold transition-all flex items-center justify-between ${
                          isSelected
                            ? "border-[#5B5FEF] bg-indigo-50/50 text-[#5B5FEF] ring-2 ring-indigo-100"
                            : "border-slate-100 bg-slate-50 hover:bg-slate-100 text-slate-700"
                        }`}
                      >
                        <span>{interest.name}</span>
                        {isSelected && (
                          <span className="bg-[#5B5FEF] text-white rounded-full p-0.5">
                            <CheckCircle
                              size={14}
                              className="fill-current text-white"
                            />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => {
                  if (selectedInterests.length === 0) {
                    alert("Please select at least one interest!");
                    return;
                  }
                  setCurrentScreen("app");
                }}
                className="w-full bg-orange-500 text-white font-extrabold text-sm py-4 rounded-2xl shadow-lg active:scale-95 transition-all mt-4"
              >
                Let's Play! 🚀
              </button>
            </motion.div>
          )}

          {/* SCREEN: MAIN FULL INTERACTIVE CORE APP */}
          {currentScreen === "app" && (
            <div className="h-full min-h-0 w-full flex bg-[#F8FAFC] overflow-hidden">
              {/* DESKTOP SIDEBAR — only visible lg+, doesn't affect the phone-width column */}
              <Sidebar onSignOut={() => setSignOutModalOpen(true)} />

              {/* CENTRAL WORKSPACE — this is the "phone frame" on ALL screen sizes */}
              <div className="flex-1 min-h-0 flex justify-center h-full overflow-hidden bg-[#F8FAFC] relative">
                {/* THE ACTUAL APP COLUMN — fixed max-width, same on mobile & desktop */}
                <div className="relative w-full max-w-[480px] h-full min-h-0 flex flex-col bg-[#F8FAFC] lg:shadow-xl lg:border-x lg:border-slate-100">
                  {/* ===== HEADER (sticky inside the column, not the viewport) ===== */}
                  {location.pathname !== "/reels" && (
                    <div className="shrink-0 sticky top-0 z-40 px-4 py-3">
                      <Header
                        userName={activeUser.name}
                        userAvatar={activeUser.avatar}
                        isOnline={true}
                        notificationCount={
                          notifications.filter((n) => !n.read).length
                        }
                        notifications={notifications}
                        notificationsOpen={notificationsOpen}
                        onMenuClick={() => setSidebarDrawerOpen(true)}
                        onSearchClick={() => setSearchModalOpen(true)}
                        onNotificationClick={() =>
                          setNotificationsOpen(!notificationsOpen)
                        }
                        onCloseNotifications={() => setNotificationsOpen(false)}
                        onProfileClick={() => navigate("/profile")}
                      />
                    </div>
                  )}

                  {/* ===== SCROLLABLE ROUTE CONTENT ===== */}
                  {/* Reserve space for the floating BottomNav pill below. */}
                  <div className={`flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-4 pb-24 no-scrollbar ${location.pathname === "/reels" ? "bg-slate-950" : ""}`}>
                    <AppRoutes
                      activeUser={activeUser}
                      challenges={challenges}
                      submissions={submissions}
                      leaderboardUsers={leaderboardUsers}
                      rewards={rewards}
                      onLike={(id) => {
                        setSubmissions((prev) =>
                          prev.map((sub) =>
                            sub.id === id
                              ? { ...sub, likes: sub.likes + 1 }
                              : sub,
                          ),
                        );
                      }}
                      onJoinChallenge={(name) => {
                        const found =
                          challenges.find((c) => c.title.includes(name)) ||
                          challenges[0];
                        setSelectedChallengeForEntry(found);
                        setSubmissionModalOpen(true);
                      }}
                      onRedeemReward={(reward) => {
                        if (activeUser.pointsTotal >= reward.pointsCost) {
                          setActiveUser((prev) => ({
                            ...prev,
                            pointsTotal: prev.pointsTotal - reward.pointsCost,
                          }));
                          alert(
                            `🎉 Success! You redeemed "${reward.title}". Check your email for code instructions.`,
                          );
                        } else {
                          alert(
                            `⚠️ Not enough points to redeem "${reward.title}". Keep participating in challenges to earn more XP!`,
                          );
                        }
                      }}
                      onOpenCreationModal={() => setCreationModalOpen(true)}
                      onOpenSubmissionModal={() => setSubmissionModalOpen(true)}
                    />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 pb-[max(1rem,env(safe-area-inset-bottom))] flex justify-center pointer-events-none">
                    <BottomNav
                      onOpenCreate={() => setIsCreateSheetOpen(true)}
                    />
                  </div>

                  {submissionModalOpen && (
                    <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200">
                      {/* Backdrop click to dismiss */}
                      <div
                        className="absolute inset-0"
                        onClick={() => {
                          setSubmissionModalOpen(false);
                          setVideoSafetyStatus(null);
                          setSafetyErrorMessage("");
                        }}
                      />

                      {/* Bottom Sheet Card */}
                      <div className="relative w-full max-h-[88vh] bg-[#FFFDF7] rounded-t-[36px] px-6 pt-3 pb-8 shadow-2xl z-10 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
                        {/* Pull Bar */}
                        <div
                          className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-3 cursor-pointer shrink-0"
                          onClick={() => setSubmissionModalOpen(false)}
                        />

                        {/* Header */}
                        <div className="flex items-start justify-between pb-3 border-b border-slate-100/80 mb-3 shrink-0">
                          <div className="text-left">
                            <h3 className="text-h2 flex items-center gap-1.5">
                              <span className="text-xl">🚀</span>
                              <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                                Submit Your Entry
                              </span>
                            </h3>
                            <p className="text-body-h2 mt-0.5">
                              Entering challenge:{" "}
                              <strong className="text-indigo-600 font-bold">
                                #
                                {selectedChallengeForEntry?.title ||
                                  "Sunrise Dance"}{" "}
                                🌅 🌅
                              </strong>
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              setSubmissionModalOpen(false);
                              setVideoSafetyStatus(null);
                              setSafetyErrorMessage("");
                            }}
                            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-400 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        {/* Form */}
                        <form
                          onSubmit={handleVideoEntrySubmit}
                          className="space-y-3.5 overflow-y-auto p-1 flex-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden text-left"
                        >
                          {/* Title */}
                          <div className="space-y-1">
                            <label className="text-h3">Title *</label>
                            <div className="relative flex items-center">
                              <span className="absolute left-3.5 text-purple-600 font-black text-sm">
                                T
                              </span>
                              <input
                                type="text"
                                required
                                placeholder="Enter a catchy title for your video"
                                value={submissionTitle}
                                onChange={(e) =>
                                  setSubmissionTitle(e.target.value)
                                }
                                className="w-full bg-[#F6F4FE] border-none text-body-2 rounded-2xl py-3.5 pl-9 pr-12 focus:outline-none focus:ring-1 focus:ring-purple-400"
                              />
                              <span className="absolute right-3.5 text-[10px] text-slate-400 font-medium">
                                {submissionTitle.length}/60
                              </span>
                            </div>
                          </div>

                          {/* Video Input Section (Both File & Link) */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <label className="text-h3">Video Entry *</label>
                              {/* Mode Switcher */}
                              <div className="flex bg-[#ECE7FE] p-0.5 rounded-xl gap-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setVideoInputMode("file");
                                    setVideoSafetyStatus(null);
                                    setSafetyErrorMessage("");
                                  }}
                                  className={`px-3 py-1 rounded-lg text-[10px] font-extrabold transition-all cursor-pointer ${
                                    videoInputMode === "file"
                                      ? "bg-white text-purple-700 shadow-xs"
                                      : "text-purple-500 hover:text-purple-800"
                                  }`}
                                >
                                  📁 Upload File
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setVideoInputMode("link");
                                    setVideoSafetyStatus(null);
                                    setSafetyErrorMessage("");
                                  }}
                                  className={`px-3 py-1 rounded-lg text-[10px] font-extrabold transition-all cursor-pointer ${
                                    videoInputMode === "link"
                                      ? "bg-white text-purple-700 shadow-xs"
                                      : "text-purple-500 hover:text-purple-800"
                                  }`}
                                >
                                  🔗 Paste Link
                                </button>
                              </div>
                            </div>

                            {/* Option A: File Upload */}
                            {videoInputMode === "file" && (
                              <label className="relative flex flex-col items-center justify-center p-4 bg-[#F6F4FE] hover:bg-[#efeafd] rounded-2xl border-2 border-dashed border-purple-200 cursor-pointer transition-all">
                                <span className="text-2xl mb-1">📹</span>
                                <span className="text-xs font-bold text-purple-700">
                                  {submissionVideoFile
                                    ? `Selected: ${submissionVideoFile.name}`
                                    : "Click to choose video from device"}
                                </span>
                                <span className="text-[10px] text-slate-400 mt-0.5">
                                  MP4, WebM (scan for kid safety)
                                </span>
                                <input
                                  key={
                                    submissionVideoFile ? "has-file" : "no-file"
                                  }
                                  type="file"
                                  accept="video/*"
                                  disabled={isVerifyingVideo}
                                  onChange={handleSubmissionVideoChange}
                                  className="hidden"
                                />
                              </label>
                            )}

                            {/* Option B: Link Input */}
                            {videoInputMode === "link" && (
                              <div className="relative flex items-center">
                                <span className="absolute left-3.5 text-purple-400 text-sm">
                                  🔗
                                </span>
                                <input
                                  type="url"
                                  required
                                  placeholder="Paste video URL (YouTube, Instagram, or MP4 link)"
                                  value={submissionLink}
                                  onChange={(e) =>
                                    handleSubmissionLinkChange(e.target.value)
                                  }
                                  className="w-full bg-[#F6F4FE] border-none text-xs text-slate-800 font-medium rounded-2xl py-3.5 pl-9 pr-4 focus:outline-none focus:ring-1 focus:ring-purple-400"
                                />
                              </div>
                            )}

                            {/* AI Scanning Status Badge */}
                            {isVerifyingVideo && (
                              <div className="p-2.5 bg-indigo-50 border border-indigo-200 rounded-xl flex items-center gap-2 text-indigo-700 text-xs font-bold animate-pulse">
                                <span>🤖</span>
                                <span>
                                  Scanning video content for kid safety...
                                </span>
                              </div>
                            )}

                            {/* AI Success message */}
                            {videoSafetyStatus === "safe" && (
                              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-emerald-700 text-xs font-bold">
                                <span>✅</span>
                                <span>Content verified safe for AlfaKidz!</span>
                              </div>
                            )}

                            {/* AI Rejection message */}
                            {videoSafetyStatus === "unsafe" && (
                              <div className="p-3 bg-rose-50 border border-rose-300 rounded-2xl flex items-start gap-2 text-rose-700 text-xs font-bold">
                                <span className="text-base">🚫</span>
                                <div>
                                  <span>Content Not Allowed:</span>
                                  <p className="text-[11px] font-medium mt-0.5">
                                    {safetyErrorMessage}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Description */}
                          <div className="space-y-1">
                            <label className="text-h3">
                              Video Description *
                            </label>
                            <div className="relative flex items-start">
                              <span className="absolute left-3.5 top-3 text-purple-400 text-sm">
                                📄
                              </span>
                              <textarea
                                required
                                rows={3}
                                placeholder="Tell us about your entry, your inspiration, or anything you want to share..."
                                value={submissionDesc}
                                onChange={(e) =>
                                  setSubmissionDesc(e.target.value)
                                }
                                className="w-full bg-[#F6F4FE] border-none text-xs text-slate-800 font-medium rounded-2xl py-3 pl-9 pr-4 focus:outline-none focus:ring-1 focus:ring-purple-400 resize-none"
                              />
                            </div>
                            <p className="text-[10px] text-slate-400 text-right pr-1">
                              {submissionDesc.length}/300
                            </p>
                          </div>

                          {/* Guidelines */}
                          <div className="bg-purple-50/70 border border-purple-100/70 rounded-2xl p-3 flex items-start gap-2.5 text-[11px] text-purple-900 leading-normal">
                            <CheckCircle
                              size={16}
                              className="text-purple-600 mt-0.5 shrink-0"
                            />
                            <span className=" text-desc">
                              By submitting, you confirm that this is your
                              original work. AlfaKidz maintains a friendly, safe
                              community.
                            </span>
                          </div>

                          {/* Submit Button (Locked if invalid or scanning) */}
                          <div className="pt-2">
                            <button
                              type="submit"
                              disabled={
                                isVerifyingVideo ||
                                videoSafetyStatus === "unsafe" ||
                                (videoInputMode === "file" &&
                                  !submissionVideoFile) ||
                                (videoInputMode === "link" &&
                                  !submissionLink.trim())
                              }
                              className={`w-full font-black text-xs py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                                isVerifyingVideo ||
                                videoSafetyStatus === "unsafe" ||
                                (videoInputMode === "file" &&
                                  !submissionVideoFile) ||
                                (videoInputMode === "link" &&
                                  !submissionLink.trim())
                                  ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                                  : "bg-gradient-to-r from-orange-500 to-pink-600 text-white active:scale-95 hover:opacity-95"
                              }`}
                            >
                              {isVerifyingVideo
                                ? "Checking Video Safety..."
                                : "🚀 Submit Your Entry"}
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}

                  {creationModalOpen && (
                    <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200">
                      {/* Click backdrop to dismiss */}
                      <div
                        className="absolute inset-0"
                        onClick={() => setCreationModalOpen(false)}
                      />

                      {/* Bottom Sheet constrained to phone width */}
                      <div className="relative w-full bg-white rounded-t-[36px] px-6 pt-3 pb-8 shadow-2xl z-10 space-y-4 animate-in slide-in-from-bottom duration-300">
                        {/* Grey pull handle */}
                        <div
                          className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-2 cursor-pointer"
                          onClick={() => setCreationModalOpen(false)}
                        />

                        {/* Header */}
                        <div className="flex justify-between items-start">
                          <div className="text-left">
                            <h3 className="text-h1">
                              What do you want to create?
                            </h3>
                            <p className="text-desc">
                              Share your talent and inspire others!
                            </p>
                          </div>
                          <button
                            onClick={() => setCreationModalOpen(false)}
                            className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-400 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <X size={15} />
                          </button>
                        </div>

                        {/* Action Cards */}
                        <div className="grid grid-cols-2 gap-3.5 pt-1">
                          {/* Create Reel */}
                          <div
                            onClick={() => {
                              setCreationModalOpen(false);
                              setCreateReelModalOpen(true);
                            }}
                            className="p-4 bg-[#FAF7FF] hover:bg-[#F3EDFF] border border-purple-100 rounded-3xl text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-xs"
                          >
                            <div className="w-12 h-12 rounded-2xl bg-white shadow-2xs flex items-center justify-center text-2xl">
                              🎥
                            </div>
                            <h4 className="text-h3">Create Reel</h4>
                            <p className="text-body-3">
                              Record or upload a video with dynamic music
                              effects.
                            </p>
                          </div>

                          {/* Create Challenge */}
                          <div
                            onClick={() => {
                              setCreationModalOpen(false);
                              setCreateChallengeModalOpen(true);
                            }}
                            className="p-4 bg-[#FFF9F3] hover:bg-[#FFF2E5] border border-orange-100 rounded-3xl text-center flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-xs"
                          >
                            <div className="w-12 h-12 rounded-2xl bg-white shadow-2xs flex items-center justify-center text-2xl text-orange-500">
                              ⚡
                            </div>
                            <h4 className="text-h3">Create Challenge</h4>
                            <p className="text-body-3">
                              Invite friends to compete in a fun local
                              challenge.
                            </p>
                          </div>
                        </div>

                        {/* Promotion tip box */}
                        <div className="bg-[#F4F3FF] border border-purple-100 rounded-2xl p-3 text-desc  text-indigo-950 font-medium text-left flex items-start gap-2">
                          <span className="text-sm shrink-0">🚀</span>
                          <span>
                            Need extra star points? Join the ongoing{" "}
                            <strong className="text-purple-700 font-bold">
                              #SunriseDance
                            </strong>{" "}
                            challenge to unlock a special Robux coupon!
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {isCreateSheetOpen && (
                    <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200">
                      {/* Backdrop click to dismiss */}
                      <div
                        className="absolute inset-0"
                        onClick={() => setIsCreateSheetOpen(false)}
                      />

                      {/* Exactly matches phone width like Image 2 */}
                      <div className="relative w-full z-10">
                        <CreateChallengeScreen
                          onClose={() => setIsCreateSheetOpen(false)}
                          onOpenCreateReel={() => {
                            setIsCreateSheetOpen(false);
                            setCreateReelModalOpen(true);
                          }}
                          onCreateSuccess={(newCh) => {
                            handleAddChallenge({
                              id: `challenge-${Date.now()}`,
                              title: newCh.title,
                              type: newCh.type,
                              description: newCh.description,
                              prizeAmount: newCh.prize,
                              rewardPoints: newCh.type === "prize" ? 500 : 200,
                              joinedCount: 1,
                              endsIn: "7d left",
                              image:
                                "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&auto=format&fit=crop&q=80",
                              creator: {
                                name: activeUser.name,
                                avatar: activeUser.avatar,
                                handle: `@${activeUser.handle}`,
                              },
                              tags: ["Creative", newCh.type],
                            });
                          }}
                        />
                      </div>
                    </div>
                  )}

                  <CreateReelModal
                    isOpen={createReelModalOpen}
                    onClose={() => setCreateReelModalOpen(false)}
                    onSubmit={handlePostReel}
                    reelTitle={reelTitle}
                    setReelTitle={setReelTitle}
                    reelCaption={reelCaption}
                    setReelCaption={setReelCaption}
                    reelCategory={reelCategory}
                    setReelCategory={setReelCategory}
                    reelSkillLevel={reelSkillLevel}
                    setReelSkillLevel={setReelSkillLevel}
                    reelVisibility={reelVisibility}
                    setReelVisibility={setReelVisibility}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SUCCESS TOAST NOTIFICATION */}
        {successToastMessage && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 backdrop-blur-md text-white px-6 py-4 rounded-3xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 border border-white/10">
            <span className="text-xl">✨</span>
            <span className="text-xs font-bold">{successToastMessage}</span>
          </div>
        )}

        {/* MODAL OVERLAY: SIGN OUT CONFIRMATION (Child-Friendly) */}
        {signOutModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <SignOut
              onCancel={() => setSignOutModalOpen(false)}
              onSignedOut={() => {
                setSignOutModalOpen(false);
                setCurrentScreen("splash");
              }}
            />
          </div>
        )}

        {/* OVERLAY: MENU SIDEBAR DRAWER (Left-Aligned) */}
        {sidebarDrawerOpen && (
          <div className="fixed inset-0 z-50 flex">
            {/* Backdrop with blur and click handler */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarDrawerOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />

            {/* Left Drawer panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-80 max-w-[90vw] h-full bg-slate-900 text-white shadow-2xl flex flex-col justify-between p-6 z-10 border-r border-slate-800"
            >
              {/* Drawer Header */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-tr from-[#7C3AED] to-[#5B5FEF] rounded-2xl flex items-center justify-center text-xl shadow-lg">
                      ⚡
                    </div>
                    <div>
                      <h1 className="text-h2">AlfaKidz</h1>
                      {/* <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Navigator Menu</p> */}
                    </div>
                  </div>
                  <button
                    onClick={() => setSidebarDrawerOpen(false)}
                    className="p-2 text-slate-400 hover:text-white bg-white/5 rounded-full hover:bg-white/10 transition-all cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* List of Menu items */}
                <nav className="space-y-1.5 pt-4">
                  {[
                    { id: "home", label: "Home Feed", icon: Home, to: "/home" },
                    {
                      id: "challenges",
                      label: "Challenges Hub",
                      icon: Award,
                      to: "/challenges",
                    },
                    {
                      id: "reels",
                      label: "Reels Videos",
                      icon: Video,
                      to: "/reels",
                    },
                    {
                      id: "skills",
                      label: "Skills Hub",
                      icon: Brain,
                      to: "/skills",
                    },
                    {
                      id: "leaderboard",
                      label: "Leaderboard",
                      icon: Trophy,
                      to: "/leaderboard",
                    },
                    {
                      id: "rewards",
                      label: "Rewards Shop",
                      icon: Sparkles,
                      to: "/rewards",
                    },
                    {
                      id: "parent",
                      label: "Parent Zone",
                      icon: Lock,
                      suffix: "🛡️",
                      to: "/parent-zone",
                    },
                    {
                      id: "profile",
                      label: "My Profile",
                      icon: User,
                      to: "/profile",
                    },
                    // { id: 'design-system', label: 'UI Kit Design System', icon: Layout, suffix: '🎨', to: '/design-system' }
                  ].map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      location.pathname === item.to ||
                      (item.to === "/home" && location.pathname === "/");
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          navigate(item.to);
                          setSidebarDrawerOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-2 rounded-2xl text-body-2 transition-all active:scale-98 cursor-pointer ${
                          isActive
                            ? "bg-[#5B5FEF] text-white shadow-lg"
                            : "text-slate-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon
                            size={18}
                            className={
                              isActive ? "text-white" : "text-slate-400"
                            }
                          />
                          <span>{item.label}</span>
                        </div>
                        {item.suffix && (
                          <span className="text-[10px]">{item.suffix}</span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Drawer Footer with Profile summary & Sign Out */}
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="bg-white/5 p-4 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={activeUser.avatar}
                      className="w-8 h-8 rounded-full object-cover border border-white/10"
                    />
                    <div className="min-w-0">
                      <div className="text-h3">{activeUser.name}</div>
                      <div className="text-body-2">Level 12 Creator</div>
                    </div>
                  </div>
                  <div className="flex justify-between text-caption text-orange-400">
                    <span>🔥 12 Days Streak</span>
                    <span>{activeUser.pointsTotal} XP</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSidebarDrawerOpen(false);
                    setSignOutModalOpen(true);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 transition-all active:scale-98 cursor-pointer"
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* MODAL OVERLAY: SEARCH MODAL / BOTTOM SHEET */}
        {searchModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Box / Bottom Sheet Wrapper */}
            <motion.div
              initial={{ opacity: 0, y: "50%" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: "50%" }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white rounded-[32px] sm:rounded-[36px] w-full max-w-lg p-6 space-y-6 shadow-2xl border border-slate-100 z-10 overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              {/* Header section with Close */}
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                    <span>🔍 Find Your Next Challenge</span>
                  </h3>
                  <p className="text-xs text-slate-400 font-semibold mt-0.5">
                    Explore science, craft videos, music and active learning
                    tasks
                  </p>
                </div>
                <button
                  onClick={() => setSearchModalOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full transition-all cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Large Input Area */}
              <div className="relative">
                <input
                  type="text"
                  autoFocus
                  placeholder="What do you want to learn today? e.g. HipHop, Coding..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-100 focus:border-[#5B5FEF] focus:bg-white text-xs font-bold p-4 pl-12 rounded-2xl outline-none transition-all placeholder:text-slate-400 text-slate-800 shadow-3xs"
                />
                <Search
                  className="absolute left-4 top-4.5 text-slate-400"
                  size={18}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-4.5 text-xs font-bold text-slate-400 hover:text-slate-600"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Quick Filters */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">
                  Quick Category Filters
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: "💃 Dance", query: "dance" },
                    { label: "🎨 Painting", query: "paint" },
                    { label: "🤖 Robotics", query: "robot" },
                    { label: "⚽ Soccer", query: "soccer" },
                    { label: "♟️ Chess", query: "chess" },
                    { label: "🎵 Guitar", query: "guitar" },
                  ].map((filt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSearchQuery(filt.query)}
                      className="bg-slate-50 hover:bg-indigo-50 border border-slate-200/60 hover:border-[#5B5FEF] text-[10px] font-black text-slate-700 hover:text-[#5B5FEF] px-3.5 py-2 rounded-xl transition-all cursor-pointer"
                    >
                      {filt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Suggestions Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
                {/* Recent & Trending Searches */}
                <div className="space-y-3">
                  <span className="text-[10px] text-[#5B5FEF] font-black uppercase tracking-wider block">
                    🔥 Trending Challenges
                  </span>
                  <div className="space-y-2.5">
                    {[
                      {
                        title: "#SunriseDance",
                        desc: "Show off your morning moves!",
                        category: "Dance",
                      },
                      {
                        title: "#CodeABot",
                        desc: "Build a robot with block logic",
                        category: "STEM",
                      },
                      {
                        title: "#ArtExplosion",
                        desc: "Watercolor splash designs",
                        category: "Art",
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setSearchQuery(item.title);
                        }}
                        className="p-3 bg-indigo-50/30 hover:bg-indigo-50 border border-indigo-100/30 hover:border-[#5B5FEF] rounded-2xl cursor-pointer transition-all flex justify-between items-center"
                      >
                        <div>
                          <div className="text-xs font-black text-slate-800">
                            {item.title}
                          </div>
                          <div className="text-[9px] text-slate-400 font-semibold">
                            {item.desc}
                          </div>
                        </div>
                        <span className="text-[8px] bg-indigo-100 text-[#5B5FEF] font-black uppercase px-2 py-0.5 rounded-md">
                          {item.category}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Popular Elements */}
                <div className="space-y-3">
                  <span className="text-[10px] text-pink-500 font-black uppercase tracking-wider block">
                    Community Hubs
                  </span>
                  <div className="space-y-2">
                    {[
                      {
                        name: "Supercell Creator Club",
                        tags: "7.2k kids",
                        icon: "🎮",
                      },
                      {
                        name: "Steward Math Tinkerers",
                        tags: "Coding & Math",
                        icon: "🧮",
                      },
                      {
                        name: "Symmetric Sketch School",
                        tags: "Watercolors",
                        icon: "🎨",
                      },
                    ].map((school, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setSearchQuery(school.name);
                        }}
                        className="flex items-center gap-3 bg-slate-50 hover:bg-pink-50/20 border border-slate-100 hover:border-pink-300 rounded-2xl p-2.5 cursor-pointer transition-all"
                      >
                        <div className="w-8 h-8 bg-white rounded-xl shadow-3xs flex items-center justify-center text-base shrink-0">
                          {school.icon}
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs font-extrabold text-slate-800 block truncate leading-tight">
                            {school.name}
                          </span>
                          <span className="text-[9px] text-slate-400 font-semibold">
                            {school.tags}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex gap-3">
                <button
                  onClick={() => {
                    if (searchQuery.trim()) {
                      alert(`🔍 Search applied for "${searchQuery}"!`);
                      setSearchModalOpen(false);
                    } else {
                      alert("Please type or select a search term!");
                    }
                  }}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-4 rounded-2xl shadow-md active:scale-95 transition-all cursor-pointer text-center"
                >
                  Apply Search 🚀
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const location = useLocation();

  if (location.pathname.startsWith("/admin")) {
    return (
      <Suspense fallback={null}>
        <AdminRoot />
      </Suspense>
    );
  }

  return <MainApp />;
}
