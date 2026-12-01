import React from 'react';

export default function Greeting({ name = "Alex" }) {
  // Extract first name
  const firstName = name.split(' ')[0];

  return (
    <div id="alfakidz-greeting-container" className="flex flex-col min-w-0 flex-1 px-1.5 sm:px-3">
      <h1 className="text-xs sm:text-sm md:text-base lg:text-lg font-black text-slate-800 tracking-tight leading-none flex items-center gap-1 truncate font-display">
        Hello, {firstName}! 👋
      </h1>
      <p className="text-[9px] sm:text-[10px] md:text-xs text-slate-400 font-semibold truncate mt-0.5 sm:mt-1 font-sans">
        Let's start your learning journey.
      </p>
    </div>
  );
}
