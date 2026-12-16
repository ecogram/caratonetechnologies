/**
 * Shared Framer Motion variants and timing constants for Caratone Technologies.
 * Rules:
 * - Durations stay between 0.3s and 0.7s with easeOut.
 * - Only transform (x, y, scale) and opacity are animated to prevent layout shifts.
 * - Viewport triggers play once (once: true, amount: 0.2).
 */

export const TIMING = {
  fast: 0.3,
  normal: 0.45,
  slow: 0.65,
  stagger: 0.1,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
};

/**
 * Section entrance: fade-in + slide-up (y: 30 -> 0 on desktop, 14 -> 0 on mobile).
 */
export function getSectionVariants({ isMobile = false, reduced = false } = {}) {
  const offset = reduced ? 0 : isMobile ? 14 : 30;
  return {
    hidden: { opacity: 0, y: offset },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduced ? 0.2 : 0.55,
        ease: 'easeOut',
      },
    },
  };
}

/**
 * Stagger container for card grids and hero elements (0.1s gap by default).
 */
export function getStaggerContainer({ stagger = TIMING.stagger, delayChildren = 0 } = {}) {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };
}

/**
 * Child item inside a staggered grid or hero sequence.
 */
export function getStaggerItem({ isMobile = false, reduced = false } = {}) {
  const offset = reduced ? 0 : isMobile ? 12 : 24;
  return {
    hidden: { opacity: 0, y: offset },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduced ? 0.2 : 0.45,
        ease: 'easeOut',
      },
    },
  };
}

/**
 * Route-level fade transition for AnimatePresence.
 */
export const pageTransitionVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
};

/**
 * Mobile navigation drawer slide + fade.
 */
export const mobileDrawerVariants = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
};

/**
 * Modal backdrop and panel variants.
 */
export const modalBackdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeOut' } },
};

export const modalPanelVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 8,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
};
