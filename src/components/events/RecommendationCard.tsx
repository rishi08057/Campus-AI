"use client";

import { useState } from "react";
import type { Recommendation } from "@/types/recommendation";
import { getRecommendationLabel } from "@/types/recommendation";
import { RegistrationModal } from "./RegistrationModal";
import { saveEvent } from "@/lib/api";
import { useToast } from "@/components/ui/Toast";

export type RecommendationCardProps = {
  recommendation: Recommendation;
  className?: string;
  isInitialRegistered?: boolean;
  isInitialSaved?: boolean;
};

function formatDateTime(datetime: string) {
  const parsedDate = new Date(datetime);

  if (Number.isNaN(parsedDate.getTime())) {
    return datetime;
  }

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(parsedDate);
}

export function RecommendationCard({
  recommendation,
  className = "",
  isInitialRegistered = false,
  isInitialSaved = false,
}: RecommendationCardProps) {
  const { event, reason, confidence } = recommendation;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegistered, setIsRegistered] = useState(isInitialRegistered);
  const [isSaved, setIsSaved] = useState(isInitialSaved);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const label = getRecommendationLabel(reason);

  const handleRegistrationSuccess = () => {
    setIsRegistered(true);
    setIsModalOpen(false);
  };

  const handleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const response = await saveEvent({ userId: 0, eventId: event.id });
      if (response.success) {
        setIsSaved(response.saved);
        toast({
          title: response.saved ? "Saved to bookmarks" : "Removed from bookmarks",
          description: event.title,
          variant: "success",
          agent: "event",
        });
      } else {
        toast({
          title: "Bookmark update failed",
          description: response.message || "Could not update saved state.",
          variant: "error",
          agent: "event",
        });
      }
    } catch (err) {
      console.error("Failed to save event:", err);
      toast({
        title: "Bookmark update failed",
        description: "Unable to save this event right now. Please try again.",
        variant: "error",
        agent: "event",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <article
        className={`group flex h-full flex-col justify-between rounded-xl surface border border-[var(--border-default)] p-5 transition-all duration-200 hover:border-[var(--border-hover)] ${className}`.trim()}
      >
        <div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <span className="inline-flex rounded-md border border-[var(--agent-event)]/30 bg-[var(--agent-event)]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--agent-event)]">
              {label}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {confidence ? `${Math.round(confidence * 100)}% MATCH` : "AI CURATED"}
              </span>
            </div>
          </div>

          <div className="mt-3.5 space-y-1.5">
            <h3 className="text-base sm:text-lg font-bold font-display tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-to)] transition-colors">
              {event.title}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
              {event.description}
            </p>
          </div>

          <div className="mt-4 grid gap-2.5 border-t border-[var(--border-default)] pt-3 text-xs sm:grid-cols-2">
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                VENUE
              </span>
              <p className="mt-0.5 font-medium text-[var(--text-primary)] break-words">{event.venue}</p>
            </div>
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                SCHEDULE
              </span>
              <p className="mt-0.5 font-mono text-[var(--text-secondary)]">{formatDateTime(event.datetime)}</p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap sm:flex-nowrap gap-2.5 border-t border-[var(--border-default)] pt-3.5">
          <button
            type="button"
            onClick={() => !isRegistered && setIsModalOpen(true)}
            disabled={isRegistered}
            className={`flex-1 min-h-[44px] inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold transition ${
              isRegistered
                ? "border border-[var(--agent-event)]/40 bg-[var(--agent-event)]/10 text-[var(--agent-event)] cursor-default font-mono"
                : "btn-primary"
            }`}
          >
            {isRegistered ? (
              <span className="flex items-center gap-1.5">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                Pass Confirmed
              </span>
            ) : (
              "RSVP & Get Pass"
            )}
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            aria-pressed={isSaved}
            className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border px-3 py-2 transition cursor-pointer ${
              isSaved
                ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                : "border-[var(--border-default)] surface-elevated text-[var(--text-muted)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            }`}
            title={isSaved ? "Unsave event" : "Save event"}
            aria-label="Save recommendation"
          >
            <svg
              className={`h-4 w-4 ${isSaving ? "animate-pulse" : ""}`}
              viewBox="0 0 24 24"
              fill={isSaved ? "currentColor" : "none"}
            >
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </article>

      <RegistrationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleRegistrationSuccess}
        eventId={event.id}
        eventTitle={event.title}
      />
    </>
  );
}

export default RecommendationCard;
