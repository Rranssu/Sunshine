// 1. Common Tailwind Class Strings
export const styles = {
  glassCard: "bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl",
  glassButton: "flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-all active:scale-95 shadow-lg",
  navButton: "p-4 bg-white/15 rounded-full text-white hover:bg-white/25 transition-all border border-white/10 active:scale-90",
};

// 2. Framer Motion Animation Settings (The "slideUp" export)
export const slideUp = {
  initial: { y: "100%" },
  animate: { y: 0 },
  exit: { y: "100%" },
  transition: { type: "spring", damping: 30, stiffness: 250 }
};