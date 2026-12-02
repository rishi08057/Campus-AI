"use client";

import React, { useEffect, useRef } from "react";
import { registerPointerTarget, useMotionCapabilities } from "@/lib/perf";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  spotlightSize?: number;
  style?: React.CSSProperties;
}

/**
 * Card with cursor-following radial-gradient spotlight highlight.
 * Uses the shared delegated pointer manager with cached rects and updates ONLY
 * the leaf overlay div (zero parent CSS variable cascades, zero React re-renders).
 * Never swaps DOM wrappers on tier downgrade so children never remount.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "var(--accent-soft)",
  spotlightSize = 320,
  style = {},
}: SpotlightCardProps) {
  const { tier, reduced, coarse } = useMotionCapabilities();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const isEnabled = tier === "high" && !reduced && !coarse;

  useEffect(() => {
    const card = cardRef.current;
    const overlay = overlayRef.current;
    if (!card || !overlay || !isEnabled) {
      if (overlay) overlay.style.opacity = "0";
      return;
    }

    return registerPointerTarget(card, {
      onEnter: () => {
        overlay.style.opacity = "1";
      },
      onMove: (localX, localY) => {
        overlay.style.setProperty("--spotlight-x", `${localX}px`);
        overlay.style.setProperty("--spotlight-y", `${localY}px`);
      },
      onLeave: () => {
        overlay.style.opacity = "0";
      },
    });
  }, [isEnabled]);

  return (
    <div
      ref={cardRef}
      style={style}
      className={`surface relative rounded-2xl overflow-hidden ${className}`}
    >
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-200 z-10"
        style={
          {
            opacity: 0,
            "--spotlight-x": "50%",
            "--spotlight-y": "50%",
            "--spotlight-color": spotlightColor,
            "--spotlight-size": `${spotlightSize}px`,
            background:
              "radial-gradient(var(--spotlight-size) circle at var(--spotlight-x) var(--spotlight-y), var(--spotlight-color), transparent 60%)",
          } as React.CSSProperties
        }
      />
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
}
