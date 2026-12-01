// Animation variants for Motion / Framer Motion
export const FADE_IN = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3 }
};

export const SPRING_BOUNCE = {
  type: 'spring',
  stiffness: 400,
  damping: 15
};
