import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  description?: string;
}

export function StatCard({ title, value, icon, trend, description }: StatCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-default)] surface p-6 transition-all duration-300 hover:border-[var(--border-hover)] sm:p-7 text-[var(--text-primary)] shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2 min-w-0">
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            {title}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] break-words">
            {value}
          </h2>
        </div>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-default)] surface-elevated text-violet-600 group-hover:border-violet-500/50 transition-colors shadow-xs">
          {icon}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        {trend && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
              trend.isPositive
                ? "border border-emerald-500/40 bg-emerald-500/10 text-emerald-700"
                : "border border-rose-500/40 bg-rose-500/10 text-rose-700"
            }`}
          >
            {trend.isPositive ? "↑" : "↓"} {trend.value}
          </span>
        )}
        {description && (
          <span className="text-xs text-[var(--text-muted)]">{description}</span>
        )}
      </div>
    </div>
  );
}

export default StatCard;
