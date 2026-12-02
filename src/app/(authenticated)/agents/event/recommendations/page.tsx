"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import RecommendationCard from "@/components/events/RecommendationCard";
import type { Recommendation } from "@/types/recommendation";
import { getRecommendations, getRegisteredEvents, getSavedEvents } from "@/lib/api";
import type { Event } from "@/types/event";
import { SparkyEmptyState } from "@/components/campus/SparkyEmptyState";

type RecommendationsPageState = {
  recommendations: Recommendation[];
  registeredEventIds: number[];
  savedEventIds: number[];
  loading: boolean;
  error: string | null;
};

export default function RecommendationsPage() {
  const [state, setState] = useState<RecommendationsPageState>({
    recommendations: [],
    registeredEventIds: [],
    savedEventIds: [],
    loading: true,
    error: null,
  });

  const [reloadTick, setReloadTick] = useState(0);

  const handleRetry = () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    setReloadTick((prev) => prev + 1);
  };

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const token = typeof document !== "undefined" && document.cookie.includes("logged_in=true");
        const promises: [Promise<Recommendation[]>, Promise<Event[]>?, Promise<Event[]>?] = [
          getRecommendations(),
        ];

        if (token) {
          promises.push(getRegisteredEvents());
          promises.push(getSavedEvents());
        }

        const [recommendations, registeredEvents, savedEvents] = await Promise.all(promises);

        setState({
          recommendations: recommendations || [],
          registeredEventIds: registeredEvents ? registeredEvents.map((e) => e.id) : [],
          savedEventIds: savedEvents ? savedEvents.map((e) => e.id) : [],
          loading: false,
          error: null,
        });
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load recommendations";
        setState((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
      }
    };

    fetchRecommendations();
  }, [reloadTick]);

  return (
    <div className="min-h-dvh py-8 text-[var(--text-primary)] sm:py-12" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <Container>
        <div className="space-y-7">
          {/* Header */}
          <div className="border-b border-[var(--border-default)] pb-6 space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--agent-event)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
              <span>NEURAL RECOMMENDATION STREAM // PERSONALIZED TO NODE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-[var(--text-primary)]">
              Curated Recommendations For You
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Semantic interest matching derived from your academic year, department, and past participation.
            </p>
          </div>

          {/* Error State */}
          {state.error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-rose-700 dark:text-rose-400 font-semibold">RECOMMENDATION_ENGINE_OFFLINE</p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{state.error}</p>
              </div>
              <button
                type="button"
                onClick={handleRetry}
                className="btn-secondary min-h-[44px] px-4 py-2 text-xs font-semibold shrink-0 cursor-pointer"
              >
                Retry Loading
              </button>
            </div>
          )}

          {/* Loading Skeletons */}
          {state.loading && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse rounded-xl surface border border-[var(--border-default)] p-6 h-72"
                />
              ))}
            </div>
          )}

          {/* Recommendations Grid */}
          {!state.loading && state.recommendations.length > 0 && (
            <section aria-label="Personalized Event Recommendations">
              <h2 className="sr-only">Recommended Events</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {state.recommendations.map((recommendation) => (
                  <RecommendationCard
                    key={`${recommendation.event.id}-${recommendation.reason}`}
                    recommendation={recommendation}
                    isInitialRegistered={state.registeredEventIds.includes(recommendation.event.id)}
                    isInitialSaved={state.savedEventIds.includes(recommendation.event.id)}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Empty State */}
          {!state.loading && state.recommendations.length === 0 && !state.error && (
            <SparkyEmptyState
              title="No Recommendations Calibrated"
              description="Inquire with the chat agent to calibrate your personal event interest vectors and unlock tailored recommendations."
              actionLabel="Calibrate with Event Chat"
              actionHref="/agents/event/chat"
              agent="event"
            />
          )}
        </div>
      </Container>
    </div>
  );
}
