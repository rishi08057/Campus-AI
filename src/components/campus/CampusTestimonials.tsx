"use client";

import React from "react";
import { motion } from "framer-motion";
import { PLACEHOLDER_TESTIMONIALS } from "@/lib/placeholderStats";
import { useMotionCapabilities } from "@/lib/perf";

export function CampusTestimonials() {
  const { tier, coarse, reduced } = useMotionCapabilities();
  const canDrag = tier === "high" && !coarse && !reduced;

  return (
    <section className="relative py-24 border-t border-[var(--border-default)]" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-default)] surface-glass text-mono text-[11px] mb-4 shadow-sm select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--agent-support)] animate-pulse" />
            <span>CAMPUS VOICES</span>
            <span className="text-[var(--text-faint)]">•</span>
            <span>TACTILE CORKBOARD ARCHIVE</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            Pinned reviews from across the quad.
          </h2>

          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-xl mx-auto">
            Real feedback from students, club presidents, and lab organizers. Pinned to tactile corkboard paper.
          </p>
        </div>

        {/* ── Corkboard Grid (Draggable on Desktop) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PLACEHOLDER_TESTIMONIALS.map((item) => (
            <motion.div
              key={item.id}
              drag={canDrag}
              dragConstraints={{ left: -20, right: 20, top: -20, bottom: 20 }}
              whileHover={canDrag ? { scale: 1.02, zIndex: 10 } : {}}
              data-draggable={canDrag ? "true" : undefined}
              className={`p-6 rounded-2xl border shadow-lg relative flex flex-col justify-between select-none ${
                canDrag ? "cursor-grab active:cursor-grabbing" : ""
              } ${
                item.type === "polaroid"
                  ? "surface border-[var(--border-default)]"
                  : "surface-elevated border-[var(--border-default)]"
              }`}
              style={{
                transform: `rotate(${item.rotation}deg)`,
              }}
            >
              {/* Push Pin or Washi Tape Decor */}
              {item.type === "polaroid" ? (
                <div className="washi-tape top-[-7px] left-1/2 -translate-x-1/2 w-16" />
              ) : (
                <div
                  className="absolute top-3 right-3 w-3 h-3 rounded-full shadow-sm ring-2 ring-white dark:ring-black pointer-events-none"
                  style={{ backgroundColor: item.avatarColor }}
                />
              )}

              <blockquote className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed mb-6 mt-1 italic font-medium">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-[var(--border-default)] flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-xs text-white shrink-0 shadow-sm"
                  style={{ backgroundColor: item.avatarColor }}
                >
                  {item.author[0]}
                </div>

                <div>
                  <div className="font-display font-bold text-xs text-[var(--text-primary)]">
                    {item.author}
                  </div>
                  <div className="text-[10px] font-mono text-[var(--text-muted)]">
                    {item.role} • {item.dept}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
