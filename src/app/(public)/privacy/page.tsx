import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Draft privacy policy outline for CampusAI. Review how session, account, and campus workflow data will be handled once finalized.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Draft placeholder policy outline for {siteConfig.siteName}. Complete every marked section before public launch.
          </p>
        </div>

        <div className="surface rounded-2xl border border-[var(--border-default)] p-6 sm:p-8 space-y-6 text-sm text-[var(--text-secondary)] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              1. Information Collected
            </h2>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              [TO BE COMPLETED: Describe student profile fields, authentication cookies, and browser storage (such as theme preferences and local chat history) processed by your deployment.]
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              2. How Data Is Used
            </h2>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              [TO BE COMPLETED: Specify how authentication sessions, event registrations, saved events, and AI agent prompts are processed and retained on your backend services.]
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              3. Data Retention &amp; Contact
            </h2>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              [TO BE COMPLETED: Specify retention timelines, student deletion/export procedures, and legal controller details.]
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
