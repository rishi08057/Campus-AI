"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useMotionCapabilities, useScrollThreshold } from "@/lib/perf";
import { siteConfig } from "@/lib/siteConfig";

const CommandPalette = dynamic(
  () => import("./CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);

export function CampusNavbar() {
  const scrolled = useScrollThreshold(24);
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { reduced } = useMotionCapabilities();

  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement | null>(null);
  const wasMobileMenuOpenRef = useRef(false);
  const prevPathnameRef = useRef(pathname);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobileMenuOpen(false);
        setPaletteLoaded(true);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setMobileMenuOpen(false);
    }
  }, [pathname]);

  // Body scroll lock, Escape, outside tap, and focus move/restore while mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) {
      if (wasMobileMenuOpenRef.current) {
        wasMobileMenuOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasMobileMenuOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafFocus = window.requestAnimationFrame(() => {
      firstMenuLinkRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileMenuOpen(false);
        return;
      }

      if (e.key === "Tab" && mobileMenuRef.current) {
        const focusables = mobileMenuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (headerRef.current && target && !headerRef.current.contains(target)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.cancelAnimationFrame(rafFocus);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileMenuOpen]);

  const openPalette = () => {
    setPaletteLoaded(true);
    setPaletteOpen(true);
  };

  // Strictly public navigation links (zero authenticated route leaks)
  const navLinks = [
    { label: "Features", href: "/#features" },
    { label: "Agents", href: "/#agents" },
    { label: "Live Demo", href: "/#demo" },
  ];

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,border-color] duration-200 ${
          scrolled || mobileMenuOpen
            ? "surface-glass-nav shadow-md shadow-stone-900/5"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          {/* ── Brand Logo & Living Paper Mark ── */}
          <Link
            href="/"
            aria-label={`${siteConfig.siteName} home`}
            className="inline-flex min-h-[44px] items-center gap-2 sm:gap-2.5 group shrink-0 rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center shadow-md shadow-violet-500/20">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)] tracking-tight">
              {siteConfig.siteName === "CampusAI" ? (
                <>
                  Campus<span className="accent-text">AI</span>
                </>
              ) : (
                siteConfig.siteName
              )}
            </span>
          </Link>

          {/* ── Center Nav Links ── */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="inline-flex min-h-[44px] items-center px-3.5 py-1.5 rounded-lg text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ── Right Actions ── */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Command Palette Trigger Pill */}
            <button
              type="button"
              onClick={openPalette}
              className="hidden sm:inline-flex min-h-[44px] items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-default)] surface-elevated text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors cursor-pointer select-none"
              aria-label="Open command palette"
            >
              <span className="text-[11px]">⌘K</span>
              <span className="text-[11px] text-[var(--text-faint)]">Search</span>
            </button>

            {/* Night Ink Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-default)] surface hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer select-none"
              aria-label={theme === "dark" ? "Switch to Light Paper theme" : "Switch to Night Ink theme"}
              title={theme === "dark" ? "Switch to Light Paper" : "Switch to Night Ink"}
            >
              {theme === "dark" ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-stone-700" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {/* Auth CTA Links (Strictly Public) */}
            <Link
              href="/login"
              className="hidden sm:inline-flex min-h-[44px] items-center px-3.5 py-1.5 rounded-full text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              Log in
            </Link>

            <Link
              href="/signup"
              className="btn-primary hidden min-[375px]:inline-flex min-h-[44px] items-center px-3.5 sm:px-5 py-2 text-xs sm:text-[13px] font-semibold whitespace-nowrap"
            >
              Get Started
            </Link>

            {/* Mobile hamburger (44x44 minimum tap target) */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-controls="public-mobile-menu"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="4" y1="18" x2="20" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Full-Width Mobile Menu Overlay Panel (Zero Layout Shift) */}
        {mobileMenuOpen && (
          <>
            <div
              onClick={closeMobileMenu}
              aria-hidden="true"
              className="fixed inset-0 top-16 z-40 bg-black/35 md:hidden"
            />
            <div
              id="public-mobile-menu"
              ref={mobileMenuRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className={`md:hidden fixed inset-x-0 top-16 z-50 w-full max-h-[calc(100dvh-4rem)] overflow-y-auto surface-glass-nav border-b border-[var(--border-default)] shadow-2xl pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] ${
                reduced ? "" : "transition-opacity duration-150"
              }`}
            >
              <nav aria-label="Mobile links" className="flex flex-col space-y-1">
                {navLinks.map((link, idx) => (
                  <Link
                    key={link.label}
                    ref={idx === 0 ? firstMenuLinkRef : undefined}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="flex min-h-[44px] items-center justify-between px-3 rounded-xl text-base font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs text-[var(--text-muted)]" aria-hidden="true">→</span>
                  </Link>
                ))}
              </nav>

              <div className="mt-3 pt-3 border-t border-[var(--border-default)] space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    openPalette();
                  }}
                  className="w-full flex min-h-[44px] items-center justify-between px-3 rounded-xl surface-elevated border border-[var(--border-default)] text-sm font-mono text-[var(--accent)] cursor-pointer"
                >
                  <span>⌘K Command Palette</span>
                  <span className="text-xs text-[var(--text-muted)]">Search</span>
                </button>

                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full flex min-h-[44px] items-center justify-between px-3 rounded-xl surface border border-[var(--border-default)] text-sm font-medium text-[var(--text-primary)] cursor-pointer"
                >
                  <span>Appearance</span>
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    {theme === "dark" ? "Night Ink (Switch Light)" : "Light Paper (Switch Dark)"}
                  </span>
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border-default)] grid grid-cols-2 gap-3">
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className="btn-secondary inline-flex min-h-[44px] items-center justify-center px-4 py-2.5 text-sm font-semibold"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={closeMobileMenu}
                  className="btn-primary inline-flex min-h-[44px] items-center justify-center px-4 py-2.5 text-sm font-semibold"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </>
        )}
      </header>

      {/* Lazy-mounted Command Palette Modal (0KB cmdk until first trigger) */}
      {paletteLoaded && (
        <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      )}
    </>
  );
}
