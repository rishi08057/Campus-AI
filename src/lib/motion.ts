/**
 * CampusAI Motion Tokens & Physics System
 * Apple/Linear-grade silky deceleration, tactile springs, and WCAG AAA motion safety.
 */

import type { Transition, Variants } from "framer-motion";

export const DEFAULT_EASE = [0.16, 1, 0.3, 1] as const;

export const SPRING_TACTILE = {
  type: "spring",
  stiffness: 320,
  damping: 28,
  mass: 0.8,
} as const;

export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 450,
  damping: 32,
  mass: 0.5,
} as const;

export const SPRING_BOUNCE = {
  type: "spring",
  stiffness: 400,
  damping: 18,
  mass: 0.8,
} as const;

export const SPRING_GENTLE = {
  type: "spring",
  stiffness: 180,
  damping: 24,
  mass: 1,
} as const;

export const REDUCED_TRANSITION: Transition = {
  duration: 0.001,
  ease: "linear",
};

export const FADE_UP_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: DEFAULT_EASE },
  },
};

export const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const STAGGER_ITEM: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: DEFAULT_EASE },
  },
};
