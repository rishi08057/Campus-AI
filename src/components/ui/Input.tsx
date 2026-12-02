import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({
  label,
  error,
  helperText,
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`block w-full rounded-xl border border-[var(--border-default)] surface px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-from)] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--accent-from)] shadow-xs disabled:bg-black/[0.02] disabled:text-[var(--text-muted)] ${
          error ? "border-rose-500/80 focus:border-rose-500 focus:ring-rose-500/40" : ""
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs font-mono font-medium text-rose-600">{error}</p>}
      {helperText && !error && (
        <p className="text-xs font-mono text-[var(--text-muted)]">{helperText}</p>
      )}
    </div>
  );
}

export default Input;
