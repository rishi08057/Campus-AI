"use client";

import React, { useEffect, useState } from "react";
import { DEBUG_PERF, getForcedQualityParam, useQualityTier } from "@/lib/perf";

/**
 * Tiny development-only FPS + quality tier indicator (loaded client-side only).
 * Shows in dev when DEBUG_PERF is true or ?quality=high|medium|low is set.
 * Renders null in production.
 */
export function PerfDebugOverlay() {
  const tier = useQualityTier();
  const [fps, setFps] = useState<number>(60);

  const forcedParam = getForcedQualityParam();
  const shouldShow =
    process.env.NODE_ENV === "development" && (DEBUG_PERF || Boolean(forcedParam));

  useEffect(() => {
    if (!shouldShow) return;

    let frames = 0;
    let lastReport = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (document.visibilityState === "visible") {
        frames += 1;
        const elapsed = now - lastReport;
        if (elapsed >= 500) {
          setFps(Math.round((frames * 1000) / elapsed));
          frames = 0;
          lastReport = now;
        }
      } else {
        lastReport = now;
        frames = 0;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldShow]);

  if (!shouldShow) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed bottom-3 left-3 z-[9999] pointer-events-none px-2.5 py-1 rounded-full surface border border-[var(--border-default)] text-[10px] font-mono text-[var(--text-primary)] shadow-sm flex items-center gap-2"
    >
      <span>{fps} FPS</span>
      <span className="text-[var(--text-faint)]">•</span>
      <span className="uppercase font-bold text-[var(--accent)]">
        {tier}
        {forcedParam ? " (forced)" : ""}
      </span>
    </div>
  );
}
