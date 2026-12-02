"use client";

import React, { useSyncExternalStore } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { useReducedMotion } from "./useReducedMotion";
import { useLoaderReady } from "./useLoaderReady";

export interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  scale?: number;
  delay?: number;
  duration?: number;
  amount?: number;
  className?: string;
  immediate?: boolean;
}

const DEFAULT_EASE = [0.16, 1, 0.3, 1] as const;
const emptySubscribe = () => () => {};

export function Reveal({
  children,
  direction = "up",
  distance = 32,
  scale,
  delay = 0,
  duration = 0.7,
  amount = 0.25,
  className = "",
  immediate = false,
  ...rest
}: RevealProps) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isReady = useLoaderReady();
  const prefersReduced = useReducedMotion();

  // Before hydration, render plain div with no hidden styles so content is visible
  if (!mounted) {
    return <div className={className}>{children}</div>;
  }

  // If reduced motion is preferred, use a simple fade
  if (prefersReduced) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0 }}
        animate={isReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3, delay }}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  // Determine starting transform offsets
  let x = 0;
  let y = 0;
  if (direction === "up") y = distance;
  else if (direction === "down") y = -distance;
  else if (direction === "left") x = distance;
  else if (direction === "right") x = -distance;

  const initialVariant = {
    opacity: 0,
    x,
    y,
    scale: scale ?? 1,
  };

  const visibleVariant = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration,
      delay,
      ease: DEFAULT_EASE,
    },
  };

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={initialVariant}
        animate={isReady ? visibleVariant : initialVariant}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={initialVariant}
      whileInView={isReady ? visibleVariant : undefined}
      viewport={{ amount, once: true }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
