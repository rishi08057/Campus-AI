"use client";

import React, { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

import { signup } from "@/lib/api";
import { AgentGlyph, campusAgentColors, CampusAgentType } from "@/components/campus/AgentGlyphs";

const INTEREST_OPTIONS = [
  { id: "ai-ml", label: "AI & Machine Learning", emoji: "🤖" },
  { id: "web-dev", label: "Web Development", emoji: "🌐" },
  { id: "mobile", label: "Mobile Apps", emoji: "📱" },
  { id: "data-science", label: "Data Science", emoji: "📊" },
  { id: "cybersecurity", label: "Cybersecurity", emoji: "🔐" },
  { id: "cloud", label: "Cloud & DevOps", emoji: "☁️" },
  { id: "robotics", label: "Robotics & IoT", emoji: "🦾" },
  { id: "blockchain", label: "Blockchain", emoji: "⛓️" },
  { id: "game-dev", label: "Game Development", emoji: "🎮" },
  { id: "design", label: "UI/UX Design", emoji: "🎨" },
  { id: "competitive", label: "Competitive Programming", emoji: "⚡" },
  { id: "research", label: "Academic Research", emoji: "📝" },
  { id: "entrepreneurship", label: "Entrepreneurship", emoji: "🚀" },
  { id: "finance", label: "Finance & Quant", emoji: "📈" },
  { id: "wellness", label: "Mental Wellness", emoji: "🧘" },
];

function SignupShowcase() {
  const agents: CampusAgentType[] = ["event", "support", "placement", "health"];

  return (
    <div className="hidden lg:flex lg:flex-col lg:justify-between relative overflow-hidden rounded-2xl surface border border-[var(--border-default)] p-8 xl:p-10 shadow-xl">
      {/* Background glow effects (pre-feathered radial gradients, zero filter blur) */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 w-80 h-80 rounded-full opacity-15 mix-blend-multiply dark:mix-blend-screen"
        style={{ background: "radial-gradient(closest-side, #6D28D9 0%, #2563EB 48%, transparent 100%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-10 w-72 h-72 rounded-full opacity-12 mix-blend-multiply dark:mix-blend-screen"
        style={{ background: "radial-gradient(closest-side, #0369A1 0%, transparent 100%)" }}
      />

      <div className="relative z-10 space-y-7">
        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full surface-glass border border-[var(--border-default)] text-mono mb-4" style={{ color: "var(--text-secondary)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
            <span>STUDENT ONBOARDING</span>
          </div>

          <h2 className="font-display font-bold text-2xl xl:text-3xl tracking-tight leading-[1.1] mb-2 text-[var(--text-primary)]">
            Join the <span className="accent-text">CampusAI</span> Network
          </h2>

          <p className="text-xs sm:text-sm leading-relaxed max-w-sm" style={{ color: "var(--text-secondary)" }}>
            Unlock 4 specialized AI agents, digital QR ticket passports, and personalized hackathon recommendations.
          </p>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: "4", label: "AI Agents", color: "var(--agent-placement)" },
            { value: "18+", label: "Live Events", color: "var(--agent-event)" },
            { value: "<180ms", label: "Avg Latency", color: "var(--accent-to)" },
            { value: "24/7", label: "Availability", color: "var(--agent-support)" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[var(--border-default)] p-3 space-y-1"
              style={{ backgroundColor: "var(--bg-elevated)" }}
            >
              <div className="text-xl font-bold font-display" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-[11px] font-mono text-[var(--text-muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Agent Preview Strip */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block">
            Specialized Agents Ready For You
          </span>
          <div className="space-y-2">
            {agents.map((id, idx) => {
              const color = campusAgentColors[id];
              return (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + idx * 0.08, duration: 0.35 }}
                  className="flex items-center gap-3 rounded-xl border border-[var(--border-default)] px-3.5 py-2.5"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                >
                  <div
                    className="w-7 h-7 rounded-lg border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: color.borderRgba,
                    }}
                  >
                    <AgentGlyph type={id} size={15} color={color.hex} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-[var(--text-primary)] truncate font-display">
                      {color.name}
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)] truncate">
                      {color.role}
                    </div>
                  </div>
                  <span className="shrink-0 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color.hex }} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Security Note */}
      <div className="relative z-10 pt-6 border-t border-[var(--border-default)] flex items-center gap-4 text-[11px] text-[var(--text-muted)] font-mono">
        <span>🔒 100% Free student access</span>
        <span>•</span>
        <span>⚡ 30-second setup</span>
      </div>
    </div>
  );
}

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
  });

  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const validateStep1 = () => {
    if (!formData.email || !formData.password || !formData.fullName) {
      setError("All fields are required");
      return false;
    }
    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }
    return true;
  };

  const handleStep1Continue = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      setError(null);
      setStep(2);
    }
  };

  const handleFinalSubmit = async () => {
    setLoading(true);
    setError(null);

    try {
      await signup({
        email: formData.email,
        password: formData.password,
        name: formData.fullName,
      });

      setSuccess(true);

      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } catch (err: any) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.detail ||
            "Registration failed. Please try again."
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
        <SignupShowcase />

        {/* Right: Form Panel */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-md space-y-6 rounded-2xl surface border border-[var(--border-default)] p-7 sm:p-9 shadow-2xl">
            {/* Step Progress Bar */}
            <div className="flex items-center gap-3 mb-1">
              <div className="flex items-center gap-2 flex-1">
                <div
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    step >= 1 ? "accent-gradient" : "bg-black/[0.08]"
                  }`}
                />
                <div
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    step >= 2 ? "accent-gradient" : "bg-black/[0.08]"
                  }`}
                />
              </div>
              <span className="text-[10px] font-mono text-[var(--text-muted)]">
                STEP {step} OF 2
              </span>
            </div>

            {/* Step 1 Title */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-1.5"
              >
                <h1 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                  Create your student profile
                </h1>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Enter your credentials to configure your student agent hub.
                </p>
              </motion.div>
            )}

            {/* Step 2 Title */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-1.5"
              >
                <h1 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                  Select your interests
                </h1>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  This tailors your event recommendation engine from day one.
                </p>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-700 dark:text-red-400 font-mono"
              >
                {error}
              </motion.div>
            )}

            {success && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center space-y-2 font-mono text-xs text-emerald-700 dark:text-emerald-400"
              >
                <div className="text-base font-bold text-[var(--text-primary)]">Account Created! 🎉</div>
                <div>Configuring your agents and redirecting to Command Hub...</div>
              </motion.div>
            )}

            {/* Step 1 Form */}
            {step === 1 && (
              <form onSubmit={handleStep1Continue} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Alex Rivera"
                    required
                    className="w-full rounded-xl px-4 py-2.5 text-sm surface-elevated border border-[var(--border-default)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-to)] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                    University Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@university.edu"
                    required
                    className="w-full rounded-xl px-4 py-2.5 text-sm surface-elevated border border-[var(--border-default)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-to)] transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Min 8 chars"
                      required
                      className="w-full rounded-xl px-4 py-2.5 text-sm surface-elevated border border-[var(--border-default)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-to)] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                      Confirm
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Repeat"
                      required
                      className="w-full rounded-xl px-4 py-2.5 text-sm surface-elevated border border-[var(--border-default)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-to)] transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-3 text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20"
                >
                  <span>Continue to Interests</span>
                  <span>→</span>
                </button>
              </form>
            )}

            {/* Step 2 Form: Interests Picker */}
            {step === 2 && !success && (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2 max-h-56 overflow-y-auto pr-1">
                  {INTEREST_OPTIONS.map((item) => {
                    const selected = selectedInterests.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleInterest(item.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                          selected
                            ? "bg-[var(--accent-from)] text-white border border-[var(--accent-to)] shadow-sm"
                            : "surface-elevated border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)]"
                        }`}
                      >
                        <span>{item.emoji}</span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-secondary px-4 py-2.5 text-xs font-medium"
                  >
                    ← Back
                  </button>

                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    disabled={loading}
                    className="btn-primary flex-1 py-2.5 text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Creating account...</span>
                      </>
                    ) : (
                      <>
                        <span>Complete Registration</span>
                        <span>✓</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <div className="pt-2 text-center text-xs text-[var(--text-secondary)]">
              <span>Already registered? </span>
              <Link href="/login" className="text-[var(--accent-to)] hover:underline font-semibold">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
