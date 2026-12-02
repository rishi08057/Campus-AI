"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Sidebar } from "@/components/layout/Sidebar";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";
import { siteConfig } from "@/lib/siteConfig";

export function AuthenticatedShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <div
      className="min-h-dvh flex flex-col lg:flex-row overflow-x-clip"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:inline-flex focus:min-h-[44px] focus:items-center focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--bg-surface)] focus:text-[var(--text-primary)] focus:border focus:border-[var(--border-active)] focus:shadow-lg focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Mobile Top App Bar */}
      <header className="lg:hidden sticky top-0 z-40 flex h-16 items-center justify-between px-4 surface-glass-nav pt-[env(safe-area-inset-top)]">
        <Link
          href="/dashboard"
          aria-label="CampusAI dashboard home"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center shadow-sm">
            <AgentGlyph type="orchestrator" size={16} color="#FFFFFF" />
          </div>
          <span className="font-display font-bold text-base text-[var(--text-primary)] tracking-tight">
            {siteConfig.siteName === "CampusAI" ? (
              <>
                Campus<span className="accent-text">AI</span>
              </>
            ) : (
              siteConfig.siteName
            )}
          </span>
        </Link>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setMobileSidebarOpen((prev) => !prev)}
          aria-expanded={mobileSidebarOpen}
          aria-controls="authenticated-sidebar"
          aria-label={mobileSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition cursor-pointer"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            {mobileSidebarOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </header>

      {/* Responsive Linear-Style Sidebar */}
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onMobileClose={() => setMobileSidebarOpen(false)}
        triggerRef={triggerRef}
      />

      {/* Main Content Area */}
      <main
        id="main"
        tabIndex={-1}
        className="flex-1 min-w-0 w-full lg:pl-64 min-h-dvh outline-none"
        style={{ backgroundColor: "var(--bg-canvas)" }}
      >
        {children}
      </main>
    </div>
  );
}
