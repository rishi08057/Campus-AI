"use client";

import React from "react";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";
import type { ChatMessage } from "@/types/chat";

export type Message = ChatMessage;

export type ChatHistoryProps = {
  messages: Message[];
  quickActions?: { label: string; prompt: string }[];
  onQuickAction?: (prompt: string) => void;
  emptySubtitle?: string;
  onSelectSuggestion?: (text: string) => void;
};

export function ChatHistory({
  messages,
  quickActions,
  onQuickAction,
  emptySubtitle,
  onSelectSuggestion,
}: ChatHistoryProps) {
  const suggestions = [
    "Find tech hackathons this weekend",
    "Where is Turing Hall Level 3?",
    "Recommend career placement drives",
    "How do I book a wellness session?",
  ];

  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto px-3 py-4 sm:gap-5 sm:px-6 sm:py-6">
      {messages.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center space-y-6 px-4 py-12 text-center">
          <div className="space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-default)] surface-elevated shadow-md">
              <AgentGlyph type="event" size={24} color="var(--agent-event)" />
            </div>
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--agent-event)]">
                MULTI-TURN INTELLIGENCE ONLINE
              </span>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Step Into The Conversation
              </h3>
              <p className="text-xs text-[var(--text-secondary)] max-w-sm mx-auto leading-relaxed">
                {emptySubtitle ||
                  "Inquire about hackathons, venue directions, faculty schedules, or ask for personalized event recommendations."}
              </p>
            </div>
          </div>
          {quickActions && quickActions.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg pt-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => onQuickAction?.(action.prompt)}
                  className="flex flex-col text-left p-4 rounded-2xl border border-[var(--border-default)] surface-elevated hover:border-[var(--agent-event)]/60 transition-all shadow-sm active:scale-[0.98] cursor-pointer"
                >
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{action.label}</span>
                  <span className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">{action.prompt}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-2 pt-2 max-w-lg">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => onSelectSuggestion?.(suggestion)}
                  className="rounded-full border border-[var(--border-default)] surface-elevated px-3.5 py-1.5 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--agent-event)]/60 hover:text-[var(--text-primary)] transition cursor-pointer"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        messages.map((message, index) => (
          <MessageBubble
            key={`${message.role}-${message.timestamp || index}`}
            role={message.role}
            content={message.content}
            timestamp={message.timestamp}
          />
        ))
      )}
    </div>
  );
}

export default ChatHistory;
