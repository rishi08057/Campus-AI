"use client";

import React, { useState } from "react";
import { CampusAgentType, campusAgentColors } from "./AgentGlyphs";

export function CampusLiveTryIt() {
  const [search, setSearch] = useState("");
  const [activeAgent, setActiveAgent] = useState<CampusAgentType>("event");
  const [executedOutput, setExecutedOutput] = useState<string>(
    "Sample Event Agent preview: search upcoming workshops or hackathons by topic, then RSVP to generate a QR ticket pass."
  );

  const presets = [
    {
      label: "Find Hackathons",
      query: "Find hackathons or technical workshops on campus",
      reply:
        "Sample Event Agent preview: search upcoming workshops or hackathons by topic, then RSVP to generate a QR ticket pass.",
      agent: "event" as CampusAgentType,
    },
    {
      label: "Handbook Help",
      query: "How do I ask about exam schedules or policies?",
      reply:
        "Sample Support Agent preview: use the chat terminal to query academic rules, faculty office hours, and campus building locations.",
      agent: "support" as CampusAgentType,
    },
    {
      label: "Placement Prep",
      query: "How can I prepare for technical interviews and drives?",
      reply:
        "Sample Placement Agent preview: review aptitude modules, mock interview prompts, and resume keyword checklists.",
      agent: "placement" as CampusAgentType,
    },
    {
      label: "Breathing Break",
      query: "I need a calming breathing break before exams",
      reply:
        "Sample Health Agent preview: open the 4-4-4 Box Breathing pacer and optional Web Audio sine-wave soundscapes.",
      agent: "health" as CampusAgentType,
    },
  ];

  const handleSelectPreset = (preset: (typeof presets)[0]) => {
    setSearch(preset.query);
    setActiveAgent(preset.agent);
    setExecutedOutput(preset.reply);
  };

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim().toLowerCase();
    if (!q) return;

    if (/(breath|stress|calm|audio|health|wellness|counsel|sleep|anxi)/.test(q)) {
      setActiveAgent("health");
      setExecutedOutput(presets[3].reply);
    } else if (/(job|intern|resume|ats|place|interview|career|drive|aptitude)/.test(q)) {
      setActiveAgent("placement");
      setExecutedOutput(presets[2].reply);
    } else if (/(library|exam|handbook|faculty|policy|office|wifi|rule|support)/.test(q)) {
      setActiveAgent("support");
      setExecutedOutput(presets[1].reply);
    } else {
      setActiveAgent("event");
      setExecutedOutput(presets[0].reply);
    }
  };

  return (
    <section id="demo" className="scroll-mt-20 relative py-24 border-t border-[var(--border-default)]" style={{ backgroundColor: "var(--bg-canvas)" }}>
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
            <span className="text-[11px] font-mono text-[var(--text-muted)] mr-1">QUICK TEST:</span>
            {presets.map((preset) => (
              <button
                type="button"
                key={preset.label}
                onClick={() => handleSelectPreset(preset)}
                className="min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium border border-[var(--border-default)] surface hover:border-[var(--border-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all cursor-pointer select-none flex items-center gap-1.5"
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
            <form
              onSubmit={handleQuerySubmit}
              className="flex flex-wrap sm:flex-nowrap items-center gap-2 px-3 sm:px-4 py-2 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-default)] min-w-0"
            >
              <div className="flex items-center flex-1 min-w-0">
                <span className="text-[var(--text-muted)] mr-2.5 select-none font-mono shrink-0" aria-hidden="true">✎</span>
                <input
                  type="text"
                  aria-label="Ask any question across campus"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Try a query (e.g., hackathon, library, resume, breathing)..."
                  className="w-full min-w-0 py-1.5 bg-transparent text-base sm:text-sm text-[var(--text-primary)] placeholder-[var(--text-faint)] focus:outline-none font-mono"
                />
              </div>
              <button
                type="submit"
                className="btn-primary min-h-[44px] px-4 py-2 text-xs font-semibold shrink-0 cursor-pointer"
              >
                Preview →
              </button>
            </form>

            {/* Sample Agent Output Preview */}
            <div className="mt-4 p-4 sm:p-5 surface-elevated rounded-2xl border border-[var(--border-default)] relative">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border-default)]">
                <span
                  className="text-mono text-[10px] font-bold flex items-center gap-1.5 capitalize"
                  style={{ color: campusAgentColors[activeAgent].hex }}
                >
                  <span
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: campusAgentColors[activeAgent].hex }}
                  />
                  {activeAgent} Agent Sample Output
                </span>
                <span className="text-mono text-[10px] text-[var(--text-muted)]">INTERACTIVE PREVIEW</span>
              </div>

              <p className="text-sm text-[var(--text-primary)] leading-relaxed break-words">
                {executedOutput}
              </p>

              <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  Simulated preview — sign in for live API chat
                </span>
                <span className="text-xs font-bold font-mono text-[var(--accent)] capitalize">
                  Domain: {activeAgent}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
