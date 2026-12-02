"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { frame, cancelFrame } from "framer-motion";
import { ENABLE_SMOOTH_SCROLL, useMotionCapabilities } from "@/lib/perf";

interface SmoothScrollProps {
  children: React.ReactNode;
}

/**
 * Lenis smooth scroll driven by Framer Motion's single rAF frame loop.
 * Enabled ONLY on desktop "high" tier when ENABLE_SMOOTH_SCROLL is true.
 * Never remounts children when quality tier changes; pauses on hidden tabs and destroys on unmount.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  const { tier, reduced, coarse } = useMotionCapabilities();
  const lenisRef = useRef<Lenis | null>(null);

  const shouldEnable = ENABLE_SMOOTH_SCROLL && tier === "high" && !reduced && !coarse;

  useEffect(() => {
    if (!shouldEnable) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      duration: 1.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      infinite: false,
    });

    lenisRef.current = lenis;

    const onFrame = (data: { delta: number; timestamp: number }) => {
      if (document.visibilityState === "visible") {
        lenis.raf(data.timestamp);
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        lenis.start();
      } else {
        lenis.stop();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    frame.update(onFrame, true);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      cancelFrame(onFrame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [shouldEnable]);

  return <>{children}</>;
}
