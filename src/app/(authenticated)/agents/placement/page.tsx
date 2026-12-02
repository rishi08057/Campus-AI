"use client";

import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";

export default function PlacementAgentPage() {
  const placementModules = [
    {
      title: "ATS Resume Optimization",
      desc: "Scores student resumes against tech recruiter keywords and formatting standards.",
      icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
      status: "EVALUATING",
    },
    {
      title: "Technical Mock Interviewer",
      desc: "Autonomous multi-turn interviews covering data structures, system design, and algorithms.",
      icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
      status: "BENCHMARKING",
    },
    {
      title: "Campus Drive Radar",
      desc: "Live notifications for incoming engineering and corporate hiring drives with eligibility filters.",
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      status: "SYNCING",
    },
    {
      title: "Aptitude Drill Engine",
      desc: "Timed quantitative and logical reasoning sprints calibrated to university placement cutoffs.",
      icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
      status: "ACTIVE",
    },
  ];

  return (
    <div className="min-h-dvh py-8 sm:py-10" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
      <Container>
        <div className="space-y-7">
          <div className="border-b border-[var(--border-default)] pb-6 space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--agent-placement)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--agent-placement)] animate-pulse" />
              <span>PLACEMENT AGENT · RECRUITING RADAR & CAREER PREP</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl surface-elevated border border-[var(--agent-placement)]/40 flex items-center justify-center shrink-0">
                <AgentGlyph type="placement" size={22} color="var(--agent-placement)" />
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-[var(--text-primary)] break-words">
                Career & Placement Agent
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
              Autonomous preparation for technical campus hiring drives, algorithmic mock loops, and resume ATS auditing.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {placementModules.map((item) => (
              <div
                key={item.title}
                className="relative overflow-hidden rounded-xl surface border border-[var(--border-default)] p-5 space-y-3 hover:border-[var(--agent-placement)]/50 transition-all shadow-xs group min-w-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl surface-elevated border border-[var(--border-default)] text-[var(--agent-placement)] group-hover:border-[var(--agent-placement)] group-hover:bg-[var(--agent-placement)]/10 transition-colors shadow-xs">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--agent-placement)] border border-[var(--agent-placement)]/30 bg-[var(--agent-placement)]/10 px-2.5 py-0.5 rounded-full font-semibold">
                    {item.status}
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="text-base font-bold font-display text-[var(--text-primary)] group-hover:text-[var(--agent-placement)] transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                </div>

                <Link
                  href="/agents/event/chat"
                  className="min-h-[44px] inline-flex items-center gap-1.5 font-mono text-xs text-[var(--agent-placement)] hover:underline pt-1 font-semibold"
                >
                  <span>Request Mock Drill in Chat</span>
                  <span>→</span>
                </Link>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-2xl surface border border-[var(--border-default)] p-6 sm:p-7 text-center space-y-3.5 shadow-xl">
            <h2 className="text-lg font-bold font-display text-[var(--text-primary)]">Continuous Interview Simulation</h2>
            <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
              Test sample coding drills, algorithmic loops, and system design prompts via the agent chat terminal.
            </p>
            <div className="pt-1">
              <Link
                href="/agents/event/chat"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[var(--agent-placement)] px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-500/20 hover:brightness-105 active:scale-95 transition"
              >
                Start Placement Chat Session →
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
