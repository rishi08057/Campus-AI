"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { StatCard } from "@/components/admin/StatCard";
import { getAdminStats, AdminStats } from "@/lib/api";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const data = await getAdminStats();
        setStats(data);
      } catch (err) {
        setError("Failed to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen py-12" style={{ backgroundColor: "var(--bg-canvas)" }}>
        <Container size="wide">
          <div className="animate-pulse space-y-8">
            <div className="h-10 w-64 surface-elevated rounded-xl" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-40 surface rounded-2xl border border-[var(--border-default)]" />
              ))}
            </div>
            <div className="h-96 surface rounded-2xl border border-[var(--border-default)]" />
          </div>
        </Container>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="min-h-screen py-24" style={{ backgroundColor: "var(--bg-canvas)" }}>
        <Container size="wide">
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-12 text-center max-w-xl mx-auto space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-rose-600">ADMIN TELEMETRY ERROR</p>
            <p className="text-lg font-bold text-rose-950">{error || "Something went wrong loading admin telemetry."}</p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex rounded-full border border-[var(--border-default)] surface-elevated px-5 py-2 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--border-hover)] cursor-pointer"
            >
              Retry Connection
            </button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 sm:py-12" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <Container size="wide">
        <div className="space-y-10">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full surface-glass border border-[var(--border-default)] font-mono text-xs text-[var(--text-secondary)] mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
                <span>CAMPUS AUDIT & TELEMETRY</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Admin Telemetry Hub
              </h1>
              <p className="text-sm text-[var(--text-secondary)] max-w-xl">
                Global overview of campus event engagement, attendance velocity, and venue capacity.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex h-10 items-center justify-center rounded-xl border border-[var(--border-default)] surface-elevated px-4 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition"
              >
                ← Back to Dashboard
              </Link>
              <button
                onClick={() => window.print()}
                className="inline-flex h-10 items-center justify-center rounded-xl accent-gradient px-5 text-xs font-semibold text-white shadow-md shadow-violet-500/20 hover:brightness-110 active:scale-[0.98] transition cursor-pointer"
              >
                Export Report
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Events"
              value={stats.totalEvents}
              icon={
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
              trend={{ value: "+2 this month", isPositive: true }}
            />
            <StatCard
              title="Registered Users"
              value={stats.totalUsers}
              icon={
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              }
              trend={{ value: "+12% vs last month", isPositive: true }}
            />
            <StatCard
              title="Total Registrations"
              value={stats.totalRegistrations}
              icon={
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              description="Active student event passports"
            />
            <StatCard
              title="Attendance Rate"
              value={`${stats.avgAttendance}%`}
              icon={
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
              trend={{ value: "-2% vs last week", isPositive: false }}
            />
          </div>

          {/* Detailed Event Table */}
          <div className="overflow-hidden rounded-2xl border border-[var(--border-default)] surface shadow-xl">
            <div className="border-b border-[var(--border-default)] surface-elevated p-6 sm:p-8 flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">Event Performance Stream</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">Detailed breakdown of seat reservations, check-in velocity, and fill status.</p>
              </div>
              <span className="hidden sm:inline-block font-mono text-xs text-[var(--text-muted)] border border-[var(--border-default)] px-3 py-1 rounded-full surface">
                LIVE METRICS
              </span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[var(--border-default)] surface-elevated font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                    <th className="px-6 sm:px-8 py-4">Event Name</th>
                    <th className="px-6 sm:px-8 py-4">Category</th>
                    <th className="px-6 sm:px-8 py-4 text-center">Registrations</th>
                    <th className="px-6 sm:px-8 py-4 text-center">Fill Rate</th>
                    <th className="px-6 sm:px-8 py-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-default)]">
                  {stats.recentEvents.map((event) => {
                    const fillRate = Math.round((event.registrationsCount / event.capacity) * 100);
                    return (
                      <tr key={event.id} className="group transition-colors hover:bg-black/[0.02]">
                        <td className="px-6 sm:px-8 py-5">
                          <div className="space-y-0.5">
                            <p className="font-semibold text-sm text-[var(--text-primary)] group-hover:text-violet-600 transition-colors">{event.title}</p>
                            <p className="font-mono text-xs text-[var(--text-muted)]">{event.venue}</p>
                          </div>
                        </td>
                        <td className="px-6 sm:px-8 py-5">
                          <span className="inline-flex rounded-full border border-[var(--border-default)] surface-elevated px-3 py-1 text-xs font-mono text-[var(--text-secondary)]">
                            {event.category}
                          </span>
                        </td>
                        <td className="px-6 sm:px-8 py-5 text-center">
                          <div className="flex flex-col items-center gap-0.5">
                            <span className="font-semibold text-sm text-[var(--text-primary)]">{event.registrationsCount}</span>
                            <span className="font-mono text-[10px] text-[var(--text-muted)]">of {event.capacity} seats</span>
                          </div>
                        </td>
                        <td className="px-6 sm:px-8 py-5">
                          <div className="mx-auto flex max-w-[120px] flex-col gap-1.5">
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                              <div 
                                className={`h-full transition-all duration-500 rounded-full ${
                                  fillRate > 90 ? 'bg-amber-400' : 'bg-[var(--agent-event)]'
                                }`} 
                                style={{ width: `${Math.min(100, fillRate)}%` }} 
                              />
                            </div>
                            <span className="text-center font-mono text-xs text-[var(--text-secondary)]">{fillRate}%</span>
                          </div>
                        </td>
                        <td className="px-6 sm:px-8 py-5 text-right">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono font-medium ${
                            fillRate > 95 
                              ? "border border-amber-500/30 bg-amber-500/10 text-amber-300" 
                              : "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                          }`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${
                              fillRate > 95 ? "bg-amber-400 animate-pulse" : "bg-emerald-400"
                            }`} />
                            {fillRate > 95 ? 'Almost Full' : 'Open'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
