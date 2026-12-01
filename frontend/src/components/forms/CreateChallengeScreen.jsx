// import React, { useState } from "react";
// import { Sparkles, X, ChevronRight, ChevronDown } from "lucide-react";
// import { dancer } from "../../assets/images";
// import { GetbaseUrl_Url } from "../../api";
// import Select from "./Select";

// export function CreateChallengeScreen({ onClose, onSuccess }) {
//   const [type, setType] = useState("private");
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [prize, setPrize] = useState("");
//   const [currency, setCurrency] = useState("INR");

//   const [loading, setLoading] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   const [category, setCategory] = useState("");

//   const categoryOptions = [
//     { value: "Sports", label: "⚽ Sports" },
//     { value: "Skills & Talent", label: "🌟 Skills & Talent" },
//     { value: "Funny Moments", label: "😂 Funny Moments" },
//     { value: "Gen Alpha Voice", label: "🎤 Gen Alpha Voice" },
//     { value: "Brain Boost", label: "🧠 Brain Boost" },
//   ];

//   const types = [
//     {
//       id: "private",
//       icon: "🔒",
//       name: "Private",
//       line: "Only your friends can join",
//       sub: "Invite-only challenge for your friends",
//       colorText: "text-purple-600",
//       activeBg: "bg-[#FAF7FF] border-[#6C3CFF] ring-2 ring-purple-100",
//     },
//     {
//       id: "public",
//       icon: "🌍",
//       name: "Public",
//       line: "All users can join & participate",
//       sub: "Open to everyone on AlfaKidz",
//       colorText: "text-blue-600",
//       activeBg: "bg-[#F4F9FF] border-blue-500 ring-2 ring-blue-100",
//     },
//     {
//       id: "prize",
//       icon: "🏆",
//       name: "Prize Winning",
//       line: "Best entries win exciting prizes",
//       sub: "Top entries will be rewarded",
//       colorText: "text-amber-600",
//       activeBg: "bg-[#FFFDF4] border-amber-500 ring-2 ring-amber-100",
//     },
//   ];

//   const helperChips = [
//     { label: "What to do?", icon: "🎯" },
//     { label: "Judging Criteria", icon: "🏆" },
//     { label: "Duration", icon: "📅" },
//     { label: "Rules", icon: "📢" },
//   ];

//   // =========================
//   // API SUBMISSION HANDLER
//   // =========================
//   const handleCreateChallenge = async () => {
//     setErrorMessage("");

//     // 1. Validate Title
//     if (!title.trim()) {
//       setErrorMessage("Please enter a challenge title!");
//       return;
//     }

//     // 2. Validate Description
//     if (!description.trim()) {
//       setErrorMessage("Please enter a description for your challenge!");
//       return;
//     }

//     // 3. Mandatory Prize Validation if "Prize Winning" is selected
//     if (type === "prize" && (!prize || Number(prize) <= 0)) {
//       setErrorMessage(
//         "Please enter a valid Prize Amount for Prize Winning challenges!",
//       );
//       return;
//     }

//     setLoading(true);

//     try {
//       const payload = {
//         type,
//         title: title.trim(),
//         description: description.trim(),
//         prizeAmount: prize ? Number(prize) : 0,
//         currency,
//       };

//       const response = await fetch(GetbaseUrl_Url("createchallenge"), {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();

//       if (data.success || data.status === true) {
//         if (onSuccess) onSuccess(data.data);
//         if (onClose) onClose();
//       } else {
//         setErrorMessage(data.message || "Failed to create challenge.");
//       }
//     } catch (err) {
//       console.error("CREATE CHALLENGE ERROR:", err);
//       setErrorMessage("Unable to connect to server. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="relative w-full max-h-[100vh] bg-white rounded-t-[36px] shadow-2xl z-10 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300 select-none text-left">
//       {/* Top Pull Handle */}
//       <div className="pt-3 pb-1 flex justify-center bg-gradient-to-b from-purple-50/60 to-transparent">
//         <div className="w-12 h-1.5 bg-slate-300 rounded-full" />
//       </div>

//       {/* Header with Jumping Dancer */}
//       <div className="relative px-5 pt-1 pb-3 flex items-start justify-between">
//         <div className="max-w-[70%] z-10">
//           <h1 className="text-h1 flex items-center gap-1.5">
//             <span className="text-amber-400 text-lg">✨</span>
//             <span className="bg-gradient-to-r from-purple-700 via-pink-600 to-orange-500 bg-clip-text text-transparent">
//               What do you want to create?
//             </span>
//           </h1>
//           <p className="text-body-2 text-[#5B5B75]">
//             Share your talent, start a challenge and inspire others!
//           </p>
//         </div>

//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-400 flex items-center justify-center transition-colors cursor-pointer z-20"
//         >
//           <X size={15} strokeWidth={2.5} />
//         </button>

//         {/* Top-Right Kid Image & Sparkles */}
//         <div className="absolute right-3 -top-1 pointer-events-none">
//           <img
//             src={
//               dancer ||
//               "https://images.unsplash.com/photo-1545601445-4d6a0a051a3a?w=150&auto=format&fit=crop&q=80"
//             }
//             alt="Celebrating kid"
//             className="w-20 h-20 object-contain drop-shadow-md"
//           />
//         </div>
//       </div>

//       {/* Scrollable Form Body */}
//       <div className="px-5 pb-6 space-y-4 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
//         {/* "Create Reel" Action Card */}
//         <div className="relative overflow-hidden bg-gradient-to-r from-purple-50/90 via-pink-50/50 to-purple-50/90 border border-purple-100/90 rounded-2xl p-3 flex items-center justify-between shadow-2xs hover:shadow-xs transition-all cursor-pointer">
//           <div className="flex items-center gap-3">
//             <div className="w-11 h-11 rounded-2xl bg-white shadow-xs border border-purple-100 flex items-center justify-center text-2xl shrink-0">
//               🎬
//             </div>
//             <div>
//               <h4 className="text-h3 flex items-center gap-1">Create Reel</h4>
//               <p className="text-body-3 text-[#5B5B75] mt-0.5 max-w-[220px]">
//                 Record or upload a video, add music, effects and share your
//                 talent!
//               </p>
//             </div>
//           </div>
//           <div className="w-7 h-7 rounded-full bg-[#6C3CFF] hover:bg-purple-700 text-white flex items-center justify-center shadow-xs shrink-0">
//             <ChevronRight size={15} strokeWidth={2.5} />
//           </div>
//         </div>

//         {/* Section: Challenge Type */}
//         <div className="space-y-1.5">
//           <div>
//             <label className="text-h3 flex items-center gap-1 text-[#14142B]">
//               <span>🎯</span>
//               <span>Challenge Type</span>
//               <span className="text-rose-500">*</span>
//             </label>
//             <p className="text-caption text-[#5B5B75]">
//               Choose who can see and join your challenge
//             </p>
//           </div>

//           <div className="grid grid-cols-3 gap-2">
//             {types.map((t) => {
//               const isSelected = type === t.id;
//               return (
//                 <div
//                   key={t.id}
//                   onClick={() => setType(t.id)}
//                   className={`relative rounded-2xl p-2.5 flex flex-col items-center text-center cursor-pointer transition-all border ${
//                     isSelected
//                       ? t.activeBg
//                       : "bg-white border-slate-200/70 hover:border-slate-300"
//                   }`}
//                 >
//                   {/* Top-Right Check or Radio */}
//                   <div className="absolute top-2 right-2">
//                     {isSelected ? (
//                       <span className="w-4 h-4 rounded-full bg-[#6C3CFF] text-white flex items-center justify-center text-[10px] font-black shadow-2xs">
//                         ✓
//                       </span>
//                     ) : (
//                       <span className="w-4 h-4 rounded-full border border-slate-300 bg-white block" />
//                     )}
//                   </div>

//                   {/* Icon */}
//                   <div className="text-3xl my-1 select-none">{t.icon}</div>

//                   {/* Title */}
//                   <span className="text-xs font-black text-slate-900 mt-1">
//                     {t.name}
//                   </span>

//                   {/* Highlight sentence */}
//                   <span
//                     className={`text-[9px] font-bold leading-tight mt-0.5 ${t.colorText}`}
//                   >
//                     {t.line}
//                   </span>

//                   {/* Subtext */}
//                   <span className="text-[8px] text-slate-400 font-medium leading-tight mt-1">
//                     {t.sub}
//                   </span>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Section: Challenge Title */}
//         <div className="space-y-1">
//           <label className="text-h3 flex items-center gap-1 text-[#14142B]">
//             {/* <span className="text-[#6C3CFF] font-bold">T</span> */}
//             <span>Challenge Title</span>
//             <span className="text-rose-500">*</span>
//           </label>
//           <div className="relative flex items-center">
//             <input
//               type="text"
//               maxLength={60}
//               placeholder="e.g. Best Dance Move 💃"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//               className="w-full bg-[#F7F7FB] border border-[#E8E8F0] rounded-[12px] py-3 pl-4 pr-14 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#6C3CFF]"
//             />
//             <span className="absolute right-3.5 text-[10px] text-[#5B5B75]">
//               {title.length}/60
//             </span>
//           </div>
//         </div>

//         <Select
//           label="Category"
//           icon={<span>🏷️</span>}
//           required={true}
//           placeholder="Select category"
//           value={category}
//           onChange={setCategory}
//           options={categoryOptions}
//         />

//         {/* Section: Description */}
//         <div className="space-y-1.5">
//           <label className="text-h3 flex items-center gap-1 text-[#14142B]">
//             <span>📄</span>
//             <span>Description</span>
//             <span className="text-rose-500">*</span>
//           </label>

//           <div className="relative">
//             <textarea
//               rows={3}
//               maxLength={300}
//               placeholder="Describe your challenge..."
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               className="w-full bg-[#F7F7FB] border border-[#E8E8F0] rounded-[12px] p-3 pb-6 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#6C3CFF] resize-none"
//             />
//             <span className="absolute right-3.5 bottom-2 text-[10px] text-[#5B5B75]">
//               {description.length}/300
//             </span>
//           </div>

//           {/* Quick Helper Chips */}
//           <div className="flex flex-wrap gap-1.5 pt-0.5">
//             {helperChips.map((c) => (
//               <button
//                 key={c.label}
//                 type="button"
//                 onClick={() =>
//                   setDescription(
//                     (prev) => prev + (prev ? " " : "") + `[${c.label}]: `,
//                   )
//                 }
//                 className="bg-[#F3EAFE] hover:bg-purple-100 border border-purple-100 text-[#6C3CFF] text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 transition-all cursor-pointer"
//               >
//                 <span>{c.icon}</span>
//                 <span>{c.label}</span>
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Section: Prize Amount (Dynamic: Required if type === 'prize') */}
//         <div className="space-y-1.5">
//           <div>
//             <label className="text-h3 flex items-center gap-1 text-[#14142B]">
//               <span>🎁</span>
//               <span>Prize Amount</span>
//               {type === "prize" ? (
//                 <span className="text-rose-500 font-bold">* (Required)</span>
//               ) : (
//                 <span className="text-[#5B5B75] font-semibold text-[10px]">
//                   (Optional)
//                 </span>
//               )}
//             </label>
//             <p className="text-body-3 text-[#5B5B75]">
//               {type === "prize"
//                 ? "Enter the winning reward amount for the top participants!"
//                 : "Add a prize amount to make your challenge more exciting!"}
//             </p>
//           </div>

//           <div className="flex items-center gap-2">
//             <div className="relative flex-1 flex items-center">
//               <span className="absolute left-3 w-5 h-5 rounded-full bg-amber-400 text-white font-bold text-xs flex items-center justify-center shadow-2xs">
//                 ₹
//               </span>
//               <input
//                 type="text"
//                 placeholder={
//                   type === "prize" ? "e.g. 500 (Required)" : "e.g. 500"
//                 }
//                 value={prize}
//                 onChange={(e) => setPrize(e.target.value.replace(/\D/g, ""))}
//                 className={`w-full bg-[#F7F7FB] border rounded-[12px] text-xs text-[#14142B] font-bold py-2.5 pl-10 pr-3 focus:outline-none focus:ring-2 ${
//                   type === "prize" && !prize
//                     ? "border-amber-400 focus:ring-amber-300"
//                     : "border-[#E8E8F0] focus:ring-[#6C3CFF]"
//                 }`}
//               />
//             </div>

//             {/* Currency Selector */}
//             <div className="relative">
//               <select
//                 value={currency}
//                 onChange={(e) => setCurrency(e.target.value)}
//                 className="appearance-none bg-slate-50 border border-[#E8E8F0] text-[#14142B] font-bold text-xs py-2.5 pl-3 pr-8 rounded-[12px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#6C3CFF]"
//               >
//                 <option value="INR">INR</option>
//                 {/* <option value="USD">USD</option> */}
//               </select>
//               <ChevronDown
//                 size={14}
//                 className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
//               />
//             </div>
//           </div>

//           {/* Promo Tag */}
//           <div className="bg-[#FFF8F8] border border-pink-100 rounded-xl px-3 py-1.5 flex items-center gap-1.5 text-body-2 text-[#14142B]">
//             <span>🎁</span>
//             <span>Attract more participants with exciting prizes! ✨</span>
//           </div>
//         </div>

//         {/* 3 Trust Value Props Grid */}
//         <div className="grid grid-cols-3 gap-1.5 bg-[#FAF9FE] p-2.5 rounded-2xl border border-purple-50 text-center">
//           {[
//             {
//               icon: "🛡️",
//               title: "Safe & Fun",
//               desc: "We keep it safe for everyone",
//             },
//             {
//               icon: "👥",
//               title: "More Participants",
//               desc: "Well-set challenges get more entries",
//             },
//             {
//               icon: "⚡",
//               title: "More Engagement",
//               desc: "Exciting challenges get more likes",
//             },
//           ].map((item, idx) => (
//             <div key={idx} className="flex flex-col items-center">
//               <span className="text-sm mb-0.5">{item.icon}</span>
//               <h5 className="text-body-2 font-bold">{item.title}</h5>
//               <p className="text-body-3 text-[#5B5B75]">{item.desc}</p>
//             </div>
//           ))}
//         </div>

//         {/* Error message */}
//         {errorMessage && (
//           <p className="text-rose-500 text-xs font-semibold text-center">
//             {errorMessage}
//           </p>
//         )}

//         {/* Bottom CTA Button */}
//         <button
//           type="button"
//           disabled={loading}
//           onClick={handleCreateChallenge}
//           style={{
//             backgroundImage: "var(--background-image-gradient-primary)",
//             borderRadius: "var(--radius-btn, 28px)",
//           }}
//           className="w-full text-white font-bold text-sm py-3.5 shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-all disabled:opacity-60 mt-2"
//         >
//           <span>✨</span>
//           <span>{loading ? "Creating Challenge..." : "Create Challenge"}</span>
//           <span>⚡</span>
//         </button>
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { X, ChevronRight, ChevronDown } from "lucide-react";
import { dancer } from "../../assets/images";
import { GetbaseUrl_Url } from "../../api";
import useChallengeCategories from "../../hooks/useChallengeCategories"; // 👈 adjust path if needed
import Select from "./Select";

const DURATION_OPTIONS = ["24 Hours", "3 Days", "7 Days", "2 Weeks"];

export function CreateChallengeScreen({ onClose, onSuccess }) {
  const [type, setType] = useState("private");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [prize, setPrize] = useState("");
  const [currency, setCurrency] = useState("INR");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [category, setCategory] = useState("");

  // NEW fields
  const [mediaFile, setMediaFile] = useState(null);
  const [mediaPreview, setMediaPreview] = useState("");
  const [mediaType, setMediaType] = useState("image");
  const [rules, setRules] = useState("");
  const [duration, setDuration] = useState("3 Days");
  const [invitedFriends, setInvitedFriends] = useState([]);
  const [friendsList, setFriendsList] = useState([]);
  const [loadingFriends, setLoadingFriends] = useState(true);

  // Categories from API (value = category _id)
  const { items: categoryItems } = useChallengeCategories(20);
  const categoryOptions = categoryItems.map((c) => ({
    value: c._id,
    label: c.name,
  }));

  const types = [
    {
      id: "private",
      icon: "🔒",
      name: "Private",
      line: "Only your friends can join",
      sub: "Invite-only challenge for your friends",
      colorText: "text-purple-600",
      activeBg: "bg-[#FAF7FF] border-[#6C3CFF] ring-2 ring-purple-100",
    },
    {
      id: "public",
      icon: "🌍",
      name: "Public",
      line: "All users can join & participate",
      sub: "Open to everyone on AlfaKidz",
      colorText: "text-blue-600",
      activeBg: "bg-[#F4F9FF] border-blue-500 ring-2 ring-blue-100",
    },
    {
      id: "prize",
      icon: "🏆",
      name: "Prize Winning",
      line: "Best entries win exciting prizes",
      sub: "Top entries will be rewarded",
      colorText: "text-amber-600",
      activeBg: "bg-[#FFFDF4] border-amber-500 ring-2 ring-amber-100",
    },
  ];

  const helperChips = [
    { label: "What to do?", icon: "🎯" },
    { label: "Judging Criteria", icon: "🏆" },
    { label: "Duration", icon: "📅" },
    { label: "Rules", icon: "📢" },
  ];

  // =========================
  // LOAD FRIENDS (for invite)
  // =========================
  useEffect(() => {
    const userId = localStorage.getItem("AKuserId");
    if (!userId) {
      setLoadingFriends(false);
      return;
    }

    (async () => {
      try {
        const response = await fetch(GetbaseUrl_Url("get-friends"), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ postdata: { userid: userId } }),
        });
        const data = await response.json();
        setFriendsList(Array.isArray(data) ? data : data?.data || []);
      } catch (err) {
        console.error("Failed to load friends:", err);
      } finally {
        setLoadingFriends(false);
      }
    })();
  }, []);

  // free the preview URL when it changes / on unmount
  useEffect(() => {
    return () => {
      if (mediaPreview) URL.revokeObjectURL(mediaPreview);
    };
  }, [mediaPreview]);

  const handleMediaChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMediaFile(file);
    setMediaType(file.type.startsWith("video") ? "video" : "image");
    setMediaPreview(URL.createObjectURL(file));
  };

  const removeMedia = () => {
    setMediaFile(null);
    setMediaPreview("");
    setMediaType("image");
  };

  const toggleFriend = (id) => {
    setInvitedFriends((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id],
    );
  };

  // =========================
  // API SUBMISSION HANDLER
  // =========================
  const handleCreateChallenge = async () => {
    setErrorMessage("");

    // 1. Validate Title
    if (!title.trim()) {
      setErrorMessage("Please enter a challenge title!");
      return;
    }

    // 2. Validate Category
    if (!category) {
      setErrorMessage("Please select a category!");
      return;
    }

    // 3. Validate Description
    if (!description.trim()) {
      setErrorMessage("Please enter a description for your challenge!");
      return;
    }

    // 4. Mandatory Prize Validation if "Prize Winning" is selected
    if (type === "prize" && (!prize || Number(prize) <= 0)) {
      setErrorMessage(
        "Please enter a valid Prize Amount for Prize Winning challenges!",
      );
      return;
    }

    setLoading(true);

    try {
      const userId = localStorage.getItem("AKuserId") || "";

      // multipart so the image / video file can be sent
      const formData = new FormData();
      formData.append("userId", userId);
      formData.append("author", userId);
      formData.append("type", type);
      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("prizeAmount", String(prize ? Number(prize) : 0));
      formData.append("currency", currency);
      formData.append("categoryid", category);
      formData.append("rules", rules.trim());
      formData.append("duration", duration);
      formData.append("invitedFriends", JSON.stringify(invitedFriends));
      if (mediaFile) formData.append("media", mediaFile);

      // no Content-Type header: the browser sets multipart + boundary itself
      const response = await fetch(GetbaseUrl_Url("createchallenge"), {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      const data = await response.json();

      if (data.success || data.status === true) {
        if (onSuccess) onSuccess(data.data);
        if (onClose) onClose();
      } else {
        setErrorMessage(data.message || "Failed to create challenge.");
      }
    } catch (err) {
      console.error("CREATE CHALLENGE ERROR:", err);
      setErrorMessage("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full max-h-[100vh] bg-white rounded-t-[36px] shadow-2xl z-10 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300 select-none text-left">
      {/* Top Pull Handle */}
      <div className="pt-3 pb-1 flex justify-center bg-gradient-to-b from-purple-50/60 to-transparent">
        <div className="w-12 h-1.5 bg-slate-300 rounded-full" />
      </div>

      {/* Header with Jumping Dancer */}
      <div className="relative px-5 pt-1 pb-3 flex items-start justify-between">
        <div className="max-w-[70%] z-10">
          <h1 className="text-h1 flex items-center gap-1.5">
            <span className="text-amber-400 text-lg">✨</span>
            <span className="bg-gradient-to-r from-purple-700 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              What do you want to create?
            </span>
          </h1>
          <p className="text-body-2 text-[#5B5B75]">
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
              <p className="text-body-3 text-[#5B5B75] mt-0.5 max-w-[220px]">
                Record or upload a video, add music, effects and share your
                talent!
              </p>
            </div>
          </div>
          <div className="w-7 h-7 rounded-full bg-[#6C3CFF] hover:bg-purple-700 text-white flex items-center justify-center shadow-xs shrink-0">
            <ChevronRight size={15} strokeWidth={2.5} />
          </div>
        </div>

        {/* Section: Challenge Type */}
        <div className="space-y-1.5">
          <div>
            <label className="text-h3 flex items-center gap-1 text-[#14142B]">
              <span>🎯</span>
              <span>Challenge Type</span>
              <span className="text-rose-500">*</span>
            </label>
            <p className="text-caption text-[#5B5B75]">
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
                      <span className="w-4 h-4 rounded-full bg-[#6C3CFF] text-white flex items-center justify-center text-[10px] font-black shadow-2xs">
                        ✓
                      </span>
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-slate-300 bg-white block" />
                    )}
                  </div>

                  {/* Icon */}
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
          <label className="text-h3 flex items-center gap-1 text-[#14142B]">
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
              className="w-full bg-[#F7F7FB] border border-[#E8E8F0] rounded-[12px] py-3 pl-4 pr-14 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#6C3CFF]"
            />
            <span className="absolute right-3.5 text-[10px] text-[#5B5B75]">
              {title.length}/60
            </span>
          </div>
        </div>

        <Select
          label="Category"
          icon={<span>🏷️</span>}
          required={true}
          placeholder="Select category"
          value={category}
          onChange={setCategory}
          options={categoryOptions}
        />

        {/* Section: Description */}
        <div className="space-y-1.5">
          <label className="text-h3 flex items-center gap-1 text-[#14142B]">
            <span>📄</span>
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
              className="w-full bg-[#F7F7FB] border border-[#E8E8F0] rounded-[12px] p-3 pb-6 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#6C3CFF] resize-none"
            />
            <span className="absolute right-3.5 bottom-2 text-[10px] text-[#5B5B75]">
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
                className="bg-[#F3EAFE] hover:bg-purple-100 border border-purple-100 text-[#6C3CFF] text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 transition-all cursor-pointer"
              >
                <span>{c.icon}</span>
                <span>{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Section: Prize Amount (Dynamic: Required if type === 'prize') */}
        <div className="space-y-1.5">
          <div>
            <label className="text-h3 flex items-center gap-1 text-[#14142B]">
              <span>🎁</span>
              <span>Prize Amount</span>
              {type === "prize" ? (
                <span className="text-rose-500 font-bold">* (Required)</span>
              ) : (
                <span className="text-[#5B5B75] font-semibold text-[10px]">
                  (Optional)
                </span>
              )}
            </label>
            <p className="text-body-3 text-[#5B5B75]">
              {type === "prize"
                ? "Enter the winning reward amount for the top participants!"
                : "Add a prize amount to make your challenge more exciting!"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 flex items-center">
              <span className="absolute left-3 w-5 h-5 rounded-full bg-amber-400 text-white font-bold text-xs flex items-center justify-center shadow-2xs">
                ₹
              </span>
              <input
                type="text"
                placeholder={
                  type === "prize" ? "e.g. 500 (Required)" : "e.g. 500"
                }
                value={prize}
                onChange={(e) => setPrize(e.target.value.replace(/\D/g, ""))}
                className={`w-full bg-[#F7F7FB] border rounded-[12px] text-xs text-[#14142B] font-bold py-2.5 pl-10 pr-3 focus:outline-none focus:ring-2 ${
                  type === "prize" && !prize
                    ? "border-amber-400 focus:ring-amber-300"
                    : "border-[#E8E8F0] focus:ring-[#6C3CFF]"
                }`}
              />
            </div>

            {/* Currency Selector */}
            <div className="relative">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="appearance-none bg-slate-50 border border-[#E8E8F0] text-[#14142B] font-bold text-xs py-2.5 pl-3 pr-8 rounded-[12px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#6C3CFF]"
              >
                <option value="INR">INR</option>
              </select>
              <ChevronDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Promo Tag */}
          <div className="bg-[#FFF8F8] border border-pink-100 rounded-xl px-3 py-1.5 flex items-center gap-1.5 text-body-2 text-[#14142B]">
            <span>🎁</span>
            <span>Attract more participants with exciting prizes! ✨</span>
          </div>
        </div>

        {/* ============ NEW: Upload Image / Video ============ */}
        <div className="space-y-1.5">
          <div>
            <label className="text-h3 flex items-center gap-1 text-[#14142B]">
              <span>📷</span>
              <span>Upload Image / Video</span>
              <span className="text-[#5B5B75] font-semibold text-[10px]">
                (Optional)
              </span>
            </label>
            <p className="text-body-3 text-[#5B5B75]">
              Add a cover photo or a short video for your challenge
            </p>
          </div>

          {mediaPreview ? (
            <div className="relative w-full h-32 rounded-[12px] overflow-hidden border border-purple-200 bg-[#F7F7FB] flex items-center justify-center">
              {mediaType === "video" ? (
                <video
                  src={mediaPreview}
                  controls
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={mediaPreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={removeMedia}
                className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={13} strokeWidth={2.5} />
              </button>
            </div>
          ) : (
            <label className="w-full py-4 px-3 bg-[#F7F7FB] border border-dashed border-purple-200 hover:border-[#6C3CFF] rounded-[12px] flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors">
              <span className="text-2xl">📷</span>
              <span className="text-xs font-bold text-[#6C3CFF]">
                Tap to upload photo or short video
              </span>
              <span className="text-[10px] text-[#5B5B75]">JPG, PNG, MP4</span>
              <input
                type="file"
                accept="image/*,video/*"
                onChange={handleMediaChange}
                className="hidden"
              />
            </label>
          )}
        </div>

        {/* ============ NEW: Define Rules ============ */}
        <div className="space-y-1.5">
          <label className="text-h3 flex items-center gap-1 text-[#14142B]">
            <span>📜</span>
            <span>Define Rules</span>
            <span className="text-[#5B5B75] font-semibold text-[10px]">
              (Optional)
            </span>
          </label>

          <div className="relative">
            <textarea
              rows={3}
              maxLength={300}
              placeholder="e.g. 1. Be original  2. Under 30 seconds"
              value={rules}
              onChange={(e) => setRules(e.target.value)}
              className="w-full bg-[#F7F7FB] border border-[#E8E8F0] rounded-[12px] p-3 pb-6 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#6C3CFF] resize-none"
            />
            <span className="absolute right-3.5 bottom-2 text-[10px] text-[#5B5B75]">
              {rules.length}/300
            </span>
          </div>
        </div>

        {/* ============ NEW: Set Duration ============ */}
        <div className="space-y-1.5">
          <label className="text-h3 flex items-center gap-1 text-[#14142B]">
            <span>📅</span>
            <span>Set Duration</span>
          </label>

          <div className="grid grid-cols-4 gap-1.5">
            {DURATION_OPTIONS.map((dur) => {
              const isSelected = duration === dur;
              return (
                <button
                  key={dur}
                  type="button"
                  onClick={() => setDuration(dur)}
                  className={`py-2 text-[11px] font-bold rounded-[12px] border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#6C3CFF] text-white border-[#6C3CFF] shadow-xs"
                      : "bg-[#F3EAFE] text-[#6C3CFF] border-purple-100 hover:bg-purple-100"
                  }`}
                >
                  {dur}
                </button>
              );
            })}
          </div>
        </div>

        {/* ============ NEW: Invite Friends ============ */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-h3 flex items-center gap-1 text-[#14142B]">
              <span>👥</span>
              <span>Invite Friends</span>
            </label>
            <span className="text-[10px] text-[#6C3CFF] font-bold">
              {invitedFriends.length} selected
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto py-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {loadingFriends ? (
              <p className="text-[11px] text-[#5B5B75] py-1">
                Loading friends...
              </p>
            ) : friendsList.length === 0 ? (
              <p className="text-[11px] text-[#5B5B75] py-1">
                No friends found
              </p>
            ) : (
              friendsList.map((f) => {
                const isSelected = invitedFriends.includes(f._id);
                return (
                  <div
                    key={f._id}
                    onClick={() => toggleFriend(f._id)}
                    className={`flex flex-col items-center justify-center p-1.5 rounded-xl min-w-[62px] border cursor-pointer transition-all shrink-0 ${
                      isSelected
                        ? "bg-purple-100/70 border-[#6C3CFF] shadow-2xs"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <div className="relative">
                      <img
                        src={
                          f.profilepicture ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            f.name || "User",
                          )}`
                        }
                        alt=""
                        className="w-9 h-9 rounded-full object-cover border border-slate-100"
                      />
                      {isSelected && (
                        <span className="absolute -top-1 -right-1 bg-[#6C3CFF] text-white text-[9px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-black">
                          ✓
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] font-bold text-slate-700 mt-1 truncate max-w-[56px]">
                      {f.name || f.username}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* 3 Trust Value Props Grid */}
        <div className="grid grid-cols-3 gap-1.5 bg-[#FAF9FE] p-2.5 rounded-2xl border border-purple-50 text-center">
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
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="text-sm mb-0.5">{item.icon}</span>
              <h5 className="text-body-2 font-bold">{item.title}</h5>
              <p className="text-body-3 text-[#5B5B75]">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Error message */}
        {errorMessage && (
          <p className="text-rose-500 text-xs font-semibold text-center">
            {errorMessage}
          </p>
        )}

        {/* Bottom CTA Button */}
        <button
          type="button"
          disabled={loading}
          onClick={handleCreateChallenge}
          style={{
            backgroundImage: "var(--background-image-gradient-primary)",
            borderRadius: "var(--radius-btn, 28px)",
          }}
          className="w-full text-white font-bold text-sm py-3.5 shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-all disabled:opacity-60 mt-2"
        >
          <span>✨</span>
          <span>{loading ? "Creating Challenge..." : "Create Challenge"}</span>
          <span>⚡</span>
        </button>
      </div>
    </div>
  );
}
