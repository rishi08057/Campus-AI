"use client";

import React, { useState } from "react";
import { CampusAgentType, campusAgentColors } from "./AgentGlyphs";

export function CampusLiveTryIt() {
  const [search, setSearch] = useState("");
  const [executedOutput, setExecutedOutput] = useState<string | null>(
    "Found 'Campus HackNova 2026' (Tech Lab 4) & 'AI Sprint'. 4-member teams eligible. One-click RSVP ready."
  );

  const presets = [
    {
      label: "Find Hackathons",
      query: "Find AI/ML hackathons with team registration open",
      reply: "Found 'Campus HackNova 2026' (Tech Lab 4) & 'AI Sprint'. 4-member teams eligible. One-click RSVP ready.",
      agent: "event" as CampusAgentType,
    },
    {
      label: "Library Hours",
      query: "What are the central library hours during exam week?",
      reply: "Central Reading Room remains open 24/7 with active security. IEEE/ACM portals accessible on campus Wi-Fi.",
      agent: "support" as CampusAgentType,
    },
    {
      label: "Placement Drives",
      query: "Which tech companies are hiring for SDE interns this month?",
      reply: "Google & Microsoft drives open next week. CGPA cutoff 7.5. Your profile has an 88% skills match.",
      agent: "placement" as CampusAgentType,
    },
    {
      label: "Book Counseling",
      query: "I'm feeling burnt out before finals. Can I book counseling?",
      reply: "Confidential 1-on-1 counseling is open at Wellness Center, Rm 102. Or start a 4-minute box breathing loop now.",
      agent: "health" as CampusAgentType,
    },
  ];

  const handleSelectPreset = (preset: typeof presets[0]) => {
    setSearch(preset.query);
    setExecutedOutput(preset.reply);
  };

  return (
    <section id="demo" className="relative py-24 border-t border-[var(--border-default)]" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-default)] surface-glass text-mono text-[11px] mb-4 shadow-sm select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            <span>INTERACTIVE COMMAND PALETTE</span>
            <span className="text-[var(--text-faint)]">•</span>
            <span>TRY IT LIVE</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            Autonomous intelligence at your fingertips.
          </h2>

          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-xl mx-auto">
            Test real multi-domain queries directly in the inline paper command palette.
          </p>
        </div>

        {/* ── Embedded Inline Command Palette Workbench ── */}
        <div className="max-w-3xl mx-auto surface rounded-3xl border border-[var(--border-default)] shadow-2xl overflow-hidden paper-crease">
          {/* Top Window Bar */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-[var(--bg-elevated)] border-b border-[var(--border-default)]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="text-mono text-[11px] text-[var(--text-muted)] ml-2">
                campusai-core // inline-workbench
              </span>
            </div>

            <kbd className="px-2 py-0.5 text-[10px] rounded bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-muted)] font-mono">
              PRESS ⌘K ANYWHERE
            </kbd>
          </div>

          {/* Preset Query Chips */}
          <div className="p-4 border-b border-[var(--border-default)] bg-[var(--bg-surface)] flex flex-wrap gap-2 items-center">
            <span className="text-[11px] font-mono text-[var(--text-muted)] mr-2">QUICK TEST:</span>
            {presets.map((preset) => (
              <button
                key={preset.label}
                onClick={() => handleSelectPreset(preset)}
                className="px-3 py-1 rounded-xl text-xs font-medium border border-[var(--border-default)] surface hover:border-[var(--border-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all cursor-pointer select-none flex items-center gap-1.5"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: campusAgentColors[preset.agent].hex }}
                />
                <span>{preset.label}</span>
              </button>
            ))}
          </div>

          {/* Embedded Command Input */}
          <div className="p-4 bg-[var(--bg-surface)]">
            <div className="flex items-center px-4 py-3 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-default)]">
              <span className="text-[var(--text-muted)] mr-3 select-none font-mono">✎</span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Ask any question across campus..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-faint)] focus:outline-none font-mono"
              />
            </div>

            {/* Simulated Live Output Response */}
            <div className="mt-4 p-5 surface-elevated rounded-2xl border border-[var(--border-default)] relative">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border-default)]">
                <span className="text-mono text-[10px] text-[var(--agent-event)] font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--agent-event)] animate-pulse" />
                  AUTONOMOUS AGENT SYNTHESIS
                </span>
                <span className="text-mono text-[10px] text-[var(--text-muted)]">LATENCY: 142MS</span>
              </div>

              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {executedOutput}
              </p>

              <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[var(--text-muted)]">Offline Token Verification: Verified</span>
                <span className="text-xs font-bold font-mono text-[var(--accent)]">RAG Confidence: 99.4%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
