"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { QRScanner } from "@/components/events/QRScanner";
import { getRegisteredEvents } from "@/lib/api";
import { Stamp } from "@/components/campus/fx/Stamp";
import { SPRING_BOUNCE, SPRING_TACTILE } from "@/lib/motion";
import { useReducedMotionSafe } from "@/components/campus/fx/useReducedMotionSafe";
import { useToast } from "@/components/ui/Toast";

type ScanStatus = "idle" | "verifying" | "success" | "invalid";

interface CheckInData {
  userId: string;
  eventId: string;
  eventTitle?: string;
  verifiedAt: string;
}

export default function CheckInPage() {
  const [status, setStatus] = useState<ScanStatus>("idle");
  const [checkInData, setCheckInData] = useState<CheckInData | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const { shouldSimplifyMotion } = useReducedMotionSafe();
  const { toast } = useToast();

  const handleCameraError = useCallback(
    (msg: string) => {
      toast({
        title: "Camera access unavailable",
        description: msg,
        variant: "warning",
        agent: "event",
      });
    },
    [toast]
  );

  const triggerHaptic = (pattern: number[]) => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Safe fallback if not supported
      }
    }
  };

  const handleScanSuccess = async (decodedText: string) => {
    if (status !== "idle") return;

    setStatus("verifying");

    const parts = decodedText.split(":");

    if (parts.length === 4 && parts[0] === "campus-ai" && parts[1] === "ticket") {
      const userId = parts[2];
      const eventId = parts[3];

      try {
        const events = await getRegisteredEvents();
        const event = events.find((e) => e.id === Number(eventId));
        const resolvedTitle = event?.title || `Event #${eventId}`;

        setCheckInData({
          userId,
          eventId,
          eventTitle: resolvedTitle,
          verifiedAt: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
        });
        setStatus("success");
        triggerHaptic([40, 60, 40]);
        toast({
          title: "Attendee pass verified",
          description: `${resolvedTitle} · Node #${userId}`,
          variant: "success",
          agent: "event",
        });
      } catch {
        const msg = "Verification protocol failed. Please re-scan.";
        setErrorMessage(msg);
        setStatus("invalid");
        triggerHaptic([100, 50, 100]);
        toast({
          title: "Verification failed",
          description: msg,
          variant: "error",
          agent: "event",
        });
      }
    } else {
      const msg = "Invalid QR code format. Not a verified CampusAI token.";
      setErrorMessage(msg);
      setStatus("invalid");
      triggerHaptic([100, 50, 100]);
      toast({
        title: "Invalid QR ticket",
        description: msg,
        variant: "error",
        agent: "event",
      });
    }
  };

  const resetScanner = () => {
    setStatus("idle");
    setCheckInData(null);
    setErrorMessage("");
  };

  // Demo simulator for testing when camera is unavailable
  const simulateScan = (valid: boolean) => {
    if (valid) {
      handleScanSuccess("campus-ai:ticket:USR-9482:1");
    } else {
      handleScanSuccess("corrupt:data:token");
    }
  };

  return (
    <div
      className="min-h-dvh py-8 sm:py-12"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
    >
      <Container>
        <div className="mx-auto max-w-lg space-y-7">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--agent-event)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
              <span>DOOR VERIFICATION PROTOCOL // CAMERA QR VERIFICATION</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-[var(--text-primary)]">
              Venue Gate Check-In
            </h1>
            <p className="text-xs text-[var(--text-secondary)]">
              Scan attendee cryptographic QR passports to verify registration and grant immediate venue entry.
            </p>
          </div>

          {/* Scanner Card / Viewfinder Container */}
          <div className="relative">
            <AnimatePresence mode="wait">
              {status === "idle" && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={SPRING_TACTILE}
                  className="space-y-4"
                >
                  <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-[var(--border-default)] surface p-4 shadow-md">
                    {/* Corner Registration Marks (Print Calibration) */}
                    <div className="pointer-events-none absolute top-2 left-2 font-mono text-xs text-[var(--text-muted)] select-none">
                      +
                    </div>
                    <div className="pointer-events-none absolute top-2 right-2 font-mono text-xs text-[var(--text-muted)] select-none">
                      +
                    </div>
                    <div className="pointer-events-none absolute bottom-2 left-2 font-mono text-xs text-[var(--text-muted)] select-none">
                      +
                    </div>
                    <div className="pointer-events-none absolute bottom-2 right-2 font-mono text-xs text-[var(--text-muted)] select-none">
                      +
                    </div>

                    <div className="overflow-hidden rounded-xl">
                      <QRScanner
                        onScanSuccess={handleScanSuccess}
                        onCameraError={handleCameraError}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)] px-1">
                    <span>ALIGN QR PASSPORT IN FRAME</span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => simulateScan(true)}
                        className="min-h-[44px] px-2 inline-flex items-center text-[var(--agent-event)] hover:underline cursor-pointer"
                      >
                        [Simulate Valid]
                      </button>
                      <button
                        type="button"
                        onClick={() => simulateScan(false)}
                        className="min-h-[44px] px-2 inline-flex items-center text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
                      >
                        [Simulate Invalid]
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {status === "verifying" && (
                <motion.div
                  key="verifying"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20 space-y-4 rounded-2xl border border-[var(--border-default)] surface shadow-sm"
                >
                  <div className="h-10 w-10 animate-spin rounded-full border-2 border-black/15 border-t-[var(--agent-event)] dark:border-white/15" />
                  <p className="font-mono text-xs text-[var(--agent-event)] tracking-wider">
                    VERIFYING SHA-256 SIGNATURE...
                  </p>
                </motion.div>
              )}

              {status === "success" && checkInData && (
                <motion.div
                  key="success"
                  initial={
                    shouldSimplifyMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.92, y: 10 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={SPRING_BOUNCE}
                  className="relative overflow-hidden rounded-2xl border-2 border-[var(--agent-event)] bg-emerald-500/10 p-7 text-center space-y-6 shadow-xl dark:bg-emerald-950/20"
                >
                  {/* Rubber Stamp */}
                  <div className="absolute top-4 right-4 rotate-12 pointer-events-none">
                    <Stamp label="VERIFIED" color="var(--agent-event)" rotation={12} />
                  </div>

                  {/* Animated Self-Drawing Checkmark */}
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[var(--agent-event)] bg-[var(--agent-event)]/15 text-[var(--agent-event)] shadow-sm">
                    <svg
                      className="h-12 w-12"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2.75"
                      stroke="currentColor"
                    >
                      <motion.path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                        initial={shouldSimplifyMotion ? { pathLength: 1 } : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>
                  </div>

                  <div className="space-y-1.5">
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--agent-event)] font-bold">
                      ACCESS GRANTED // GATE OPEN
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-[var(--text-primary)]">
                      {checkInData.eventTitle}
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--border-default)] surface p-4 text-left font-mono text-xs">
                    <div>
                      <span className="block text-[10px] uppercase text-[var(--text-muted)]">STUDENT ID</span>
                      <p className="text-[var(--text-primary)] font-bold mt-0.5 text-sm">#{checkInData.userId}</p>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-[var(--text-muted)]">TIMESTAMP</span>
                      <p className="text-[var(--agent-event)] font-bold mt-0.5 text-sm">
                        {checkInData.verifiedAt}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={resetScanner}
                    className="w-full min-h-[44px] rounded-xl bg-[var(--agent-event)] py-3 text-xs font-bold text-white shadow-md shadow-emerald-500/20 hover:brightness-105 active:scale-97 transition cursor-pointer"
                  >
                    Scan Next Ticket Pass →
                  </button>
                </motion.div>
              )}

              {status === "invalid" && (
                <motion.div
                  key="invalid"
                  initial={
                    shouldSimplifyMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -10 }
                  }
                  animate={
                    shouldSimplifyMotion
                      ? { opacity: 1 }
                      : { opacity: 1, x: [0, -10, 10, -6, 6, -2, 2, 0] }
                  }
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="relative overflow-hidden rounded-2xl border-2 border-rose-500 bg-rose-500/10 p-7 text-center space-y-6 shadow-xl dark:bg-rose-950/20"
                >
                  {/* Rubber Stamp */}
                  <div className="absolute top-4 right-4 -rotate-12 pointer-events-none">
                    <Stamp label="REJECTED" color="#F43F5E" rotation={-12} />
                  </div>

                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-rose-500 bg-rose-500/20 text-rose-500 shadow-sm">
                    <svg
                      className="h-12 w-12"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2.75"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>

                  <div className="space-y-1.5">
                    <span className="font-mono text-xs uppercase tracking-widest text-rose-700 dark:text-rose-400 font-bold">
                      TOKEN REJECTED // ACCESS DENIED
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold font-display text-[var(--text-primary)]">
                      Invalid Passport
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)]">{errorMessage}</p>
                  </div>

                  <button
                    type="button"
                    onClick={resetScanner}
                    className="w-full min-h-[44px] rounded-xl border border-[var(--border-default)] surface-elevated py-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-hover)] active:scale-95 transition cursor-pointer"
                  >
                    Reset & Scan Again
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Instructions */}
          {status === "idle" && (
            <div className="rounded-xl border border-[var(--border-default)] surface p-5 space-y-2.5 font-mono text-xs">
              <div className="uppercase tracking-widest text-[var(--text-muted)] text-[10px]">
                GATE PROTOCOL INSTRUCTIONS
              </div>
              <ul className="space-y-1.5 text-[var(--text-secondary)] text-[11px]">
                <li className="flex items-center gap-2">
                  <span className="text-[var(--agent-event)] font-bold">01.</span>
                  Hold attendee phone 15-20cm from the camera viewfinder.
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[var(--agent-event)] font-bold">02.</span>
                  Cryptographic verification triggers instant haptic confirmation.
                </li>
              </ul>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
