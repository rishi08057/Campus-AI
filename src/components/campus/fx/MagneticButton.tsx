"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useSpring } from "framer-motion";
import { registerPointerTarget, useMotionCapabilities } from "@/lib/perf";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  showArrow?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

/**
 * Magnetic button that springs toward the cursor on "high" tier fine-pointer devices.
 * Uses the shared delegated pointer manager and keeps a single DOM wrapper across tier changes.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  variant = "primary",
  showArrow = false,
  disabled = false,
  type = "button",
}: MagneticButtonProps) {
  const { tier, reduced, coarse } = useMotionCapabilities();
  const buttonRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useSpring(0, { stiffness: 350, damping: 20 });
  const y = useSpring(0, { stiffness: 350, damping: 20 });

  const isMagnetic = tier === "high" && !reduced && !coarse && !disabled;

  useEffect(() => {
    const el = buttonRef.current;
    if (!el || !isMagnetic) {
      x.set(0);
      y.set(0);
      setIsHovered(false);
      return;
    }

    return registerPointerTarget(el, {
      onEnter: () => setIsHovered(true),
      onMove: (localX, localY, rect) => {
        const distanceX = (localX - rect.width / 2) * 0.28;
        const distanceY = (localY - rect.height / 2) * 0.28;
        x.set(distanceX);
        y.set(distanceY);
      },
      onLeave: () => {
        x.set(0);
        y.set(0);
        setIsHovered(false);
      },
    });
  }, [isMagnetic, x, y]);

  const content = (
    <div className="relative flex items-center justify-center gap-2 z-10">
      <span>{children}</span>
      {showArrow && (
        <span
          className="inline-block transition-transform duration-150"
          style={{ transform: isHovered ? "translateX(4px)" : "translateX(0px)" }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </span>
      )}

      {/* Pencil Scribble SVG Highlight on Hover */}
      {isMagnetic && (
        <svg
          className={`pointer-events-none absolute -bottom-1 left-0 w-full h-[6px] transition-opacity duration-200 ${
            isHovered ? "opacity-90" : "opacity-0"
          }`}
          viewBox="0 0 100 6"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M2 4 C 20 1, 40 5, 60 2 C 80 5, 95 2, 98 4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );

  const baseClass =
    variant === "primary"
      ? `btn-primary relative inline-flex items-center justify-center select-none ${className}`
      : variant === "secondary"
      ? `btn-secondary relative inline-flex items-center justify-center select-none ${className}`
      : `relative inline-flex items-center justify-center select-none ${className}`;

  return (
    <motion.div
      ref={buttonRef}
      style={isMagnetic ? { x, y } : undefined}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={baseClass} onClick={onClick}>
          {content}
        </Link>
      ) : (
        <button
          type={type}
          disabled={disabled}
          onClick={onClick}
          className={baseClass}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}
