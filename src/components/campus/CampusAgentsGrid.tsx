"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { SpotlightCard } from "./fx/SpotlightCard";
import { TiltCard } from "./fx/TiltCard";
import { Odometer } from "./fx/Odometer";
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
    <section ref={sectionRef} id="agents" className="relative py-24 border-t border-[var(--border-default)]" style={{ backgroundColor: "var(--bg-canvas)" }}>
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
          <div className="md:col-span-7 flex">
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
                    Semantic Discovery & Cryptographic Entry
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-lg leading-relaxed">
                    Query campus symposiums naturally. Claim instant offline-verifiable passes with sub-80ms check-in.
                  </p>
                </div>

                {/* Draggable & Flippable Interactive Ticket */}
                <div className="mt-6 pt-4 border-t border-[var(--border-default)]">
                  <div className="text-[11px] font-mono text-[var(--text-muted)] mb-2 flex items-center justify-between">
                    <span>DRAGGABLE TICKET (TAP TO FLIP):</span>
                    <button
                      type="button"
                      aria-pressed={ticketFlipped}
                      onClick={() => setTicketFlipped(!ticketFlipped)}
                      className="text-[var(--agent-event)] font-bold hover:underline cursor-pointer"
                    >
                      {ticketFlipped ? "Show Entry Pass →" : "View SHA-256 Hash →"}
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
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-mono text-[9px] text-[var(--agent-event)] font-bold">
                            PASS #CS-9941
                          </span>
                          <div className="font-display font-bold text-sm text-[var(--text-primary)] mt-0.5">
                            HackNova 2026 Finals
                          </div>
                          <div className="text-[11px] text-[var(--text-secondary)]">Tech Lab 4 • Oct 24</div>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-stone-200">
                          <QRCodeSVG value="CAMPUSAI-EVENT-PASS-HACKNOVA-2026" size={62} level="M" />
                        </div>
                      </div>
                    ) : (
                      /* Flipped View: Cryptographic Hash */
                      <div className="space-y-1.5 py-1">
                        <span className="text-mono text-[9px] text-[var(--agent-event)] font-bold">
                          SHA-256 INTEGRITY PASSPORT
                        </span>
                        <div className="font-mono text-[10px] text-[var(--text-secondary)] break-all leading-tight bg-[var(--bg-elevated)] p-2 rounded-lg border border-[var(--border-default)]">
                          e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
                        </div>
                        <div className="text-[9px] text-[var(--text-muted)] font-mono">
                          Verified by University Public Key
                        </div>
                      </div>
                    )}
                  </motion.div>
                </div>
              </SpotlightCard>
            </TiltCard>
          </div>

          {/* TILE 2: HEALTH & WELLNESS AGENT (5 Cols) */}
          <div className="md:col-span-5 flex">
            <TiltCard maxTilt={5} className="w-full flex">
              <SpotlightCard spotlightColor="var(--agent-health-soft)" className="w-full p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-mono text-xs font-bold text-[var(--agent-health)] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--agent-health)] animate-pulse" />
                      HEALTH AGENT
                    </span>
                    <span className="text-mono text-[11px] text-[var(--text-muted)]">100% PRIVATE</span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-[var(--text-primary)]">
                    Sanctuary & Audio Synthesizer
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    Confidential counseling booking and 4-4-4 respiratory pacing calibrated for exam stress.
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
          <div className="md:col-span-6 flex">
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
                  <div>
                    <div className="text-xs font-mono text-[var(--text-muted)] mb-1">AUDIT MATCH SCORE:</div>
                    <div className="font-display font-extrabold text-2xl text-[var(--text-primary)]">
                      <Odometer value={94} suffix="/100" />
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {["PyTorch", "Distributed Systems", "FastAPI"].map((kw) => (
                        <span
                          key={kw}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 font-semibold"
                        >
                          +{kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative w-16 h-16 shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="rgba(0,0,0,0.08)"
                        strokeWidth="3.5"
                      />
                      <motion.path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="var(--agent-placement)"
                        strokeWidth="3.5"
                        strokeDasharray="94, 100"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-[var(--agent-placement)]">
                      94%
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </TiltCard>
          </div>

          {/* TILE 4: ACADEMIC SUPPORT AGENT (6 Cols) */}
          <div className="md:col-span-6 flex">
            <TiltCard maxTilt={5} className="w-full flex">
              <SpotlightCard spotlightColor="var(--agent-support-soft)" className="w-full p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-mono text-xs font-bold text-[var(--agent-support)] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--agent-support)] animate-pulse" />
                      SUPPORT AGENT
                    </span>
                    <span className="text-mono text-[11px] text-[var(--text-muted)]">HANDBOOK §4.2</span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-[var(--text-primary)]">
                    Handbook QA & Faculty Hours
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    Zero-hallucination citations directly from the official university student handbook.
                  </p>
                </div>

                <div className="mt-6 p-4 sm:p-5 surface-elevated rounded-2xl border border-[var(--border-default)] relative paper-crease">
                  <div className="text-[10px] font-mono text-[var(--text-muted)] mb-2 flex items-center justify-between">
                    <span>STUDENT HANDBOOK CITED PASSAGE:</span>
                    <span className="text-[var(--agent-support)] font-bold">SECTION 4.2.1</span>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed relative">
                    <span className="bg-amber-300/35 dark:bg-amber-400/25 px-1 py-0.5 rounded font-medium">
                      Central Library Reading Room remains open 24/7 during finals week
                    </span>{" "}
                    with active campus security patrols and uninterrupted campus Wi-Fi.
                  </p>

                  <div className="mt-3 pt-2 border-t border-[var(--border-default)] flex items-center gap-2">
                    <span className="font-handwriting text-base text-[var(--agent-support)] font-bold">
                      ✎ Verified: Night passes issued automatically!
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
