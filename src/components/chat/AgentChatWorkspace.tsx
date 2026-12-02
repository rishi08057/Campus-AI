"use client";

import React, { useCallback, useState, useSyncExternalStore } from "react";
import { v4 as uuidv4 } from "uuid";
import { ChatBox } from "@/components/chat/ChatBox";
import { ChatSession, deleteChatSession, getAllSessions } from "@/lib/chatStorage";
import { useToast } from "@/components/ui/Toast";
import type { CampusAgentType } from "@/components/campus/AgentGlyphs";

const emptySubscribe = () => () => {};

export interface AgentChatWorkspaceProps {
  agentType: Exclude<CampusAgentType, "orchestrator">;
  title: string;
  subtitle: string;
  emptySubtitle: string;
  placeholder: string;
  quickActions?: { label: string; prompt: string }[];
  newChatLabel?: string;
}

/**
 * Shared multi-turn chat shell with localStorage session history and Living Paper styling.
 */
export function AgentChatWorkspace({
  agentType,
  title,
  subtitle,
  emptySubtitle,
  placeholder,
  quickActions,
  newChatLabel = "New Chat",
}: AgentChatWorkspaceProps) {
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [sessionId, setSessionId] = useState<string>(() =>
    typeof window !== "undefined" ? uuidv4() : ""
  );
  const [sessions, setSessions] = useState<ChatSession[]>(() =>
    typeof window !== "undefined" ? getAllSessions(agentType) : []
  );
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  const accentVar = `var(--agent-${agentType})`;
  const historyId = `${agentType}-chat-session-history`;

  const handleNewChat = () => {
    setSessionId(uuidv4());
    setPendingDeleteId(null);
    setMobileHistoryOpen(false);
    toast({
      title: "New chat session ready",
      variant: "info",
      agent: agentType,
    });
  };

  const handleSelectSession = (id: string) => {
    setSessionId(id);
    setPendingDeleteId(null);
    setMobileHistoryOpen(false);
  };

  const handleDeleteSession = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();

    if (pendingDeleteId !== id) {
      setPendingDeleteId(id);
      return;
    }

    deleteChatSession(id);
    setSessions(getAllSessions(agentType));
    setPendingDeleteId(null);

    if (sessionId === id) {
      setSessionId(uuidv4());
    }

    toast({
      title: "Chat session deleted",
      variant: "info",
      agent: agentType,
    });
  };

  const refreshSessions = useCallback(() => {
    setSessions(getAllSessions(agentType));
  }, [agentType]);

  if (!isMounted) {
    return (
      <div className="animate-pulse grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 h-72 rounded-2xl surface border border-[var(--border-default)]" />
        <div className="lg:col-span-9 h-96 rounded-2xl surface border border-[var(--border-default)]" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Mobile History Toggle Bar */}
      <div className="lg:hidden flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMobileHistoryOpen((prev) => !prev)}
          aria-expanded={mobileHistoryOpen}
          aria-controls={historyId}
          className="min-h-[44px] px-4 py-2 rounded-xl surface border border-[var(--border-default)] text-xs font-mono text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer"
        >
          <span>
            {mobileHistoryOpen ? "Hide History" : `Saved Chats (${sessions.length})`}
          </span>
        </button>
        <button
          type="button"
          onClick={handleNewChat}
          style={{ backgroundColor: accentVar }}
          className="min-h-[44px] px-4 py-2 rounded-xl text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer hover:brightness-110 transition"
        >
          <span>+ {newChatLabel}</span>
        </button>
      </div>

      {/* Main Interface Layout */}
      <div className="flex flex-col lg:flex-row gap-6 min-h-[60dvh]">
        {/* Sidebar */}
        <aside
          id={historyId}
          className={`${
            mobileHistoryOpen ? "flex" : "hidden"
          } lg:flex w-full lg:w-72 flex-col gap-4 surface rounded-2xl border border-[var(--border-default)] p-4 shrink-0 shadow-md`}
        >
          <button
            type="button"
            onClick={handleNewChat}
            style={{ backgroundColor: accentVar }}
            className="flex items-center justify-center gap-2 w-full min-h-[44px] py-2.5 px-4 rounded-xl text-white text-xs font-bold shadow-sm hover:brightness-110 active:scale-[0.98] transition cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>{newChatLabel}</span>
          </button>

          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 max-h-[50dvh] lg:max-h-none">
            <div className="flex items-center justify-between px-2 py-1">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                RECENT CHATS
              </p>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                {sessions.length}
              </span>
            </div>

            {sessions.length === 0 ? (
              <div className="p-4 text-center rounded-xl surface-elevated border border-[var(--border-default)]">
                <p className="font-mono text-xs text-[var(--text-muted)] italic">
                  No history yet
                </p>
              </div>
            ) : (
              sessions.map((session) => {
                const isCurrent = sessionId === session.id;
                const firstMsg =
                  session.title || session.messages?.[0]?.content || "Untitled Chat";
                const msgCount = session.messages?.length || 0;

                return (
                  <div
                    key={session.id}
                    className={`group flex items-center justify-between gap-1 p-1.5 rounded-xl transition-all border ${
                      isCurrent
                        ? "surface-elevated border-[var(--border-active)] text-[var(--text-primary)] shadow-sm"
                        : "border-transparent hover:surface-elevated text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectSession(session.id)}
                      aria-current={isCurrent ? "true" : undefined}
                      className="flex-1 flex items-center gap-2.5 min-w-0 p-2 rounded-lg text-left min-h-[44px] cursor-pointer"
                    >
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isCurrent ? "animate-pulse" : "bg-black/20 dark:bg-white/20"
                        }`}
                        style={isCurrent ? { backgroundColor: accentVar } : undefined}
                      />
                      <span className="min-w-0 block">
                        <span className="block text-xs font-medium truncate leading-tight">
                          {firstMsg}
                        </span>
                        <span className="block font-mono text-[10px] text-[var(--text-muted)] mt-0.5">
                          {msgCount} {msgCount === 1 ? "turn" : "turns"}
                        </span>
                      </span>
                    </button>

                    {pendingDeleteId === session.id ? (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => handleDeleteSession(e, session.id)}
                          className="min-h-[44px] px-2.5 rounded-lg bg-rose-600 text-white text-[11px] font-semibold hover:bg-rose-700 cursor-pointer"
                          aria-label={`Confirm deleting conversation: ${firstMsg}`}
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPendingDeleteId(null);
                          }}
                          className="min-h-[44px] px-2 rounded-lg border border-[var(--border-default)] surface text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                          aria-label="Cancel deleting conversation"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => handleDeleteSession(e, session.id)}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100 focus-visible:opacity-100 text-[var(--text-muted)] hover:text-rose-700 dark:hover:text-rose-400 rounded-lg transition cursor-pointer"
                        title="Delete session"
                        aria-label={`Delete conversation: ${firstMsg}`}
                      >
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    )}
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
            agentType={agentType}
            title={title}
            subtitle={subtitle}
            quickActions={quickActions}
            emptySubtitle={emptySubtitle}
            placeholder={placeholder}
          />
        </section>
      </div>
    </div>
  );
}
