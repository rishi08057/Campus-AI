"use client";

import React from "react";

export type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onClear?: () => void;
  isLoading?: boolean;
};

export function SearchBar({
  value,
  onChange,
  placeholder = "Search campus events, venues, or categories...",
  onClear,
  isLoading = false,
}: SearchBarProps) {
  const [prevValue, setPrevValue] = React.useState(value);
  const [localValue, setLocalValue] = React.useState(value);

  if (value !== prevValue) {
    setPrevValue(value);
    setLocalValue(value);
  }

  React.useEffect(() => {
    const handler = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, 300);
    return () => clearTimeout(handler);
  }, [localValue, onChange, value]);

  return (
    <div className="relative flex w-full items-center gap-3 rounded-2xl border border-[var(--border-default)] surface px-4 py-3 transition-colors focus-within:border-[var(--agent-event)] focus-within:ring-1 focus-within:ring-[var(--agent-event)]/30 hover:border-[var(--border-hover)] sm:px-5 sm:py-3.5 shadow-sm">
      <span className="flex-shrink-0 text-[var(--agent-event)]" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8" />
          <path d="m20 20-4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>

      <input
        type="search"
        aria-label={placeholder}
        value={localValue}
        onChange={(event) => setLocalValue(event.target.value)}
        placeholder={placeholder}
        disabled={isLoading}
        className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] disabled:cursor-not-allowed disabled:opacity-60 font-sans"
      />

      {localValue && (
        <button
          type="button"
          onClick={() => {
            setLocalValue("");
            onChange("");
            onClear?.();
          }}
          disabled={isLoading}
          className="flex-shrink-0 min-h-[44px] min-w-[44px] -my-2 -mr-2 inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] transition hover:bg-black/[0.05] dark:hover:bg-white/[0.08] hover:text-[var(--text-primary)] disabled:opacity-50 cursor-pointer"
          aria-label="Clear search"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M18.3 5.7L5.7 18.3M5.7 5.7L18.3 18.3"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}

      {isLoading && (
        <span className="flex-shrink-0" aria-label="Loading">
          <svg className="h-5 w-5 animate-spin text-[var(--agent-event)]" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      )}
    </div>
  );
}

export default SearchBar;
