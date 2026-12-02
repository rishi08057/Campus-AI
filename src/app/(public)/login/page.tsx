"use client";

import React, { Suspense, useRef, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

import { login } from "@/lib/api";
import { AgentGlyph, campusAgentColors, CampusAgentType } from "@/components/campus/AgentGlyphs";
import { useToast } from "@/components/ui/Toast";

function getSafeRedirectTarget(fromParam: string | null): string {
  if (!fromParam) return "/dashboard";
  const trimmed = fromParam.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return "/dashboard";
  }
  const beforeQueryOrHash = trimmed.split(/[?#]/)[0];
  if (/[a-zA-Z][a-zA-Z\d+.-]*:/.test(beforeQueryOrHash) || trimmed.includes("\\")) {
    return "/dashboard";
  }
  try {
    const parsed = new URL(trimmed, "https://example.invalid");
    if (parsed.origin !== "https://example.invalid" || parsed.pathname.startsWith("//")) {
      return "/dashboard";
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return "/dashboard";
  }
}

/* ────────────────────────────────────────────────────────────
   Left Panel — Workspace Showcase
   ──────────────────────────────────────────────────────────── */
function LoginShowcase() {
  const agents: CampusAgentType[] = ["event", "support", "placement", "health"];

  const exampleWorkflows = [
    { agent: "event" as CampusAgentType, text: "Browse campus events and reserve QR entry passes", tag: "Event Hub" },
    { agent: "placement" as CampusAgentType, text: "Explore placement preparation and drive guidance", tag: "Placement" },
    { agent: "support" as CampusAgentType, text: "Ask academic support & campus policy questions", tag: "Support" },
    { agent: "health" as CampusAgentType, text: "Use the 4-4-4 breathing timer and sound studio", tag: "Wellness" },
  ];

  return (
    <div
      className="hidden lg:flex lg:flex-col lg:justify-between lg:order-1 relative overflow-hidden rounded-2xl surface border border-[var(--border-default)] p-8 xl:p-10 shadow-xl"
    >
      {/* Ambient background glow (pre-feathered radial gradient, zero filter blur) */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 w-80 h-80 rounded-full opacity-15 mix-blend-multiply dark:mix-blend-screen"
        style={{ background: "radial-gradient(closest-side, #6D28D9 0%, #2563EB 48%, transparent 100%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-10 w-72 h-72 rounded-full opacity-12 mix-blend-multiply dark:mix-blend-screen"
        style={{ background: "radial-gradient(closest-side, #047857 0%, transparent 100%)" }}
      />

      <div className="relative z-10 space-y-7">
        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full surface-glass border border-[var(--border-default)] text-mono mb-4" style={{ color: "var(--text-secondary)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
            <span>STUDENT WORKSPACE</span>
          </div>

          <h2 className="font-display font-bold text-2xl xl:text-3xl tracking-tight leading-[1.1] mb-2 text-[var(--text-primary)]">
            Welcome back to{" "}
            <span className="accent-text">CampusAI</span>
          </h2>

          <p className="text-xs sm:text-sm leading-relaxed max-w-sm" style={{ color: "var(--text-secondary)" }}>
            Sign in to open your event directory, QR ticket wallet, and specialist assistant chats.
          </p>
        </div>

        {/* Example Capabilities Strip */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block">
            Sample Agent Workflows
          </span>
          <div className="space-y-2">
            {exampleWorkflows.map((item, idx) => {
              const color = campusAgentColors[item.agent];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + idx * 0.08, duration: 0.35 }}
                  className="flex items-start gap-3 rounded-xl p-3 border border-[var(--border-default)]"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                >
                  <div
                    className="w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: color.borderRgba,
                    }}
                  >
                    <AgentGlyph type={item.agent} size={13} color={color.hex} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-[var(--text-primary)] truncate">
                      {item.text}
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)] font-mono mt-0.5">
                      {item.tag}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Agent Badges Strip */}
        <div className="flex items-center gap-2 pt-2">
          {agents.map((id) => {
            const color = campusAgentColors[id];
            return (
              <div
                key={id}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-mono capitalize"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: color.borderRgba,
                  color: color.hex,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color.hex }} />
                <span>{id}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Security Note */}
      <div className="relative z-10 pt-6 border-t border-[var(--border-default)] flex items-center gap-4 text-[11px] text-[var(--text-muted)] font-mono">
        <span>JWT session cookie</span>
        <span>•</span>
        <span>4 Specialist Workspaces</span>
      </div>
    </div>
  );
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const passwordInputRef = useRef<HTMLInputElement | null>(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const fromParam = searchParams.get("from");
  const sessionParam = searchParams.get("session");
  const nextRoute = getSafeRedirectTarget(fromParam);
  const showRedirectNotice = Boolean(fromParam && nextRoute !== "/dashboard");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
    if (name === "email" || name === "password") {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nextFieldErrors: { email?: string; password?: string } = {};
    const trimmedEmail = formData.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedEmail) {
      nextFieldErrors.email = "Enter your university email address.";
    } else if (!emailPattern.test(trimmedEmail)) {
      nextFieldErrors.email = "Enter a valid email address (for example, name@university.edu).";
    }

    if (!formData.password) {
      nextFieldErrors.password = "Enter your password.";
    }

    if (nextFieldErrors.email || nextFieldErrors.password) {
      setFieldErrors(nextFieldErrors);
      setError("Please review the highlighted fields below.");
      if (nextFieldErrors.email) {
        emailInputRef.current?.focus();
      } else {
        passwordInputRef.current?.focus();
      }
      return;
    }

    setLoading(true);
    setError(null);
    setFieldErrors({});

    try {
      await login(trimmedEmail, formData.password);
      toast({
        title: "Signed in",
        description: "Redirecting to your CampusAI workspace.",
        variant: "success",
      });
      router.push(nextRoute);
      router.refresh();
    } catch (err: unknown) {
      let friendlyMessage = "An unexpected error occurred while signing in.";
      if (axios.isAxiosError(err)) {
        const detail =
          (err.response?.data as { detail?: string } | undefined)?.detail;
        if (!err.response) {
          friendlyMessage =
            "Cannot connect to the authentication server right now. Check your connection and try again.";
        } else if (err.response.status === 401 || err.response.status === 400) {
          friendlyMessage =
            detail || "Incorrect email or password. Please check your credentials and try again.";
        } else {
          friendlyMessage =
            detail || "Sign-in service returned an unexpected response. Please try again shortly.";
        }
      }
      setError(friendlyMessage);
      toast({
        title: "Sign-in failed",
        description: friendlyMessage,
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-4 pt-20 sm:pt-24 pb-12 sm:px-6 lg:px-8"
      style={{ backgroundColor: "var(--bg-canvas)" }}
    >
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Right: Clean Login Form (First in DOM for h1->h2 hierarchy) */}
        <div className="flex items-center justify-center lg:order-2 min-w-0">
          <div className="w-full max-w-md space-y-6 rounded-2xl surface border border-[var(--border-default)] p-6 sm:p-9 shadow-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-2 text-center sm:text-left"
            >
              <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)]">
                Sign in to CampusAI
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Enter your university credentials to access your dashboard.
              </p>
            </motion.div>

            {(sessionParam === "expired" || showRedirectNotice) && !error && (
              <div
                role="status"
                className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-300 font-medium"
              >
                {sessionParam === "expired"
                  ? "Your session expired or was signed out. Sign in again to continue."
                  : `Sign in to continue to ${nextRoute}.`}
              </div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-700 dark:text-red-400 font-mono"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="login-email"
                  className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  University Email
                </label>
                <input
                  ref={emailInputRef}
                  id="login-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@university.edu"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "login-email-error" : undefined}
                  className={`w-full min-h-[44px] rounded-xl px-4 py-2.5 text-base sm:text-sm surface-elevated border text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                    fieldErrors.email
                      ? "border-red-500 focus:border-red-500"
                      : "border-[var(--border-default)] focus:border-[var(--accent-to)]"
                  }`}
                />
                {fieldErrors.email && (
                  <p id="login-email-error" className="text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Password
                  </label>
                </div>
                <input
                  ref={passwordInputRef}
                  id="login-password"
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? "login-password-error" : undefined}
                  className={`w-full min-h-[44px] rounded-xl px-4 py-2.5 text-base sm:text-sm surface-elevated border text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                    fieldErrors.password
                      ? "border-red-500 focus:border-red-500"
                      : "border-[var(--border-default)] focus:border-[var(--accent-to)]"
                  }`}
                />
                {fieldErrors.password && (
                  <p id="login-password-error" className="text-xs text-red-600 dark:text-red-400">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full min-h-[44px] py-3 text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Verifying session...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <span>→</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-2 text-center text-xs text-[var(--text-secondary)]">
              <span>Don&apos;t have a student account? </span>
              <Link
                href="/signup"
                className="text-[var(--accent-to)] hover:underline font-semibold inline-flex items-center min-h-[44px] px-1"
              >
                Sign up free
              </Link>
            </div>
          </div>
        </div>

        {/* Left: Showcase Panel */}
        <LoginShowcase />
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-4 pt-20 pb-12"
          style={{ backgroundColor: "var(--bg-canvas)" }}
        >
          <div className="w-full max-w-md h-96 rounded-2xl surface border border-[var(--border-default)] animate-pulse" />
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
