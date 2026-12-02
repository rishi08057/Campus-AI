"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { apiClient, isAxiosError } from "@/lib/api";
import { loadChatSession, saveChatSession } from "@/lib/chatStorage";
import { ChatHistory } from "@/components/chat/ChatHistory";
import { InputArea } from "@/components/chat/InputArea";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { AgentGlyph, CampusAgentType } from "@/components/campus/AgentGlyphs";
import { useToast } from "@/components/ui/Toast";
import type {
  ChatErrorResponse,
  ChatMessage,
  ChatRequest,
  ChatSuccessResponse,
  NormalizedChatReply,
} from "@/types/chat";

export type ChatBoxProps = {
  className?: string;
  placeholder?: string;
  sessionId: string;
  onNewMessage?: () => void;
  agentType?: string;
  title?: string;
  subtitle?: string;
  quickActions?: { label: string; prompt: string }[];
  emptySubtitle?: string;
};

const emptySubscribe = () => () => {};

function normalizeAssistantResponse(data: ChatSuccessResponse | string | null): NormalizedChatReply {
  if (typeof data === "string") {
    return { text: data, raw: data };
  }

  if (!data) {
    return { text: "", raw: null };
  }

  const text =
    typeof data.reply === "string"
      ? data.reply
      : typeof data.response === "string"
        ? data.response
        : typeof data.message === "string"
          ? data.message
          : typeof data.content === "string"
            ? data.content
            : JSON.stringify(data);

  return { text, raw: data };
}

function readErrorMessage(error: unknown): string {
  if (isAxiosError<ChatErrorResponse>(error)) {
    return (
      error.response?.data?.detail ??
      error.response?.data?.error ??
      error.response?.data?.message ??
      error.message ??
      "Failed to send query to campus intelligence."
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Failed to send query to campus intelligence.";
}

export function ChatBox({
  className = "",
  placeholder = "Ask about events, venues, schedules, speakers...",
  sessionId,
  onNewMessage,
  agentType,
  title,
  subtitle,
  quickActions,
  emptySubtitle,
}: ChatBoxProps) {
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmingClear, setConfirmingClear] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const { toast } = useToast();

  const glyphType: CampusAgentType =
    agentType === "support" || agentType === "placement" || agentType === "health"
      ? agentType
      : "event";

  // Initialize messages from localStorage
  const [currentSessionId, setCurrentSessionId] = useState(sessionId);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (typeof window !== "undefined" && sessionId) {
      return loadChatSession(sessionId)?.messages || [];
    }
    return [];
  });

  // Adjust state during render when sessionId prop changes (recommended React 19 pattern)
  if (sessionId !== currentSessionId) {
    setCurrentSessionId(sessionId);
    setMessages(sessionId ? loadChatSession(sessionId)?.messages || [] : []);
  }

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (isMounted && sessionId && messages.length > 0) {
      saveChatSession(sessionId, messages, undefined, agentType);
      if (onNewMessage) onNewMessage();
    }
  }, [messages, isMounted, sessionId, onNewMessage, agentType]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, loading]);

  async function handleSend(customMessage?: string) {
    const messageToSend = typeof customMessage === "string" ? customMessage : input;
    const trimmedInput = messageToSend.trim();

    if (!trimmedInput || loading) {
      return;
    }

    setError(null);
    setLoading(true);
    const timestamp = Date.now();
    const userMessage: ChatMessage = { role: "user", content: trimmedInput, timestamp };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);

    if (typeof customMessage !== "string") {
      setInput("");
    }

    try {
      const payload: ChatRequest = {
        message: trimmedInput,
        history: updatedMessages,
        session_id: sessionId || undefined,
        agent_type: agentType,
      };
      const res = await apiClient.post<ChatSuccessResponse | string>("/chat", payload);
      const normalizedReply = normalizeAssistantResponse(res.data);
      const assistantTimestamp = Date.now();

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "assistant", content: normalizedReply.text, timestamp: assistantTimestamp },
      ]);
    } catch (err: unknown) {
      const msg = readErrorMessage(err);
      setError(msg);
      toast({
        title: "Message failed to send",
        description: msg,
        variant: "error",
        agent: glyphType,
      });
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    if (messages.length === 0) return;
    setConfirmingClear(true);
  }

  function confirmClearConversation() {
    setMessages([]);
    setInput("");
    setError(null);
    setLoading(false);
    setConfirmingClear(false);
    saveChatSession(sessionId, [], undefined, agentType);
    if (onNewMessage) onNewMessage();
    toast({
      title: "Conversation cleared",
      variant: "info",
      agent: glyphType,
    });
  }

  if (!isMounted) {
    return (
      <div className={`w-full overflow-hidden rounded-2xl border border-[var(--border-default)] surface p-6 animate-pulse space-y-4 ${className}`.trim()}>
        <div className="h-10 w-56 rounded-lg surface-elevated" />
        <div className="h-64 rounded-xl surface-elevated" />
        <div className="h-24 rounded-xl surface-elevated" />
      </div>
    );
  }

  return (
    <div
      className={`flex w-full flex-col overflow-hidden rounded-2xl border border-[var(--border-default)] surface shadow-xl ${className}`.trim()}
    >
      {/* Terminal Header */}
      <div className="border-b border-[var(--border-default)] surface-elevated px-5 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-default)] surface shadow-xs">
              <AgentGlyph type={glyphType} size={18} color={`var(--agent-${glyphType})`} />
            </div>
            <div className="min-w-0">
              <p
                className="font-mono text-[10px] uppercase tracking-widest truncate"
                style={{ color: `var(--agent-${glyphType})` }}
              >
                {subtitle || "EVENT AGENT // RAG INTELLIGENCE"}
              </p>
              <h2 className="mt-0.5 truncate text-base font-bold font-display text-[var(--text-primary)]">
                {title || "Campus Knowledge Matrix"}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                loading
                  ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                  : "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  loading ? "animate-pulse bg-amber-500" : "bg-emerald-500"
                }`}
              />
              <span>{loading ? "INKING" : "STANDBY"}</span>
            </div>

            {messages.length > 0 && (
              <span className="hidden sm:inline-block font-mono text-xs text-[var(--text-muted)] border border-[var(--border-default)] surface px-2.5 py-1 rounded-full">
                {messages.length} {messages.length === 1 ? "NOTE" : "NOTES"}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Messages Canvas */}
      <div className="flex h-[calc(100dvh-18rem)] min-h-[340px] sm:h-[60dvh] sm:min-h-[440px] flex-col bg-[var(--bg-canvas)]">
        <div
          role="log"
          aria-live="polite"
          aria-label="Chat messages"
          ref={messagesContainerRef}
          className="flex-1 overflow-hidden"
        >
          <div className="flex h-full flex-col overflow-y-auto">
            <ChatHistory
              messages={messages}
              quickActions={quickActions}
              onQuickAction={(prompt) => handleSend(prompt)}
              emptySubtitle={emptySubtitle}
              onSelectSuggestion={(suggestionText) => setInput(suggestionText)}
            />
            {loading ? <TypingIndicator /> : null}
            <div ref={messagesEndRef} className="flex-shrink-0" />
          </div>
        </div>

        {error ? (
          <div className="mx-4 mb-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 font-mono text-xs text-rose-700 dark:text-rose-300">
            <div className="font-semibold uppercase tracking-wider">INK DISPATCH ERROR // RETRIEVAL FAILED</div>
            <div className="mt-0.5 opacity-90">{error}</div>
          </div>
        ) : null}

        {confirmingClear ? (
          <div
            role="region"
            aria-label="Confirm clearing conversation"
            className="mx-4 mb-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
          >
            <span className="font-medium text-[var(--text-primary)]">
              Clear this conversation? This cannot be undone.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmingClear(false)}
                className="min-h-[44px] px-3 py-1.5 rounded-lg border border-[var(--border-default)] surface text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmClearConversation}
                className="min-h-[44px] px-3.5 py-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700 font-semibold cursor-pointer"
              >
                Confirm clear
              </button>
            </div>
          </div>
        ) : null}

        <InputArea
          value={input}
          onChange={setInput}
          onSend={() => handleSend()}
          onClear={handleClear}
          loading={loading}
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}

export default ChatBox;
