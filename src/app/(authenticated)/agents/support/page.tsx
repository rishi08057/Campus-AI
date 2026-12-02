"use client";

import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";

export default function SupportAgentPage() {
  const supportCategories = [
    {
      title: "Faculty Office Hours",
      desc: "Live directory of department professor cabin locations and consultation slots.",
      icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
      status: "SYNCED",
    },
    {
      title: "Exam & Project Timelines",
      desc: "Instant queries for course syllabus deadlines, test halls, and grade rubrics.",
      icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
      status: "UPDATED",
    },
    {
      title: "Campus Building Locator",
      desc: "Floor coordinates, lecture hall directions, and high-speed Wi-Fi config.",
      icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
      status: "ONLINE",
    },
    {
      title: "Administrative Handbook QA",
      desc: "Semester leave protocols, credit transfers, and scholarship paperwork guidance.",
      icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
      status: "ACTIVE",
    },
  ];

  return (
    <div className="min-h-dvh py-8 sm:py-10" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
      <Container>
        <div className="space-y-7">
          <div className="border-b border-[var(--border-default)] pb-6 space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--agent-support)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--agent-support)] animate-pulse" />
              <span>SUPPORT AGENT · 24/7 CAMPUS HANDBOOK & HELPDESK</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl surface-elevated border border-[var(--agent-support)]/40 flex items-center justify-center shrink-0">
                <AgentGlyph type="support" size={22} color="var(--agent-support)" />
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-[var(--text-primary)] break-words">
                Academic & Support Agent
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
              Instant answers for faculty directories, classroom coordinates, exam timelines, and student handbooks without bureaucratic delay.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {supportCategories.map((cat) => (
              <div
                key={cat.title}
                className="relative overflow-hidden rounded-xl surface border border-[var(--border-default)] p-5 space-y-3 hover:border-[var(--agent-support)]/50 transition-all shadow-xs group min-w-0"
              >
                {/* Subtle paper index card tab */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl surface-elevated border border-[var(--border-default)] text-[var(--agent-support)] group-hover:border-[var(--agent-support)] group-hover:bg-[var(--agent-support)]/10 transition-colors shadow-xs">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={cat.icon} />
                    </svg>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--agent-support)] border border-[var(--agent-support)]/30 bg-[var(--agent-support)]/10 px-2.5 py-0.5 rounded-full font-semibold">
                    {cat.status}
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="text-base font-bold font-display text-[var(--text-primary)] group-hover:text-[var(--agent-support)] transition-colors">
                    {cat.title}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{cat.desc}</p>
                </div>

                <Link
                  href="/agents/event/chat"
                  className="min-h-[44px] inline-flex items-center gap-1.5 font-mono text-xs text-[var(--agent-support)] hover:underline pt-1 font-semibold"
                >
                  <span>Query in Chat Terminal</span>
                  <span>→</span>
                </Link>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-2xl surface border border-[var(--border-default)] p-6 sm:p-7 text-center space-y-3.5 shadow-xl">
            <h2 className="text-lg font-bold font-display text-[var(--text-primary)]">Have a Specific Academic Inquiry?</h2>
            <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
              Open the multi-turn chat assistant to query professors, exam timetables, or study cubicles in real-time.
            </p>
            <div className="pt-1">
              <Link
                href="/agents/event/chat"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[var(--agent-support)] px-6 py-2.5 text-xs font-bold text-white dark:text-black shadow-md shadow-amber-500/20 hover:brightness-105 active:scale-95 transition"
              >
                Open Support Chat Assistant →
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
