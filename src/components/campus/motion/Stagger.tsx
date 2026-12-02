"use client";

import React, { useSyncExternalStore } from "react";
import { motion, type HTMLMotionProps, type Variants } from "framer-motion";
import { useReducedMotion } from "./useReducedMotion";
import { useLoaderReady } from "./useLoaderReady";

export interface StaggerProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  stagger?: number;
  delay?: number;
  amount?: number;
  className?: string;
  immediate?: boolean;
}

const DEFAULT_EASE = [0.16, 1, 0.3, 1] as const;
const emptySubscribe = () => () => {};

export function Stagger({
  children,
  stagger = 0.08,
  delay = 0,
  amount = 0.25,
  className = "",
  immediate = false,
  ...rest
}: StaggerProps) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isReady = useLoaderReady();
  const prefersReduced = useReducedMotion();

  if (!mounted) {
    return <div className={className}>{children}</div>;
  }

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReduced ? 0 : stagger,
        delayChildren: delay,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        className={className}
        variants={containerVariants}
        initial="hidden"
        animate={isReady ? "visible" : "hidden"}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView={isReady ? "visible" : undefined}
      viewport={{ amount, once: true }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  scale?: number;
  y?: number;
  x?: number;
  duration?: number;
}

export function StaggerItem({
  children,
  className = "",
  scale = 1,
  y = 32,
  x = 0,
  duration = 0.7,
  ...rest
}: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: prefersReduced ? 0 : y,
      x: prefersReduced ? 0 : x,
      scale: prefersReduced ? 1 : scale,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration: prefersReduced ? 0.3 : duration,
        ease: DEFAULT_EASE,
      },
    },
  };

  return (
    <motion.div className={className} variants={itemVariants} {...rest}>
      {children}
    </motion.div>
  );
}
