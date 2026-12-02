"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { TicketCard } from "@/components/events/TicketCard";
import { SparkyEmptyState } from "@/components/campus/SparkyEmptyState";
import { getRegisteredEvents, getUserProfile } from "@/lib/api";
import { Event } from "@/types/event";
import { UserProfile } from "@/types/user";
import { useReducedMotionSafe } from "@/components/campus/fx/useReducedMotionSafe";
import { SPRING_BOUNCE } from "@/lib/motion";

export default function MyTicketsPage() {
  const [registeredEvents, setRegisteredEvents] = useState<Event[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [liftedTicketId, setLiftedTicketId] = useState<number | null>(null);
  const { reduced } = useReducedMotionSafe();

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [eventsData, userProfile] = await Promise.all([
          getRegisteredEvents(),
          getUserProfile(),
        ]);
        setRegisteredEvents(eventsData);
        setUser(userProfile);
        if (eventsData.length > 0) {
          setLiftedTicketId(eventsData[0].id);
        }
      } catch (err) {
        setError("Failed to load your tickets. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const handleLift = (id: number) => {
    setLiftedTicketId((prev) => (prev === id ? null : id));
  };

  if (loading) {
    return (
      <div className="min-h-screen py-12" style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}>
        <Container>
          <div className="animate-pulse space-y-7 max-w-lg mx-auto">
            <div className="h-8 w-60 rounded-lg surface" />
            <div className="h-96 rounded-3xl surface border border-[var(--border-default)]" />
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 text-[var(--text-primary)] sm:py-12" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <Container>
        <div className="space-y-8 max-w-2xl mx-auto">
          {/* Header */}
          <div className="space-y-2 border-b border-[var(--border-default)] pb-6 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--agent-event)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
              <span>APPLE-WALLET DIGITAL STACK · OFFLINE CACHED</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-[var(--text-primary)]">
              My Digital Ticket Wallet
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Tap any ticket in the stack to lift it forward for gate scanning. Fully verifiable offline.
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-center text-red-400 font-mono text-xs">
              {error}
            </div>
          )}

          {/* ── Apple-Wallet Overlapping Stack ── */}
          {registeredEvents.length > 0 && user ? (
            <div className="pt-4 pb-12 flex flex-col items-center">
              <div className="w-full relative">
                {registeredEvents.map((event, idx) => {
                  const isLifted = liftedTicketId === event.id;
                  const qrData = `campus-ai:ticket:${user.id}:${event.id}`;

                  return (
                    <motion.div
                      key={event.id}
                      onClick={() => handleLift(event.id)}
                      animate={{
                        y: isLifted ? -24 : 0,
                        scale: isLifted ? 1.02 : 1,
                        zIndex: isLifted ? 50 : idx + 1,
                      }}
                      transition={reduced ? { duration: 0.01 } : SPRING_BOUNCE}
                      className={`w-full transition-shadow ${
                        idx > 0 && !isLifted ? "-mt-48 sm:-mt-56" : "mt-0"
                      }`}
                      style={{ position: "relative" }}
                    >
                      <TicketCard
                        eventName={event.title}
                        venue={event.venue}
                        datetime={event.datetime}
                        userName={user.name}
                        qrData={qrData}
                        isLifted={isLifted}
                        onLiftToggle={() => handleLift(event.id)}
                      />

                      <div className="flex justify-center mt-3">
                        <Link
                          href={`/agents/event/tickets/${event.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="btn-secondary px-4 py-1.5 text-xs font-semibold shadow-sm inline-flex items-center gap-1.5"
                        >
                          <span>Full Cryptographic Passport</span>
                          <span>→</span>
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ) : (
            <SparkyEmptyState
              title="Your ticket wallet is empty"
              description="Browse the campus directory and RSVP to hackathons or symposiums to generate your digital passes."
              actionHref="/agents/event/events"
              actionLabel="Find Campus Events"
              agent="event"
            />
          )}
        </div>
      </Container>
    </div>
  );
}
