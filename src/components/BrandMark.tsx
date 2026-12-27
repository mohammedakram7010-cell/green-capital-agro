import { motion, useReducedMotion } from 'framer-motion';
import { EASE_CINEMATIC } from '../lib/motion';

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
  animateDraw?: boolean;
}

export function BrandMark({
  className = 'h-9 w-9',
  inverted = false,
  animateDraw = false,
}: BrandMarkProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldDraw = animateDraw && !prefersReducedMotion;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        width="40"
        height="40"
        rx="11"
        fill={inverted ? '#1F6B43' : '#0E2E22'}
      />
      <motion.path
        d="M20 7.5C13.8 12.8 10.5 18.1 10.5 23.1C10.5 28.4 14.7 32.5 20 32.5C25.3 32.5 29.5 28.4 29.5 23.1C29.5 18.1 26.2 12.8 20 7.5Z"
        fill={inverted ? '#0E2E22' : '#1F6B43'}
        stroke="#C98A2B"
        strokeWidth="1.25"
        initial={shouldDraw ? { pathLength: 0, fillOpacity: 0 } : false}
        animate={shouldDraw ? { pathLength: 1, fillOpacity: 1 } : undefined}
        transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
      />
      <motion.path
        d="M20 14C16.8 17.4 15.2 20.6 15.2 23.4C15.2 26.1 17.3 28.2 20 28.2C22.7 28.2 24.8 26.1 24.8 23.4C24.8 20.6 23.2 17.4 20 14Z"
        fill="#C98A2B"
        initial={shouldDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={shouldDraw ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.6, delay: 0.15, ease: EASE_CINEMATIC }}
      />
      <motion.path
        d="M20 17.5V28.2"
        stroke={inverted ? '#F8F6F0' : '#FFFFFF'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
        initial={shouldDraw ? { pathLength: 0 } : false}
        animate={shouldDraw ? { pathLength: 1 } : undefined}
        transition={{ duration: 0.5, delay: 0.25, ease: EASE_CINEMATIC }}
      />
    </svg>
  );
}
