"use client";

import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";

export default function EventAgentPage() {
  const features = [
    {
      title: "Discover Events",
      description: "Search upcoming campus events, workshops, and hackathons with real-time vector filters.",
      href: "/agents/event/events",
      icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
      tag: "RADAR",
    },
    {
      title: "Event AI Chatbot",
      description: "Ask natural language questions and get personalized event suggestions via Gemini RAG.",
      href: "/agents/event/chat",
      icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
      tag: "RAG AI",
    },
    {
      title: "Personalized For You",
      description: "AI-curated recommendations based on your department, year, and student profile interests.",
      href: "/agents/event/recommendations",
      icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
      tag: "SEMANTIC",
    },
    {
      title: "My Saved Sessions",
      description: "Manage your bookmarked sessions, upcoming calendar, and shortlisted workshops.",
      href: "/agents/event/my-events",
      icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
      tag: "SAVED",
    },
    {
      title: "My Digital Tickets",
      description: "Access your offline cryptographic QR entry passes ready for gate check-in.",
      href: "/agents/event/my-tickets",
      icon: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z",
      tag: "OFFLINE PASS",
    },
    {
      title: "Door QR Scanner",
      description: "Sub-second camera-based ticket verification engine for organizers and door staff.",
      href: "/agents/event/check-in",
      icon: "M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z",
      tag: "ORGANIZER",
    },
  ];

  return (
    <div className="min-h-dvh py-8 sm:py-10" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
      <Container>
        <div className="space-y-7">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-default)] pb-6 sm:flex-row sm:items-end">
            <div className="space-y-2 min-w-0">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--agent-event)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
                <span>AUTONOMOUS EVENT MATRIX · RAG SEMANTIC RETRIEVAL</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl surface-elevated border border-[var(--agent-event)]/40 flex items-center justify-center shrink-0">
                  <AgentGlyph type="event" size={22} color="var(--agent-event)" />
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display tracking-tight text-[var(--text-primary)] break-words">
                  Event Agent Mission Hub
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
                Discover campus events, converse with Gemini RAG semantic search, and manage cryptographic digital QR passes.
              </p>
            </div>

            <Link
              href="/agents/event/events"
              className="btn-primary min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold whitespace-nowrap shadow-lg shadow-purple-500/20"
            >
              <span>Browse All Events →</span>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="group flex flex-col justify-between rounded-xl surface border border-[var(--border-default)] p-5 transition-all duration-200 hover:border-[var(--agent-event)]/50 hover:-translate-y-0.5 min-w-0"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl surface-elevated border border-white/[0.08] text-[var(--agent-event)] group-hover:border-[var(--agent-event)] group-hover:bg-[var(--agent-event)]/10 transition-colors">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                      </svg>
                    </div>
                    <span className="font-mono text-[10px] rounded-full border border-[var(--agent-event)]/30 bg-[var(--agent-event)]/10 px-2 py-0.5 text-[var(--agent-event)] font-semibold">
                      {feature.tag}
                    </span>
                  </div>

                  <h2 className="text-base font-bold font-display text-[var(--text-primary)] group-hover:text-[var(--agent-event)] transition-colors mb-1.5">
                    {feature.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-default)] pt-3 font-mono text-xs text-[var(--agent-event)] font-medium">
                  <span>Launch Module</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
