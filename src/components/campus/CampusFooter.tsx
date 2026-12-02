"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "@/components/theme/ThemeProvider";

export function CampusFooter() {
  const { theme, toggleTheme } = useTheme();

  return (
    <footer className="relative border-t border-[var(--border-default)] py-14" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand & Living Paper Ethos */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center shadow-md shadow-violet-500/20">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="font-display font-bold text-lg text-[var(--text-primary)] tracking-tight">
                Campus<span className="accent-text">AI</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              The Living Paper university intelligence ecosystem. Empowering students with autonomous event discovery, cryptographic QR entry passes, and specialized AI agents.
            </p>

            <div className="flex items-center gap-2 text-mono text-[11px] text-[var(--text-muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--agent-event)] animate-pulse" />
              <span>All 4 Domain Specialists Operational</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-mono text-xs font-bold text-[var(--text-primary)]">ECOSYSTEM</h4>
            <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
              <li><a href="#features" className="hover:text-[var(--text-primary)] transition-colors">Event Lifecycle</a></li>
              <li><a href="#agents" className="hover:text-[var(--text-primary)] transition-colors">4-Agent Bento</a></li>
              <li><a href="#demo" className="hover:text-[var(--text-primary)] transition-colors">Interactive Sandbox</a></li>
              <li><Link href="/login" className="hover:text-[var(--text-primary)] transition-colors">Student Login</Link></li>
              <li><Link href="/signup" className="hover:text-[var(--text-primary)] transition-colors">Join Free</Link></li>
            </ul>
          </div>

          {/* Col 3: System & Theme */}
          <div className="space-y-3">
            <h4 className="text-mono text-xs font-bold text-[var(--text-primary)]">APPEARANCE</h4>
            <p className="text-xs text-[var(--text-secondary)]">
              Toggle between warm tactile parchment and deep Night Ink parchment.
            </p>
            <button
              onClick={toggleTheme}
              className="px-3.5 py-1.5 rounded-xl border border-[var(--border-default)] surface hover:bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-primary)] transition-all cursor-pointer flex items-center gap-2"
            >
              <span>{theme === "dark" ? "☀ Switch to Light Paper" : "🌙 Switch to Night Ink"}</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--border-default)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
          <div>© {new Date().getFullYear()} CampusAI. Tactile Paper Architecture.</div>
          <div className="flex items-center gap-4">
            <span>WCAG AAA Compliant</span>
            <span>•</span>
            <span>Zero Tracking Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
