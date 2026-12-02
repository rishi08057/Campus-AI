"use client";

import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { registerPointerTarget, useMotionCapabilities } from "@/lib/perf";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  style?: React.CSSProperties;
}

/**
 * 3D Parallax Tilt Card (Max 6 degrees) driven via the shared delegated pointer manager.
 * Keeps a single stable DOM tree across tier changes so children NEVER remount on downgrade.
 */
export function TiltCard({
  children,
  className = "",
  maxTilt = 6,
  style = {},
}: TiltCardProps) {
  const { tier, reduced, coarse } = useMotionCapabilities();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 350, damping: 25 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), springConfig);

  const isEnabled = tier === "high" && !reduced && !coarse && maxTilt > 0;

  useEffect(() => {
    const el = cardRef.current;
    if (!el || !isEnabled) {
      x.set(0);
      y.set(0);
      return;
    }

    return registerPointerTarget(el, {
      onMove: (localX, localY, rect) => {
        const w = rect.width || 1;
        const h = rect.height || 1;
        x.set(localX / w - 0.5);
        y.set(localY / h - 0.5);
      },
      onLeave: () => {
        x.set(0);
        y.set(0);
      },
    });
  }, [isEnabled, x, y]);

  return (
    <div style={{ perspective: 1000 }} className="block w-full min-w-0">
      <motion.div
        ref={cardRef}
        style={{
          rotateX: isEnabled ? rotateX : 0,
          rotateY: isEnabled ? rotateY : 0,
          ...style,
        }}
        className={`min-w-0 ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
