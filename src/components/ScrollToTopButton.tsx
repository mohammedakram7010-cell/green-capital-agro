import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { EASE_CINEMATIC, EASE_EXIT } from '../lib/motion';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const show = latest > 600;
    if (show !== visible) setVisible(show);
  });

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleClick}
          aria-label="Scroll back to top"
          initial={{ opacity: 0, scale: 0.85, y: 16 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.28, ease: EASE_CINEMATIC },
          }}
          exit={{
            opacity: 0,
            scale: 0.85,
            y: 12,
            transition: { duration: 0.18, ease: EASE_EXIT },
          }}
          whileTap={{ scale: 0.94 }}
          className="fixed bottom-6 left-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#0E2E22] text-white shadow-xl transition-colors hover:bg-[#1F6B43]"
        >
          <svg
            viewBox="0 0 44 44"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2.5"
            />
            <motion.circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="#C98A2B"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={
                prefersReducedMotion
                  ? undefined
                  : { pathLength: smoothProgress }
              }
            />
          </svg>
          <ArrowUp className="relative z-10 h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
