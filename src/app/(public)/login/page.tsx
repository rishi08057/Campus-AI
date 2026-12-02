"use client";

import React, { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import { login } from "@/lib/api";
import { AgentGlyph, campusAgentColors, CampusAgentType } from "@/components/campus/AgentGlyphs";

/* ────────────────────────────────────────────────────────────
   Left Panel — Atmospheric Telemetry Showcase
   ──────────────────────────────────────────────────────────── */
function LoginShowcase() {
  const agents: CampusAgentType[] = ["event", "support", "placement", "health"];

  const activityFeed = [
    { agent: "event" as CampusAgentType, text: "HackNova 2026 registration opened", time: "2m ago" },
    { agent: "placement" as CampusAgentType, text: "Microsoft SDE-1 campus drive posted", time: "15m ago" },
    { agent: "support" as CampusAgentType, text: "Library 24/7 hours synced for finals", time: "1h ago" },
    { agent: "health" as CampusAgentType, text: "Box breathing pacer session completed", time: "3h ago" },
  ];

  return (
    <div
      className="hidden lg:flex lg:flex-col lg:justify-between relative overflow-hidden rounded-2xl surface border border-[var(--border-default)] p-8 xl:p-10 shadow-xl"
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
            <span>ALL SYSTEMS OPERATIONAL</span>
          </div>

          <h2 className="font-display font-bold text-2xl xl:text-3xl tracking-tight leading-[1.1] mb-2 text-[var(--text-primary)]">
            Welcome back to{" "}
            <span className="accent-text">CampusAI</span>
          </h2>

          <p className="text-xs sm:text-sm leading-relaxed max-w-sm" style={{ color: "var(--text-secondary)" }}>
            Your autonomous campus agents have been keeping tabs while you were away.
          </p>
        </div>

        {/* Live Activity Ticker */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block">
            Real-Time Campus Activity
          </span>
          <div className="space-y-2">
            {activityFeed.map((item, idx) => {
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
                      {item.time}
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
        <span>🔒 Secure JWT session</span>
        <span>•</span>
        <span>⚡ Sub-80ms authentication</span>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Main Login Page
   ──────────────────────────────────────────────────────────── */
export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please fill in both fields");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await login(formData.email, formData.password);
      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.detail ||
            "Invalid email or password. Please try again."
        );
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-12 sm:px-6 lg:px-8"
      style={{ backgroundColor: "var(--bg-canvas)" }}
    >
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Left: Showcase Panel */}
        <LoginShowcase />

        {/* Right: Clean Login Form */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-md space-y-6 rounded-2xl surface border border-[var(--border-default)] p-7 sm:p-9 shadow-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-2 text-center sm:text-left"
            >
              <h1 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                Sign in to CampusAI
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Enter your university credentials to access your dashboard.
              </p>
            </motion.div>

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-700 dark:text-red-400 font-mono"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                  University Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@university.edu"
                  required
                  className="w-full rounded-xl px-4 py-2.5 text-sm surface-elevated border border-[var(--border-default)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-to)] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                    Password
                  </label>
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-xl px-4 py-2.5 text-sm surface-elevated border border-[var(--border-default)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-to)] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3 text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 disabled:opacity-50"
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
              <Link href="/signup" className="text-[var(--accent-to)] hover:underline font-semibold">
                Sign up free
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
