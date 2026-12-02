"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useReducedMotionSafe } from "@/components/campus/fx/useReducedMotionSafe";

export type ToastVariant = "info" | "success" | "error" | "warning";
export type ToastAgent = "event" | "support" | "placement" | "health";

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  agent?: ToastAgent;
  durationMs?: number;
}

interface ToastItem extends Required<Pick<ToastInput, "title" | "variant" | "durationMs">> {
  id: string;
  description?: string;
  agent?: ToastAgent;
}

interface ToastContextValue {
  toast: (input: ToastInput) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const VARIANT_ACCENT: Record<ToastVariant, string> = {
  info: "var(--accent)",
  success: "#047857",
  error: "#DC2626",
  warning: "#B45309",
};

const AGENT_ACCENT: Record<ToastAgent, string> = {
  event: "var(--agent-event)",
  support: "var(--agent-support)",
  placement: "var(--agent-placement)",
  health: "var(--agent-health)",
};

function subscribeOnlineStatus(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getOnlineSnapshot() {
  return typeof navigator !== "undefined" ? navigator.onLine : true;
}

function getOnlineServerSnapshot() {
  return true;
}

export function OfflineBanner() {
  const isOnline = useSyncExternalStore(
    subscribeOnlineStatus,
    getOnlineSnapshot,
    getOnlineServerSnapshot
  );

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-[95] w-[calc(100%-1.5rem)] max-w-xl rounded-xl border border-amber-600/40 bg-[var(--bg-surface)] px-4 py-2.5 shadow-lg flex items-center gap-3 text-xs text-[var(--text-primary)]"
    >
      <span
        className="w-2.5 h-2.5 rounded-full bg-amber-600 shrink-0"
        aria-hidden="true"
      />
      <p className="min-w-0 leading-snug">
        <span className="font-semibold">You appear to be offline.</span>{" "}
        <span className="text-[var(--text-secondary)]">
          Saved QR passes remain viewable, while live requests require a connection.
        </span>
      </p>
    </div>
  );
}

interface ToastCardProps {
  item: ToastItem;
  reducedMotion: boolean;
  onDismiss: (id: string) => void;
}

function ToastCard({ item, reducedMotion, onDismiss }: ToastCardProps) {
  const remainingRef = useRef<number>(item.durationMs);
  const startedAtRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);
  const pausedRef = useRef<boolean>(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    if (remainingRef.current <= 0) {
      onDismiss(item.id);
      return;
    }
    startedAtRef.current = Date.now();
    timerRef.current = window.setTimeout(() => {
      onDismiss(item.id);
    }, remainingRef.current);
  }, [clearTimer, item.id, onDismiss]);

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, [startTimer, clearTimer]);

  const handlePause = () => {
    if (pausedRef.current) return;
    pausedRef.current = true;
    clearTimer();
    if (startedAtRef.current > 0) {
      const elapsed = Date.now() - startedAtRef.current;
      remainingRef.current = Math.max(0, remainingRef.current - elapsed);
    }
  };

  const handleResume = () => {
    if (!pausedRef.current) return;
    pausedRef.current = false;
    startTimer();
  };

  const stripeColor = item.agent ? AGENT_ACCENT[item.agent] : VARIANT_ACCENT[item.variant];
  const isError = item.variant === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
      onFocus={handlePause}
      onBlur={handleResume}
      className={`pointer-events-auto relative overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-lg flex items-start gap-3 p-3.5 pl-4 ${
        reducedMotion ? "" : "transition-opacity duration-150"
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1"
        style={{ backgroundColor: stripeColor }}
      />

      <div className="min-w-0 flex-1 space-y-0.5 pt-0.5">
        <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-snug break-words">
          {item.title}
        </p>
        {item.description && (
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed break-words">
            {item.description}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onDismiss(item.id)}
        aria-label={`Dismiss notification: ${item.title}`}
        className="inline-flex min-h-[44px] min-w-[44px] -my-2 -mr-2 shrink-0 items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counterRef = useRef(0);
  const { shouldSimplifyMotion } = useReducedMotionSafe();

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const dismissAll = useCallback(() => {
    setToasts([]);
  }, []);

  const toast = useCallback((input: ToastInput) => {
    counterRef.current += 1;
    const id = `toast-${Date.now()}-${counterRef.current}`;
    const nextToast: ToastItem = {
      id,
      title: input.title,
      description: input.description,
      variant: input.variant ?? "info",
      agent: input.agent,
      durationMs: input.durationMs ?? 5000,
    };

    setToasts((prev) => [...prev.slice(-2), nextToast]);
    return id;
  }, []);

  const value = useMemo<ToastContextValue>(
    () => ({ toast, dismiss, dismissAll }),
    [toast, dismiss, dismissAll]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        role="region"
        aria-label="Notifications"
        className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-3 right-3 sm:left-auto sm:right-5 sm:w-full sm:max-w-sm z-[100] flex flex-col gap-2.5"
      >
        {toasts.map((item) => (
          <ToastCard
            key={item.id}
            item={item}
            reducedMotion={shouldSimplifyMotion}
            onDismiss={dismiss}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

const NOOP_TOAST: ToastContextValue = {
  toast: () => "",
  dismiss: () => undefined,
  dismissAll: () => undefined,
};

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  return ctx ?? NOOP_TOAST;
}
