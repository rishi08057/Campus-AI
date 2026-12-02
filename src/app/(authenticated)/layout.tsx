"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sidebar } from "@/components/layout/Sidebar";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";

export default function AuthenticatedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
    >
      {/* Mobile Top App Bar */}
      <header
        className="lg:hidden sticky top-0 z-40 flex h-16 items-center justify-between px-4 surface-glass-nav"
      >
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center shadow-sm">
            <AgentGlyph type="orchestrator" size={16} color="#FFFFFF" />
          </div>
          <span className="font-display font-bold text-base text-[var(--text-primary)] tracking-tight">
            Campus<span className="accent-text">AI</span>
          </span>
        </Link>

        <button
          onClick={() => setMobileSidebarOpen(true)}
          className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/[0.04] transition cursor-pointer"
          aria-label="Open menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </header>

      {/* Mobile Backdrop Overlay */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/65 lg:hidden transition-opacity"
        />
      )}

      {/* Responsive Linear-Style Sidebar */}
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onMobileClose={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <main
        className="flex-1 w-full lg:pl-64 min-h-screen"
        style={{ backgroundColor: "var(--bg-canvas)" }}
      >
        {children}
      </main>
    </div>
  );
}
