"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import { DEFAULT_EASE } from "@/lib/motion";

interface InkUnderlineProps {
  color?: string;
  className?: string;
  delay?: number;
  duration?: number;
}

/**
 * Hand-drawn SVG underline that draws itself with stroke-dashoffset in the active agent color.
 * Degrades to a calm static underline under prefers-reduced-motion.
 */
export function InkUnderline({
  color = "var(--agent-event)",
  className = "",
  delay = 0.2,
  duration = 0.8,
}: InkUnderlineProps) {
  const { shouldSimplifyMotion } = useReducedMotionSafe();

  if (shouldSimplifyMotion) {
    return (
      <span
        className={`block h-[3px] w-full rounded-full mt-1 ${className}`}
        style={{ backgroundColor: color }}
      />
    );
  }

  return (
    <svg
      className={`w-full h-2.5 overflow-visible -mt-1 pointer-events-none ${className}`}
      viewBox="0 0 200 12"
      fill="none"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M2 7 C 50 2, 100 11, 150 4 C 175 1, 190 8, 198 6"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          pathLength: { duration, ease: DEFAULT_EASE, delay },
          opacity: { duration: 0.2, delay },
        }}
      />
    </svg>
  );
}
