"use client";

import { useEffect, useState, useMemo } from "react";
import { Container } from "@/components/ui/Container";
import { getRegisteredEvents, getSavedEvents } from "@/lib/api";
import { Event } from "@/types/event";
import { EventCard } from "@/components/events/EventCard";
import { SearchBar } from "@/components/events/SearchBar";
import { SparkyEmptyState } from "@/components/campus/SparkyEmptyState";

export default function MyEventsPage() {
  const [registeredEvents, setRegisteredEvents] = useState<Event[]>([]);
  const [savedEvents, setSavedEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"registered" | "saved">("registered");

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    setReloadTick((prev) => prev + 1);
  };

  useEffect(() => {
    let active = true;

    async function fetchMyEvents() {
      try {
        const [registeredData, savedData] = await Promise.all([
          getRegisteredEvents(),
          getSavedEvents(),
        ]);
        if (!active) return;
        setRegisteredEvents(registeredData);
        setSavedEvents(savedData);
      } catch {
        if (active) {
          setError("Failed to load your campus events. Please verify your session and retry.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void fetchMyEvents();
    return () => {
      active = false;
    };
  }, [reloadTick]);

  const filteredEvents = useMemo(() => {
    const events = activeTab === "registered" ? registeredEvents : savedEvents;
    const query = search.trim().toLowerCase();

    if (!query) return events;

    return events.filter((event) =>
      [event.title, event.description, event.venue, event.category]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [activeTab, registeredEvents, savedEvents, search]);

  if (loading) {
    return (
      <div className="min-h-dvh py-12" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
        <Container>
          <div className="animate-pulse space-y-7">
            <div className="h-9 w-48 rounded-lg surface" />
            <div className="h-11 w-full rounded-xl surface" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-72 rounded-xl surface border border-[var(--border-default)]" />
              ))}
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-dvh py-8 sm:py-12" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
      <Container>
        <div className="space-y-7">
          {/* Header */}
          <div className="space-y-2 border-b border-[var(--border-default)] pb-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--agent-event)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
              <span>NODE PASSPORT PORTFOLIO</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-[var(--text-primary)]">
              My Campus Events
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Manage sessions you are attending and bookmarks saved for future coordination.
            </p>
          </div>

          {/* Search and Tabs */}
          <div className="space-y-5">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search your events by title, venue, or category..."
            />

            <div className="flex flex-wrap sm:flex-nowrap border-b border-[var(--border-default)] font-mono text-xs gap-1" role="tablist" aria-label="My campus events filter">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "registered"}
                onClick={() => setActiveTab("registered")}
                className={`min-h-[44px] py-2.5 px-4 sm:px-5 font-semibold transition-colors relative cursor-pointer ${
                  activeTab === "registered"
                    ? "text-[var(--agent-event)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                Registered Passes ({registeredEvents.length})
                {activeTab === "registered" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--agent-event)]" />
                )}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "saved"}
                onClick={() => setActiveTab("saved")}
                className={`min-h-[44px] py-2.5 px-4 sm:px-5 font-semibold transition-colors relative cursor-pointer ${
                  activeTab === "saved"
                    ? "text-[var(--agent-placement)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                Saved Bookmarks ({savedEvents.length})
                {activeTab === "saved" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--agent-placement)]" />
                )}
              </button>
            </div>
          </div>

          {/* Error State or Results Grid */}
          {error ? (
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 sm:p-8 text-center space-y-4">
              <p className="font-mono text-xs text-rose-700 dark:text-rose-300 font-semibold">{error}</p>
              <button
                type="button"
                onClick={handleRetry}
                className="btn-secondary min-h-[44px] px-5 py-2 text-xs font-mono cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : filteredEvents.length > 0 ? (
            <section aria-label="Filtered Campus Events">
              <h2 className="sr-only">
                {activeTab === "registered" ? "Registered Passes" : "Saved Bookmarks"}
              </h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    id={event.id}
                    title={event.title}
                    description={event.description}
                    venue={event.venue}
                    category={event.category}
                    event_datetime={event.event_datetime}
                    isInitialRegistered={registeredEvents.some((e) => e.id === event.id)}
                    isInitialSaved={savedEvents.some((e) => e.id === event.id)}
                  />
                ))}
              </div>
            </section>
          ) : (
            <SparkyEmptyState
              title={
                search
                  ? "No matching events found"
                  : activeTab === "registered"
                  ? "No Registered Passes Yet"
                  : "No Bookmarked Sessions Yet"
              }
              description={
                search
                  ? "Try refining your search terms or view all campus events in the main catalog."
                  : activeTab === "registered"
                  ? "You have not reserved tickets for any events yet. Check out the event radar to get instant QR passes."
                  : "Saved sessions allow you to shortlist talks and hackathons before committing."
              }
              actionLabel="Discover Campus Events"
              actionHref="/agents/event/events"
              agent="event"
            />
          )}
        </div>
      </Container>
    </div>
  );
}
