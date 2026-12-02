"use client";

import React from "react";

export function CampusComparison() {
  const rows = [
    {
      feature: "Event Discovery",
      traditional: "Cluttered bulletin boards, expired WhatsApp links, missed flyers",
      campusAI: "Semantic Gemini vector RAG matching your department & exact intent",
    },
    {
      feature: "Ticket Passport & Verification",
      traditional: "Manual paper printouts, slow Google Form rosters, lost confirmations",
      campusAI: "Instant SVG QR ticket with SHA-256 validity & sub-80ms door check-in",
    },
    {
      feature: "Academic & Policy Guidance",
      traditional: "Hunting through 80-page PDFs, conflicting advice, long office queues",
      campusAI: "Zero-hallucination handbook QA (§4.2) with exact verified citations",
    },
    {
      feature: "Placement & ATS Resume Audit",
      traditional: "Manual resume formatting, opaque cutoffs, missed corporate drives",
      campusAI: "Real-time ATS keyword score gauge & algorithmic mock interview coach",
    },
    {
      feature: "Student Wellness Support",
      traditional: "Stigmatized counseling lines, zero after-hours guidance",
      campusAI: "100% private 4-4-4 respiratory pacer & 40Hz binaural audio synthesizer",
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
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--bg-elevated)] border-b border-[var(--border-default)] text-mono text-xs text-[var(--text-muted)]">
                  <th className="py-4 px-6 font-bold">CAPABILITY</th>
                  <th className="py-4 px-6 font-bold text-rose-700 dark:text-rose-400">
                    TRADITIONAL CAMPUS FRICTION
                  </th>
                  <th className="py-4 px-6 font-bold text-emerald-700 dark:text-emerald-400">
                    CAMPUSAI LIVING PAPER
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-default)] text-xs sm:text-sm">
                {rows.map((row) => (
                  <tr key={row.feature} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
                    <td className="py-5 px-6 font-display font-bold text-[var(--text-primary)] whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td className="py-5 px-6 text-[var(--text-secondary)] leading-relaxed">
                      <span className="text-rose-700 dark:text-rose-400 font-bold mr-2 select-none" aria-hidden="true">✕</span>
                      <span className="sr-only">Unsupported: </span>
                      {row.traditional}
                    </td>
                    <td className="py-5 px-6 font-medium text-[var(--text-primary)] leading-relaxed bg-[var(--agent-event-soft)]/20">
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
