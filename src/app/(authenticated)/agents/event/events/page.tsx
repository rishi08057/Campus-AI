"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { apiClient, getRegisteredEvents, getSavedEvents } from "@/lib/api";
import { Event as EventType } from "@/types/event";
import { SearchBar } from "@/components/events/SearchBar";
import { EventFilters } from "@/components/events/EventFilters";
import { EventResults } from "@/components/events/EventResults";

type EventsFilter = "all" | string;

export default function EventsPage() {
  const [events, setEvents] = useState<EventType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<EventsFilter>("all");
  const [savedEventIds, setSavedEventIds] = useState<number[]>([]);
  const [registeredEventIds, setRegisteredEventIds] = useState<number[]>([]);
  const [reloadTick, setReloadTick] = useState(0);

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    setReloadTick((prev) => prev + 1);
  };

  useEffect(() => {
    let active = true;

    async function loadEvents() {
      try {
        const token = typeof document !== "undefined" && document.cookie.includes("token=");
        const promises: Promise<unknown>[] = [apiClient.get<EventType[]>("/events")];

        if (token) {
          promises.push(getSavedEvents());
          promises.push(getRegisteredEvents());
        }

        const results = await Promise.all(promises);
        const eventsRes = results[0] as { data?: EventType[] };
        const savedRes = results[1] as EventType[] | undefined;
        const registeredRes = results[2] as EventType[] | undefined;

        if (!active) return;

        setEvents(eventsRes.data || []);
        if (token && savedRes && registeredRes) {
          setSavedEventIds(savedRes.map((e) => e.id));
          setRegisteredEventIds(registeredRes.map((e) => e.id));
        }
      } catch (err: unknown) {
        if (active) {
          const message = err instanceof Error ? err.message : "Failed to load events";
          setError(message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadEvents();

    return () => {
      active = false;
    };
  }, [reloadTick]);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(events.map((event) => event.category).filter(Boolean)));
    return ["all", ...uniqueCategories];
  }, [events]);

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return events.filter((event) => {
      const matchesCategory = activeFilter === "all" || event.category === activeFilter;
      const matchesSearch =
        query.length === 0 ||
        [event.title, event.description, event.venue, event.category]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [events, search, activeFilter]);

  return (
    <div className="min-h-dvh py-8 sm:py-12 min-w-0" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
      <Container>
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2 border-b border-[var(--border-default)] pb-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--agent-event)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
              <span>CAMPUS EVENT DIRECTORY</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-[var(--text-primary)]">
              Campus Event Directory
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Discover real-time hackathons, symposiums, guest keynotes, and student club workshops across campus.
            </p>
          </div>

          {/* Controls: Search and Tag Filters */}
          <div className="space-y-4">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by event title, hall, speaker, or keyword..."
            />

            <EventFilters
              categories={categories}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              resultsCount={filteredEvents.length}
            />
          </div>

          {/* Results Grid with Skeleton and Empty States */}
          <EventResults
            events={filteredEvents}
            isLoading={loading}
            error={error}
            onRetry={handleRetry}
            savedEventIds={savedEventIds}
            registeredEventIds={registeredEventIds}
          />
        </div>
      </Container>
    </div>
  );
}
