"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { getUserProfile, getSavedEvents, getRegisteredEvents } from "@/lib/api";
import { UserProfile } from "@/types/user";
import { EventCard } from "@/components/events/EventCard";
import { Event } from "@/types/event";
import { SparkyEmptyState } from "@/components/campus/SparkyEmptyState";

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [registeredEvents, setRegisteredEvents] = useState<Event[]>([]);
  const [savedEvents, setSavedEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    setReloadTick((prev) => prev + 1);
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const [profileData, registeredData, savedData] = await Promise.all([
          getUserProfile(),
          getRegisteredEvents(),
          getSavedEvents(),
        ]);

        setProfile(profileData);
        setRegisteredEvents(registeredData);
        setSavedEvents(savedData);
      } catch {
        setError("Failed to load student node profile information.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [reloadTick]);

  if (loading) {
    return (
      <div className="min-h-dvh py-12" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
        <Container>
          <div className="animate-pulse space-y-7">
            <div className="h-56 rounded-2xl surface border border-[var(--border-default)]" />
            <div className="space-y-4">
              <div className="h-7 w-48 rounded-lg surface" />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-72 rounded-xl surface border border-[var(--border-default)]" />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-dvh py-12" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
        <Container>
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center space-y-4">
            <p className="font-mono text-xs text-rose-700 dark:text-rose-400 font-semibold">{error || "Student Node Not Found"}</p>
            <button
              type="button"
              onClick={handleRetry}
              className="btn-secondary min-h-[44px] px-5 py-2 text-xs font-semibold cursor-pointer"
            >
              Retry Profile Load
            </button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-dvh py-8 sm:py-12" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
      <Container>
        <div className="space-y-10">
          {/* Student Profile Card (Paper Identity Sheet) */}
          <section>
            <div className="relative overflow-hidden rounded-2xl surface border border-[var(--border-default)] shadow-xl">
              {/* Corner Print Marks */}
              <div className="pointer-events-none absolute top-2 left-2 font-mono text-[10px] text-[var(--text-muted)] select-none">
                +
              </div>
              <div className="pointer-events-none absolute top-2 right-2 font-mono text-[10px] text-[var(--text-muted)] select-none">
                +
              </div>

              <div className="border-b border-[var(--border-default)] surface-elevated px-5 py-4 sm:px-8 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--agent-event)] font-semibold">
                  AUTHENTICATED STUDENT NODE PROFILE
                </span>
                <span className="font-mono text-[10px] text-[var(--text-muted)] border border-[var(--border-default)] surface px-2.5 py-0.5 rounded-full">
                  NODE ID #{profile.id || "USR-2026"}
                </span>
              </div>

              <div className="px-5 py-6 sm:px-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-[var(--agent-event)] bg-[var(--agent-event)]/15 text-2xl font-bold font-display text-[var(--agent-event)] shadow-md">
                    {profile.name ? profile.name.charAt(0).toUpperCase() : "?"}
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[var(--text-primary)] break-words">
                      {profile.name || "Student"}
                    </h1>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] break-words">
                      {profile.department || "Undeclared Department"} ·{" "}
                      <span className="font-mono font-semibold text-[var(--agent-event)]">
                        {profile.year ? `Academic Year ${profile.year}` : "Academic Year Unset"}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2 pt-2 border-t border-[var(--border-default)]">
                  <div className="space-y-2 min-w-0">
                    <h2 className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      STUDENT CREDENTIALS
                    </h2>
                    <div className="space-y-1 font-mono text-xs text-[var(--text-secondary)]">
                      <p>STATUS: <span className="text-emerald-700 dark:text-emerald-400 font-semibold">VERIFIED ENROLLED</span></p>
                      <p>TELEMETRY: <span className="text-[var(--text-primary)] font-semibold">HEALTHY · CONNECTED</span></p>
                    </div>
                  </div>

                  <div className="space-y-2 min-w-0">
                    <h2 className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      INTEREST VECTORS
                    </h2>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.interests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-lg border border-[var(--border-default)] surface-elevated px-2.5 py-1 text-xs text-[var(--text-secondary)] font-mono"
                        >
                          #{interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Registered Passes Section */}
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-default)] pb-4">
              <h2 className="text-xl font-bold font-display text-[var(--text-primary)]">Registered Passports</h2>
              <span className="rounded-full border border-[var(--agent-event)]/30 bg-[var(--agent-event)]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--agent-event)]">
                {registeredEvents.length} Active {registeredEvents.length === 1 ? "Pass" : "Passes"}
              </span>
            </div>
            {registeredEvents.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {registeredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    {...event}
                    isInitialSaved={savedEvents.some((s) => s.id === event.id)}
                    isInitialRegistered={true}
                  />
                ))}
              </div>
            ) : (
              <SparkyEmptyState
                title="No Registered Passes"
                description="You haven't reserved tickets for any campus events yet. Discover upcoming workshops and hackathons in the directory."
                actionLabel="Explore Event Radar"
                actionHref="/agents/event/events"
                agent="event"
                asHeading="h3"
              />
            )}
          </section>

          {/* Bookmarked Events Section */}
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-default)] pb-4">
              <h2 className="text-xl font-bold font-display text-[var(--text-primary)]">Bookmarked Events</h2>
              <span className="rounded-full border border-[var(--border-default)] surface-elevated px-2.5 py-0.5 font-mono text-xs text-[var(--text-secondary)]">
                {savedEvents.length} Saved
              </span>
            </div>
            {savedEvents.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {savedEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    {...event}
                    isInitialSaved={true}
                    isInitialRegistered={registeredEvents.some((r) => r.id === event.id)}
                  />
                ))}
              </div>
            ) : (
              <SparkyEmptyState
                title="No Bookmarked Sessions"
                description="Your saved workshops and guest lectures will appear here for fast access and calendar sync."
                actionLabel="Browse Events"
                actionHref="/agents/event/events"
                agent="event"
                asHeading="h3"
              />
            )}
          </section>
        </div>
      </Container>
    </div>
  );
}
