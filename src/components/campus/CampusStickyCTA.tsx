"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SPRING_BOUNCE } from "@/lib/motion";
import { useMotionCapabilities, useScrollThreshold } from "@/lib/perf";

export function CampusStickyCTA() {
  const visible = useScrollThreshold(650);
  const { reduced, tier } = useMotionCapabilities();
  const simplify = reduced || tier === "low";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={simplify ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={simplify ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={simplify ? { duration: 0.01 } : SPRING_BOUNCE}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 select-none"
        >
          <div className="surface-glass rounded-full border border-[var(--border-default)] shadow-2xl p-1.5 pl-4 pr-1.5 flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--agent-event)] animate-pulse" />
              <span className="font-display font-bold text-xs text-[var(--text-primary)] hidden sm:inline">
                CampusAI Ecosystem
              </span>
            </div>

            <span className="text-[var(--text-faint)] hidden sm:inline">•</span>

            <span className="text-[11px] font-mono text-[var(--text-muted)]">
              4 Specialists Active
            </span>

            <Link
              href="/signup"
              className="btn-primary px-4 py-1.5 text-xs font-semibold rounded-full shadow-md shadow-purple-500/20"
            >
              Get Free Pass →
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
