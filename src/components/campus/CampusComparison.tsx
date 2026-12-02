"use client";

import React from "react";

export function CampusComparison() {
  const rows = [
    {
      feature: "Event Discovery",
      traditional: "Cluttered bulletin boards, expired links, missed flyers",
      campusAI: "Search, category filtering & interest-matched event recommendations",
    },
    {
      feature: "Ticket Passport & Verification",
      traditional: "Manual paper printouts, slow spreadsheets, lost confirmations",
      campusAI: "SVG QR ticket wallet paired with webcam door check-in scanner",
    },
    {
      feature: "Academic & Policy Guidance",
      traditional: "Hunting through long PDFs, conflicting advice, office queues",
      campusAI: "Conversational campus support workspace saved by session",
    },
    {
      feature: "Placement & Interview Prep",
      traditional: "Fragmented resume notes, unorganized prep links",
      campusAI: "Dedicated career hub linking mock drills & chat terminal prompts",
    },
    {
      feature: "Student Wellness Support",
      traditional: "Waiting until burnout peaks with zero calming tools at hand",
      campusAI: "Client-side 4-4-4 breathing pacer & browser Web Audio tones",
    },
  ];

  return (
    <section className="relative py-24 border-t border-[var(--border-default)]" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-default)] surface-glass text-mono text-[11px] mb-4 shadow-sm select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span>SYSTEM CONTRAST</span>
            <span className="text-[var(--text-faint)]">•</span>
            <span>PAPER AUDIT SCORECARD</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            Traditional friction vs. Living Paper velocity.
          </h2>

          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-xl mx-auto">
            See how CampusAI removes university administrative overhead across every domain.
          </p>
        </div>

        {/* Scorecard Table */}
        <div className="max-w-5xl mx-auto surface rounded-3xl border border-[var(--border-default)] shadow-2xl overflow-hidden paper-crease">
          <div
            className="overflow-x-auto"
            role="region"
            aria-label="Traditional campus friction vs Living Paper comparison table"
            tabIndex={0}
          >
            <table className="w-full min-w-[580px] text-left border-collapse">
              <thead>
                <tr className="bg-[var(--bg-elevated)] border-b border-[var(--border-default)] text-mono text-xs text-[var(--text-muted)]">
                  <th className="py-4 px-4 sm:px-6 font-bold">CAPABILITY</th>
                  <th className="py-4 px-4 sm:px-6 font-bold text-rose-700 dark:text-rose-400">
                    TRADITIONAL CAMPUS FRICTION
                  </th>
                  <th className="py-4 px-4 sm:px-6 font-bold text-emerald-700 dark:text-emerald-400">
                    CAMPUSAI LIVING PAPER
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-default)] text-xs sm:text-sm">
                {rows.map((row) => (
                  <tr key={row.feature} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 sm:py-5 px-4 sm:px-6 font-display font-bold text-[var(--text-primary)] whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td className="py-4 sm:py-5 px-4 sm:px-6 text-[var(--text-secondary)] leading-relaxed">
                      <span className="text-rose-700 dark:text-rose-400 font-bold mr-2 select-none" aria-hidden="true">✕</span>
                      <span className="sr-only">Unsupported: </span>
                      {row.traditional}
                    </td>
                    <td className="py-4 sm:py-5 px-4 sm:px-6 font-medium text-[var(--text-primary)] leading-relaxed bg-[var(--agent-event-soft)]/20">
                      <span className="text-emerald-700 dark:text-emerald-400 font-bold mr-2 select-none" aria-hidden="true">✓</span>
                      <span className="sr-only">Supported: </span>
                      {row.campusAI}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
