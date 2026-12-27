import type { Transition, Variants } from 'framer-motion';

/**
 * Editorial Circular-Agritech Motion System
 * Only compositor-friendly properties (transform, opacity, clip-path, scaleX/scaleY)
 * are animated, except height on FAQ accordion panels.
 */

export const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;
export const EASE_EXIT = [0.4, 0, 1, 1] as const;

export const SPRING_MAGNETIC: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 30,
  mass: 0.7,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 'some',
} as const;

export const DURATION = {
  micro: 0.2,
  route: 0.3,
  tab: 0.32,
  accordion: 0.3,
  toast: 0.32,
  toastHoldMs: 4000,
  reveal: 0.6,
  staggerItem: 0.5,
  textWord: 0.65,
  modalEnter: 0.32,
  modalExit: 0.2,
  drawerEnter: 0.38,
  drawerExit: 0.24,
  heroEnter: 0.75,
  heroExit: 0.38,
  heroAutoAdvanceMs: 6500,
  countUp: 1.2,
  calcReveal: 0.45,
  calcTween: 0.6,
  calcBar: 0.75,
} as const;

export const scrollRevealVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: DURATION.reveal,
      ease: EASE_CINEMATIC,
    },
  },
};

export const staggerGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.05,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: DURATION.staggerItem,
      ease: EASE_CINEMATIC,
    },
  },
};

export const productTabGridVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.tab,
      ease: EASE_CINEMATIC,
      staggerChildren: 0.055,
    },
  },
  exit: {
    opacity: 0,
    y: 8,
    transition: {
      duration: 0.18,
      ease: EASE_EXIT,
    },
  },
};

export const productCardItemVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.38,
      ease: EASE_CINEMATIC,
    },
  },
};

export const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.24, ease: EASE_CINEMATIC },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.18, ease: EASE_EXIT },
  },
};

export const modalDialogVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: DURATION.modalEnter, ease: EASE_CINEMATIC },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 10,
    transition: { duration: DURATION.modalExit, ease: EASE_EXIT },
  },
};

export const drawerVariants: Variants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { duration: DURATION.drawerEnter, ease: EASE_CINEMATIC },
  },
  exit: {
    x: '100%',
    transition: { duration: DURATION.drawerExit, ease: EASE_EXIT },
  },
};

export const dropdownVariants: Variants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.22, ease: EASE_CINEMATIC },
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.98,
    transition: { duration: 0.14, ease: EASE_EXIT },
  },
};
