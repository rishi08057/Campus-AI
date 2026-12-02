"use client";

import React, { useState, useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ChatBox } from "@/components/chat/ChatBox";
import {
  getAllSessions,
  ChatSession,
  deleteChatSession,
} from "@/lib/chatStorage";
import { v4 as uuidv4 } from "uuid";

const emptySubscribe = () => () => {};

export default function ChatPage() {
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [sessionId, setSessionId] = useState<string>(() =>
    typeof window !== "undefined" ? uuidv4() : ""
  );
  const [sessions, setSessions] = useState<ChatSession[]>(() =>
    typeof window !== "undefined" ? getAllSessions("event") : []
  );

  const handleNewChat = () => {
    setSessionId(uuidv4());
  };

  const handleSelectSession = (id: string) => {
    setSessionId(id);
  };

  const handleDeleteSession = (
    e: React.MouseEvent,
    id: string
  ) => {
    e.stopPropagation();

    if (window.confirm("Archive and delete this chat session?")) {
      deleteChatSession(id);
      setSessions(getAllSessions("event"));

      if (sessionId === id) {
        setSessionId(uuidv4());
      }
    }
  };

  const refreshSessions = useCallback(() => {
    setSessions(getAllSessions("event"));
  }, []);

  if (!isMounted) return null;

  return (
    <div className="py-6 sm:py-8 lg:py-10 text-[var(--text-primary)]">
      <Container size="wide">
        {/* Top Breadcrumb & Title */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] mb-1.5">
              <Link href="/agents/event" className="hover:text-[var(--agent-event)] transition">
                Event Agent
              </Link>
              <span>/</span>
              <span className="text-[var(--text-secondary)]">RAG Chat Intelligence</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              Multi-Turn Conversational Matrix
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/agents/event"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] surface-elevated border border-[var(--border-default)] hover:border-[var(--border-hover)] px-3.5 py-1.5 rounded-full transition"
            >
              ← Back to Mission Hub
            </Link>
          </div>
        </div>

        {/* Main Interface Layout */}
        <div className="flex flex-col lg:flex-row gap-6 min-h-[75vh]">
          {/* Sidebar */}
          <aside className="w-full lg:w-72 flex flex-col gap-4 surface rounded-2xl border border-[var(--border-default)] p-4 shrink-0 shadow-md">
            <button
              onClick={handleNewChat}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[var(--agent-event)] text-black text-xs font-bold shadow-sm shadow-emerald-500/20 hover:brightness-105 active:scale-[0.98] transition cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>New Paper Sheet</span>
            </button>

            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 max-h-[60vh] lg:max-h-none">
              <div className="flex items-center justify-between px-2 py-1">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                  SAVED CONVERSATIONS
                </p>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {sessions.length}
                </span>
              </div>

              {sessions.length === 0 ? (
                <div className="p-4 text-center rounded-xl surface-elevated border border-[var(--border-default)]">
                  <p className="font-mono text-xs text-[var(--text-muted)] italic">
                    No active sessions saved
                  </p>
                </div>
              ) : (
                sessions.map((session) => {
                  const isCurrent = sessionId === session.id;
                  const firstMsg = session.messages?.[0]?.content || "Untitled Conversation";
                  const msgCount = session.messages?.length || 0;

                  return (
                    <div
                      key={session.id}
                      onClick={() => handleSelectSession(session.id)}
                      className={`group flex items-center justify-between gap-2 p-3 rounded-xl cursor-pointer transition-all border ${
                        isCurrent
                          ? "surface-elevated border-[var(--agent-event)]/60 text-[var(--text-primary)] shadow-sm"
                          : "border-transparent hover:surface-elevated text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            isCurrent
                              ? "bg-[var(--agent-event)] animate-pulse"
                              : "bg-black/20 dark:bg-white/20"
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium truncate leading-tight">
                            {firstMsg}
                          </p>
                          <p className="font-mono text-[10px] text-[var(--text-muted)] mt-0.5">
                            {msgCount} {msgCount === 1 ? "turn" : "turns"}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={(e) => handleDeleteSession(e, session.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-[var(--text-muted)] hover:text-rose-500 rounded transition cursor-pointer"
                        title="Delete session"
                        aria-label="Delete session"
                      >
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </aside>

          {/* Chat Terminal Section */}
          <section className="flex-1 min-w-0">
            <ChatBox
              sessionId={sessionId}
              onNewMessage={refreshSessions}
              agentType="event"
            />
          </section>
        </div>
      </Container>
    </div>
  );
}
