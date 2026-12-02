"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Container } from "@/components/ui/Container";
import { getUserProfile, getRegisteredEvents, getSavedEvents, getRecommendations } from "@/lib/api";
import { UserProfile } from "@/types/user";
import { Event } from "@/types/event";
import { Recommendation } from "@/types/recommendation";
import { AgentGlyph, campusAgentColors, CampusAgentType } from "@/components/campus/AgentGlyphs";
import { formatDateTime } from "@/utils/formatDate";
import { TiltCard } from "@/components/campus/fx/TiltCard";
import { SpotlightCard } from "@/components/campus/fx/SpotlightCard";
import { Odometer } from "@/components/campus/fx/Odometer";
import { SparkyEmptyState } from "@/components/campus/SparkyEmptyState";
import { useReducedMotionSafe } from "@/components/campus/fx/useReducedMotionSafe";

export default function DashboardPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [registeredEvents, setRegisteredEvents] = useState<Event[]>([]);
  const [savedEvents, setSavedEvents] = useState<Event[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  const [selectedTicketEvent, setSelectedTicketEvent] = useState<Event | null>(null);
  const { reduced } = useReducedMotionSafe();

  const handleRetry = () => {
    setLoadError(null);
    setLoading(true);
    setReloadTick((prev) => prev + 1);
  };

  useEffect(() => {
    let active = true;

    async function loadDashboardData() {
      try {
        const [profileRes, registeredRes, savedRes, recsRes] = await Promise.allSettled([
          getUserProfile(),
          getRegisteredEvents(),
          getSavedEvents(),
          getRecommendations(),
        ]);

        if (!active) return;

        if (profileRes.status === "fulfilled" && profileRes.value) {
          setProfile(profileRes.value);
        }
        if (registeredRes.status === "fulfilled" && registeredRes.value) {
          setRegisteredEvents(registeredRes.value);
        }
        if (savedRes.status === "fulfilled" && savedRes.value) {
          setSavedEvents(savedRes.value);
        }
        if (recsRes.status === "fulfilled" && recsRes.value) {
          setRecommendations(recsRes.value);
        }

        if (
          profileRes.status === "rejected" &&
          registeredRes.status === "rejected" &&
          savedRes.status === "rejected" &&
          recsRes.status === "rejected"
        ) {
          setLoadError("Unable to reach the campus backend. Showing workspace shortcuts only.");
        }
      } catch {
        if (active) {
          setLoadError("Unable to load dashboard data. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadDashboardData();
    return () => {
      active = false;
    };
  }, [reloadTick]);

  useEffect(() => {
    if (!selectedTicketEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedTicketEvent(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedTicketEvent]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const agentsList: {
    id: CampusAgentType;
    title: string;
    lead: string;
    description: string;
    href: string;
    badge: string;
    quickAction: string;
    quickPrompt: string;
  }[] = [
    {
      id: "event",
      title: "Event Agent",
      lead: "Semantic RAG & QR Passes",
      description: "Discover verified hackathons, competitions, workshops and reserve encrypted entry passes.",
      href: "/agents/event",
      badge: "ACTIVE · RAG",
      quickAction: "Search Events",
      quickPrompt: "Find AI/ML hackathons this weekend",
    },
    {
      id: "support",
      title: "Support Agent",
      lead: "Academic Handbook & Facilities",
      description: "Instant 24/7 answers for library hours, exam regulations, faculty office cabins, and campus Wi-Fi.",
      href: "/agents/support",
      badge: "24/7 ONLINE",
      quickAction: "Ask Handbook QA",
      quickPrompt: "What are the central library exam timings?",
    },
    {
      id: "placement",
      title: "Placement Agent",
      lead: "Recruiting Radar & Career Prep",
      description: "Real-time corporate campus drive notifications, CGPA eligibility cutoffs, and ATS resume audits.",
      href: "/agents/placement",
      badge: "RADAR ACTIVE",
      quickAction: "Check Drives",
      quickPrompt: "Which tech companies are visiting this month?",
    },
    {
      id: "health",
      title: "Health Agent",
      lead: "Sanctuary & Stress Synthesizer",
      description: "Confidential counseling appointments, 4-4-4 box breathing visualizer, and calming binaural audio.",
      href: "/agents/health",
      badge: "100% PRIVATE",
      quickAction: "Start Sanctuary",
      quickPrompt: "Start a 4-minute box breathing session",
    },
  ];

  const primaryTicket = registeredEvents[0] || null;

  if (loading) {
    return (
      <div
        className="min-h-dvh py-8 sm:py-10"
        style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
      >
        <Container>
          <div className="space-y-8 animate-pulse" aria-busy="true" aria-label="Loading dashboard">
            <div className="h-32 sm:h-36 rounded-3xl surface border border-[var(--border-default)]" />
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-28 rounded-2xl surface border border-[var(--border-default)]" />
              ))}
            </div>
            <div className="h-44 rounded-3xl surface border border-[var(--border-default)]" />
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div
      className="min-h-dvh py-8 sm:py-10"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
    >
      <Container>
        <div className="space-y-8">
          {loadError && (
            <div
              role="alert"
              className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 flex flex-wrap items-center justify-between gap-3"
            >
              <p className="text-xs font-mono text-rose-800 dark:text-rose-200">{loadError}</p>
              <button
                type="button"
                onClick={handleRetry}
                className="btn-secondary min-h-[44px] px-4 py-2 text-xs font-mono cursor-pointer shrink-0"
              >
                Retry
              </button>
            </div>
          )}
          {/* ── Briefing Header ── */}
          <div className="surface rounded-3xl p-6 sm:p-8 border border-[var(--border-default)] shadow-sm paper-crease relative overflow-hidden">
            <div className="washi-tape top-[-7px] left-12 w-24" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[var(--agent-event)] animate-pulse shrink-0" />
                  <span className="text-mono text-[11px] text-[var(--text-muted)]">
                    CAMPUS NODE // ACTIVE SESSION
                  </span>
                </div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] tracking-tight break-words">
                  {getGreeting()}, {profile?.name?.split(" ")[0] || "Scholar"}
                </h1>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                  {profile?.department || "Computer Science"} • Node ID: #{profile?.id || "USR-2026"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/agents/event/events"
                  className="btn-primary min-h-[44px] inline-flex items-center justify-center px-5 py-2 text-xs font-semibold shadow-md shadow-purple-500/20"
                >
                  Explore Events →
                </Link>
                <Link
                  href="/agents/event/my-tickets"
                  className="btn-secondary min-h-[44px] inline-flex items-center justify-center px-4 py-2 text-xs font-medium"
                >
                  Ticket Wallet
                </Link>
              </div>
            </div>
          </div>

          {/* ── Staggered Count-Up Telemetry ── */}
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="surface p-5 rounded-2xl border border-[var(--border-default)] shadow-sm min-w-0">
              <span className="text-mono text-[10px] text-[var(--agent-event)] font-bold">REGISTERED PASSES</span>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] mt-1">
                <Odometer value={registeredEvents.length} />
              </div>
              <span className="text-[11px] text-[var(--text-muted)] mt-0.5 block">Offline QR ready</span>
            </div>

            <div className="surface p-5 rounded-2xl border border-[var(--border-default)] shadow-sm">
              <span className="text-mono text-[10px] text-[var(--agent-support)] font-bold">SAVED BOOKMARKS</span>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] mt-1">
                <Odometer value={savedEvents.length} />
              </div>
              <span className="text-[11px] text-[var(--text-muted)] mt-0.5 block">In your watchlist</span>
            </div>

            <div className="surface p-5 rounded-2xl border border-[var(--border-default)] shadow-sm min-w-0">
              <span className="text-mono text-[10px] text-[var(--agent-placement)] font-bold">RECOMMENDED EVENTS</span>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] mt-1">
                <Odometer value={recommendations.length} />
              </div>
              <span className="text-[11px] text-[var(--text-muted)] mt-0.5 block">Tailored to profile</span>
            </div>

            <div className="surface p-5 rounded-2xl border border-[var(--border-default)] shadow-sm min-w-0">
              <span className="text-mono text-[10px] text-[var(--agent-health)] font-bold">SPECIALISTS</span>
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] mt-1">
                4 Active
              </div>
              <span className="text-[11px] text-[var(--text-muted)] mt-0.5 block">Agent modules ready</span>
            </div>
          </div>

          {/* ── Primary Boarding Pass Spotlight Card with Holographic Foil Sheen ── */}
          {primaryTicket ? (
            <TiltCard maxTilt={4}>
              <SpotlightCard spotlightColor="var(--agent-event-soft)" className="p-6 sm:p-8 relative overflow-hidden ticket-notch">
                {/* Holographic foil sheen overlay */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-20 dark:opacity-30 transition-opacity"
                  style={{
                    background:
                      "conic-gradient(from var(--pointer-rx, 0deg) at var(--pointer-x, 50%) var(--pointer-y, 50%), rgba(255,0,128,0.2), rgba(0,255,255,0.2), rgba(255,255,0,0.2), rgba(255,0,128,0.2))",
                    mixBlendMode: "overlay",
                  }}
                />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-500/30">
                        NEXT UPCOMING EVENT ENTRY PASS
                      </span>
                    </div>
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[var(--text-primary)] break-words">
                      {primaryTicket.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                      Venue: {primaryTicket.venue} • {formatDateTime(primaryTicket.event_datetime)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedTicketEvent(primaryTicket)}
                      aria-label={`Enlarge QR pass for ${primaryTicket.title}`}
                      className="p-3 rounded-2xl bg-white border border-stone-200 shadow-md hover:scale-105 transition-transform cursor-pointer"
                      title="Tap to enlarge QR Pass"
                    >
                      <QRCodeSVG
                        value={`campus-ai:ticket:${profile?.id || 0}:${primaryTicket.id}`}
                        size={84}
                        level="M"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedTicketEvent(primaryTicket)}
                      className="btn-primary min-h-[44px] px-5 py-2.5 text-xs font-semibold"
                    >
                      Present QR Pass
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </TiltCard>
          ) : (
            <SparkyEmptyState
              title="No upcoming event passes reserved"
              description="Explore the campus directory to claim your first offline-verifiable QR ticket."
              actionHref="/agents/event/events"
              actionLabel="Discover Events"
              agent="event"
            />
          )}

          {/* ── 4 Specialized Agent Workbench Tiles ── */}
          <div>
            <h2 className="text-mono text-xs font-bold text-[var(--text-muted)] mb-3">
              SPECIALIZED AGENT WORKBENCH
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {agentsList.map((agent) => (
                <Link
                  key={agent.id}
                  href={agent.href}
                  className="surface rounded-2xl p-5 border border-[var(--border-default)] shadow-sm hover:shadow-md hover:border-[var(--border-hover)] transition-all flex flex-col justify-between group min-w-0"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <AgentGlyph type={agent.id} className="w-5 h-5" />
                      <span className="text-[10px] font-mono text-[var(--text-muted)]">{agent.badge}</span>
                    </div>
                    <h3 className="font-display font-bold text-base text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {agent.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">
                      {agent.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex items-center justify-between text-xs font-medium text-[var(--accent)]">
                    <span>{agent.quickAction}</span>
                    <span>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* ── Enlarged QR Ticket Modal ── */}
      <AnimatePresence>
        {selectedTicketEvent && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dashboard-qr-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={() => setSelectedTicketEvent(null)}
              className="fixed inset-0 bg-stone-950/60"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="surface ticket-notch rounded-3xl p-6 sm:p-8 border border-[var(--border-default)] shadow-2xl relative z-10 max-w-sm w-full max-h-[90dvh] overflow-y-auto text-center paper-crease"
            >
              <span className="text-mono text-[10px] text-[var(--agent-event)] font-bold">
                DOOR CAMERA VERIFICATION PASSPORT
              </span>
              <h2 id="dashboard-qr-title" className="font-display font-extrabold text-lg text-[var(--text-primary)] mt-1">
                {selectedTicketEvent.title}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {selectedTicketEvent.venue}
              </p>

              {/* High-Contrast Brightness Hint Box for Scanner */}
              <div className="my-6 p-4 rounded-2xl bg-white shadow-xl inline-block border-2 border-stone-200 max-w-full">
                <QRCodeSVG
                  value={`campus-ai:ticket:${profile?.id || 0}:${selectedTicketEvent.id}`}
                  size={180}
                  level="H"
                />
              </div>

              <div className="text-[10px] font-mono text-[var(--text-muted)] mb-5">
                MAXIMIZE SCREEN BRIGHTNESS FOR RAPID SCAN
              </div>

              <button
                type="button"
                onClick={() => setSelectedTicketEvent(null)}
                className="btn-secondary w-full min-h-[44px] py-2.5 text-xs font-semibold"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
