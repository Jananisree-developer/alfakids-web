import { useEffect, useRef } from "react";

// Attach the returned ref to a sentinel <div> at the bottom of a list.
// callback fires once when that div scrolls into view.
export default function useInfiniteScroll(callback, { enabled = true } = {}) {
  const sentinelRef = useRef(null);
  const callbackRef = useRef(callback);
  callbackRef.current = callback; // always call the latest version, no stale closures

  useEffect(() => {
    if (!enabled) return;
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) callbackRef.current();
      },
      { rootMargin: "300px" } // start loading a bit before the user hits bottom
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled]);

  return sentinelRef;
}