import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Draft terms of service outline for CampusAI. Complete organization terms, acceptable use rules, and legal contacts prior to launch.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TermsOfServicePage() {
  return (
    <div
      className="min-h-dvh pt-24 pb-16 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-3 border-b border-[var(--border-default)] pb-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <span>← Back to Home</span>
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Terms of Service
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Draft placeholder terms outline for {siteConfig.siteName}. Complete every marked section before public launch.
          </p>
        </div>

        <div className="surface rounded-2xl border border-[var(--border-default)] p-6 sm:p-8 space-y-6 text-sm text-[var(--text-secondary)] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              1. Eligibility &amp; Accounts
            </h2>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              [TO BE COMPLETED: Define eligible university students/organizers, acceptable account usage, and credential responsibilities.]
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              2. Event Registration &amp; AI Assistance Notice
            </h2>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              [TO BE COMPLETED: Clarify event pass terms, check-in rules, and informational boundaries for AI-assisted handbook, placement, and wellness responses.]
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              3. Governing Institution &amp; Contact
            </h2>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              [TO BE COMPLETED: Add your institution name, jurisdiction, and dispute resolution terms.]
            </p>
            {siteConfig.supportEmail && (
              <p className="pt-2">
                Contact:{" "}
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="font-mono text-xs text-[var(--accent)] hover:underline inline-flex min-h-[44px] items-center"
                >
                  {siteConfig.supportEmail}
                </a>
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
