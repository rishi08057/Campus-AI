"use client";

import React, { useMemo, useSyncExternalStore } from "react";
import { motion, type Variants } from "framer-motion";
import { useReducedMotion } from "./useReducedMotion";
import { useLoaderReady } from "./useLoaderReady";

export interface RevealTextProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  amount?: number;
  immediate?: boolean;
}

interface TextToken {
  word: string;
  className?: string;
}

const DEFAULT_EASE = [0.16, 1, 0.3, 1] as const;
const emptySubscribe = () => () => {};

function extractTokens(node: React.ReactNode, inheritedClassName = ""): TextToken[] {
  const tokens: TextToken[] = [];
  React.Children.forEach(node, (child) => {
    if (child === null || child === undefined || typeof child === "boolean") {
      return;
    }
    if (typeof child === "string" || typeof child === "number") {
      const words = String(child).split(/\s+/).filter(Boolean);
      words.forEach((w) => {
        tokens.push({ word: w, className: inheritedClassName });
      });
    } else if (React.isValidElement(child)) {
      const childProps = child.props as { className?: string; children?: React.ReactNode };
      const childClass = [inheritedClassName, childProps.className].filter(Boolean).join(" ");
      const childTokens = extractTokens(childProps.children, childClass);
      tokens.push(...childTokens);
    }
  });
  return tokens;
}

export function RevealText({
  children,
  as: Component = "span",
  className = "",
  delay = 0,
  duration = 0.7,
  stagger = 0.05,
  amount = 0.25,
  immediate = false,
}: RevealTextProps) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isReady = useLoaderReady();
  const prefersReduced = useReducedMotion();

  const tokens = useMemo(() => extractTokens(children), [children]);

  // SSR / slow connection fallback: text is 100% visible immediately
  if (!mounted) {
    const Tag = Component as any;
    return <Tag className={className}>{children}</Tag>;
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

  const wordVariants: Variants = {
    hidden: {
      opacity: 0,
      y: prefersReduced ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReduced ? 0.3 : duration,
        ease: DEFAULT_EASE,
      },
    },
  };

  const MotionTag = motion[Component] as any;

  if (immediate) {
    return (
      <MotionTag
        className={className}
        variants={containerVariants}
        initial="hidden"
        animate={isReady ? "visible" : "hidden"}
      >
        {tokens.map((token, i) => (
          <motion.span
            key={i}
            className={`inline-block mr-[0.25em] ${token.className || ""}`}
            variants={wordVariants}
          >
            {token.word}
          </motion.span>
        ))}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView={isReady ? "visible" : undefined}
      viewport={{ amount, once: true }}
    >
      {tokens.map((token, i) => (
        <motion.span
          key={i}
          className={`inline-block mr-[0.25em] ${token.className || ""}`}
          variants={wordVariants}
        >
          {token.word}
        </motion.span>
      ))}
    </MotionTag>
  );
}
