"use client";

import React, { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { useReducedMotion } from "./useReducedMotion";
import { useLoaderReady } from "./useLoaderReady";

export interface AnimatedCounterProps {
  value: string;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function AnimatedCounter({
  value,
  duration = 1.5,
  className = "",
  style,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const isReady = useLoaderReady();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced || !isInView || !isReady) {
      el.textContent = value;
      return;
    }

    const dualMatch = value.match(/^(\d+)\s*(\/)\s*(\d+)$/);
    if (dualMatch) {
      const target1 = parseInt(dualMatch[1], 10);
      const target2 = parseInt(dualMatch[3], 10);
      let start: number | null = null;
      let frameId = 0;

      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / (duration * 1000), 1);
        const ease = 1 - Math.pow(1 - progress, 3);

        el.textContent = `${Math.round(target1 * ease)} / ${Math.round(target2 * ease)}`;
        if (progress < 1) {
          frameId = requestAnimationFrame(step);
        } else {
          el.textContent = value;
        }
      };

      frameId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(frameId);
    }

    const match = value.match(/^([^\d]*)(\d+)([^\d]*)$/);
    if (!match) return;

    const prefix = match[1] || "";
    const targetNum = parseInt(match[2], 10);
    const suffix = match[3] || "";

    let start: number | null = null;
    let frameId = 0;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / (duration * 1000), 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${prefix}${Math.round(targetNum * ease)}${suffix}`;

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        el.textContent = value;
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, isReady, value, duration, prefersReduced]);

  return (
    <span ref={ref} className={className} style={style}>
      {value}
    </span>
  );
}
