"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PLACEHOLDER_CAMPUS_ACTIVITIES } from "@/lib/placeholderStats";
import { useMotionCapabilities } from "@/lib/perf";
import { campusAgentColors } from "./AgentGlyphs";

export function CampusLiveTicker() {
  const { tier, reduced } = useMotionCapabilities();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const simplify = reduced || tier === "low";

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? true);
      },
      { rootMargin: "80px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || simplify) return;

    const interval = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setCurrentIndex((prev) => (prev + 1) % PLACEHOLDER_CAMPUS_ACTIVITIES.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [isInView, simplify]);

  const current = PLACEHOLDER_CAMPUS_ACTIVITIES[currentIndex];
  const agentColor = campusAgentColors[current.agent]?.hex || "#047857";

  return (
    <div
      ref={containerRef}
      className="w-full border-y border-[var(--border-default)] surface-elevated py-2.5 px-4 overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-2 w-2">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ backgroundColor: agentColor }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ backgroundColor: agentColor }}
            />
          </span>
          <span className="text-mono text-[10px] text-[var(--text-primary)] font-bold tracking-wider">
            EXAMPLE ACTIVITY
          </span>
        </div>

        <div className="overflow-hidden h-5 flex items-center flex-1 justify-center sm:justify-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: simplify ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: simplify ? 0 : -10 }}
              transition={{ duration: simplify ? 0.01 : 0.3, ease: "easeOut" }}
              className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)] font-mono truncate"
            >
              <span className="font-bold text-[var(--text-primary)]">{current.roleLabel}</span>
              <span>{current.action}</span>
              <span className="font-bold" style={{ color: agentColor }}>
                {current.target}
              </span>
              <span className="text-[10px] text-[var(--text-muted)] ml-1">({current.workflowTag})</span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hidden md:flex items-center gap-1.5 text-mono text-[10px] text-[var(--text-muted)] shrink-0">
          <span>PREVIEW WORKFLOWS:</span>
          <span className="text-[var(--agent-event)] font-bold">4 AGENTS</span>
        </div>
      </div>
    </div>
  );
}
