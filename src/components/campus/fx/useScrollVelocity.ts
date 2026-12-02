"use client";

import { useScroll, useVelocity, useTransform, useSpring, type MotionValue } from "framer-motion";
import { useMotionCapabilities } from "@/lib/perf";

export interface ScrollVelocityResult {
  scrollY: MotionValue<number>;
  scrollVelocity: MotionValue<number>;
  velocityFactor: MotionValue<number>;
  isActive: boolean;
}

/**
 * Tracks scroll velocity via Framer Motion MotionValues with ZERO React state re-renders.
 */
export function useScrollVelocity(): ScrollVelocityResult {
  const { tier, reduced } = useMotionCapabilities();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  return {
    scrollY,
    scrollVelocity: smoothVelocity,
    velocityFactor,
    isActive: !reduced && tier !== "low",
  };
}
