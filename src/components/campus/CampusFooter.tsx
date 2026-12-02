"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "@/components/theme/ThemeProvider";
import { siteConfig } from "@/lib/siteConfig";

interface CampusFooterProps {
  currentYear?: number;
}

export function CampusFooter({ currentYear }: CampusFooterProps) {
  const { theme, toggleTheme } = useTheme();
  const displayYear = currentYear ?? 2026;
  const hasContact =
    Boolean(siteConfig.supportEmail) ||
    Boolean(siteConfig.supportPhoneDisplay && siteConfig.supportPhoneTel);
  const socialEntries = [
    { label: "GitHub", href: siteConfig.social.github },
    { label: "Twitter / X", href: siteConfig.social.twitter },
    { label: "Instagram", href: siteConfig.social.instagram },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="relative border-t border-[var(--border-default)] py-14" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand & Living Paper Ethos */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="sr-only">Site Footer</h2>
            <Link
              href="/"
              aria-label={`${siteConfig.siteName} home`}
              className="inline-flex items-center gap-2.5 group min-h-[44px] rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center shadow-md shadow-violet-500/20">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="font-display font-bold text-lg text-[var(--text-primary)] tracking-tight">
                {siteConfig.siteName === "CampusAI" ? (
                  <>
                    Campus<span className="accent-text">AI</span>
                  </>
                ) : (
                  siteConfig.siteName
                )}
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              {siteConfig.siteTagline}. Tactile paper workspaces for campus event discovery, QR passes, and student agent workflows.
            </p>

            {(hasContact || socialEntries.length > 0) && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs font-mono text-[var(--text-secondary)]">
                {siteConfig.supportEmail && (
                  <a
                    href={`mailto:${siteConfig.supportEmail}`}
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center text-[var(--accent)] hover:underline rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {siteConfig.supportEmail}
                  </a>
                )}
                {siteConfig.supportPhoneDisplay && siteConfig.supportPhoneTel && (
                  <a
                    href={`tel:${siteConfig.supportPhoneTel}`}
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center text-[var(--text-primary)] hover:underline rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {siteConfig.supportPhoneDisplay}
                  </a>
                )}
                {socialEntries.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline rounded px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Col 2: Navigation */}
          <nav aria-label="Footer" className="space-y-3">
            <h3 className="text-mono text-xs font-bold text-[var(--text-primary)]">ECOSYSTEM</h3>
            <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
              <li><Link href="/#features" className="inline-flex items-center min-h-[44px] sm:min-h-0 sm:py-1 hover:text-[var(--text-primary)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors">Event Lifecycle</Link></li>
              <li><Link href="/#agents" className="inline-flex items-center min-h-[44px] sm:min-h-0 sm:py-1 hover:text-[var(--text-primary)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors">4-Agent Bento</Link></li>
              <li><Link href="/#demo" className="inline-flex items-center min-h-[44px] sm:min-h-0 sm:py-1 hover:text-[var(--text-primary)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors">Interactive Sandbox</Link></li>
              <li><Link href="/login" className="inline-flex items-center min-h-[44px] sm:min-h-0 sm:py-1 hover:text-[var(--text-primary)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors">Student Login</Link></li>
              <li><Link href="/signup" className="inline-flex items-center min-h-[44px] sm:min-h-0 sm:py-1 hover:text-[var(--text-primary)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors">Join Free</Link></li>
              <li><Link href="/privacy" className="inline-flex items-center min-h-[44px] sm:min-h-0 sm:py-1 hover:text-[var(--text-primary)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="inline-flex items-center min-h-[44px] sm:min-h-0 sm:py-1 hover:text-[var(--text-primary)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors">Terms of Service</Link></li>
            </ul>
          </nav>

          {/* Col 3: System & Theme */}
          <div className="space-y-3">
            <h3 className="text-mono text-xs font-bold text-[var(--text-primary)]">APPEARANCE</h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Toggle between warm tactile parchment and deep Night Ink parchment.
            </p>
            <button
              type="button"
              onClick={toggleTheme}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[var(--border-default)] surface hover:bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-primary)] transition-all cursor-pointer flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span>{theme === "dark" ? "☀ Switch to Light Paper" : "🌙 Switch to Night Ink"}</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--border-default)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
          <div>© {displayYear} {siteConfig.siteName}. Tactile Paper Architecture.</div>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-[var(--text-primary)] transition-colors">
              Privacy
            </Link>
            <span aria-hidden="true">•</span>
            <Link href="/terms" className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-[var(--text-primary)] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
