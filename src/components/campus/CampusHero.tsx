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
    tag: "SEMANTIC RAG",
    status: "18+ Live Events",
    sampleQuery: "Find AI/ML hackathons this weekend with team registration open",
    sampleReply: "Found 'Campus HackNova 2026' (Tech Lab 4) & 'AI Sprint'. 4-member teams eligible. One-click RSVP ready.",
    badgeText: "Instant QR Ticket",
    route: "/agents/event",
  },
  support: {
    title: "Support Agent",
    tag: "CAMPUS QA",
    status: "24/7 Active",
    sampleQuery: "What are the central library hours during exam week?",
    sampleReply: "Central Reading Room remains open 24/7 with active security. IEEE/ACM portals accessible on campus Wi-Fi.",
    badgeText: "Handbook §4.2",
    route: "/agents/support",
  },
  placement: {
    title: "Placement Agent",
    tag: "CAREER RADAR",
    status: "42+ Drives Active",
    sampleQuery: "Which tech companies are hiring for SDE interns this month?",
    sampleReply: "Google & Microsoft drives open next week. CGPA cutoff 7.5. Your profile has an 88% skills match.",
    badgeText: "ATS Score: 92/100",
    route: "/agents/placement",
  },
  health: {
    title: "Health Agent",
    tag: "STUDENT CARE",
    status: "Confidential",
    sampleQuery: "I'm feeling burnt out before finals. Can I book counseling?",
    sampleReply: "Confidential 1-on-1 counseling is open at Wellness Center, Rm 102. Or start a 4-minute box breathing loop now.",
    badgeText: "100% Private",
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
        <span>1,200+ Offline Verified Passes</span>
        <span>•</span>
        <span>Sub-80ms Gate Check-in</span>
        <span>•</span>
        <span>Zero Hallucination Handbook QA</span>
        <span>•</span>
        <span>40Hz Binaural Wellness Synthesizer</span>
        <span>•</span>
        <span>ATS Resume Keyword Radar</span>
        <span>•</span>
        <span>1,200+ Offline Verified Passes</span>
        <span>•</span>
        <span>Sub-80ms Gate Check-in</span>
        <span>•</span>
        <span>Zero Hallucination Handbook QA</span>
        <span>•</span>
        <span>40Hz Binaural Wellness Synthesizer</span>
        <span>•</span>
        <span>ATS Resume Keyword Radar</span>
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
      className="relative pt-28 pb-16 sm:pb-24 overflow-hidden"
      style={{ backgroundColor: "var(--bg-canvas)" }}
    >
      {/* Dynamic Ink-Bleed Gradient Blob (Pre-feathered radial gradient, zero CSS filter blur) */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[460px] rounded-full opacity-20 dark:opacity-25 mix-blend-multiply dark:mix-blend-screen"
        style={{
          background: `radial-gradient(closest-side, ${currentColor} 0%, var(--accent-to) 42%, transparent 100%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow Pill */}
        <div className="text-center mb-6">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-default)] surface-glass text-mono text-[11px] shadow-sm select-none"
            style={{ color: "var(--text-secondary)" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse transition-colors duration-300"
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
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[-0.035em] leading-[1.04] text-[var(--text-primary)]">
              Your campus life, entirely{" "}
              <span className="relative inline-block whitespace-nowrap">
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

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton href="/signup" variant="primary" showArrow className="px-7 py-3 text-sm font-semibold">
                Get Your Pass Free
              </MagneticButton>

              <MagneticButton href="#demo" variant="secondary" className="px-6 py-3 text-sm font-medium">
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
        <div className="max-w-3xl mx-auto relative z-20">
          <div className="flex items-center justify-between gap-3 mb-4 w-full max-w-xl mx-auto">
            <div className="flex items-center gap-1.5 p-1 rounded-2xl border border-[var(--border-default)] surface-glass shadow-sm flex-wrap sm:flex-nowrap">
              {AGENTS_LIST.map((agentKey) => {
                const active = selectedAgent === agentKey;
                const color = campusAgentColors[agentKey].hex;
                return (
                  <button
                    key={agentKey}
                    onClick={() => handleSelectAgent(agentKey)}
                    onMouseEnter={() => handleSelectAgent(agentKey)}
                    onTouchStart={() => handleSelectAgent(agentKey)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer select-none ${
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
              onClick={() => setIsPaused(!isPaused)}
              className="p-2 rounded-xl border border-[var(--border-default)] surface-glass text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer select-none flex items-center gap-1 text-xs font-mono"
              aria-label={isPaused ? "Resume auto-cycling mission feed" : "Pause auto-cycling mission feed"}
              title={isPaused ? "Resume feed" : "Pause feed"}
            >
              <span>{isPaused ? "▶" : "❚❚"}</span>
              <span className="hidden sm:inline text-[10px]">{isPaused ? "Play" : "Pause"}</span>
            </button>
          </div>

          <div className="relative min-h-[220px]">
            <div className="sr-only">
              <h3>{current.title} Mission Preview</h3>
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
                className="surface rounded-2xl p-5 sm:p-6 border border-[var(--border-default)] shadow-lg relative overflow-hidden paper-crease"
                aria-hidden="true"
              >
                <div className="washi-tape top-[-7px] right-8 w-20" />

                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-default)] mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-mono text-[10px] font-bold" style={{ color: currentColor }}>
                      {current.tag}
                    </span>
                    <span className="text-[var(--text-faint)] text-xs">•</span>
                    <span className="text-xs text-[var(--text-muted)] font-mono">{current.status}</span>
                  </div>

                  <span
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border"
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
                  <span className="text-[var(--accent)] font-mono select-none">Q:</span>
                  <span>{current.sampleQuery}</span>
                </div>

                <div className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed flex items-start gap-2 bg-[var(--bg-elevated)] p-3 rounded-xl border border-[var(--border-default)]">
                  <span className="font-mono text-[10px] font-bold uppercase select-none" style={{ color: currentColor }}>
                    {selectedAgent}:
                  </span>
                  <span>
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
