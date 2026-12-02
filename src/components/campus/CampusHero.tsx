"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, frame, cancelFrame, type MotionValue } from "framer-motion";
import { CampusAgentType, campusAgentColors } from "./AgentGlyphs";
import { RobotCompanion } from "./RobotCompanion";
import { MagneticButton } from "./fx/MagneticButton";
import { InkUnderline } from "./fx/InkUnderline";
import { useScrollVelocity } from "./fx/useScrollVelocity";
import { useMotionCapabilities } from "@/lib/perf";
import { SPRING_TACTILE } from "@/lib/motion";

const AGENTS_LIST: CampusAgentType[] = ["event", "support", "placement", "health"];

const AGENT_HIGHLIGHTS: Record<
  CampusAgentType,
  {
    title: string;
    tag: string;
    status: string;
    sampleQuery: string;
    sampleReply: string;
    badgeText: string;
    route: string;
  }
> = {
  event: {
    title: "Event Agent",
    tag: "EVENT DISCOVERY",
    status: "Sample Workflow",
    sampleQuery: "Find campus hackathons or technical workshops with open spots",
    sampleReply: "Sample preview: search campus events by topic and RSVP directly to view a QR ticket in your wallet.",
    badgeText: "QR Ticket Wallet",
    route: "/agents/event",
  },
  support: {
    title: "Support Agent",
    tag: "CAMPUS QA",
    status: "Sample Workflow",
    sampleQuery: "Where do I find library schedules and exam policy details?",
    sampleReply: "Sample preview: ask academic handbook or campus facility questions inside the multi-turn chat hub.",
    badgeText: "Handbook Help",
    route: "/agents/support",
  },
  placement: {
    title: "Placement Agent",
    tag: "CAREER RADAR",
    status: "Sample Workflow",
    sampleQuery: "How do I prepare for campus software interviews and resume screening?",
    sampleReply: "Sample preview: explore interview simulation, aptitude drills, and resume preparation modules.",
    badgeText: "Career Modules",
    route: "/agents/placement",
  },
  health: {
    title: "Health Agent",
    tag: "WELLNESS STUDIO",
    status: "Sample Workflow",
    sampleQuery: "Start a calming breathing break and soundscape before study",
    sampleReply: "Sample preview: run the 4-4-4 box breathing pacer with optional local Web Audio tones in your browser.",
    badgeText: "Web Audio Pacer",
    route: "/agents/health",
  },
};

/**
 * Isolated typewriter leaf component: streams text in 3-char chunks directly to DOM textContent
 * with ZERO parent or React re-renders per character, paused when offscreen or hidden.
 */
function TypewriterReply({
  text,
  active,
  immediate,
}: {
  text: string;
  active: boolean;
  immediate: boolean;
}) {
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    if (immediate) {
      el.textContent = text;
      return;
    }

    el.textContent = "";
    let idx = 0;

    const timer = window.setInterval(() => {
      if (!active || document.visibilityState !== "visible") return;
      idx = Math.min(text.length, idx + 3);
      el.textContent = text.slice(0, idx);
      if (idx >= text.length) {
        window.clearInterval(timer);
      }
    }, 36);

    return () => window.clearInterval(timer);
  }, [text, active, immediate]);

  return <span ref={spanRef}>{immediate ? text : ""}</span>;
}

/**
 * Velocity-reactive marquee driven on Framer Motion's single shared frame scheduler.
 * Updates transform directly on the track DOM node (zero React re-renders) and pauses
 * cleanly whenever offscreen, hidden, reduced-motion, or in "low" tier.
 */
function ProofMarquee({
  active,
  reduced,
  scrollVelocity,
}: {
  active: boolean;
  reduced: boolean;
  scrollVelocity: MotionValue<number>;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetPctRef = useRef(0);
  const directionRef = useRef<1 | -1>(1);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    if (reduced || !active) {
      return;
    }

    const onFrame = (data: { delta: number }) => {
      if (document.visibilityState !== "visible") return;
      const v = scrollVelocity.get();
      if (v > 12) directionRef.current = 1;
      else if (v < -12) directionRef.current = -1;

      const speedBoost = 1 + Math.min(Math.abs(v) * 0.0015, 2.5);
      // 50% width traversal in ~26s => ~1.92% per second
      const stepPct = (data.delta / 1000) * 1.92 * speedBoost * directionRef.current;
      let next = offsetPctRef.current - stepPct;
      if (next <= -50) next += 50;
      if (next > 0) next -= 50;
      offsetPctRef.current = next;

      el.style.transform = `translate3d(${next.toFixed(3)}%, 0, 0)`;
    };

    frame.update(onFrame, true);
    return () => cancelFrame(onFrame);
  }, [active, reduced, scrollVelocity]);

  return (
    <div className="mt-16 sm:mt-20 pt-6 border-t border-[var(--border-default)] overflow-hidden">
      <div
        ref={trackRef}
        className="flex w-max items-center gap-8 whitespace-nowrap text-mono text-xs sm:text-sm text-[var(--text-muted)] uppercase tracking-[0.2em] select-none"
      >
        <span>4 Specialist Agent Workspaces</span>
        <span>•</span>
        <span>Local SVG QR Pass Wallet</span>
        <span>•</span>
        <span>Webcam QR Gate Check-In</span>
        <span>•</span>
        <span>Web Audio 4-4-4 Breathing Studio</span>
        <span>•</span>
        <span>Light Paper &amp; Night Ink Themes</span>
        <span>•</span>
        <span>4 Specialist Agent Workspaces</span>
        <span>•</span>
        <span>Local SVG QR Pass Wallet</span>
        <span>•</span>
        <span>Webcam QR Gate Check-In</span>
        <span>•</span>
        <span>Web Audio 4-4-4 Breathing Studio</span>
        <span>•</span>
        <span>Light Paper &amp; Night Ink Themes</span>
      </div>
    </div>
  );
}

export function CampusHero() {
  const [selectedAgent, setSelectedAgent] = useState<CampusAgentType>("event");
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { tier, reduced } = useMotionCapabilities();
  const { scrollVelocity } = useScrollVelocity();

  const current = AGENT_HIGHLIGHTS[selectedAgent];
  const currentColor = campusAgentColors[selectedAgent]?.hex || "#047857";
  const simplify = reduced || tier === "low";

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? true);
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-cycle through agents only when hero is visible, tab active, and unpaused
  useEffect(() => {
    if (isPaused || !isInView || simplify) return;
    const interval = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setSelectedAgent((prev) => {
        const nextIndex = (AGENTS_LIST.indexOf(prev) + 1) % AGENTS_LIST.length;
        return AGENTS_LIST[nextIndex];
      });
    }, 6500);

    return () => window.clearInterval(interval);
  }, [isPaused, isInView, simplify]);

  const handleSelectAgent = (agent: CampusAgentType) => {
    setSelectedAgent(agent);
  };

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 sm:pt-28 pb-16 sm:pb-24 overflow-x-clip"
      style={{ backgroundColor: "var(--bg-canvas)" }}
    >
      {/* Dynamic Ink-Bleed Gradient Blob (Contained to prevent overflow) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(780px,100%)] h-[460px] rounded-full opacity-20 dark:opacity-25 mix-blend-multiply dark:mix-blend-screen"
          style={{
            background: `radial-gradient(closest-side, ${currentColor} 0%, var(--accent-to) 42%, transparent 100%)`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow Pill */}
        <div className="text-center mb-6">
          <div
            className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-full border border-[var(--border-default)] surface-glass text-mono text-[11px] shadow-sm select-none max-w-full"
            style={{ color: "var(--text-secondary)" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse transition-colors duration-300 shrink-0"
              style={{ backgroundColor: currentColor }}
            />
            <span>The Living Paper Ecosystem</span>
            <span style={{ color: "var(--text-muted)" }}>•</span>
            <span style={{ color: "var(--text-primary)" }}>4 Autonomous AI Specialists</span>
          </div>
        </div>

        {/* ── Kinetic Headline with Sparky Overlap ── */}
        <div className="relative mb-12 lg:mb-16">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="font-display font-extrabold text-[2.25rem] sm:text-6xl md:text-7xl lg:text-8xl tracking-[-0.035em] leading-[1.06] text-[var(--text-primary)] break-words">
              Your campus life, entirely{" "}
              <span className="relative inline-block sm:whitespace-nowrap">
                <span
                  className="font-black transition-colors duration-500"
                  style={{ color: currentColor }}
                >
                  autonomous
                </span>
                <InkUnderline color={currentColor} delay={0.1} />
              </span>
              .
            </h1>

            <p className="mt-6 text-base sm:text-lg md:text-xl font-normal max-w-[560px] mx-auto leading-relaxed text-[var(--text-secondary)]">
              Semantic discovery, cryptographic QR ticket passes, and 24/7 academic guidance on tactile paper.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <MagneticButton href="/signup" variant="primary" showArrow className="min-h-[44px] px-6 sm:px-7 py-3 text-sm font-semibold">
                Get Your Pass Free
              </MagneticButton>

              <MagneticButton href="#demo" variant="secondary" className="min-h-[44px] px-5 sm:px-6 py-3 text-sm font-medium">
                Try Live Command Sandbox ↓
              </MagneticButton>
            </div>
          </div>

          <div className="mt-8 lg:-mt-10 flex justify-center relative z-20 pointer-events-auto">
            <RobotCompanion
              size="hero"
              activeAgent={selectedAgent}
              scrollVelocity={scrollVelocity}
              onAgentClick={handleSelectAgent}
            />
          </div>
        </div>

        {/* ── Live "Mission Feed" Peeling Stack ── */}
        <div className="max-w-3xl mx-auto relative z-20 min-w-0">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2.5 mb-4 w-full max-w-xl mx-auto">
            <div className="flex items-center justify-center gap-1 p-1 rounded-2xl border border-[var(--border-default)] surface-glass shadow-sm flex-wrap sm:flex-nowrap">
              {AGENTS_LIST.map((agentKey) => {
                const active = selectedAgent === agentKey;
                const color = campusAgentColors[agentKey].hex;
                return (
                  <button
                    key={agentKey}
                    type="button"
                    onClick={() => handleSelectAgent(agentKey)}
                    onMouseEnter={() => handleSelectAgent(agentKey)}
                    onTouchStart={() => handleSelectAgent(agentKey)}
                    className={`min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer select-none ${
                      active
                        ? "surface text-[var(--text-primary)] shadow-sm border border-[var(--border-default)] font-semibold"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full transition-transform duration-200"
                      style={{ backgroundColor: color, transform: active ? "scale(1.2)" : "scale(1)" }}
                    />
                    <span className="capitalize">{agentKey}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              className="min-h-[44px] sm:min-h-[38px] px-3 py-2 rounded-xl border border-[var(--border-default)] surface-glass text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer select-none flex items-center gap-1.5 text-xs font-mono"
              aria-label={isPaused ? "Resume auto-cycling mission feed" : "Pause auto-cycling mission feed"}
              title={isPaused ? "Resume feed" : "Pause feed"}
            >
              <span aria-hidden="true">{isPaused ? "▶" : "❚❚"}</span>
              <span className="text-[11px]">{isPaused ? "Play" : "Pause"}</span>
            </button>
          </div>

          <div className="relative min-h-[220px]">
            <div className="sr-only">
              <h2>{current.title} Mission Preview</h2>
              <p>Tag: {current.tag}</p>
              <p>Query: {current.sampleQuery}</p>
              <p>Answer: {current.sampleReply}</p>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedAgent}
                initial={{ opacity: 0, y: 14, rotateX: simplify ? 0 : 5 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -14, rotateX: simplify ? 0 : -5 }}
                transition={simplify ? { duration: 0.01 } : SPRING_TACTILE}
                className="surface rounded-2xl p-4 sm:p-6 border border-[var(--border-default)] shadow-lg relative overflow-hidden paper-crease"
                aria-hidden="true"
              >
                <div className="washi-tape top-[-7px] right-8 w-20" />

                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-default)] mb-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-mono text-[10px] font-bold" style={{ color: currentColor }}>
                      {current.tag}
                    </span>
                    <span className="text-[var(--text-faint)] text-xs">•</span>
                    <span className="text-xs text-[var(--text-muted)] font-mono">{current.status}</span>
                  </div>

                  <span
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border shrink-0"
                    style={{
                      borderColor: `${currentColor}40`,
                      backgroundColor: `${currentColor}12`,
                      color: currentColor,
                    }}
                  >
                    {current.badgeText}
                  </span>
                </div>

                <div className="mb-3 text-xs sm:text-sm font-semibold text-[var(--text-primary)] flex items-start gap-2">
                  <span className="text-[var(--accent)] font-mono select-none shrink-0">Q:</span>
                  <span className="min-w-0 break-words">{current.sampleQuery}</span>
                </div>

                <div className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed flex items-start gap-2 bg-[var(--bg-elevated)] p-3 rounded-xl border border-[var(--border-default)]">
                  <span className="font-mono text-[10px] font-bold uppercase select-none shrink-0 mt-0.5" style={{ color: currentColor }}>
                    {selectedAgent}:
                  </span>
                  <span className="min-w-0 break-words">
                    <TypewriterReply
                      text={current.sampleReply}
                      active={isInView}
                      immediate={simplify}
                    />
                    <span className="inline-block w-1.5 h-3.5 bg-[var(--accent)] ml-1 animate-pulse" />
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Marquee Proof Strip (Single Frame Loop, Paused Offscreen/Hidden/Low) ── */}
        <ProofMarquee
          active={isInView && !simplify}
          reduced={simplify}
          scrollVelocity={scrollVelocity}
        />
      </div>
    </section>
  );
}
