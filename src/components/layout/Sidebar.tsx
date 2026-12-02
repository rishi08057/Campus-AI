"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { logout } from "@/lib/api";
import { AgentGlyph, campusAgentColors, CampusAgentType } from "@/components/campus/AgentGlyphs";
import { useReducedMotionSafe } from "@/components/campus/fx/useReducedMotionSafe";
import { siteConfig } from "@/lib/siteConfig";

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export function Sidebar({ mobileOpen = false, onMobileClose, triggerRef }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const { reduced } = useReducedMotionSafe();

  const asideRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasMobileOpenRef = useRef(false);
  const prevPathnameRef = useRef(pathname);

  // Close mobile drawer on route change
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      onMobileClose?.();
    }
  }, [pathname, onMobileClose]);

  // Body scroll lock, Escape, focus move/restore while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) {
      if (wasMobileOpenRef.current) {
        wasMobileOpenRef.current = false;
        triggerRef?.current?.focus();
      }
      return;
    }

    wasMobileOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafFocus = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onMobileClose?.();
        return;
      }

      if (e.key === "Tab" && asideRef.current && window.innerWidth < 1024) {
        const focusables = asideRef.current.querySelectorAll<HTMLElement>(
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

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafFocus);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, onMobileClose, triggerRef]);

  const handleLogout = async () => {
    await logout();
    onMobileClose?.();
    router.push("/login");
  };

  const navItems = [
    {
      label: "Command Hub",
      href: "/dashboard",
      glyph: "orchestrator" as const,
      color: "#7C3AED",
    },
    {
      label: "Event Agent",
      href: "/agents/event",
      glyph: "event" as CampusAgentType,
      color: campusAgentColors.event.hex,
      badge: "RAG LIVE",
    },
    {
      label: "Support Agent",
      href: "/agents/support",
      glyph: "support" as CampusAgentType,
      color: campusAgentColors.support.hex,
      badge: "24/7",
    },
    {
      label: "Placement Agent",
      href: "/agents/placement",
      glyph: "placement" as CampusAgentType,
      color: campusAgentColors.placement.hex,
      badge: "RADAR",
    },
    {
      label: "Health Agent",
      href: "/agents/health",
      glyph: "health" as CampusAgentType,
      color: campusAgentColors.health.hex,
      badge: "WELLNESS",
    },
    {
      label: "My Digital Tickets",
      href: "/agents/event/my-tickets",
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
        </svg>
      ),
      color: "#38BDF8",
    },
    {
      label: "Browse Events",
      href: "/agents/event/events",
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      color: "#10B981",
    },
    {
      label: "Door QR Scanner",
      href: "/agents/event/check-in",
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
      ),
      color: "#F59E0B",
    },
    {
      label: "Student Profile",
      href: "/profile",
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      color: "#94A3B8",
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onMobileClose}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Linear-style Collapsible Sidebar / Mobile Drawer */}
      <motion.aside
        id="authenticated-sidebar"
        ref={asideRef}
        aria-label="Authenticated navigation"
        animate={{ width: collapsed ? 80 : 256 }}
        transition={reduced ? { duration: 0.01 } : { type: "spring", stiffness: 350, damping: 30 }}
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col max-w-[85vw] surface border-r border-[var(--border-default)] pt-[env(safe-area-inset-top)] ${
          reduced ? "" : "transition-transform duration-300"
        } lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand Header & Collapse / Close Toggle */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-[var(--border-default)] shrink-0">
          <Link
            href="/dashboard"
            aria-label="CampusAI dashboard home"
            onClick={onMobileClose}
            className="inline-flex min-h-[44px] items-center gap-2.5 overflow-hidden rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center shrink-0 shadow-md shadow-violet-500/20">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            {!collapsed && (
              <span className="font-display font-bold text-base text-[var(--text-primary)] tracking-tight truncate">
                {siteConfig.siteName === "CampusAI" ? (
                  <>
                    Campus<span className="accent-text">AI</span>
                  </>
                ) : (
                  siteConfig.siteName
                )}
              </span>
            )}
          </Link>

          {/* Mobile Drawer Close Button */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onMobileClose}
            className="lg:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
            aria-label="Close navigation menu"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Desktop Collapse / Expand Toggle */}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${collapsed ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          </button>
        </div>

        {/* Navigation Item Rail */}
        <nav aria-label="Workspace modules" className="flex-1 overflow-y-auto px-2.5 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onMobileClose}
                title={collapsed ? item.label : undefined}
                className={`relative flex min-h-[44px] items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors select-none ${
                  isActive
                    ? "text-[var(--text-primary)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                }`}
              >
                {/* Gliding Active Pill via Framer Motion layoutId */}
                {isActive && (
                  <motion.div
                    layoutId="sidebarActivePill"
                    transition={reduced ? { duration: 0.01 } : { type: "spring", stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-xl surface-elevated border border-[var(--border-default)] shadow-sm -z-10"
                  />
                )}

                {/* Glyph / Icon */}
                <div className="shrink-0 flex items-center justify-center">
                  {"glyph" in item && item.glyph ? (
                    <AgentGlyph type={item.glyph} className="w-4 h-4" />
                  ) : (
                    item.icon
                  )}
                </div>

                {/* Label & Optional Badge */}
                {!collapsed && (
                  <div className="flex items-center justify-between w-full min-w-0 truncate">
                    <span className="truncate">{item.label}</span>
                    {"badge" in item && item.badge && (
                      <span
                        className="px-1.5 py-0.5 rounded text-[9px] font-mono shrink-0 ml-1.5 border"
                        style={{
                          color: item.color,
                          backgroundColor: `${item.color}15`,
                          borderColor: `${item.color}35`,
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Sign-out Action */}
        <div className="p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] border-t border-[var(--border-default)] shrink-0">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex min-h-[44px] items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-red-700 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer select-none"
            title={collapsed ? "Sign out" : undefined}
          >
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
