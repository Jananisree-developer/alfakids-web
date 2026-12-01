import React from "react";

/**
 * PageShell — the ONE parent layout every screen renders through.
 *
 * Why this exists:
 * The old App.jsx had two different responsive systems fighting each other:
 *   1. Auth/landing screens used a "phone-in-a-browser" trick: a fixed
 *      max-w-md box that only gained its dark bezel + rounded corners
 *      above the `sm` breakpoint (640px) via `sm:border-[8px] sm:rounded-[2.5rem]`.
 *   2. The logged-in "app" screen used a real dashboard layout: a desktop
 *      <Sidebar/> plus a centered content column, switching to `lg:` (1024px).
 *
 *   Because BOTH sets of classes lived on the *same* outer wrapper, any
 *   viewport between 640px and 1024px rendered the Sidebar *and* the phone
 *   bezel at the same time — that's the squished, misaligned look you saw
 *   between image 3 and image 4. Below 640px the bezel disappeared but the
 *   inner content (avatars, icon gaps) never adapted, because it was tuned
 *   for the bezelled box, not a true small viewport.
 *
 * The fix: ONE component, ONE breakpoint story.
 *   - Every screen is a centered column, max-w-[480px].
 *   - On a real phone (viewport < 480px) that column simply IS the screen —
 *     no bezel, no border, no extra chrome.
 *   - On desktop (lg: 1024px+) we add a subtle lg:border-x + lg:shadow-xl
 *     to *just that column*, never to a wrapper that also contains the
 *     sidebar, so nothing gets nested inside a "phone" anymore.
 *   - The optional Sidebar is a sibling of the column, not a parent —
 *     it only ever appears at lg:, and never affects the column's own
 *     width/padding math.
 */
export default function PageShell({
  variant = "app", // "app" | "auth" — auth hides the sidebar slot even if passed
  sidebar = null, // desktop-only nav, e.g. <Sidebar />
  header = null, // sticky slot rendered above scroll content, e.g. <Header/>
  footer = null, // floating slot pinned to the bottom of the column, e.g. <BottomNav/>
  overlays = null, // <Modal/> instances — rendered as a sibling of header/content/footer
  // so their `absolute inset-0` covers the whole column instead of just
  // the (scrollable, growing-height) content area.
  bgClassName,
  contentClassName = "",
  children,
}) {
  const isApp = variant === "app";

  return (
    <div
      className={`h-dvh w-full flex ${
        bgClassName || (isApp ? "bg-[#F8FAFC]" : "bg-[#F0F2F5]")
      }`}
    >
      {/* Sidebar is a SIBLING of the column — it never wraps or bezels it */}
      {isApp && sidebar}

      <div className="flex-1 flex justify-center h-dvh overflow-hidden">
        {/* THE COLUMN — same markup, same width math, on every screen size */}
        <div className="relative w-full max-w-[480px] h-dvh flex flex-col bg-white lg:shadow-xl lg:border-x lg:border-slate-100">
          {header && (
            <div className="shrink-0 sticky top-0 z-40 px-4 py-3 bg-white/95 backdrop-blur-sm">
              {header}
            </div>
          )}

          <div
            className={`flex-1 overflow-y-auto overflow-x-hidden px-4 no-scrollbar ${
              footer ? "pb-28" : "pb-6"
            } ${contentClassName}`}
          >
            {children}
          </div>

          {footer && (
            <div className="absolute bottom-0 left-0 right-0 pb-4 flex justify-center pointer-events-none z-30">
              {footer}
            </div>
          )}

          {/* All <Modal/> instances render here, as a direct sibling of
              header/content/footer. This keeps bottom sheets and drawers
              scoped to the column (mobile *or* desktop) instead of
              spanning the whole browser viewport, and keeps every modal
              on the same z-index stack. */}
          {overlays}
        </div>
      </div>
    </div>
  );
}
