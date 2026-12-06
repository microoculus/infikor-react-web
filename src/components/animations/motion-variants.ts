import type { Variants, Transition } from 'framer-motion';

/**
 * Standardized easing curves and transition durations
 * Curated for premium institutional and healthcare corporate design.
 */
export const smoothEase: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];

export const transitionDefaults: Transition = {
  duration: 0.55,
  ease: smoothEase,
};

export const transitionFast: Transition = {
  duration: 0.25,
  ease: 'easeOut',
};

export const transitionSlow: Transition = {
  duration: 0.75,
  ease: smoothEase,
};

/**
 * Section & Container Reveal Variants
 */
export const fadeInUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionDefaults,
  },
};

export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: transitionDefaults,
  },
};

export const fadeInScaleVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transitionDefaults,
  },
};

/**
 * Stagger Group Variants
 */
export const staggerContainerVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: smoothEase,
    },
  },
};

/**
 * Dropdown & Modal Transitions
 */
export const dropdownVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    y: -8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: -8,
    transition: {
      duration: 0.15,
      ease: 'easeIn',
    },
  },
};

export const drawerVariants: Variants = {
  hidden: {
    opacity: 0,
    height: 0,
  },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: {
      duration: 0.25,
      ease: smoothEase,
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.2,
      ease: 'easeInOut',
    },
  },
};
