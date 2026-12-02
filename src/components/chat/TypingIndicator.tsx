"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/components/campus/fx/useReducedMotionSafe";

export function TypingIndicator() {
  const { shouldSimplifyMotion } = useReducedMotionSafe();

  return (
    <div className="flex w-full justify-start animate-fadeInUp">
      <div className="flex flex-col gap-1.5 max-w-[85%]">
        <span className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider px-1">
          RAG ASSISTANT // SYNTHESIZING
        </span>
        <div className="rounded-2xl rounded-tl-none border border-[var(--border-default)] surface-elevated px-4 py-3 sm:px-5 sm:py-3.5 shadow-xs">
          <div className="flex items-center gap-3">
            {/* Tactile Pencil / Scribble SVG */}
            <div className="relative flex h-5 w-8 items-center justify-center" aria-hidden="true">
              <svg
                width="32"
                height="16"
                viewBox="0 0 32 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="overflow-visible"
              >
                {/* Scribble ink line */}
                <motion.path
                  d="M2 12 Q 6 6, 10 12 T 18 12 T 26 12"
                  stroke="var(--agent-event)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  fill="none"
                  initial={shouldSimplifyMotion ? { pathLength: 1 } : { pathLength: 0.1, pathOffset: 0 }}
                  animate={
                    shouldSimplifyMotion
                      ? { pathLength: 1 }
                      : { pathLength: [0.2, 0.8, 0.2], pathOffset: [0, 0.8, 0] }
                  }
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                {/* Pencil nib dot */}
                {!shouldSimplifyMotion && (
                  <motion.circle
                    r="2"
                    fill="var(--agent-event)"
                    animate={{
                      cx: [4, 26, 4],
                      cy: [12, 12, 12],
                    }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </svg>
            </div>

            <p className="font-mono text-xs text-[var(--text-secondary)]">
              Inking response from campus knowledge vectors...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TypingIndicator;
