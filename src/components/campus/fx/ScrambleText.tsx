"use client";

import React, { useEffect, useRef } from "react";
import { useMotionCapabilities } from "@/lib/perf";

interface ScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
}

const GLYPHS = "01ABCDEFGHJKLMNPQRSTUVWXYZ#$&@!";

/**
 * 400ms single-pass cryptographic decode for mono micro-labels on first reveal.
 * Updates DOM textContent in throttled ~35ms steps with ZERO React re-renders.
 */
export function ScrambleText({
  text,
  className = "",
  duration = 400,
}: ScrambleTextProps) {
  const { tier, reduced } = useMotionCapabilities();
  const elementRef = useRef<HTMLSpanElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const hasScrambledRef = useRef(false);

  const simplify = reduced || tier === "low";

  useEffect(() => {
    const el = elementRef.current;
    const textEl = textRef.current;
    if (!el || !textEl) return;

    if (simplify || hasScrambledRef.current) {
      textEl.textContent = text;
      return;
    }

    let rafId: number | null = null;
    let cancelled = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasScrambledRef.current) {
          hasScrambledRef.current = true;
          observer.disconnect();
          const startTime = performance.now();
          let lastUpdate = 0;
          const length = text.length;

          const scramble = (currentTime: number) => {
            if (cancelled || document.visibilityState !== "visible") {
              textEl.textContent = text;
              return;
            }

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            if (progress >= 1) {
              textEl.textContent = text;
              rafId = null;
              return;
            }

            if (currentTime - lastUpdate >= 35) {
              lastUpdate = currentTime;
              const revealedCount = Math.floor(progress * length);
              let result = "";
              for (let i = 0; i < length; i++) {
                if (i < revealedCount) {
                  result += text[i];
                } else if (text[i] === " " || text[i] === "-" || text[i] === "•") {
                  result += text[i];
                } else {
                  result += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                }
              }
              textEl.textContent = result;
            }

            rafId = requestAnimationFrame(scramble);
          };

          rafId = requestAnimationFrame(scramble);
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
  }, [text, duration, simplify]);

  return (
    <span ref={elementRef} className={className} aria-label={text}>
      <span className="sr-only">{text}</span>
      <span ref={textRef} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
