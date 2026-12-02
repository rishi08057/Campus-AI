"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MagneticButton } from "./fx/MagneticButton";
import { useReducedMotionSafe } from "./fx/useReducedMotionSafe";
import { SPRING_BOUNCE } from "@/lib/motion";

export function CampusCTA() {
  const { reduced } = useReducedMotionSafe();
  const [isTorn, setIsTorn] = useState(false);

  const toggleTear = () => {
    setIsTorn((prev) => !prev);
  };

  return (
    <section className="relative py-28 border-t border-[var(--border-default)] overflow-x-clip" style={{ backgroundColor: "var(--bg-canvas)" }}>
      {/* Background Ink-Bleed Ambient (Pre-feathered radial gradient, zero CSS filter blur) */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(680px,100%)] h-[380px] rounded-full opacity-18 mix-blend-multiply dark:mix-blend-screen"
        style={{
          background: "radial-gradient(closest-side, var(--accent-from) 0%, var(--accent-to) 45%, transparent 100%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Label Chip */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-default)] surface-glass text-mono text-[11px] mb-6 shadow-sm select-none">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
          <span>JOIN YOUR CAMPUS HUB</span>
          <span className="text-[var(--text-faint)]">•</span>
          <span>AUTONOMOUS STUDENT NETWORK</span>
        </div>

        {/* Oversized Headline */}
        <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.035em] leading-[1.04] text-[var(--text-primary)]">
          Tear your pass.
          <br />
          Step into the future.
        </h2>

        <p className="mt-5 text-base sm:text-lg max-w-xl mx-auto leading-relaxed text-[var(--text-secondary)]">
          Instant entry passes, 24/7 academic handbook QA, placement radar, and student wellness on living paper.
        </p>

        {/* Always Visible Primary Call-to-Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            href="/signup"
            variant="primary"
            showArrow
            className="px-8 py-3.5 text-sm font-semibold shadow-lg shadow-purple-500/25"
          >
            Create Free Student Account
          </MagneticButton>

          <MagneticButton
            href="/login"
            variant="secondary"
            className="px-6 py-3.5 text-sm font-medium"
          >
            Student Log in →
          </MagneticButton>
        </div>

        {/* ── Optional Delighted Tearable Perforated Ticket Card ── */}
        <div className="mt-12 max-w-md mx-auto relative select-none">
          <div className="surface ticket-notch rounded-3xl border border-[var(--border-default)] shadow-2xl p-6 relative overflow-hidden paper-crease">
            {/* Washi Tape */}
            <div className="washi-tape top-[-7px] left-1/2 -translate-x-1/2 w-28" />

            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-default)]">
              <span className="text-mono text-[10px] text-[var(--accent)] font-bold">
                STUDENT PASSPORT #2026
              </span>
              <span className="text-[10px] font-mono text-[var(--text-muted)]">OPTIONAL SOUVENIR</span>
            </div>

            <div className="py-4 text-left">
              <div className="font-display font-extrabold text-base sm:text-lg text-[var(--text-primary)]">
                CampusAI All-Access Passport
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Admit One • Fall 2026 Semester Pass • 4 AI Specialists
              </p>
            </div>

            {/* Perforated Tear Line with Keyboard Support */}
            <div className="relative my-2 py-2 flex items-center justify-center">
              <div className="w-full border-b-2 border-dashed border-[var(--border-default)]" />
              <button
                type="button"
                onClick={toggleTear}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleTear();
                  }
                }}
                className="absolute min-h-[44px] px-4 py-2 rounded-full surface border border-[var(--border-default)] text-[10px] font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all cursor-pointer shadow-sm select-none inline-flex items-center"
                aria-pressed={isTorn}
                aria-label="Tear paper souvenir ticket perforation"
              >
                {isTorn ? "✓ PERFORATION TORN" : "✂ TEAR PERFORATION"}
              </button>
            </div>

            {/* Feedback badge */}
            <motion.div
              animate={{ opacity: isTorn ? 1 : 0.7, scale: isTorn ? 1.02 : 1 }}
              transition={reduced ? { duration: 0.01 } : SPRING_BOUNCE}
              className="pt-2 text-xs font-mono text-[var(--agent-event)] font-semibold"
            >
              {isTorn ? "🎉 Entry token verified! You're ready to explore." : "Click or press Space on the perforation"}
            </motion.div>
          </div>
        </div>

        {/* Organizer Link */}
        <div className="mt-8 text-xs font-mono text-[var(--text-muted)] flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1">
          <span>Campus event organizer?</span>
          <Link
            href="/agents/event/check-in"
            className="text-[var(--accent-to)] hover:underline font-semibold inline-flex items-center min-h-[44px] px-1"
          >
            Access Door QR Scanner →
          </Link>
          <span className="text-[10px] px-2 py-0.5 rounded-full border border-[var(--border-default)] surface text-[var(--text-muted)]">
            Sign in required
          </span>
        </div>
      </div>
    </section>
  );
}
