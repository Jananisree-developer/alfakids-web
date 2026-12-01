
import React, { useMemo } from "react";

const getFirstName = (name) => {
  const first = String(name || "")
    .trim()
    .split(/[\s_.\-]+/)[0];
  if (!first) return "Friend";
  return first.charAt(0).toUpperCase() + first.slice(1);
};

const getPartOfDay = () => {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
};

export default function Greeting({ name = "Friend" }) {
  const firstName = useMemo(() => getFirstName(name), [name]);

  return (
    <div
      id="alfakidz-greeting-container"
      className="flex flex-col min-w-0 flex-1 px-2 font-display"
    >
      <h1 className="flex items-center gap-1 min-w-0 text-h3 font-bold leading-tight text-neutral-dark">
        <span className="shrink-0">Hi,</span>
        <span className="truncate min-w-[4ch]" title={firstName}>
          {firstName}
        </span>
        <span className="shrink-0" aria-hidden="true">
          👋
        </span>
      </h1>

      <p className="mt-0.5 truncate text-body-3 font-medium text-neutral-gray">
        Good {getPartOfDay()}! What's your vibe today?
      </p>
    </div>
  );
}
