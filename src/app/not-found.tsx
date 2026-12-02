import type { Metadata } from "next";
import Link from "next/link";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";
import { SparkyFallback } from "@/components/campus/SparkyFallback";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you requested could not be found in CampusAI. Return to the home page, sign in, or browse our four campus agents.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  return (
    <div
      className="min-h-dvh flex flex-col px-4 sm:px-6 lg:px-8 py-8 overflow-x-clip"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
    >
      {/* Single Lightweight Top Bar (no duplicate full navbar) */}
      <header className="max-w-4xl w-full mx-auto flex items-center justify-between gap-4 pb-6 border-b border-[var(--border-default)]">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <span className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center shadow-sm">
            <AgentGlyph type="orchestrator" size={16} color="#FFFFFF" />
          </span>
          <span className="font-display font-bold text-lg tracking-tight text-[var(--text-primary)]">
            {siteConfig.siteName === "CampusAI" ? (
              <>
                Campus<span className="accent-text">AI</span>
              </>
            ) : (
              siteConfig.siteName
            )}
          </span>
        </Link>

        <span className="font-mono text-xs text-[var(--text-muted)] uppercase tracking-wider">
          Status // 404
        </span>
      </header>

      <main
        id="main"
        className="flex-1 max-w-4xl w-full mx-auto flex items-center justify-center py-12"
      >
        <section className="w-full paper-card paper-card-lifted rounded-3xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
          <div className="space-y-5 min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] surface-elevated px-3 py-1 font-mono text-xs text-[var(--agent-support)]">
              <span className="w-2 h-2 rounded-full bg-[var(--agent-support)]" aria-hidden="true" />
              <span>PAGE NOT FOUND</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                We could not find that campus page.
              </h1>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                The link may have moved or been mistyped. Return home to browse features, press{" "}
                <kbd className="px-1.5 py-0.5 rounded border border-[var(--border-default)] surface-elevated font-mono text-xs text-[var(--text-primary)]">
                  Ctrl+K
                </kbd>{" "}
                from any main page to search, or jump straight to one of the links below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/"
                className="btn-primary inline-flex min-h-[44px] items-center justify-center px-6 py-2.5 text-sm font-semibold"
              >
                Back to home
              </Link>
              <Link
                href="/login"
                className="btn-secondary inline-flex min-h-[44px] items-center justify-center px-5 py-2.5 text-sm font-medium"
              >
                Sign in
              </Link>
              <Link
                href="/#agents"
                className="inline-flex min-h-[44px] items-center justify-center px-4 py-2.5 text-sm font-medium text-[var(--accent)] hover:underline rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Explore agents →
              </Link>
            </div>
          </div>

          <div className="flex justify-center shrink-0">
            <div className="rounded-2xl border border-[var(--border-default)] surface-elevated p-6 flex flex-col items-center gap-2">
              <SparkyFallback size="hero" activeAgent="support" />
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                Sparky // Guide Standing By
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
