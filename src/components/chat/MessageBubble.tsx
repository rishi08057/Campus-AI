"use client";

import React from "react";
import { motion } from "framer-motion";
import { SPRING_TACTILE } from "@/lib/motion";
import { useReducedMotionSafe } from "@/components/campus/fx/useReducedMotionSafe";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";

type MessageRole = "user" | "assistant";

export type MessageBubbleProps = {
  role: MessageRole;
  content: string;
  timestamp?: number;
  isStreaming?: boolean;
};

function formatMessageTime(timestamp?: number): string {
  if (!timestamp) {
    return "";
  }

  const date = new Date(timestamp);
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();

  if (isToday) {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function MessageBubble({
  role,
  content,
  timestamp,
  isStreaming = false,
}: MessageBubbleProps) {
  const isUser = role === "user";
  const timeString = formatMessageTime(timestamp);
  const { shouldSimplifyMotion } = useReducedMotionSafe();

  return (
    <motion.div
      initial={
        shouldSimplifyMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 10, rotate: isUser ? 0.75 : -0.75 }
      }
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={SPRING_TACTILE}
      className={`flex w-full flex-col gap-1.5 ${isUser ? "items-end" : "items-start"}`}
    >
      {/* Sender Identifier */}
      <div className="flex items-center gap-1.5 px-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
        {!isUser && (
          <div className="flex h-3.5 w-3.5 items-center justify-center rounded-sm bg-[var(--agent-event)]/15 text-[var(--agent-event)]">
            <AgentGlyph type="event" size={10} color="var(--agent-event)" />
          </div>
        )}
        <span>{isUser ? "STUDENT NODE" : "CAMPUS INTELLIGENCE"}</span>
      </div>

      {/* Bubble Body */}
      <div
        className={`relative flex max-w-full flex-col gap-2 rounded-2xl px-4 py-3 text-sm leading-relaxed transition-all sm:max-w-[85%] sm:px-5 sm:py-3.5 md:max-w-[75%] ${
          isUser
            ? "rounded-tr-none border border-violet-500/30 bg-violet-600/10 text-[var(--text-primary)] shadow-sm dark:bg-violet-950/30 dark:border-violet-400/30"
            : "rounded-tl-none border border-[var(--border-default)] surface text-[var(--text-primary)] shadow-xs"
        }`}
      >
        <div className="whitespace-pre-wrap break-words font-sans">
          {content}
          {isStreaming && (
            <span
              className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-[var(--agent-event)] align-middle"
              aria-label="streaming response"
            />
          )}
        </div>

        {timeString ? (
          <div
            className={`font-mono text-[10px] ${
              isUser ? "text-violet-600/70 dark:text-violet-300/70 text-right" : "text-[var(--text-muted)]"
            }`}
          >
            {timeString}
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}

export default MessageBubble;
