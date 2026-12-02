"use client";

import React from "react";
import { motion } from "framer-motion";
import { SPRING_BOUNCE } from "@/lib/motion";

export type InputAreaProps = {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onClear: () => void;
  loading?: boolean;
  placeholder?: string;
};

export function InputArea({
  value,
  onChange,
  onSend,
  onClear,
  loading = false,
  placeholder = "Inquire with campus assistant...",
}: InputAreaProps) {
  const isDisabled = loading || !value.trim();

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!isDisabled) {
        onSend();
      }
    }
  }

  return (
    <div className="space-y-4 border-t border-[var(--border-default)] surface px-4 py-4 sm:px-6 sm:py-5">
      <label htmlFor="chat-input" className="sr-only">
        Chat message
      </label>

      <div className="relative rounded-xl border border-[var(--border-default)] surface-elevated transition-colors focus-within:border-[var(--agent-event)] focus-within:ring-1 focus-within:ring-[var(--agent-event)]/30">
        <textarea
          id="chat-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={3}
          disabled={loading}
          className="min-h-[90px] w-full resize-y rounded-xl bg-transparent px-4 py-3 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none disabled:cursor-not-allowed disabled:opacity-60 font-sans"
        />

        <div className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[10px] text-[var(--text-muted)] select-none">
          <span className="hidden sm:inline">Press Enter to send · Shift+Enter for newline</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <motion.button
            whileTap={isDisabled ? {} : { scale: 0.96 }}
            transition={SPRING_BOUNCE}
            type="button"
            onClick={onSend}
            disabled={isDisabled}
            className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
              isDisabled
                ? "cursor-not-allowed border border-[var(--border-default)] bg-black/[0.04] text-[var(--text-muted)] dark:bg-white/[0.04]"
                : "bg-[var(--agent-event)] text-stone-950 font-bold shadow-sm shadow-emerald-500/20 hover:brightness-105 active:scale-95"
            }`}
          >
            {loading ? (
              <>
                <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-stone-950/30 border-t-stone-950" />
                <span>Inking...</span>
              </>
            ) : (
              <>
                <span>Send Query</span>
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.2"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                </svg>
              </>
            )}
          </motion.button>

          <button
            type="button"
            onClick={onClear}
            disabled={loading}
            className="min-h-[44px] rounded-xl border border-[var(--border-default)] surface-elevated px-4 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          >
            Clear Draft
          </button>
        </div>

        <div
          className={`font-mono text-xs ${
            value.length > 900 ? "text-rose-700 dark:text-rose-400 font-semibold" : "text-[var(--text-muted)]"
          }`}
        >
          {value.length}/1000
        </div>
      </div>
    </div>
  );
}

export default InputArea;
