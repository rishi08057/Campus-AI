"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useEffect, useState } from "react";
import { logout } from "@/lib/api";
import { useRouter, usePathname } from "next/navigation";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";

type NavbarLink = {
  label: string;
  href: string;
};

type NavbarProps = {
  brand?: string;
  tagline?: string;
  statusLabel?: string;
  links?: NavbarLink[];
};

export function Navbar({
  brand = "CampusAI",
  tagline = "AUTONOMOUS CAMPUS INTELLIGENCE",
  statusLabel = "ALL SYSTEMS NOMINAL",
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const [currentPathname, setCurrentPathname] = useState(pathname);
  const [isLoggedIn, setIsLoggedIn] = useState(() =>
    typeof document !== "undefined" ? document.cookie.includes("token=") : false
  );

  if (pathname !== currentPathname) {
    setCurrentPathname(pathname);
    const token = typeof document !== "undefined" && document.cookie.includes("token=");
    setIsLoggedIn(!!token);
  }

  const handleLogout = async () => {
    await logout();
    setIsLoggedIn(false);
    router.push("/login");
  };

  const navLinks = [
    { label: "Features", href: "/#features" },
    { label: "Agents", href: "/#agents" },
    { label: "Live Demo", href: "/#live-demo" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-default)] surface-glass">
      <Container size="wide" className="flex h-16 items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl accent-gradient text-white shadow-sm">
            <AgentGlyph type="orchestrator" size={18} color="#FFFFFF" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)]">
              Campus<span className="accent-text">AI</span>
            </span>
            <span className="hidden font-mono text-[9px] uppercase tracking-widest text-[var(--text-muted)] sm:inline">
              {tagline}
            </span>
          </div>
        </Link>

        {/* Center Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-2 font-mono text-xs text-[var(--text-secondary)] transition hover:text-white hover:surface-elevated"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden items-center gap-3 sm:flex">
          <div className="hidden items-center gap-2 rounded-full border border-[var(--border-default)] surface-elevated px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)] lg:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
            <span>{statusLabel}</span>
          </div>

          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center rounded-full accent-gradient px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 transition"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-full border border-[var(--border-default)] surface-elevated px-3.5 py-2 font-mono text-xs text-[var(--text-muted)] hover:text-rose-600 hover:border-rose-500/30 transition cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="rounded-full border border-[var(--border-default)] surface-elevated px-4 py-2 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-full accent-gradient px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 transition"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="rounded-lg p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] md:hidden cursor-pointer"
          aria-label="Toggle navigation"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </Container>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="border-b border-[var(--border-default)] surface-glass px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-4 flex flex-col gap-2 border-t border-[var(--border-default)] pt-4">
              {isLoggedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="rounded-full accent-gradient py-2.5 text-center text-xs font-semibold text-white shadow-sm"
                  >
                    Enter Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="py-2 text-center font-mono text-xs text-rose-400 cursor-pointer"
                  >
                    Disconnect
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="rounded-full border border-[var(--border-default)] surface-elevated py-2.5 text-center font-mono text-xs text-[var(--text-primary)]"
                  >
                    Log In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="rounded-full accent-gradient py-2.5 text-center text-xs font-semibold text-white shadow-sm"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
