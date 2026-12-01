// import { useEffect, useRef, useId } from "react";
// import { createPortal } from "react-dom";
// import { AnimatePresence, motion } from "motion/react";
// import { X } from "lucide-react";

// /**
//  * ResponsiveModal
//  * ---------------
//  * Phones  (< sm): bottom sheet, full width (max 480px, same as your app column)
//  * Tablet/desktop (>= sm): centered dialog
//  *
//  * Layout is a 3-part flex column, so the footer (submit button) is ALWAYS visible
//  * and only the body scrolls:
//  *
//  *   ┌──────────────┐
//  *   │ header       │ shrink-0
//  *   ├──────────────┤
//  *   │ body         │ flex-1 + overflow-y-auto  (the only scrolling part)
//  *   ├──────────────┤
//  *   │ footer       │ shrink-0 (sticky submit button)
//  *   └──────────────┘
//  *
//  * Props
//  *  - isOpen, onClose
//  *  - title, subtitle
//  *  - titleIcon      : small node before the title (e.g. "✨")
//  *  - headerArt      : node on the right side of header (e.g. the 3D avatar <img/>)
//  *  - children       : scrollable content
//  *  - footer         : node pinned at the bottom (submit button etc.)
//  *  - size           : "sm" | "md" | "lg"  (max width on tablet/desktop)
//  *  - closeOnBackdrop: boolean (default true)
//  */

// const SIZE = {
//   sm: "sm:max-w-md",
//   md: "sm:max-w-lg",
//   lg: "sm:max-w-2xl",
// };

// export default function ResponsiveModal({
//   isOpen,
//   onClose,
//   title,
//   subtitle,
//   titleIcon,
//   headerArt,
//   children,
//   footer,
//   size = "md",
//   closeOnBackdrop = true,
//   className = "",
// }) {
//   const panelRef = useRef(null);
//   const titleId = useId();

//   // Lock page scroll + close on Escape + restore focus
//   useEffect(() => {
//     if (!isOpen) return;

//     const previouslyFocused = document.activeElement;
//     const prevOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     const onKey = (e) => e.key === "Escape" && onClose?.();
//     window.addEventListener("keydown", onKey);
//     panelRef.current?.focus();

//     return () => {
//       document.body.style.overflow = prevOverflow;
//       window.removeEventListener("keydown", onKey);
//       previouslyFocused?.focus?.();
//     };
//   }, [isOpen, onClose]);

//   if (typeof document === "undefined") return null;

//   return createPortal(
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4">
//           {/* Backdrop */}
//           <motion.div
//             className="absolute inset-0 bg-neutral-dark/50 backdrop-blur-[2px]"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.2 }}
//             onClick={closeOnBackdrop ? onClose : undefined}
//           />

//           {/* Panel */}
//           <motion.div
//             ref={panelRef}
//             tabIndex={-1}
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby={titleId}
//             initial={{ opacity: 0, y: 48 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: 48 }}
//             transition={{ type: "spring", stiffness: 380, damping: 36 }}
//             className={[
//               "relative flex w-full max-w-[480px] flex-col overflow-hidden bg-white shadow-popover outline-none",
//               // dvh = real visible height on mobile (ignores the browser URL bar)
//               "max-h-[92dvh] rounded-t-[28px]",
//               "sm:max-h-[88dvh] sm:rounded-[28px]",
//               SIZE[size] || SIZE.md,
//               className,
//             ].join(" ")}
//           >
//             {/* ---------- HEADER (fixed) ---------- */}
//             <header className="relative shrink-0 px-5 pb-3 pt-3 sm:px-6 sm:pt-5">
//               {/* Grab handle (mobile only, visual hint) */}
//               <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-neutral-light sm:hidden" />

//               <div className="flex items-start gap-3">
//                 <div className="min-w-0 flex-1">
//                   <h2
//                     id={titleId}
//                     className="flex items-start gap-1.5 text-h2 font-bold"
//                   >
//                     {titleIcon && <span className="shrink-0">{titleIcon}</span>}
//                     <span className="bg-gradient-primary bg-clip-text text-transparent">
//                       {title}
//                     </span>
//                   </h2>
//                   {subtitle && (
//                     <p className="mt-1 text-body-2 text-neutral-gray">
//                       {subtitle}
//                     </p>
//                   )}
//                 </div>

//                 {headerArt && (
//                   <div className="-mt-1 hidden shrink-0 min-[380px]:block">
//                     {headerArt}
//                   </div>
//                 )}

//                 <button
//                   type="button"
//                   onClick={onClose}
//                   aria-label="Close"
//                   className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-neutral-bg text-neutral-gray transition-colors hover:bg-neutral-light"
//                 >
//                   <X size={16} />
//                 </button>
//               </div>
//             </header>

//             {/* ---------- BODY (the ONLY scrolling area) ---------- */}
//             <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-neutral-light/60 px-5 py-4 sm:px-6">
//               {children}
//             </div>

//             {/* ---------- FOOTER (always visible) ---------- */}
//             {footer && (
//               <footer className="shrink-0 border-t border-neutral-light bg-white px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-5">
//                 {footer}
//               </footer>
//             )}
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>,
//     document.body,
//   );
// }

import { useEffect, useRef, useId } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

/**
 * ResponsiveModal
 * ---------------
 * Phones  (< sm): bottom sheet, full width (max 480px, same as your app column)
 * Tablet/desktop (>= sm): centered dialog
 *
 * Layout is a 3-part flex column, so the footer (submit button) is ALWAYS visible
 * and only the body scrolls:
 *
 *   ┌──────────────┐
 *   │ header       │ shrink-0
 *   ├──────────────┤
 *   │ body         │ flex-1 + overflow-y-auto  (the only scrolling part)
 *   ├──────────────┤
 *   │ footer       │ shrink-0 (sticky submit button)
 *   └──────────────┘
 *
 * Props
 *  - isOpen, onClose
 *  - title, subtitle
 *  - titleIcon      : small node before the title (e.g. "✨")
 *  - headerArt      : node on the right side of header (e.g. the 3D avatar <img/>)
 *  - children       : scrollable content
 *  - footer         : node pinned at the bottom (submit button etc.)
 *  - size           : "sm" | "md" | "lg"  (max width on tablet/desktop)
 *  - closeOnBackdrop: boolean (default true)
 */

const SIZE = {
  sm: "sm:max-w-md",
  md: "sm:max-w-lg",
  lg: "sm:max-w-2xl",
};

export default function ResponsiveModal({
  isOpen,
  onClose,
  title,
  subtitle,
  titleIcon,
  headerArt,
  children,
  footer,
  size = "md",
  closeOnBackdrop = true,
  className = "",
}) {
  const panelRef = useRef(null);
  const titleId = useId();

  // Lock page scroll + close on Escape + restore focus
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-neutral-dark/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeOnBackdrop ? onClose : undefined}
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 48 }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            className={[
              "relative flex w-full max-w-[480px] flex-col overflow-hidden bg-white shadow-popover outline-none",
              // dvh = real visible height on mobile (ignores the browser URL bar)
              "max-h-[92dvh] rounded-t-[28px]",
              "sm:max-h-[88dvh] sm:rounded-[28px]",
              SIZE[size] || SIZE.md,
              className,
            ].join(" ")}
          >
            {/* ---------- HEADER (fixed) ---------- */}
            <header className="relative shrink-0 px-5 pb-3 pt-3 sm:px-6 sm:pt-5">
              {/* Grab handle (mobile only, visual hint) */}
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-neutral-light sm:hidden" />

              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <h2
                    id={titleId}
                    className="flex items-start gap-1.5 text-h2 font-bold"
                  >
                    {titleIcon && <span className="shrink-0">{titleIcon}</span>}
                    <span className="bg-gradient-primary bg-clip-text text-transparent">
                      {title}
                    </span>
                  </h2>
                  {subtitle && (
                    <p className="mt-1 text-body-2 text-neutral-gray">
                      {subtitle}
                    </p>
                  )}
                </div>

                {headerArt && (
                  <div className="-mt-1 hidden shrink-0 min-[380px]:block">
                    {headerArt}
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-neutral-bg text-neutral-gray transition-colors hover:bg-neutral-light"
                >
                  <X size={16} />
                </button>
              </div>
            </header>

            {/* ---------- BODY (the ONLY scrolling area) ---------- */}
            <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-neutral-light/60 px-5 py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:px-6">
              {children}
            </div>

            {/* ---------- FOOTER (always visible) ---------- */}
            {footer && (
              <footer className="shrink-0 border-t border-neutral-light bg-white px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-5">
                {footer}
              </footer>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
