"use client";

import React, { useEffect, useRef } from "react";
import { useMotionCapabilities } from "@/lib/perf";

interface OdometerProps {
  value: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

/**
 * Tabular figure rolling odometer counter.
 * Updates DOM textContent directly during rAF to prevent React re-renders on every frame.
 * Preserves final formatted number in aria-label and sr-only; degrades to static under reduced motion or low tier.
 */
export function Odometer({
  value,
  className = "",
  prefix = "",
  suffix = "",
  duration = 900,
}: OdometerProps) {
  const { tier, reduced } = useMotionCapabilities();
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  const simplify = reduced || tier === "low";
  const formattedFinal = `${prefix}${value.toLocaleString()}${suffix}`;

  useEffect(() => {
    const el = containerRef.current;
    const textEl = textRef.current;
    if (!el || !textEl) return;

    if (simplify) {
      textEl.textContent = formattedFinal;
      return;
    }

    if (hasAnimatedRef.current) {
      textEl.textContent = formattedFinal;
      return;
    }

    let rafId: number | null = null;
    let cancelled = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          observer.disconnect();
          const startTime = performance.now();

          const step = (currentTime: number) => {
            if (cancelled || document.visibilityState !== "visible") {
              textEl.textContent = formattedFinal;
              return;
            }

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(value * easeOut);

            textEl.textContent = `${prefix}${current.toLocaleString()}${suffix}`;

            if (progress < 1) {
              rafId = requestAnimationFrame(step);
            } else {
              textEl.textContent = formattedFinal;
              rafId = null;
            }
          };

          rafId = requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [value, prefix, suffix, duration, formattedFinal, simplify]);

  return (
    <span
      ref={containerRef}
      className={`tnum ${className}`}
      aria-label={formattedFinal}
    >
      <span className="sr-only">{formattedFinal}</span>
      <span ref={textRef} aria-hidden="true">
        {formattedFinal}
      </span>
    </span>
  );
}
