import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

/**
 * Modal — the ONE modal component for the whole app.
 *
 * Every overlay in the old App.jsx (submission sheet, "what do you want to
 * create" sheet, sign-out confirm, sidebar drawer, search dialog) hand-rolled
 * its own backdrop, close button, ESC handling and animation. That's why
 * they drifted out of sync with each other. Now they all render through this
 * one component and only differ by props.
 *
 * variant="sheet"   Bottom sheet on mobile, centered dialog on desktop
 *                    (pure CSS breakpoint — no JS width detection).
 * variant="drawer"  Slides in from the left edge, full height. Use for nav.
 * variant="full"    Bottom sheet that can grow to fill the column, no
 *                    title bar chrome — you supply your own header inside
 *                    children (used by CreateChallengeScreen-style flows).
 * variant="raw"      Just the backdrop + ESC/click-to-close + centering.
 *                    No card, no padding, no rounding — use when the child
 *                    already renders its own fully-styled card (SignOut,
 *                    a custom search dialog, etc).
 */
export default function Modal({
  isOpen,
  onClose,
  variant = "sheet",
  scope = "column", // "column" (absolute, inside PageShell's column — pass via
  // the `overlays` prop) | "viewport" (fixed, covers the whole browser
  // window — use for global chrome like sign-out, search, the nav drawer)
  title,
  subtitle,
  icon,
  children,
  footer,
  maxWidth = "sm:max-w-lg",
  closeOnBackdrop = true,
}) {
  const positionClass = scope === "viewport" ? "fixed" : "absolute";
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (variant === "drawer") {
    return (
      <AnimatePresence>
        {isOpen && (
          <div className={`${positionClass} inset-0 z-50 flex`}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => closeOnBackdrop && onClose?.()}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-80 max-w-[85%] h-full bg-slate-900 text-white shadow-2xl flex flex-col justify-between p-6 z-10 border-r border-slate-800"
            >
              {children}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    );
  }

  if (variant === "raw") {
    return (
      <AnimatePresence>
        {isOpen && (
          <div className={`${positionClass} inset-0 z-50 flex items-center justify-center bg-black/40 p-4`}>
            <div
              className="absolute inset-0"
              onClick={() => closeOnBackdrop && onClose?.()}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full flex justify-center"
            >
              {children}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    );
  }

  // "sheet" and "full" share the same shell; "full" just skips the title bar
  return (
    <AnimatePresence>
      {isOpen && (
        <div className={`${positionClass} inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px]`}>
          <div
            className="absolute inset-0"
            onClick={() => closeOnBackdrop && onClose?.()}
          />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${maxWidth} sm:rounded-[28px] bg-[#FFFDF7] rounded-t-[36px] px-6 pt-3 pb-8 shadow-2xl z-10 flex flex-col overflow-hidden max-h-[88vh]`}
          >
            {/* Pull handle — mobile only, hidden once it's a centered dialog */}
            <div
              className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-3 cursor-pointer shrink-0 sm:hidden"
              onClick={onClose}
            />

            {variant !== "full" && (title || icon) && (
              <div className="flex items-start justify-between pb-3 border-b border-slate-100/80 mb-3 shrink-0">
                <div className="text-left">
                  <h3 className="text-h2 flex items-center gap-1.5">
                    {icon && <span className="text-xl">{icon}</span>}
                    <span>{title}</span>
                  </h3>
                  {subtitle && (
                    <p className="text-body-3 text-slate-400 mt-0.5">
                      {subtitle}
                    </p>
                  )}
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-400 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            <div className="overflow-y-auto pr-1 flex-1 no-scrollbar text-left">
              {children}
            </div>

            {footer && <div className="pt-2 shrink-0">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}