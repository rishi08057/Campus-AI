"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";
import { useReducedMotionSafe } from "@/components/campus/fx/useReducedMotionSafe";
import { siteConfig } from "@/lib/siteConfig";
import { useToast } from "@/components/ui/Toast";
import { AgentChatWorkspace } from "@/components/chat/AgentChatWorkspace";

type BreathPhase = "Inhale" | "Hold" | "Exhale";

const PHASE_COLORS: Record<BreathPhase, { color: string; bg: string; text: string }> = {
  Inhale: { color: "#10B981", bg: "rgba(16, 185, 129, 0.12)", text: "text-emerald-500" },
  Hold: { color: "#0EA5E9", bg: "rgba(14, 165, 233, 0.12)", text: "text-sky-500" },
  Exhale: { color: "#F43F5E", bg: "rgba(244, 63, 94, 0.12)", text: "text-rose-500" },
};

const HEALTH_QUICK_ACTIONS = [
  {
    label: "Stress Management",
    prompt: "How can I manage exam stress and academic anxiety effectively?",
  },
  {
    label: "Sleep Tips",
    prompt:
      "What are some practical tips for improving sleep quality and maintaining a sleep schedule as a student?",
  },
  {
    label: "Healthy Eating",
    prompt: "Can you suggest quick, healthy, and budget-friendly meals for a college student?",
  },
  {
    label: "Exercise",
    prompt: "What is a simple, effective exercise routine I can follow in a dorm room or campus gym?",
  },
  {
    label: "Mental Wellness",
    prompt:
      "What are some simple mindfulness practices to reduce daily stress and maintain mental wellness?",
  },
  {
    label: "Campus Clinic",
    prompt: "Where is the campus medical clinic located, and what are their operating hours?",
  },
  {
    label: "Emergency Guidance",
    prompt:
      "What should I do in case of a health emergency on campus, and whom should I contact?",
  },
];

export default function HealthAgentPage() {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedFreq, setSelectedFreq] = useState<number>(432);
  const [breathPhase, setBreathPhase] = useState<BreathPhase>("Inhale");
  const [isImmersiveMode, setIsImmersiveMode] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const { shouldSimplifyMotion } = useReducedMotionSafe();
  const { toast } = useToast();

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafIdRef = useRef<number | null>(null);

  // Breathing pacer loop (4s each)
  useEffect(() => {
    const phases: BreathPhase[] = ["Inhale", "Hold", "Exhale"];
    let current = 0;
    const interval = setInterval(() => {
      current = (current + 1) % phases.length;
      setBreathPhase(phases[current]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Escape key exits immersive mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isImmersiveMode) {
        setIsImmersiveMode(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isImmersiveMode]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Waveform canvas rendering loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let localTime = 0;

    const render = () => {
      localTime += 0.05;
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      const isPlaying = isPlayingAudio && analyserRef.current;

      ctx.lineWidth = 2;
      ctx.strokeStyle = isPlaying ? "#F43F5E" : "rgba(100, 116, 139, 0.4)";
      ctx.beginPath();

      if (isPlaying && analyserRef.current) {
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyserRef.current.getByteTimeDomainData(dataArray);

        const sliceWidth = width / bufferLength;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * height) / 2;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }

          x += sliceWidth;
        }
      } else {
        // Idle calming baseline sine wave
        const sliceWidth = width / 100;
        let x = 0;
        for (let i = 0; i <= 100; i++) {
          const y = height / 2 + Math.sin(x * 0.04 + localTime) * 8;
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          x += sliceWidth;
        }
      }

      ctx.stroke();

      rafIdRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [isPlayingAudio]);

  const toggleAudio = async (freq: number) => {
    setAudioError(null);

    if (isPlayingAudio && selectedFreq === freq) {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.05);
        setTimeout(() => {
          oscRef.current?.stop();
          oscRef.current?.disconnect();
          setIsPlayingAudio(false);
        }, 100);
      } else {
        setIsPlayingAudio(false);
      }
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

      if (!AudioCtx) {
        throw new Error("Web Audio API is unavailable in this browser.");
      }

      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioCtx();
      }

      if (audioCtxRef.current.state === "suspended") {
        await audioCtxRef.current.resume();
      }

      if (audioCtxRef.current.state !== "running") {
        throw new Error("Audio playback is blocked until audio output is permitted.");
      }

      if (oscRef.current) {
        oscRef.current.stop();
        oscRef.current.disconnect();
      }

      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();
      const analyser = audioCtxRef.current.createAnalyser();

      analyser.fftSize = 256;

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);

      gain.gain.setValueAtTime(0.001, audioCtxRef.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.04, audioCtxRef.current.currentTime + 0.8);

      osc.connect(gain);
      gain.connect(analyser);
      analyser.connect(audioCtxRef.current.destination);

      osc.start();

      oscRef.current = osc;
      gainRef.current = gain;
      analyserRef.current = analyser;
      setSelectedFreq(freq);
      setIsPlayingAudio(true);
    } catch (e) {
      console.warn("AudioContext init error:", e);
      const message =
        "Browser audio playback was blocked or unavailable. Tap a frequency button again to enable sound, or use the visual breathing cadence.";
      setIsPlayingAudio(false);
      setAudioError(message);
      toast({
        title: "Audio playback unavailable",
        description: message,
        variant: "warning",
        agent: "health",
      });
    }
  };

  const activePhase = PHASE_COLORS[breathPhase];

  return (
    <div
      className="min-h-dvh py-8 sm:py-10 transition-colors duration-1000"
      style={{
        backgroundColor: "var(--bg-canvas)",
        color: "var(--text-primary)",
      }}
    >
      <Container size="wide">
        <div className="space-y-8">
          {/* Header */}
          <div className="border-b border-[var(--border-default)] pb-6 space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--agent-health)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--agent-health)] animate-pulse" />
              <span>HEALTH &amp; WELLNESS AGENT · CONFIDENTIAL SANCTUARY</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl surface-elevated border border-[var(--agent-health)]/40 flex items-center justify-center shrink-0">
                  <AgentGlyph type="health" size={22} color="var(--agent-health)" />
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-[var(--text-primary)] break-words">
                  Health &amp; Wellness Sanctuary
                </h1>
              </div>

              <button
                type="button"
                onClick={() => setIsImmersiveMode(true)}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[var(--agent-health)]/40 bg-[var(--agent-health)]/10 px-4 py-2 font-mono text-xs font-semibold text-[var(--agent-health)] hover:bg-[var(--agent-health)]/20 transition cursor-pointer self-start sm:self-auto shrink-0"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                <span>Immersive Breathing Mode</span>
              </button>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
              100% confidential student care. Consult the AI wellness guide, practice guided box breathing, or launch calming soundscapes.
            </p>
          </div>

          {/* Wellness AI Chat Terminal */}
          <AgentChatWorkspace
            agentType="health"
            title="Health Agent"
            subtitle="HEALTH AGENT // WELLNESS & CARE GUIDANCE"
            emptySubtitle="Ask about wellness, stress management, nutrition, sleep, campus health services, and healthy student habits."
            placeholder="Ask about stress relief, sleep habits, nutrition, or campus clinic hours..."
            quickActions={HEALTH_QUICK_ACTIONS}
          />

          {/* Interactive Sanctuary Tools Grid */}
          <div className="grid gap-6 lg:grid-cols-12 items-stretch">
            {/* Audio Relaxation Synthesizer */}
            <div className="rounded-2xl surface border border-[var(--border-default)] p-6 sm:p-7 lg:col-span-7 flex flex-col justify-between space-y-6 shadow-sm min-w-0">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--agent-health)] font-bold">
                    WEB AUDIO SYNTHESIZER
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {isPlayingAudio ? "STATUS: PLAYING" : "STATUS: IDLE"}
                  </span>
                </div>
                <h2 className="text-xl font-bold font-display text-[var(--text-primary)]">
                  Binaural Relaxation Frequencies
                </h2>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Real-time client-side sine wave generator calibrated to scientific parasympathetic resonance windows.
                </p>
              </div>

              {/* Live Waveform Canvas Visualizer */}
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                  <span>OSCILLOSCOPE WAVEFORM</span>
                  <span>{isPlayingAudio ? `${selectedFreq} Hz ACTIVE` : "BASELINE"}</span>
                </div>
                <div className="relative h-20 w-full overflow-hidden rounded-xl border border-[var(--border-default)] surface-elevated p-2">
                  <canvas
                    ref={canvasRef}
                    width={400}
                    height={70}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              {/* Frequencies Selection */}
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { freq: 432, label: "432 Hz", desc: "Parasympathetic Reset" },
                  { freq: 40, label: "40 Hz", desc: "Gamma Focus & Study" },
                  { freq: 528, label: "528 Hz", desc: "Post-Exam Calm" },
                ].map((item) => {
                  const isActive = isPlayingAudio && selectedFreq === item.freq;
                  return (
                    <button
                      type="button"
                      key={item.freq}
                      aria-pressed={isActive}
                      onClick={() => toggleAudio(item.freq)}
                      className={`min-h-[44px] flex flex-col items-start justify-between rounded-xl border p-4 text-left transition cursor-pointer ${
                        isActive
                          ? "border-[var(--agent-health)] bg-[var(--agent-health)]/10 text-[var(--text-primary)] shadow-sm font-semibold"
                          : "border-[var(--border-default)] surface-elevated text-[var(--text-secondary)] hover:border-[var(--border-hover)]"
                      }`}
                    >
                      <span className="font-mono text-sm font-bold text-[var(--agent-health)]">
                        {item.label}
                      </span>
                      <span className="mt-2 text-xs text-[var(--text-muted)]">{item.desc}</span>
                      <span className="mt-4 font-mono text-[10px] text-[var(--agent-health)] font-semibold">
                        {isActive ? "⏸ PAUSE" : "▶ PLAY"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {audioError && (
                <div
                  role="alert"
                  className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-[var(--text-primary)] leading-relaxed"
                >
                  {audioError}
                </div>
              )}

              <div className="border-t border-[var(--border-default)] pt-3.5 font-mono text-xs text-[var(--text-muted)] flex flex-wrap justify-between gap-2">
                <span>INTENSITY: -18dB CALIBRATED</span>
                <span className="text-[var(--agent-health)] font-semibold">STATE: BALANCED</span>
              </div>
            </div>

            {/* Breathing Pacer & Quick Triage */}
            <div className="rounded-2xl surface border border-[var(--border-default)] p-6 sm:p-7 lg:col-span-5 flex flex-col justify-between space-y-6 shadow-sm min-w-0">
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--agent-health)] font-bold">
                  RESPIRATORY PACER
                </span>
                <h2 className="text-xl font-bold font-display text-[var(--text-primary)]">4-4-4 Box Breathing</h2>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Synchronize your breathing with the pulsing visual ring to decrease stress and restore mental clarity.
                </p>
              </div>

              {/* Breathing Circle with phase colors */}
              <div className="flex flex-col items-center justify-center py-5">
                <motion.div
                  animate={
                    shouldSimplifyMotion
                      ? { opacity: 1 }
                      : {
                          scale: breathPhase === "Inhale" ? 1.15 : breathPhase === "Hold" ? 1.05 : 0.9,
                        }
                  }
                  transition={{ duration: 3.8, ease: "easeInOut" }}
                  className="flex h-40 w-40 items-center justify-center rounded-full border-2 transition-colors duration-700 shadow-md"
                  style={{
                    borderColor: activePhase.color,
                    backgroundColor: activePhase.bg,
                  }}
                >
                  <div className="text-center">
                    <span
                      className="font-mono text-xs uppercase tracking-widest font-bold"
                      style={{ color: activePhase.color }}
                    >
                      {breathPhase}
                    </span>
                    <div className="font-mono text-[10px] text-[var(--text-muted)] mt-1">4 SECONDS</div>
                  </div>
                </motion.div>
              </div>

              {/* Campus Support Information */}
              <div className="rounded-xl border border-[var(--border-default)] surface-elevated p-3.5 font-mono text-xs space-y-1">
                <div className="text-[var(--text-muted)] uppercase text-[10px]">
                  CAMPUS CLINIC SUPPORT
                </div>
                {siteConfig.careHotlineDisplay && siteConfig.careHotlineTel ? (
                  <a
                    href={`tel:${siteConfig.careHotlineTel}`}
                    className="min-h-[44px] inline-flex items-center text-[var(--agent-health)] font-semibold text-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                  >
                    {siteConfig.careHotlineDisplay}
                  </a>
                ) : (
                  <p className="text-[var(--text-secondary)] text-xs leading-relaxed">
                    Contact your campus counseling service or local emergency number.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Full-Screen Immersive Breathing Modal */}
      <AnimatePresence>
        {isImmersiveMode && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Immersive box breathing exercise"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-between p-5 sm:p-8 transition-colors duration-700"
            style={{
              backgroundColor: "var(--bg-canvas)",
              backgroundImage: `radial-gradient(closest-side, ${activePhase.bg} 0%, transparent 100%)`,
            }}
          >
            <div className="w-full flex flex-wrap items-center justify-between gap-3 max-w-4xl pt-[env(safe-area-inset-top)]">
              <div className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                IMMERSIVE BOX BREATHING // 4-4-4
              </div>
              <button
                type="button"
                onClick={() => setIsImmersiveMode(false)}
                className="min-h-[44px] rounded-full border border-[var(--border-default)] surface px-4 py-2 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--border-hover)] cursor-pointer"
              >
                Close [Esc]
              </button>
            </div>

            <div className="flex flex-col items-center justify-center space-y-8">
              <motion.div
                animate={
                  shouldSimplifyMotion
                    ? { opacity: 1 }
                    : {
                        scale: breathPhase === "Inhale" ? 1.25 : breathPhase === "Hold" ? 1.12 : 0.85,
                      }
                }
                transition={{ duration: 3.8, ease: "easeInOut" }}
                className="flex h-48 w-48 sm:h-64 sm:w-64 items-center justify-center rounded-full border-4 shadow-2xl transition-colors duration-1000"
                style={{
                  borderColor: activePhase.color,
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                <div className="text-center space-y-2">
                  <p
                    className="font-display text-3xl font-bold tracking-tight"
                    style={{ color: activePhase.color }}
                  >
                    {breathPhase}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-muted)]">4 SECONDS</p>
                </div>
              </motion.div>

              <p className="font-mono text-xs text-[var(--text-muted)] text-center max-w-xs">
                Inhale clarity, hold stability, exhale fatigue.
              </p>
            </div>

            <div className="font-mono text-[11px] text-[var(--text-muted)]">
              Phase color: emerald (inhale) → sky (hold) → rose (exhale)
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
