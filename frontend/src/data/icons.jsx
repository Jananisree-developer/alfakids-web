
export function GradientEye({ size = 20 }) {
  return (
    <span className="inline-flex shrink-0">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        {/* Define your purple-to-pink gradient */}
        <defs>
          <linearGradient id="eyeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6C3CFF" />
            <stop offset="100%" stopColor="#FF4DC4" />
          </linearGradient>
        </defs>

        {/* The filled eye path filled with the gradient */}
        <path
          fill="url(#eyeGradient)"
          d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"
        />
      </svg>
    </span>
  );
}