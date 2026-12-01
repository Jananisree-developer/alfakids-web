import React from "react";

// ==========================================
// SIZE CONFIGURATIONS
// ==========================================
const SIZES = {
  sm: {
    container: "h-8 px-3.5 text-[12px] font-semibold gap-1.5",
    iconSize: "w-3.5 h-3.5",
  },
  md: {
    container: "h-11 px-5 text-[14px] font-semibold gap-2",
    iconSize: "w-4 h-4",
  },
  lg: {
    container: "h-13 px-6 text-[16px] font-semibold gap-2.5",
    iconSize: "w-5 h-5",
  },
};

// ==========================================
// VARIANT CONFIGURATIONS
// ==========================================
const VARIANTS = {
  // 1. "Create Challenge" Button (EXACT 3-Color Figma Match)
  createChallenge:
    "text-white shadow-[0_4px_16px_rgba(255,30,142,0.35)] bg-[linear-gradient(90deg,#6C24FE_0%,#FF1E8E_52%,#FF8500_100%)] hover:brightness-105 active:scale-[0.98]",

  // 2. "Submit Your Entry" Button (EXACT Figma Match)
  submitEntry:
    "text-white shadow-[0_4px_16px_rgba(255,20,100,0.3)] bg-[linear-gradient(90deg,#FF1464_0%,#FF7D00_100%)] hover:brightness-105 active:scale-[0.98]",

  // 3. Style Guide Primary (Purple to Pink)
  primary:
    "text-white shadow-[0_4px_12px_rgba(108,60,255,0.3)] bg-[linear-gradient(135deg,#6C3CFF_0%,#FF4DC4_100%)] hover:brightness-105 active:scale-[0.98]",

  // 4. Small "Challenge" Button (Orange to Yellow)
  secondary:
    "text-white shadow-sm bg-[linear-gradient(135deg,#FF9F1C_0%,#FFD60A_100%)] hover:brightness-105 active:scale-[0.98]",

  // 5. Small "Send" Button (Lavender Background)
  soft:
    "text-[#6C3CFF] bg-[#F3EAFF] hover:bg-[#EBDDFF] active:scale-[0.98]",

  // 6. Outlined Button
  outline:
    "bg-transparent border border-[#6C3CFF] text-[#6C3CFF] hover:bg-[#6C3CFF]/5 active:scale-[0.98]",
};

export const Button = ({
  title,
  children,
  leftIcon,
  rightIcon,
  icon, // shorthand fallback for left icon
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  fullWidth = false,
  className = "",
  type = "button",
  onClick,
  ...props
}) => {
  const resolvedContent = title || children;
  const resolvedLeftIcon = leftIcon || icon;
  const currentSize = SIZES[size] || SIZES.md;
  const currentVariant = VARIANTS[variant] || VARIANTS.primary;

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        rounded-full font-['Poppins'] select-none
        transition-all duration-200 ease-in-out
        ${currentSize.container}
        ${currentVariant}
        ${fullWidth ? "w-full" : "w-auto"}
        ${disabled ? "opacity-50 cursor-not-allowed filter grayscale-[20%]" : "cursor-pointer"}
        ${isLoading ? "cursor-wait opacity-80" : ""}
        ${className}
      `}
      {...props}
    >
      {/* Loading Spinner */}
      {isLoading ? (
        <svg
          className={`animate-spin ${currentSize.iconSize} text-current`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8H4z"
          />
        </svg>
      ) : (
        resolvedLeftIcon && (
          <span className={`inline-flex shrink-0 ${currentSize.iconSize}`}>
            {resolvedLeftIcon}
          </span>
        )
      )}

      {/* Button Text */}
      {resolvedContent && <span>{resolvedContent}</span>}

      {/* Right Icon */}
      {!isLoading && rightIcon && (
        <span className={`inline-flex shrink-0 ${currentSize.iconSize}`}>
          {rightIcon}
        </span>
      )}
    </button>
  );
};

export default Button;
