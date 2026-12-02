"use client";

import React from "react";
import { useMotionCapabilities } from "@/lib/perf";

interface PaperCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "surface" | "elevated" | "perforated" | "pinned" | "washi";
  tiltAngle?: number; // e.g. -0.6 or 0.6 deg
  crease?: boolean;
  style?: React.CSSProperties;
}

/**
 * Authentic "Living Paper" sheet primitive with layered warm shadows,
 * subtle organic micro-rotations, and tactile washi-tape/push-pin elements.
 * Keeps a single stable DOM node across quality tiers.
 */
export function PaperCard({
  children,
  className = "",
  variant = "surface",
  tiltAngle = 0,
  crease = false,
  style = {},
}: PaperCardProps) {
  const { tier, reduced } = useMotionCapabilities();
  const simplify = reduced || tier === "low";

  const variantClass =
    variant === "elevated"
      ? "surface-elevated"
      : variant === "perforated"
      ? "surface ticket-notch perforation-line"
      : "surface";

  const creaseClass = crease ? "paper-crease" : "";

  const transformStyle =
    !simplify && tiltAngle !== 0 ? { transform: `rotate(${tiltAngle}deg)` } : {};

  return (
    <div
      className={`${variantClass} ${creaseClass} rounded-2xl relative ${
        simplify ? "" : "transition-transform duration-200 hover:rotate-0"
      } ${className}`}
      style={{
        ...transformStyle,
        ...style,
      }}
    >
      {!simplify && variant === "washi" && (
        <div className="washi-tape top-[-7px] left-1/2 -translate-x-1/2 w-16" />
      )}

      {!simplify && variant === "pinned" && (
        <div className="absolute top-2.5 right-3 w-3 h-3 rounded-full bg-rose-500 shadow-sm shadow-black/20 ring-2 ring-white dark:ring-black pointer-events-none z-20" />
      )}

      {children}
    </div>
  );
}
