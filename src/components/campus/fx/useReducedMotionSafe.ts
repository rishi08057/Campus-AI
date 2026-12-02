"use client";

import { useMotionCapabilities, type QualityTier } from "@/lib/perf";

export interface MotionEnvironment {
  reduced: boolean;
  coarse: boolean;
  lowPower: boolean;
  tier: QualityTier;
  shouldSimplifyMotion: boolean;
}

/**
 * SSR-safe hook backed by the shared perf.ts capability/tier store.
 * Exposes reduced-motion, coarse-pointer, lowPower, and active QualityTier.
 */
export function useReducedMotionSafe(): MotionEnvironment {
  const { tier, reduced, coarse, lowPower } = useMotionCapabilities();
  return {
    reduced,
    coarse,
    lowPower,
    tier,
    shouldSimplifyMotion: reduced || coarse || tier === "low",
  };
}
