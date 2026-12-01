// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'motion/react';
// import { MdGroups, MdAccessTime } from 'react-icons/md';
// import { banner1, banner2, banner3 } from '../../assets/images';

// const dailyChallenges = [
//   {
//     id: 'challenge-1',
//     badge: 'Daily Challenge',
//     title: 'Sunrise Dance 🌅',
//     desc: 'Show us your best sunrise move!',
//     joined: '2.3K joined',
//     timeLeft: '12h 45m left',
//     image: banner1,
//     gradient: 'from-[#FF7A00] via-[#EC4899] to-[#7C3AED]',
//   },
//   {
//     id: 'challenge-2',
//     badge: 'Weekend Special',
//     title: 'Art Attack 🎨',
//     desc: 'Paint your favorite color!',
//     joined: '1.2K joined',
//     timeLeft: '2d left',
//     image: banner2,
//     gradient: 'from-[#06B6D4] via-[#6366F1] to-[#7C3AED]',
//   },
//   {
//     id: 'challenge-3',
//     badge: 'Trending',
//     title: 'Sing Along 🎤',
//     desc: 'Cover your favorite chorus!',
//     joined: '3.1K joined',
//     timeLeft: '6h left',
//     image:banner3,
//     gradient: 'from-[#F43F5E] via-[#EC4899] to-[#7C3AED]',
//   },
// ];

// const variants = {
//   enter: (direction) => ({
//     x: direction > 0 ? 60 : -60,
//     opacity: 0,
//     scale: 0.98,
//   }),
//   center: {
//     x: 0,
//     opacity: 1,
//     scale: 1,
//   },
//   exit: (direction) => ({
//     x: direction > 0 ? -60 : 60,
//     opacity: 0,
//     scale: 0.98,
//   }),
// };

// export function DailyChallengeBanner({ challenges, onOpenChallengeModal }) {
//   const [[index, direction], setPage] = useState([0, 0]);
//   const active = dailyChallenges[index];

//   const goTo = (newIndex) => {
//     let dir = newIndex > index ? 1 : -1;
//     let wrapped = newIndex;
//     if (wrapped < 0) { wrapped = dailyChallenges.length - 1; dir = -1; }
//     if (wrapped >= dailyChallenges.length) { wrapped = 0; dir = 1; }
//     setPage([wrapped, dir]);
//   };

//   const handleDragEnd = (e, info) => {
//     const swipeThreshold = 50;
//     const velocityThreshold = 300;
//     if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
//       goTo(index + 1);
//     } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
//       goTo(index - 1);
//     }
//   };

//   return (
//     <div className="px-4 mt-1">
//       <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-purple-200/50">
//         <AnimatePresence mode="popLayout" custom={direction} initial={false}>
//           <motion.div
//             key={active.id}
//             custom={direction}
//             variants={variants}
//             initial="enter"
//             animate="center"
//             exit="exit"
//             transition={{
//               x: { type: 'spring', stiffness: 300, damping: 32, mass: 0.9 },
//               opacity: { duration: 0.25, ease: 'easeOut' },
//               scale: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
//             }}
//             drag="x"
//             dragConstraints={{ left: 0, right: 0 }}
//             dragElastic={0.2}
//             dragTransition={{ bounceStiffness: 400, bounceDamping: 40 }}
//             onDragEnd={handleDragEnd}
//             className={`relative bg-gradient-to-br ${active.gradient} min-h-[190px] cursor-grab active:cursor-grabbing will-change-transform`}
//           >
//             {/* decorative stars */}
//             <span className="absolute top-5 left-[46%] text-white/40 text-base select-none pointer-events-none">✦</span>
//             <span className="absolute top-9 right-28 text-white/30 text-sm select-none pointer-events-none">✦</span>
//             <span className="absolute bottom-10 right-40 text-white/25 text-xs select-none pointer-events-none">✦</span>
//             <span className="absolute top-16 right-6 text-white/30 text-xs select-none pointer-events-none">✦</span>
//             <span className="absolute bottom-6 left-[55%] text-white/20 text-sm select-none pointer-events-none">✦</span>

//             <div className="flex items-stretch h-full min-h-[190px]">
//               {/* LEFT: text content — single line locked */}
//               <div className="flex-1 min-w-0 p-5 sm:p-6 flex flex-col justify-center gap-2 z-10 select-none">
//                 <motion.span
//                   initial={{ opacity: 0, y: 6 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.08, duration: 0.3, ease: 'easeOut' }}
//                   className="bg-white/25 backdrop-blur-md px-3 py-1 rounded-full text-body-1 uppercase  inline-flex items-center gap-1 text-white w-fit"
//                 >
//                   🔥 {active.badge}
//                 </motion.span>

//                 <motion.div
//                   initial={{ opacity: 0, y: 8 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.13, duration: 0.32, ease: 'easeOut' }}
//                 >
//                   <h2 className="text-h1 text-white">
//                     {active.title}
//                   </h2>
//                   <p className="text-body-2 text-white">
//                     {active.desc}
//                   </p>
//                 </motion.div>

//                 {/* META ROW — react-icons instead of emoji, white colored */}
//                 <motion.div
//                   initial={{ opacity: 0, y: 8 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.18, duration: 0.32, ease: 'easeOut' }}
//                   className="flex items-center gap-2 text-[9px] sm:text-[10px] text-white/85 font-bold whitespace-nowrap"
//                 >
//                   <span className="flex items-center gap-1">
//                     <MdGroups className="text-white text-body-3" size={20} />
//                     {active.joined}
//                   </span>
//                   <span className="opacity-50">•</span>
//                   <span className="flex items-center gap-1">
//                     <MdAccessTime className="text-white text-body-3" size={20} />
//                     {active.timeLeft}
//                   </span>
//                 </motion.div>
//               </div>

//               {/* RIGHT: image fades into the same gradient via mask */}
//               <div className="relative w-32 sm:w-40 shrink-0">
//                 <img
//                   src={active.image}
//                   alt={active.title}
//                   draggable={false}
//                   onError={(e) => { e.currentTarget.style.display = 'none'; }}
//                   className="absolute inset-0 h-full w-full object-cover"
//                   style={{
//                     maskImage: 'linear-gradient(to right, transparent 0%, black 35%)',
//                     WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 35%)',
//                   }}
//                 />
//               </div>
//             </div>

//             <motion.button
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.2, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
//               whileHover={{ scale: 1.06 }}
//               whileTap={{ scale: 0.94 }}
//               onClick={() => onOpenChallengeModal?.(active.title)}
//              className="absolute right-4 bottom-4 bg-white text-primary-purple hover:bg-primary-soft px-5 py-2 rounded-full text-btn-md font-bold shadow-lg shadow-black/20 cursor-pointer z-20 whitespace-nowrap"
//             >
//               Join Now
//             </motion.button>
//           </motion.div>
//         </AnimatePresence>
//       </div>

//       {/* Pagination dots */}
//       <div className="flex justify-center gap-1.5 mt-3">
//         {dailyChallenges.map((_, i) => (
//           <button
//             key={i}
//             onClick={() => goTo(i)}
//             className="relative h-1.5 rounded-full bg-slate-300 overflow-hidden"
//             style={{ width: i === index ? 16 : 6 }}
//           >
//             <motion.div
//               layout
//               transition={{ type: 'spring', stiffness: 400, damping: 30 }}
//               className={`absolute inset-0 rounded-full transition-colors duration-300 ${
//                 i === index ? 'bg-[#7C3AED]' : 'bg-transparent'
//               }`}
//             />
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default DailyChallengeBanner;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MdGroups, MdAccessTime } from 'react-icons/md';
import { banner1, banner2, banner3 } from '../../assets/images';

const AUTO_SWITCH_MS = 3000; // 3 seconds (use 2000 for 2 seconds)

const dailyChallenges = [
  {
    id: 'challenge-1',
    badge: 'Daily Challenge',
    title: 'Sunrise Dance 🌅',
    desc: 'Show us your best sunrise move!',
    joined: '2.3K joined',
    timeLeft: '12h 45m left',
    image: banner1,
    gradient: 'from-[#FF7A00] via-[#EC4899] to-[#7C3AED]',
  },
  {
    id: 'challenge-2',
    badge: 'Weekend Special',
    title: 'Art Attack 🎨',
    desc: 'Paint your favorite color!',
    joined: '1.2K joined',
    timeLeft: '2d left',
    image: banner2,
    gradient: 'from-[#06B6D4] via-[#6366F1] to-[#7C3AED]',
  },
  {
    id: 'challenge-3',
    badge: 'Trending',
    title: 'Sing Along 🎤',
    desc: 'Cover your favorite chorus!',
    joined: '3.1K joined',
    timeLeft: '6h left',
    image: banner3,
    gradient: 'from-[#F43F5E] via-[#EC4899] to-[#7C3AED]',
  },
];

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -60 : 60,
    opacity: 0,
    scale: 0.98,
  }),
};

export function DailyChallengeBanner({ onOpenChallengeModal }) {
  const [[index, direction], setPage] = useState([0, 0]);
  const [isPaused, setIsPaused] = useState(false);
  const active = dailyChallenges[index];

  // Go to a slide (wraps around at both ends)
  const goTo = (newIndex) => {
    const total = dailyChallenges.length;
    let dir = newIndex > index ? 1 : -1;
    let wrapped = newIndex;
    if (wrapped < 0) { wrapped = total - 1; dir = -1; }
    if (wrapped >= total) { wrapped = 0; dir = 1; }
    setPage([wrapped, dir]);
  };

  // Auto-switch. The timer restarts after every slide change (manual or auto),
  // so a swipe or dot tap never causes an instant double-switch.
  useEffect(() => {
    if (isPaused) return;

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const timer = setTimeout(() => {
      setPage(([i]) => [(i + 1) % dailyChallenges.length, 1]);
    }, AUTO_SWITCH_MS);

    return () => clearTimeout(timer);
  }, [index, isPaused]);

  const handleDragEnd = (e, info) => {
    const swipeThreshold = 50;
    const velocityThreshold = 300;
    if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      goTo(index + 1);
    } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      goTo(index - 1);
    }
    setIsPaused(false);
  };

  return (
    <div className="px-4 mt-1">
      <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-purple-200/50">
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.div
            key={active.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 32, mass: 0.9 },
              opacity: { duration: 0.25, ease: 'easeOut' },
              scale: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            dragTransition={{ bounceStiffness: 400, bounceDamping: 40 }}
            onDragStart={() => setIsPaused(true)}
            onDragEnd={handleDragEnd}
            onPointerEnter={() => setIsPaused(true)}
            onPointerLeave={() => setIsPaused(false)}
            className={`relative bg-gradient-to-br ${active.gradient} min-h-[190px] cursor-grab active:cursor-grabbing will-change-transform`}
          >
            {/* Decorative stars */}
            <span className="absolute top-5 left-[46%] text-white/40 text-base select-none pointer-events-none">✦</span>
            <span className="absolute top-9 right-28 text-white/30 text-sm select-none pointer-events-none">✦</span>
            <span className="absolute bottom-10 right-40 text-white/25 text-xs select-none pointer-events-none">✦</span>
            <span className="absolute top-16 right-6 text-white/30 text-xs select-none pointer-events-none">✦</span>
            <span className="absolute bottom-6 left-[55%] text-white/20 text-sm select-none pointer-events-none">✦</span>

            <div className="flex items-stretch h-full min-h-[190px]">
              {/* LEFT: text content */}
              <div className="flex-1 min-w-0 p-5 sm:p-6 pr-2 flex flex-col justify-center gap-2 z-10 select-none">
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08, duration: 0.3, ease: 'easeOut' }}
                  className="bg-white/25 backdrop-blur-md px-3 py-1 rounded-full text-body-2 font-semibold uppercase inline-flex items-center gap-1 text-white w-fit"
                >
                  🔥 {active.badge}
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.13, duration: 0.32, ease: 'easeOut' }}
                >
                  <h2 className="text-h1 text-white">{active.title}</h2>
                  <p className="text-body-2 text-white">{active.desc}</p>
                </motion.div>

                {/* META ROW */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18, duration: 0.32, ease: 'easeOut' }}
                  className="flex items-center gap-2 text-body-3 text-white/90 font-semibold whitespace-nowrap"
                >
                  <span className="flex items-center gap-1">
                    <MdGroups className="text-white" size={18} />
                    {active.joined}
                  </span>
                  <span className="opacity-50">•</span>
                  <span className="flex items-center gap-1">
                    <MdAccessTime className="text-white" size={18} />
                    {active.timeLeft}
                  </span>
                </motion.div>
              </div>

              {/* RIGHT: image fades into the gradient via mask */}
              <div className="relative w-32 sm:w-40 shrink-0">
                <img
                  src={active.image}
                  alt={active.title}
                  draggable={false}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{
                    maskImage: 'linear-gradient(to right, transparent 0%, black 35%)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 35%)',
                  }}
                />
              </div>
            </div>

            {/* JOIN NOW: bottom-right, near her hand */}
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => onOpenChallengeModal?.(active.title)}
              className="absolute right-4 bottom-4 bg-white text-primary-purple hover:bg-primary-soft px-5 py-2 rounded-full text-btn-md font-bold shadow-lg shadow-black/20 cursor-pointer z-20 whitespace-nowrap"
            >
              Join Now
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center gap-1.5 mt-3">
        {dailyChallenges.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
            className="relative h-1.5 rounded-full bg-neutral-light overflow-hidden cursor-pointer transition-all duration-300"
            style={{ width: i === index ? 16 : 6 }}
          >
            <span
              className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                i === index ? 'bg-primary-purple' : 'bg-transparent'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default DailyChallengeBanner;