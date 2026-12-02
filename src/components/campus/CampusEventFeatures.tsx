"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Stamp } from "./fx/Stamp";
import { useMotionCapabilities } from "@/lib/perf";
import { SPRING_TACTILE } from "@/lib/motion";

export function CampusEventFeatures() {
  const { tier, reduced, coarse } = useMotionCapabilities();
  const simplify = reduced || tier === "low";
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const activeStepRef = useRef(0);
  const [isInView, setIsInView] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const [activeStep, setActiveStep] = useState(0);
  const [isDesktopFine, setIsDesktopFine] = useState(false);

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
    const checkDesktop = () => {
      const isWide = window.innerWidth >= 768;
      setIsDesktopFine(isWide && !coarse && !simplify);
    };

    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, [coarse, simplify]);

  useEffect(() => {
    if (!isDesktopFine) return;

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const nextStep =
        latest < 0.28 ? 0 : latest < 0.54 ? 1 : latest < 0.8 ? 2 : 3;
      if (nextStep !== activeStepRef.current) {
        activeStepRef.current = nextStep;
        setActiveStep(nextStep);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, isDesktopFine]);

  const steps = [
    {
      num: "01",
      title: "Semantic Discovery",
      tag: "GEMINI RAG",
      desc: "Type naturally in human language. Vector embeddings instantly retrieve hackathons, symposiums, and team vacancies.",
      color: "var(--agent-event)",
    },
    {
      num: "02",
      title: "Profile Matching",
      tag: "NEURAL SCORING",
      desc: "Every event is ranked against your department, roll year, and interests with transparent confidence percentages.",
      color: "#0369A1",
    },
    {
      num: "03",
      title: "Instant QR Pass",
      tag: "DIGITAL PASSPORT",
      desc: "One-click reservation prints an SVG ticket pass straight into your student ticket wallet.",
      color: "var(--agent-placement)",
    },
    {
      num: "04",
      title: "Gate Scan & Verification",
      tag: "CAMERA QR SCAN",
      desc: "Organizers scan attendee QR codes using the built-in browser camera scanner.",
      color: "var(--agent-support)",
    },
  ];

  return (
    <section
      id="features"
      ref={sectionRef}
      className={`scroll-mt-20 relative border-t border-[var(--border-default)] ${
        isDesktopFine ? "min-h-[260vh]" : "py-24"
      }`}
      style={{ backgroundColor: "var(--bg-canvas)" }}
    >
      {/* Pinned Sticky Viewport on Desktop (>=768px + fine pointer); Natural Stack on Mobile */}
      <div className={isDesktopFine ? "sticky top-0 h-dvh flex flex-col justify-center overflow-hidden py-12" : "max-w-7xl mx-auto px-5 sm:px-6 lg:px-8"}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-default)] surface-glass text-mono text-[11px] mb-3 shadow-sm select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
              <span>TICKET LIFECYCLE</span>
              <span className="text-[var(--text-faint)]">•</span>
              <span>SCRUBBED PHYSICAL PAPER PASS</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
              From semantic intent to gate check-in.
            </h2>
          </div>

          {/* ── 2-Column Showcase ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Interactive Vertical Ink Timeline */}
            <div className="lg:col-span-5 space-y-3.5 min-w-0">
              <div className="relative pl-6 sm:pl-8 border-l-2 border-[var(--border-default)] space-y-4">
                {steps.map((step, idx) => {
                  const isCurrent = activeStep === idx;
                  return (
                    <button
                      type="button"
                      key={step.num}
                      onClick={() => setActiveStep(idx)}
                      className={`w-full text-left relative p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer select-none min-h-[44px] block ${
                        isCurrent
                          ? "surface-elevated border-[var(--border-active)] shadow-md"
                          : "surface border-[var(--border-default)] hover:border-[var(--border-hover)] opacity-75 hover:opacity-100"
                      }`}
                      aria-current={isCurrent ? "step" : undefined}
                    >
                      {/* Glowing Timeline Node */}
                      <span
                        className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300"
                        style={{
                          backgroundColor: isCurrent ? step.color : "var(--bg-canvas)",
                          borderColor: isCurrent ? step.color : "var(--border-default)",
                          boxShadow: isCurrent ? `0 0 10px ${step.color}66` : "none",
                        }}
                      />

                      <span className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="text-mono text-xs font-bold shrink-0" style={{ color: step.color }}>
                            {step.num}
                          </span>
                          <span className="font-display font-bold text-sm sm:text-base text-[var(--text-primary)]">
                            {step.title}
                          </span>
                        </span>

                        <span
                          className="px-2 py-0.5 rounded-full text-[10px] font-mono border shrink-0"
                          style={{
                            borderColor: "var(--border-default)",
                            backgroundColor: "var(--bg-elevated)",
                            color: step.color,
                          }}
                        >
                          {step.tag}
                        </span>
                      </span>

                      <span className="block text-xs text-[var(--text-secondary)] leading-relaxed">
                        {step.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Pinned Living Paper Canvas */}
            <div className="lg:col-span-7 min-w-0">
              <div className="surface rounded-3xl p-5 sm:p-8 border border-[var(--border-default)] shadow-2xl relative overflow-hidden min-h-[380px] sm:min-h-[420px] flex flex-col justify-center paper-crease">
                {/* Washi tape accent on top */}
                <div className="washi-tape top-[-7px] left-12 w-24" />

                {/* STAGE 1: Semantic Discovery (Cards fan out) */}
                {activeStep === 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={reduced ? { duration: 0.01 } : SPRING_TACTILE}
                    className="space-y-6"
                  >
                    <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-default)] flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 shadow-inner">
                      <span className="text-[var(--text-muted)] text-sm shrink-0">🔍</span>
                      <span className="font-mono text-xs text-[var(--text-primary)] min-w-0 break-words">
                        Find AI & Web3 Hackathons with open team vacancies...
                      </span>
                      <span className="ml-auto px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--agent-event-soft)] text-[var(--agent-event)] font-bold shrink-0">
                        MATCH FOUND
                      </span>
                    </div>

                    <div className="relative h-56 flex items-center justify-center">
                      <div
                        className="absolute w-44 sm:w-56 p-3.5 sm:p-4 rounded-xl surface border border-[var(--border-default)] shadow-md transition-transform -translate-x-5 sm:-translate-x-12 -rotate-6 sm:-rotate-8"
                      >
                        <span className="text-mono text-[9px] text-[var(--text-muted)]">SAMPLE EVENT A</span>
                        <h3 className="font-display font-bold text-xs text-[var(--text-primary)] mt-1">
                          Campus Hackathon
                        </h3>
                        <div className="mt-2 text-[10px] text-[var(--agent-event)] font-mono font-bold">
                          Category match
                        </div>
                      </div>

                      <div
                        className="absolute w-44 sm:w-56 p-3.5 sm:p-4 rounded-xl surface border border-[var(--border-default)] shadow-md transition-transform translate-x-5 sm:translate-x-12 rotate-6 sm:rotate-8"
                      >
                        <span className="text-mono text-[9px] text-[var(--text-muted)]">SAMPLE EVENT B</span>
                        <h3 className="font-display font-bold text-xs text-[var(--text-primary)] mt-1">
                          AI Workshop Series
                        </h3>
                        <div className="mt-2 text-[10px] text-[var(--agent-support)] font-mono font-bold">
                          Interest match
                        </div>
                      </div>

                      <div
                        className="absolute w-48 sm:w-60 p-3.5 sm:p-4 rounded-xl surface-elevated border border-[var(--agent-event)] shadow-xl z-10 -translate-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-mono text-[9px] text-[var(--agent-event)] font-bold">SAMPLE TOP MATCH</span>
                          <span className="text-[10px] font-mono font-bold text-[var(--agent-event)]">MATCH</span>
                        </div>
                        <h3 className="font-display font-bold text-sm text-[var(--text-primary)] mt-1">
                          Autonomous Agents Sprint
                        </h3>
                        <p className="text-[11px] text-[var(--text-secondary)] mt-1">
                          Sample workshop • Main Hall
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STAGE 2: Profile Matching (Sample Ranked Stack) */}
                {activeStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={reduced ? { duration: 0.01 } : SPRING_TACTILE}
                    className="space-y-4"
                  >
                    <div className="text-mono text-xs text-[var(--text-muted)] font-bold mb-2">
                      SAMPLE RECOMMENDATION STACK:
                    </div>

                    {[
                      { title: "Autonomous Agents Sprint", score: "High Fit", dept: "Sample Dept A", color: "var(--agent-event)" },
                      { title: "Robotics Systems Build", score: "Match", dept: "Sample Dept B", color: "var(--agent-placement)" },
                      { title: "Data Systems Forum", score: "Suggested", dept: "Sample Dept C", color: "var(--agent-support)" },
                    ].map((item, idx) => (
                      <div
                        key={item.title}
                        className="p-3.5 rounded-xl surface border border-[var(--border-default)] flex items-center justify-between gap-2"
                        style={{ transform: `scale(${1 - idx * 0.03})` }}
                      >
                        <div className="min-w-0">
                          <div className="font-display font-bold text-xs text-[var(--text-primary)] truncate">
                            {item.title}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)] font-mono">{item.dept}</div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-xs font-bold" style={{ color: item.color }}>
                            {item.score}
                          </span>
                          <span className="text-xs" aria-hidden="true">🎯</span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {/* STAGE 3: Instant Digital QR Pass (Printed paper with perforation notch) */}
                {activeStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: -24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={reduced ? { duration: 0.01 } : SPRING_TACTILE}
                    className="w-full max-w-md mx-auto"
                  >
                    <div className="surface ticket-notch rounded-2xl border border-[var(--border-default)] shadow-2xl p-6 relative overflow-hidden">
                      <div className="flex items-start justify-between pb-4 border-b border-[var(--border-default)]">
                        <div>
                          <span className="text-mono text-[9px] text-[var(--agent-event)] font-bold">
                            SAMPLE DIGITAL ENTRY PASSPORT
                          </span>
                          <h3 className="font-display font-extrabold text-base text-[var(--text-primary)] mt-1">
                            Autonomous Agents Sprint
                          </h3>
                          <p className="text-xs text-[var(--text-secondary)]">Campus Hall • Sample Schedule</p>
                        </div>

                        <div className="text-right">
                          <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold">
                            SAMPLE PASS
                          </span>
                        </div>
                      </div>

                      <div className="perforation-line my-4" />

                      <div className="flex items-center justify-between pt-2">
                        <div className="space-y-1">
                          <div className="text-[10px] text-[var(--text-muted)] font-mono">ATTENDEE:</div>
                          <div className="text-xs font-bold font-display text-[var(--text-primary)]">
                            Sample Student
                          </div>
                          <div className="text-[9px] font-mono text-[var(--text-faint)]">PASS ID: SAMPLE-01</div>
                        </div>

                        <div className="p-2 rounded-xl bg-white border border-stone-200 shadow-sm">
                          <QRCodeSVG
                            value="CAMPUSAI-SAMPLE-PASSPORT-01"
                            size={76}
                            level="M"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STAGE 4: Gate Scan & Rubber Stamp Slam */}
                {activeStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="w-full max-w-md mx-auto relative"
                  >
                    <div className="surface ticket-notch rounded-2xl border border-[var(--border-default)] shadow-xl p-6 relative overflow-hidden">
                      {!simplify && isInView && (
                        <motion.div
                          animate={{ y: [0, 160, 0] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute left-0 right-0 h-[2px] bg-emerald-500 shadow-[0_0_12px_#10B981] z-20 pointer-events-none"
                        />
                      )}

                      <div className="flex items-start justify-between pb-3">
                        <div>
                          <span className="text-mono text-[9px] text-emerald-700 dark:text-emerald-400 font-bold">
                            GATE SCANNER PREVIEW
                          </span>
                          <h3 className="font-display font-extrabold text-base text-[var(--text-primary)] mt-1">
                            Autonomous Agents Sprint
                          </h3>
                        </div>

                        <div className="p-1.5 rounded-lg bg-white border border-stone-200">
                          <QRCodeSVG
                            value="CAMPUSAI-SAMPLE-PASSPORT-01"
                            size={54}
                            level="M"
                          />
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-mono text-[var(--text-muted)]">Webcam QR Verification UI</span>
                        <span className="text-xs font-mono text-[var(--agent-event)] font-bold">SAMPLE GATE</span>
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
                        <Stamp label="VERIFIED" color="var(--agent-event)" rotation={-12} />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
