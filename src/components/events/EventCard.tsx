"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { RegistrationModal } from "./RegistrationModal";
import { saveEvent } from "@/lib/api";
import { SPRING_BOUNCE } from "@/lib/motion";
import { useToast } from "@/components/ui/Toast";

export type EventCardProps = {
  id: number;
  title: string;
  description: string;
  venue: string;
  category: string;
  datetime: string;
  isInitialSaved?: boolean;
  isInitialRegistered?: boolean;
  className?: string;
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

export function EventCard({
  id,
  title,
  description,
  venue,
  category,
  datetime,
  isInitialSaved = false,
  isInitialRegistered = false,
  className = "",
}: EventCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(isInitialSaved);
  const [isSaving, setIsSaving] = useState(false);
  const [isRegistered, setIsRegistered] = useState(isInitialRegistered);
  const { toast } = useToast();

  const handleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setIsSaving(true);
    try {
      const response = await saveEvent({ userId: 0, eventId: id });
      if (response.success) {
        setIsSaved(response.saved);
        toast({
          title: response.saved ? "Saved to bookmarks" : "Removed from bookmarks",
          description: title,
          variant: "success",
          agent: "event",
        });
      } else {
        toast({
          title: "Bookmark update failed",
          description: response.message || "Could not save your preference.",
          variant: "error",
          agent: "event",
        });
      }
    } catch (err) {
      console.error("Failed to save event:", err);
      toast({
        title: "Bookmark update failed",
        description: "Unable to reach the server. Please try again.",
        variant: "error",
        agent: "event",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleRegistrationSuccess = () => {
    setIsRegistered(true);
    setIsModalOpen(false);
  };

  return (
    <>
      <article
        className={`group flex h-full flex-col justify-between rounded-2xl surface border border-[var(--border-default)] p-5 sm:p-6 transition-all duration-200 hover:border-[var(--border-hover)] hover:shadow-lg paper-crease relative overflow-hidden select-none ${className}`.trim()}
      >
        <div>
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <span className="inline-flex rounded-md border border-[var(--agent-event)]/30 bg-[var(--agent-event)]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--agent-event)]">
              {category}
            </span>

            {/* Bookmark Toggle with Spring Ribbon Drop Bounce */}
            <motion.button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              animate={{ y: isSaved ? [0, 4, 0] : 0 }}
              transition={SPRING_BOUNCE}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                isSaved
                  ? "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-400 shadow-sm"
                  : "border-[var(--border-default)] surface-elevated text-[var(--text-muted)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              }`}
              title={isSaved ? "Unsave event" : "Save bookmark"}
              aria-label={isSaved ? "Remove bookmark" : "Save bookmark"}
              aria-pressed={isSaved}
            >
              <svg
                className={`h-4 w-4 ${isSaving ? "animate-pulse" : ""}`}
                fill={isSaved ? "currentColor" : "none"}
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                />
              </svg>
            </motion.button>
          </div>

          <h3 className="font-display font-extrabold text-base sm:text-lg text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors line-clamp-2">
            {title}
          </h3>

          <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-3 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-6 space-y-4 pt-4 border-t border-[var(--border-default)]">
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2 text-[11px] font-mono">
            <div className="min-w-0">
              <span className="text-[var(--text-muted)] block">VENUE</span>
              <span className="font-semibold text-[var(--text-primary)] truncate block mt-0.5">
                {venue}
              </span>
            </div>
            <div className="min-w-0">
              <span className="text-[var(--text-muted)] block">DATE & TIME</span>
              <span className="font-semibold text-[var(--text-primary)] truncate block mt-0.5">
                {formatDateTime(datetime)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {isRegistered ? (
              <span className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold border border-emerald-500/30">
                <span>✓</span>
                <span>RSVP Confirmed</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="btn-primary min-h-[44px] inline-flex items-center justify-center px-4 py-2 text-xs font-semibold shadow-sm"
              >
                RSVP Entry Pass →
              </button>
            )}

            {isRegistered && (
              <Link
                href={`/agents/event/tickets/${id}`}
                className="min-h-[44px] px-2 inline-flex items-center text-xs font-mono text-[var(--agent-event)] hover:underline font-semibold transition-colors"
              >
                View Ticket →
              </Link>
            )}
          </div>
        </div>
      </article>

      {/* RSVP Modal */}
      <RegistrationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        eventId={id}
        eventTitle={title}
        onSuccess={handleRegistrationSuccess}
      />
    </>
  );
}
