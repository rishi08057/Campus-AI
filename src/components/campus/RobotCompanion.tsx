"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence, type MotionValue } from "framer-motion";
import { CampusAgentType, campusAgentColors } from "./AgentGlyphs";
import { SparkyFallback } from "./SparkyFallback";
import { markSparkyReady, useMotionCapabilities } from "@/lib/perf";
import { useKonamiCode } from "./fx/useKonamiCode";
import { SPRING_BOUNCE } from "@/lib/motion";

// Lazy-load Three.js WebGL canvas (zero SSR, mounts only in hero when tier !== "low")
const SparkyCanvas = dynamic(() => import("./SparkyCanvas"), {
  ssr: false,
  loading: () => <SparkyFallback size="hero" />,
});

export interface RobotCompanionProps {
  size?: "hero" | "docked";
  activeAgent?: CampusAgentType;
  scrollVelocity?: number | MotionValue<number>;
  className?: string;
  onAgentClick?: (agent: CampusAgentType) => void;
}

/**
 * RobotCompanion — Star Companion droid Sparky.
 * Enforces strictly ONE WebGL context:
 * - "hero" mode mounts SparkyCanvas on high/medium tiers (DPR 1.5 high, 1.0 medium).
 * - "docked" mode and "low" tier / reduced-motion always render vector SparkyFallback.
 */
export function RobotCompanion({
  size = "hero",
  activeAgent = "event",
  scrollVelocity = 0,
  className = "",
  onAgentClick,
}: RobotCompanionProps) {
  const { tier, lowPower, reduced } = useMotionCapabilities();
  const [hasWebGLError, setHasWebGLError] = useState(false);
  const [showSpeechBubble, setShowSpeechBubble] = useState(false);
  const [konamiUnlocked, setKonamiUnlocked] = useState(false);

  useKonamiCode(() => {
    setKonamiUnlocked(true);
    setShowSpeechBubble(true);
  });

  useEffect(() => {
    if (size === "docked") {
      const timer = setTimeout(() => setShowSpeechBubble(true), 1800);
      return () => clearTimeout(timer);
    }
  }, [size]);

  const currentColor = campusAgentColors[activeAgent]?.hex || "#047857";
  const shouldUseFallback = tier === "low" || lowPower || reduced || hasWebGLError;

  useEffect(() => {
    if (size === "hero" && shouldUseFallback) {
      markSparkyReady();
    }
  }, [size, shouldUseFallback]);

  if (size === "docked") {
    return (
      <div
        className={`fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end max-w-[calc(100%-2rem)] pb-[env(safe-area-inset-bottom)] ${className}`}
      >
        <AnimatePresence>
          {showSpeechBubble && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={reduced ? { duration: 0.01 } : SPRING_BOUNCE}
              className="mb-3 p-3.5 rounded-2xl surface-glass border border-[var(--border-default)] shadow-xl shadow-stone-900/10 w-full max-w-[260px] text-left relative"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-mono text-[10px] text-[var(--accent)] font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
                  {konamiUnlocked ? "🎮 EASTER EGG UNLOCKED" : "SPARKY ONLINE"}
                </span>
                <button
                  type="button"
                  onClick={() => setShowSpeechBubble(false)}
                  className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center text-[var(--text-faint)] hover:text-[var(--text-primary)] text-xs cursor-pointer rounded-lg"
                  aria-label="Dismiss speech bubble"
                >
                  ✕
                </button>
              </div>

              {konamiUnlocked ? (
                <div className="space-y-1">
                  <p className="text-xs font-bold text-amber-700 dark:text-amber-400">
                    🤸 Sparky performed a celebratory 360° backflip!
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    +30 Campus Intelligence energy cells granted to your node.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Need an event pass, handbook QA, or placement radar? Click an agent or press{" "}
                  <kbd className="px-1 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-default)] text-[10px] font-mono">
                    ⌘K
                  </kbd>
                </p>
              )}

              <div className="flex items-center gap-2 mt-2.5 pt-2 border-t border-[var(--border-default)]">
                {(["event", "support", "placement", "health"] as CampusAgentType[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onAgentClick?.(key)}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] hover:scale-110 transition-transform cursor-pointer"
                    style={{ backgroundColor: `${campusAgentColors[key].hex}22`, color: campusAgentColors[key].hex }}
                    aria-label={`Switch to ${key} agent`}
                    title={`Switch to ${key} agent`}
                  >
                    ●
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setShowSpeechBubble(!showSpeechBubble)}
          className={`relative cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 rounded-2xl ${
            konamiUnlocked ? "rotate-[-10deg]" : ""
          }`}
          aria-expanded={showSpeechBubble}
          aria-label="Toggle Sparky assistant dialogue"
        >
          <SparkyFallback size="docked" activeAgent={activeAgent} />
        </button>
      </div>
    );
  }

  return (
    <div className={`relative flex flex-col items-center justify-center w-full max-w-full select-none ${className}`}>
      {shouldUseFallback ? (
        <SparkyFallback size="hero" activeAgent={activeAgent} />
      ) : (
        <SparkyCanvas
          size="hero"
          activeAgent={activeAgent}
          scrollVelocity={scrollVelocity}
          maxDpr={tier === "medium" ? 1 : 1.5}
          onError={() => setHasWebGLError(true)}
          className="w-[260px] h-[274px] min-[390px]:w-[340px] min-[390px]:h-[360px] sm:w-[380px] sm:h-[400px] max-w-full"
        />
      )}

      <div className="absolute -bottom-2 px-3 py-1 rounded-full surface-glass border border-[var(--border-default)] text-mono text-[10px] shadow-sm flex items-center gap-2 max-w-[calc(100%-1rem)]">
        <span
          className="w-2 h-2 rounded-full shrink-0 animate-pulse transition-colors duration-300"
          style={{ backgroundColor: currentColor }}
        />
        <span className="capitalize truncate">{activeAgent} Agent Prop Ready</span>
      </div>
    </div>
  );
}
