// import React from "react";
// import {
//   home,
//   fire,
//   star,
//   graduation,
//   reels,
//   tvplay,
// } from "../../assets/images"; // Adjust relative path if needed

// const TABS = [
//   {
//     id: "forYou",
//     label: "For You",
//     image: home,
//   },
//   {
//     id: "trending",
//     label: "Trending",
//     image: fire,
//   },
//   {
//     id: "new",
//     label: "New",
//     badge: "New",
//     image: star,
//   },
//   {
//     id: "skills",
//     label: "Skills",
//     image: graduation,
//   },

//   {
//     id: "live",
//     label: "Live",
//     image: tvplay,
//   },
// ];

// export default function CategoryTabs({ activeTab = "trending", onSelectTab }) {
//   return (
//     <nav aria-label="Category Navigation" className="w-full px-2 sm:px-4 py-2 sm:py-3">
//       {/*
//         Container:
//         - Mobile: horizontal scrollable with hidden scrollbar
//         - Desktop: centered, max-width constrained, perfectly spaced
//       */}
//       <div className="mx-auto max-w-2xl flex items-center justify-start sm:justify-between gap-1 sm:gap-2 overflow-x-auto rounded-[28px] sm:rounded-[36px] bg-white px-3 sm:px-6 py-2.5 sm:py-3 shadow-[0_4px_20px_rgba(0,0,0,0.05)] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//         {TABS.map((tab) => {
//           const isActive = activeTab === tab.id;

//           return (
//             <button
//               key={tab.id}
//               onClick={() => onSelectTab && onSelectTab(tab.id)}
//               className="group relative flex flex-1 min-w-[56px] sm:min-w-[64px] flex-shrink-0 cursor-pointer flex-col items-center justify-center border-none bg-transparent px-2 pb-1 transition-all focus:outline-none active:scale-95"
//             >
//               {/* Icon Container with Badge */}
//               <div className="relative mb-1 sm:mb-1.5 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center">
//                 <img
//                   src={tab.image}
//                   alt={tab.label}
//                   className="h-full w-full object-contain select-none transition-transform duration-150 group-hover:scale-105"
//                 />

//                 {/* "New" Red Badge */}
//                 {tab.badge && (
//                   <span className="absolute -top-1 -right-2.5 sm:-top-1.5 sm:-right-3 rounded-full bg-[#FF3B69] px-1 sm:px-1.5 py-[1px] sm:py-[2px] text-[8px] sm:text-[9px] font-bold text-white leading-none shadow-sm pointer-events-none">
//                     {tab.badge}
//                   </span>
//                 )}
//               </div>

//               {/* Text Label */}
//               <span
//                 className={`text-[11px] sm:text-[13px] leading-tight select-none whitespace-nowrap transition-colors ${
//                   isActive
//                     ? "font-bold text-[#6335F8]"
//                     : "font-medium text-[#2E1A47] opacity-75 group-hover:opacity-100"
//                 }`}
//               >
//                 {tab.label}
//               </span>

//               {/* Active Indicator Underline */}
//               {isActive && (
//                 <div className="absolute -bottom-1 h-[2.5px] sm:h-[3px] w-6 sm:w-8 rounded-full bg-[#6335F8]" />
//               )}
//             </button>
//           );
//         })}
//       </div>
//     </nav>
//   );
// }

import React from "react";
import {
  home,
  fire,
  star,
  graduation,
  reels,
  tvplay,
} from "../../assets/images";

const TABS = [
  { id: "forYou", label: "For You", image: home },
  { id: "trending", label: "Trending", image: fire },
  { id: "new", label: "New", image: star },
  { id: "skills", label: "Skills", image: graduation },
  { id: "reels", label: "Reels", image: reels },
  // { id: "live", label: "Live", image: tvplay },    
];

export default function CategoryTabs({ activeTab = "forYou", onSelectTab }) {
  return (
    /* Outer wrapper matches the exact width of your cards & banner */
    <div className="w-full my-4">
      {/* 
        Full-width rounded container:
        - w-full: expands to match the exact width of Challenge Card and Post Cards
        - bg-surface / bg-white: clean white card
        - shadow-sm: subtle shadow without black border
      */}
      <div className="w-full flex items-center justify-between rounded-2xl sm:rounded-full bg-surface bg-white px-4 sm:px-8 pt-3 pb-2 shadow-sm border border-slate-100">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab && onSelectTab(tab.id)}
              className="group relative flex flex-1 cursor-pointer flex-col items-center justify-center border-none bg-transparent px-1 focus:outline-none transition-transform active:scale-95"
            >
              {/* Icon Container with Badge */}
              <div className="relative mb-1.5 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center">
                <img
                  src={tab.image}
                  alt={tab.label}
                  className={`h-28 w-28 object-contain select-none transition-transform duration-150 ${
                    isActive
                      ? "scale-110"
                      : "opacity-75 group-hover:opacity-100"
                  }`}
                />

                {/* "New" Badge */}
                {tab.badge && (
                  <span className="badge badge-danger absolute -top-1 -right-2.5 px-1.5 py-[1px] min-h-0 text-[9px] font-extrabold shadow-sm pointer-events-none">
                    {tab.badge}
                  </span>
                )}
              </div>

              {/* Label */}

              <span
                className={`text-h3 leading-tight select-none whitespace-nowrap transition-colors ${
                  isActive
                    ? "font-bold text-primary-purple"
                    : "font-semibold text-neutral-dark opacity-70 group-hover:opacity-100"
                }`}
              >
                {tab.label}
              </span>

              {/* Purple Active Bottom Bar */}
              <div className="h-[4px] w-full flex items-center justify-center mt-1.5">
                {isActive && (
                  <span
                    className="block h-[3px] w-8 sm:w-10 rounded-full bg-brand"
                    style={{ backgroundColor: "var(--color-brand, #5b5fef)" }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
