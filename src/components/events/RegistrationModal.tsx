"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import axios from "axios";
import { registerForEvent } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  eventId: number;
  eventTitle: string;
}

export function RegistrationModal({
  isOpen,
  onClose,
  onSuccess,
  eventId,
  eventTitle,
}: RegistrationModalProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const { toast } = useToast();

  const handleClose = useCallback(() => {
    setStatus("idle");
    setMessage("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    return () => {
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && status !== "loading") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, status, handleClose]);

  if (!isOpen) return null;

  const handleRegister = async () => {
    setStatus("loading");
    try {
      const response = await registerForEvent({ userId: 0, eventId });
      if (response.success) {
        setStatus("success");
        setMessage(response.message);
        toast({
          title: "RSVP confirmed",
          description: `Entry pass generated for ${eventTitle}.`,
          variant: "success",
          agent: "event",
        });
        if (onSuccess) onSuccess();
      } else {
        setStatus("error");
        setMessage(response.message);
        toast({
          title: "Could not complete RSVP",
          description: response.message || "Please try again.",
          variant: "error",
          agent: "event",
        });
      }
    } catch (err: unknown) {
      const fallbackMsg = axios.isAxiosError(err) && !err.response
        ? "Network unreachable. Check your connection and retry."
        : "Failed to register. Please verify your student session.";
      setStatus("error");
      setMessage(fallbackMsg);
      toast({
        title: "RSVP failed",
        description: fallbackMsg,
        variant: "error",
        agent: "event",
      });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && status !== "loading") {
          handleClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl surface-elevated border border-[var(--border-default)] p-6 sm:p-7 text-[var(--text-primary)] shadow-2xl outline-none"
      >
        {status === "success" ? (
          <div className="text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--agent-event)]/40 bg-[var(--agent-event)]/10 text-[var(--agent-event)]">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--agent-event)] font-semibold">
                REGISTRATION CONFIRMED
              </span>
              <h2 id="rsvp-modal-title" className="text-lg font-bold font-display text-[var(--text-primary)]">Entry Pass Granted</h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {message || "Your cryptographic entry passport has been generated."}
              </p>
            </div>
            <div className="pt-2 flex flex-col gap-2">
              <Link
                href={`/agents/event/tickets/${eventId}`}
                className="btn-primary w-full min-h-[44px] inline-flex items-center justify-center py-2.5 text-center text-xs font-semibold"
              >
                View Ticket Passport
              </Link>
              <button
                type="button"
                onClick={handleClose}
                className="btn-secondary w-full min-h-[44px] py-2 text-center text-xs font-medium"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--agent-event)] font-semibold">
                RSVP PROTOCOL
              </div>
              <h2 id="rsvp-modal-title" className="text-lg font-bold font-display text-[var(--text-primary)] break-words">{eventTitle}</h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Confirm your student node RSVP to generate an offline verifiable QR ticket.
              </p>
            </div>

            {status === "error" && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 font-mono text-xs text-red-700 dark:text-red-400">
                {message}
              </div>
            )}

            <div className="rounded-xl border border-[var(--border-default)] surface p-3.5 font-mono text-xs space-y-1 text-[var(--text-secondary)]">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-[var(--text-muted)]">PASSPORT FORMAT:</span>
                <span className="text-[var(--agent-event)] font-semibold">SHA-256 ENCRYPTED</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-[var(--text-muted)]">OFFLINE ACCESS:</span>
                <span className="text-[var(--text-primary)]">ENABLED</span>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleClose}
                disabled={status === "loading"}
                className="btn-secondary flex-1 min-h-[44px] py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleRegister}
                disabled={status === "loading"}
                className="btn-primary flex-1 min-h-[44px] py-2 text-xs font-semibold disabled:opacity-50"
              >
                {status === "loading" ? "Generating Pass..." : "Confirm & RSVP"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
