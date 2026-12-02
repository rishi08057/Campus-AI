"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "./useReducedMotionSafe";

interface StampProps {
  label: string;
  color?: string;
  rotation?: number;
  className?: string;
}

/**
 * Rubber ink stamp component ("VERIFIED", "APPROVED", "CONFIDENTIAL")
 * with slam spring animation, ink bleed, and subtle micro-shake.
 * Degrades to a static stamp when reduced-motion is active.
 */
export function Stamp({
  label,
  color = "var(--agent-event)",
  rotation = -8,
  className = "",
}: StampProps) {
  const { shouldSimplifyMotion } = useReducedMotionSafe();

  const stampContent = (
    <div
      className={`inline-flex items-center justify-center px-3.5 py-1 rounded-md border-2 border-dashed font-display font-black text-xs sm:text-sm tracking-widest uppercase select-none ${className}`}
      style={{
        borderColor: color,
        color: color,
        boxShadow: `0 0 12px ${color}33`,
        mixBlendMode: "var(--stamp-blend)" as React.CSSProperties["mixBlendMode"],
      }}
    >
      <span className="relative z-10">{label}</span>
    </div>
  );

  if (shouldSimplifyMotion) {
    return (
      <div style={{ transform: `rotate(${rotation}deg)` }} className="inline-block">
        {stampContent}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ scale: 2.2, opacity: 0, rotate: rotation - 15 }}
      whileInView={{ scale: 1, opacity: 1, rotate: rotation }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 450,
        damping: 18,
        mass: 0.6,
      }}
      className="inline-block cursor-default"
    >
      {stampContent}
    </motion.div>
  );
}
