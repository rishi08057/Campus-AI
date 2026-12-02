"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import { isAxiosError, login, signup } from "@/lib/api";
import { AgentGlyph, campusAgentColors, CampusAgentType } from "@/components/campus/AgentGlyphs";
import { useToast } from "@/components/ui/Toast";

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
    <div className="hidden lg:flex lg:flex-col lg:justify-between lg:order-1 relative overflow-hidden rounded-2xl surface border border-[var(--border-default)] p-8 xl:p-10 shadow-xl">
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

        {/* Workspace Highlights Grid */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: "4", label: "Agent Modules", color: "var(--agent-placement)" },
            { value: "QR", label: "Digital Wallet", color: "var(--agent-event)" },
            { value: "2", label: "Paper Themes", color: "var(--accent-to)" },
            { value: "Audio", label: "4-4-4 Sanctuary", color: "var(--agent-support)" },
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
        <span>Student Hub Onboarding</span>
        <span>•</span>
        <span>2-step profile setup</span>
      </div>
    </div>
  );
}

type SignupFieldErrors = {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState<1 | 2>(1);

  const fullNameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const confirmPasswordRef = useRef<HTMLInputElement | null>(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
  });

  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<SignupFieldErrors>({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
    if (
      name === "fullName" ||
      name === "email" ||
      name === "password" ||
      name === "confirmPassword"
    ) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const validateStep1 = () => {
    const nextErrors: SignupFieldErrors = {};
    const trimmedName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      nextErrors.fullName = "Enter your full name.";
    }
    if (!trimmedEmail) {
      nextErrors.email = "Enter your university email address.";
    } else if (!emailRegex.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address (for example, name@university.edu).";
    }
    if (!formData.password) {
      nextErrors.password = "Create a password (at least 8 characters).";
    } else if (formData.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters long.";
    }
    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = "Confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    if (
      nextErrors.fullName ||
      nextErrors.email ||
      nextErrors.password ||
      nextErrors.confirmPassword
    ) {
      setFieldErrors(nextErrors);
      setError("Please review the highlighted fields before continuing.");
      if (nextErrors.fullName) fullNameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.password) passwordRef.current?.focus();
      else confirmPasswordRef.current?.focus();
      return false;
    }

    setFieldErrors({});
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
        email: formData.email.trim(),
        password: formData.password,
        name: formData.fullName.trim(),
      });

      await login(formData.email.trim(), formData.password);

      setSuccess(true);
      toast({
        title: "Account created",
        description: "Welcome to CampusAI. Opening your dashboard...",
        variant: "success",
      });

      router.push("/dashboard");
      router.refresh();
    } catch (err: unknown) {
      let friendlyMessage = "An unexpected error occurred while creating your account.";
      if (isAxiosError(err)) {
        const detail =
          (err.response?.data as { detail?: string } | undefined)?.detail;
        if (!err.response) {
          friendlyMessage =
            "Cannot reach the registration server right now. Check your connection and try again.";
        } else if (err.response.status === 409) {
          friendlyMessage =
            detail || "An account with that email already exists. Try signing in instead.";
        } else {
          friendlyMessage = detail || "Registration failed. Please check your details and try again.";
        }
      }
      setError(friendlyMessage);
      toast({
        title: "Registration failed",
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
        {/* Right: Form Panel (First in DOM for h1->h2 hierarchy) */}
        <div className="flex items-center justify-center lg:order-2 min-w-0">
          <div className="w-full max-w-md space-y-6 rounded-2xl surface border border-[var(--border-default)] p-6 sm:p-9 shadow-2xl">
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
                <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)]">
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
                <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)]">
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
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-700 dark:text-red-400 font-mono"
              >
                {error}
              </motion.div>
            )}

            {success && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                role="status"
                className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center space-y-2 font-mono text-xs text-emerald-700 dark:text-emerald-400"
              >
                <div className="text-base font-bold text-[var(--text-primary)]">Account Created!</div>
                <div>Configuring your agents and redirecting to Command Hub...</div>
              </motion.div>
            )}

            {/* Step 1 Form */}
            {step === 1 && (
              <form onSubmit={handleStep1Continue} noValidate className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="signup-fullname"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Full Name
                  </label>
                  <input
                    ref={fullNameRef}
                    id="signup-fullname"
                    type="text"
                    name="fullName"
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Full name"
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={fieldErrors.fullName ? "signup-fullname-error" : undefined}
                    className={`w-full min-h-[44px] rounded-xl px-4 py-2.5 text-base sm:text-sm surface-elevated border text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                      fieldErrors.fullName
                        ? "border-red-500 focus:border-red-500"
                        : "border-[var(--border-default)] focus:border-[var(--accent-to)]"
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p id="signup-fullname-error" className="text-xs text-red-600 dark:text-red-400">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="signup-email"
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    University Email
                  </label>
                  <input
                    ref={emailRef}
                    id="signup-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@university.edu"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "signup-email-error" : undefined}
                    className={`w-full min-h-[44px] rounded-xl px-4 py-2.5 text-base sm:text-sm surface-elevated border text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                      fieldErrors.email
                        ? "border-red-500 focus:border-red-500"
                        : "border-[var(--border-default)] focus:border-[var(--accent-to)]"
                    }`}
                  />
                  {fieldErrors.email && (
                    <p id="signup-email-error" className="text-xs text-red-600 dark:text-red-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="signup-password"
                      className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Password
                    </label>
                    <input
                      ref={passwordRef}
                      id="signup-password"
                      type="password"
                      name="password"
                      autoComplete="new-password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Min 8 chars"
                      aria-invalid={Boolean(fieldErrors.password)}
                      aria-describedby={fieldErrors.password ? "signup-password-error" : undefined}
                      className={`w-full min-h-[44px] rounded-xl px-4 py-2.5 text-base sm:text-sm surface-elevated border text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                        fieldErrors.password
                          ? "border-red-500 focus:border-red-500"
                          : "border-[var(--border-default)] focus:border-[var(--accent-to)]"
                      }`}
                    />
                    {fieldErrors.password && (
                      <p id="signup-password-error" className="text-xs text-red-600 dark:text-red-400">
                        {fieldErrors.password}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="signup-confirm"
                      className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Confirm
                    </label>
                    <input
                      ref={confirmPasswordRef}
                      id="signup-confirm"
                      type="password"
                      name="confirmPassword"
                      autoComplete="new-password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Repeat"
                      aria-invalid={Boolean(fieldErrors.confirmPassword)}
                      aria-describedby={fieldErrors.confirmPassword ? "signup-confirm-error" : undefined}
                      className={`w-full min-h-[44px] rounded-xl px-4 py-2.5 text-base sm:text-sm surface-elevated border text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                        fieldErrors.confirmPassword
                          ? "border-red-500 focus:border-red-500"
                          : "border-[var(--border-default)] focus:border-[var(--accent-to)]"
                      }`}
                    />
                    {fieldErrors.confirmPassword && (
                      <p id="signup-confirm-error" className="text-xs text-red-600 dark:text-red-400">
                        {fieldErrors.confirmPassword}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full min-h-[44px] py-3 text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20"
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
                        aria-pressed={selected}
                        onClick={() => toggleInterest(item.id)}
                        className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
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
                    className="btn-secondary min-h-[44px] px-4 py-2.5 text-xs font-medium"
                  >
                    ← Back
                  </button>

                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    disabled={loading}
                    className="btn-primary flex-1 min-h-[44px] py-2.5 text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 disabled:opacity-50"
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
              <Link
                href="/login"
                className="text-[var(--accent-to)] hover:underline font-semibold inline-flex items-center min-h-[44px] px-1"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>

        {/* Left: Showcase Panel */}
        <SignupShowcase />
      </div>
    </div>
  );
}
