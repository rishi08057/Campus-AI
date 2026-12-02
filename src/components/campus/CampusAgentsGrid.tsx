"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { SpotlightCard } from "./fx/SpotlightCard";
import { TiltCard } from "./fx/TiltCard";
import { useMotionCapabilities } from "@/lib/perf";

export function CampusAgentsGrid() {
  const { tier, reduced, coarse } = useMotionCapabilities();
  const simplify = reduced || tier === "low";
  const allowInteractive = tier === "high" && !reduced && !coarse;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  // 1. Draggable & Flippable QR Ticket State
  const [ticketFlipped, setTicketFlipped] = useState(false);
  const [isDraggingTicket, setIsDraggingTicket] = useState(false);
  const dragStartPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // 2. 4-4-4 Box Breathing Visualizer State (Health Agent)
  const [breathingPhase, setBreathingPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [breathingTimer, setBreathingTimer] = useState(4);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (simplify || !isInView) return;

    const phases: ("inhale" | "hold" | "exhale")[] = ["inhale", "hold", "exhale"];
    let currentIdx = 0;

    const interval = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setBreathingTimer((t) => {
        if (t <= 1) {
          currentIdx = (currentIdx + 1) % phases.length;
          setBreathingPhase(phases[currentIdx]);
          return 4;
        }
        return t - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [simplify, isInView]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleTicketClick = (e: React.MouseEvent) => {
    const dist = Math.hypot(
      e.clientX - dragStartPos.current.x,
      e.clientY - dragStartPos.current.y
    );
    // Ignore click if user dragged more than 6px
    if (dist > 6) return;
    setTicketFlipped((prev) => !prev);
  };

  return (
    <section ref={sectionRef} id="agents" className="scroll-mt-20 relative py-24 border-t border-[var(--border-default)]" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-default)] surface-glass text-mono text-[11px] mb-4 shadow-sm select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            <span>AUTONOMOUS MATRIX</span>
            <span className="text-[var(--text-faint)]">•</span>
            <span>4 SPECIALIZED AI DOMAINS</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            Four specialized agents. One cohesive ecosystem.
          </h2>

          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-xl mx-auto">
            Not a generic prompt box. Dedicated neural specialists engineered for every facet of university life.
          </p>
        </div>

        {/* ── Asymmetric Bento Grid 2.0 ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* TILE 1: EVENT AGENT (Oversized Hero Tile: 7 Cols) */}
          <div className="md:col-span-7 flex min-w-0">
            <TiltCard maxTilt={isDraggingTicket ? 0 : 5} className="w-full flex">
              <SpotlightCard spotlightColor="var(--agent-event-soft)" className="w-full p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-mono text-xs font-bold text-[var(--agent-event)] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--agent-event)] animate-pulse" />
                      EVENT AGENT
                    </span>
                    <span className="text-mono text-[11px] text-[var(--text-muted)]">RAG + QR ENGINE</span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[var(--text-primary)]">
                    Event Discovery &amp; QR Passes
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-lg leading-relaxed">
                    Browse campus workshops and reserve SVG QR passes verified directly in the door scanner.
                  </p>
                </div>

                {/* Draggable & Flippable Interactive Ticket */}
                <div className="mt-6 pt-4 border-t border-[var(--border-default)]">
                  <div className="text-[11px] font-mono text-[var(--text-muted)] mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span>DRAGGABLE SAMPLE PASS (TAP TO FLIP):</span>
                    <button
                      type="button"
                      aria-pressed={ticketFlipped}
                      onClick={() => setTicketFlipped(!ticketFlipped)}
                      className="min-h-[44px] inline-flex items-center px-1 text-[var(--agent-event)] font-bold hover:underline cursor-pointer"
                    >
                      {ticketFlipped ? "Show Entry Pass →" : "View Sample Payload →"}
                    </button>
                  </div>

                  <motion.div
                    drag={allowInteractive}
                    dragConstraints={{ left: -30, right: 30, top: -20, bottom: 20 }}
                    onDragStart={() => setIsDraggingTicket(true)}
                    onDragEnd={() => setIsDraggingTicket(false)}
                    onPointerDown={handlePointerDown}
                    onClick={handleTicketClick}
                    data-draggable={allowInteractive ? "true" : undefined}
                    className={`${allowInteractive ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"} w-full max-w-md mx-auto surface ticket-notch rounded-2xl p-5 border border-[var(--border-default)] shadow-lg transition-shadow hover:shadow-xl select-none`}
                  >
                    {!ticketFlipped ? (
                      /* Front View */
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-mono text-[9px] text-[var(--agent-event)] font-bold">
                            SAMPLE ENTRY PASS
                          </span>
                          <div className="font-display font-bold text-sm text-[var(--text-primary)] mt-0.5">
                            Spring Tech Showcase
                          </div>
                          <div className="text-[11px] text-[var(--text-secondary)]">Main Auditorium • Sample Event</div>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-stone-200 shrink-0">
                          <QRCodeSVG value="CAMPUSAI-SAMPLE-TICKET-PREVIEW" size={62} level="M" />
                        </div>
                      </div>
                    ) : (
                      /* Flipped View: Sample Ticket Payload */
                      <div className="space-y-1.5 py-1">
                        <span className="text-mono text-[9px] text-[var(--agent-event)] font-bold">
                          SAMPLE QR TICKET PAYLOAD
                        </span>
                        <div className="font-mono text-[10px] text-[var(--text-secondary)] break-all leading-tight bg-[var(--bg-elevated)] p-2 rounded-lg border border-[var(--border-default)]">
                          campus-ai:ticket:sample-user:sample-event
                        </div>
                        <div className="text-[9px] text-[var(--text-muted)] font-mono">
                          Illustrative QR payload format
                        </div>
                      </div>
                    )}
                  </motion.div>
                </div>
              </SpotlightCard>
            </TiltCard>
          </div>

          {/* TILE 2: HEALTH & WELLNESS AGENT (5 Cols) */}
          <div className="md:col-span-5 flex min-w-0">
            <TiltCard maxTilt={5} className="w-full flex">
              <SpotlightCard spotlightColor="var(--agent-health-soft)" className="w-full p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-mono text-xs font-bold text-[var(--agent-health)] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--agent-health)] animate-pulse" />
                      HEALTH AGENT
                    </span>
                    <span className="text-mono text-[11px] text-[var(--text-muted)]">CLIENT-SIDE AUDIO</span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-[var(--text-primary)]">
                    Sanctuary &amp; Audio Synthesizer
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    Browser Web Audio synthesizer frequencies and 4-4-4 breathing cycles for study breaks.
                  </p>
                </div>

                {/* Living Breathing Orb (pauses when offscreen, reduced motion, or low tier) */}
                <div className="mt-8 py-6 flex flex-col items-center justify-center surface-elevated rounded-2xl border border-[var(--border-default)] relative overflow-hidden">
                  {simplify || !isInView ? (
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center shadow-md bg-[var(--agent-health-soft)] border border-[var(--agent-health)]"
                    >
                      <span className="font-mono text-xs font-bold text-[var(--agent-health)]">CALM</span>
                    </div>
                  ) : (
                    <motion.div
                      animate={{
                        scale: breathingPhase === "inhale" ? 1.25 : breathingPhase === "hold" ? 1.25 : 0.85,
                        opacity: breathingPhase === "inhale" ? 0.95 : 0.7,
                      }}
                      transition={{ duration: 4, ease: "easeInOut" }}
                      className="w-20 h-20 rounded-full flex items-center justify-center shadow-lg"
                      style={{
                        background: "radial-gradient(circle, var(--agent-health) 0%, rgba(190,24,93,0.3) 70%, transparent 100%)",
                      }}
                    >
                      <span className="font-mono text-xs font-bold text-white uppercase drop-shadow">
                        {breathingTimer}s
                      </span>
                    </motion.div>
                  )}

                  <div className="mt-4 text-center">
                    <span className="text-mono text-xs font-bold text-[var(--agent-health)] uppercase tracking-wider">
                      {simplify ? "Pacer: 4-4-4 Box Breathing Cycle" : `Phase: ${breathingPhase} (${breathingTimer}s)`}
                    </span>
                    <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                      Breathe smoothly with the tactile paper wash
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </TiltCard>
          </div>

          {/* TILE 3: CAREER & PLACEMENT AGENT (6 Cols) */}
          <div className="md:col-span-6 flex min-w-0">
            <TiltCard maxTilt={5} className="w-full flex">
              <SpotlightCard spotlightColor="var(--agent-placement-soft)" className="w-full p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-mono text-xs font-bold text-[var(--agent-placement)] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--agent-placement)] animate-pulse" />
                      PLACEMENT AGENT
                    </span>
                    <span className="text-mono text-[11px] text-[var(--text-muted)]">CAREER RADAR</span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-[var(--text-primary)]">
                    ATS Resume Radar & Cutoff Audit
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    Automated keyword scoring against active hiring drives with CGPA eligibility checks.
                  </p>
                </div>

                <div className="mt-6 p-5 surface-elevated rounded-2xl border border-[var(--border-default)] flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-[var(--text-muted)] mb-1">SAMPLE PREP TOPICS:</div>
                    <div className="font-display font-extrabold text-xl text-[var(--text-primary)]">
                      Resume &amp; Mock Prep
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {["Systems", "Algorithms", "Keywords"].map((kw) => (
                        <span
                          key={kw}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 font-semibold"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative w-16 h-16 shrink-0 flex items-center justify-center rounded-2xl border border-[var(--border-default)] surface">
                    <span className="font-mono text-[10px] font-bold text-[var(--agent-placement)] text-center leading-tight">
                      ATS
                      <br />
                      PREP
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </TiltCard>
          </div>

          {/* TILE 4: ACADEMIC SUPPORT AGENT (6 Cols) */}
          <div className="md:col-span-6 flex min-w-0">
            <TiltCard maxTilt={5} className="w-full flex">
              <SpotlightCard spotlightColor="var(--agent-support-soft)" className="w-full p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-mono text-xs font-bold text-[var(--agent-support)] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--agent-support)] animate-pulse" />
                      SUPPORT AGENT
                    </span>
                    <span className="text-mono text-[11px] text-[var(--text-muted)]">CAMPUS HELP</span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-[var(--text-primary)]">
                    Handbook QA &amp; Faculty Help
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    Multi-turn academic Q&amp;A interface for policy lookups, building directions, and timelines.
                  </p>
                </div>

                <div className="mt-6 p-4 sm:p-5 surface-elevated rounded-2xl border border-[var(--border-default)] relative paper-crease">
                  <div className="text-[10px] font-mono text-[var(--text-muted)] mb-2 flex items-center justify-between gap-2">
                    <span>SAMPLE HANDBOOK PREVIEW:</span>
                    <span className="text-[var(--agent-support)] font-bold">CHAT WORKSPACE</span>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed relative">
                    <span className="bg-amber-300/35 dark:bg-amber-400/25 px-1 py-0.5 rounded font-medium">
                      Ask questions about campus facilities, faculty hours, or project deadlines
                    </span>{" "}
                    directly inside the interactive chat terminal.
                  </p>

                  <div className="mt-3 pt-2 border-t border-[var(--border-default)] flex items-center gap-2">
                    <span className="font-handwriting text-base text-[var(--agent-support)] font-bold">
                      ✎ Saved locally per chat sheet
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
