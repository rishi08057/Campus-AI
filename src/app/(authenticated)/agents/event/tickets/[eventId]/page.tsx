"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { TicketCard } from "@/components/events/TicketCard";
import { getRegisteredEvents, getUserProfile } from "@/lib/api";
import { Event } from "@/types/event";
import { UserProfile } from "@/types/user";

export default function TicketPage() {
  const { eventId } = useParams();
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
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
      if (!eventId) return;

      try {
        const [registeredEvents, userProfile] = await Promise.all([
          getRegisteredEvents(),
          getUserProfile(),
        ]);

        const foundEvent = registeredEvents.find((e) => e.id === Number(eventId));

        if (!foundEvent) {
          setError("Ticket passport not found. You might not be registered for this event.");
        } else {
          setEvent(foundEvent);
          setUser(userProfile);
        }
      } catch {
        setError("Failed to load cryptographic ticket details.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [eventId, reloadTick]);

  if (loading) {
    return (
      <div className="min-h-dvh py-24" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
        <Container>
          <div className="flex flex-col items-center justify-center space-y-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[var(--agent-event)]" />
            <p className="font-mono text-xs text-[var(--text-muted)]">Rendering offline cryptographic passport...</p>
          </div>
        </Container>
      </div>
    );
  }

  if (error || !event || !user) {
    return (
      <div className="min-h-dvh py-24" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
        <Container>
          <div className="mx-auto max-w-md rounded-2xl border border-red-500/30 bg-red-500/10 p-7 text-center space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-rose-700 dark:text-rose-400 font-semibold">
              PASSPORT NOT LOCATED
            </span>
            <p className="text-xs text-[var(--text-secondary)]">{error || "Something went wrong."}</p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleRetry}
                className="btn-secondary min-h-[44px] px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Retry
              </button>
              <button
                type="button"
                onClick={() => router.push("/agents/event/events")}
                className="btn-primary min-h-[44px] px-5 py-2 text-xs font-semibold cursor-pointer"
              >
                Browse Events Radar
              </button>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  const qrData = `campus-ai:ticket:${user.id}:${event.id}`;

  return (
    <div className="min-h-dvh py-10 sm:py-14" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
      <Container>
        <div className="mb-8 text-center space-y-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="min-h-[44px] px-3 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition cursor-pointer"
          >
            ← Return to Passports
          </button>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-[var(--text-primary)]">
            Official Event Passport
          </h1>
          <p className="text-xs text-[var(--text-muted)] font-mono">
            PRESENT AT VENUE GATES · OFFLINE CACHED AND SIGNED WITH SHA-256
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <TicketCard
            eventName={event.title}
            venue={event.venue}
            event_datetime={event.event_datetime}
            userName={user.name || "Attendee"}
            qrData={qrData}
          />
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-secondary min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold cursor-pointer"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Print or Save PDF</span>
          </button>
          <p className="max-w-xs text-center font-mono text-[11px] text-[var(--text-muted)]">
            Save a copy or keep this pass open for rapid offline gate check-in.
          </p>
        </div>
      </Container>
    </div>
  );
}
