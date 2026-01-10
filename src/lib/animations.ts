/**
 * Framer Motion Animation Presets
 * Centralized animation configurations for consistent, high-quality motion design
 */

import { Variants } from 'framer-motion';

/**
 * Container animations - for parent elements that orchestrate child animations
 */
export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

/**
 * Fade up animation - smooth entrance from below
 */
export const fadeUpVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 24,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1], // Custom easing (ease-out-expo)
    },
  },
};

/**
 * Fade in animation - simple opacity change
 */
export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
};

/**
 * Scale up animation - grows from center
 */
export const scaleUpVariants: Variants = {
  hidden: { 
    opacity: 0, 
    scale: 0.92,
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * Slide from left animation
 */
export const slideFromLeftVariants: Variants = {
  hidden: { 
    opacity: 0, 
    x: -40,
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * Slide from right animation
 */
export const slideFromRightVariants: Variants = {
  hidden: { 
    opacity: 0, 
    x: 40,
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * Card hover animation - subtle lift with shadow
 */
export const cardHoverVariants: Variants = {
  rest: { 
    y: 0, 
    scale: 1,
  },
  hover: { 
    y: -8, 
    scale: 1.02,
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * Button hover animation - subtle scale
 */
export const buttonHoverVariants: Variants = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: {
      duration: 0.2,
      ease: 'easeOut' as const,
    },
  },
  tap: { 
    scale: 0.98,
    transition: {
      duration: 0.1,
    },
  },
};

/**
 * Stat counter animation - numbers count up
 */
export const statCounterVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.34, 1.56, 0.64, 1], // Bounce easing
    },
  },
};

/**
 * Progress bar fill animation
 */
export const progressBarVariants: Variants = {
  hidden: { width: 0 },
  visible: (progress: number) => ({
    width: `${progress}%`,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.3,
    },
  }),
};

/**
 * Badge pulse animation - for notifications
 */
export const badgePulseVariants: Variants = {
  initial: { scale: 1, opacity: 1 },
  animate: {
    scale: [1, 1.1, 1],
    opacity: [1, 0.8, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

/**
 * Glow effect animation - for emphasis
 */
export const glowVariants: Variants = {
  rest: { 
    filter: 'brightness(1)',
  },
  hover: { 
    filter: 'brightness(1.05)',
    transition: {
      duration: 0.3,
    },
  },
};

/**
 * Rotating icon animation - for loading states
 */
export const rotateVariants: Variants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'linear',
    },
  },
};

/**
 * Shake animation - for errors or attention
 */
export const shakeVariants: Variants = {
  shake: {
    x: [-4, 4, -4, 4, 0],
    transition: {
      duration: 0.4,
    },
  },
};

/**
 * Modal/Dialog entrance animation
 */
export const modalVariants: Variants = {
  hidden: { 
    opacity: 0, 
    scale: 0.95,
    y: 20,
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    y: 20,
    transition: {
      duration: 0.2,
    },
  },
};

/**
 * Page transition animation
 */
export const pageTransitionVariants: Variants = {
  initial: { 
    opacity: 0,
    x: -20,
  },
  animate: { 
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: { 
    opacity: 0,
    x: 20,
    transition: {
      duration: 0.3,
    },
  },
};
