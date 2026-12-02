import React from "react";
import { EventCard } from "@/components/events/EventCard";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";
import type { Event } from "@/types/event";

export type EventResultsProps = {
  events: Event[];
  isLoading: boolean;
  error: string | null;
  onRetry?: () => void;
  isSearching?: boolean;
  savedEventIds?: number[];
  registeredEventIds?: number[];
};

function EventCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col rounded-2xl border border-[var(--border-default)] surface p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="h-5 w-20 rounded-full surface-elevated" />
        <div className="h-4 w-24 rounded-full surface-elevated" />
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-6 w-3/4 rounded-lg surface-elevated" />
        <div className="h-3.5 w-full rounded-lg surface-elevated" />
        <div className="h-3.5 w-5/6 rounded-lg surface-elevated" />
      </div>
      <div className="mt-5 grid gap-3 border-t border-[var(--border-default)] pt-4 sm:grid-cols-2">
        <div className="space-y-1">
          <div className="h-3 w-12 rounded-full surface-elevated" />
          <div className="h-4 w-4/5 rounded-full surface-elevated" />
        </div>
        <div className="space-y-1">
          <div className="h-3 w-16 rounded-full surface-elevated" />
          <div className="h-4 w-4/5 rounded-full surface-elevated" />
        </div>
      </div>
      <div className="mt-6 h-9 w-28 rounded-full surface-elevated" />
    </div>
  );
}

export function EventResults({
  events,
  isLoading,
  error,
  onRetry,
  isSearching = false,
  savedEventIds = [],
  registeredEventIds = [],
}: EventResultsProps) {
  // Loading state
  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <EventCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-8 text-center space-y-4">
        <div className="font-mono text-xs uppercase tracking-wider text-rose-700 dark:text-rose-300 font-bold">
          TELEMETRY FAILURE // EVENT FEED UNREACHABLE
        </div>
        <p className="text-sm text-rose-800 dark:text-rose-200 font-medium">{error}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="min-h-[44px] inline-flex items-center justify-center rounded-full border border-[var(--border-default)] surface-elevated px-5 py-2 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--border-hover)] transition cursor-pointer"
          >
            Retry Connection
          </button>
        )}
      </div>
    );
  }

  // Empty state
  if (events.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--border-default)] surface p-8 sm:p-12 text-center space-y-3">
        <div className="w-12 h-12 mx-auto rounded-xl surface-elevated border border-[var(--border-default)] flex items-center justify-center mb-2">
          <AgentGlyph type="event" size={20} color="var(--agent-event)" />
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-[var(--agent-event)]">
          RADAR QUIET
        </div>
        <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
          {isSearching ? "No Matching Events Found" : "No Campus Events Scheduled"}
        </h2>
        <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
          {isSearching
            ? "Try broadening your search query or selecting a different category filter."
            : "The event feed is currently clear. Check back shortly for updated campus sessions."}
        </p>
      </div>
    );
  }

  return (
    <section aria-label="Event Directory Results">
      <h2 className="sr-only">Matching Campus Events</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard
            key={event.id}
            id={event.id}
            title={event.title}
            description={event.description}
            venue={event.venue}
            category={event.category}
            event_datetime={event.event_datetime}
            isInitialSaved={savedEventIds.includes(event.id)}
            isInitialRegistered={registeredEventIds.includes(event.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default EventResults;
