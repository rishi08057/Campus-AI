"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { useTheme } from "@/components/theme/ThemeProvider";
import { CampusAgentType, campusAgentColors } from "./AgentGlyphs";
import { siteConfig } from "@/lib/siteConfig";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectAgent?: (agent: CampusAgentType) => void;
}

/**
 * Universal accessible command palette using `cmdk`.
 * Styled as a physical paper index card with animated search highlights,
 * keyboard navigation, focus trap, and delightful campus easter eggs.
 */
export function CommandPalette({
  open,
  onOpenChange,
  onSelectAgent,
}: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [search, setSearch] = useState("");
  const [easterEggMessage, setEasterEggMessage] = useState<string | null>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);

  // Escape listener while open (⌘K/Ctrl+K is handled in CampusNavbar to lazy-mount cmdk)
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  // Track and restore previous focus
  useEffect(() => {
    if (open) {
      previouslyFocusedElement.current = document.activeElement as HTMLElement | null;
    } else {
      previouslyFocusedElement.current?.focus();
    }
  }, [open]);

  // Handle Easter Eggs
  const handleSearchChange = (value: string) => {
    setSearch(value);
    const lower = value.toLowerCase().trim();
    if (lower === "coffee") {
      setEasterEggMessage("☕ Espresso Brewed: 404 Sleep Not Found. Sparky refueled!");
    } else if (lower === "flip") {
      setEasterEggMessage("🤸 Sparky did a full 360-degree backflip!");
    } else if (lower === "hackathon") {
      setEasterEggMessage("⚡ HackNova 2026 starts Saturday in Tech Lab 4.");
    } else {
      setEasterEggMessage(null);
    }
  };

  const closePalette = () => {
    setSearch("");
    setEasterEggMessage(null);
    onOpenChange(false);
  };

  const runCommand = (command: () => void) => {
    command();
    closePalette();
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CampusAI Command Palette"
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-3 sm:px-6"
    >
      {/* Backdrop */}
      <div
        onClick={closePalette}
        className="fixed inset-0 bg-stone-900/40 dark:bg-black/70 backdrop-blur-[6px] transition-opacity"
      />

      {/* Tactile Paper Index Card Modal */}
      <div className="relative w-full max-w-xl surface rounded-2xl border border-[var(--border-default)] shadow-2xl overflow-hidden z-10 paper-crease">
        <Command
          label="CampusAI Command Palette"
          className="flex flex-col w-full"
        >
          {/* Top Search Input with Pencil Icon */}
          <div className="flex items-center px-3 sm:px-4 border-b border-[var(--border-default)] bg-[var(--bg-elevated)] gap-2">
            <span className="text-[var(--text-faint)] text-base shrink-0 select-none" aria-hidden="true">✎</span>
            <Command.Input
              value={search}
              onValueChange={handleSearchChange}
              placeholder="Search agents, jump to sections, or type 'coffee'..."
              className="w-full min-w-0 py-3.5 sm:py-4 bg-transparent text-base sm:text-sm text-[var(--text-primary)] placeholder-[var(--text-faint)] focus:outline-none font-mono"
              autoFocus
            />
            <button
              type="button"
              onClick={closePalette}
              aria-label="Close command palette"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
            >
              <span className="px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-default)]">
                ESC
              </span>
            </button>
          </div>

          {/* Easter Egg Banner */}
          {easterEggMessage && (
            <div className="px-4 py-2.5 bg-[var(--accent-soft)] border-b border-[var(--border-default)] text-xs text-[var(--accent)] font-medium flex items-center justify-between">
              <span>{easterEggMessage}</span>
              <span className="text-[10px] uppercase font-mono tracking-widest">Easter Egg</span>
            </div>
          )}

          {/* Results List */}
          <Command.List className="max-h-[340px] overflow-y-auto p-2 scroll-py-2">
            <Command.Empty className="p-6 text-center text-xs text-[var(--text-muted)] font-mono">
              No matching campus records or commands found.
            </Command.Empty>

            {/* AI Agents Group */}
            <Command.Group
              heading="AI Specialists"
              className="text-[10px] text-mono text-[var(--text-muted)] px-3 py-1.5 font-bold"
            >
              {(["event", "support", "placement", "health"] as CampusAgentType[]).map((agent) => (
                <Command.Item
                  key={agent}
                  value={agent}
                  onSelect={() =>
                    runCommand(() => {
                      onSelectAgent?.(agent);
                      router.push("/#demo");
                    })
                  }
                  className="flex items-center justify-between gap-2 min-h-[44px] px-3 py-2.5 rounded-xl text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer aria-selected:bg-[var(--bg-elevated)] aria-selected:text-[var(--text-primary)] transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: campusAgentColors[agent].hex }}
                    />
                    <span className="font-medium capitalize">{agent} Agent</span>
                  </div>
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    {agent === "event"
                      ? "QR Tickets & Search"
                      : agent === "support"
                      ? "Handbook Help"
                      : agent === "placement"
                      ? "Career Radar"
                      : "4-4-4 Breathing"}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            {/* Public Navigation */}
            <Command.Group
              heading="Navigation"
              className="text-[10px] text-mono text-[var(--text-muted)] px-3 py-1.5 font-bold mt-2"
            >
              <Command.Item
                value="features"
                onSelect={() => runCommand(() => router.push("/#features"))}
                className="flex items-center justify-between gap-2 min-h-[44px] px-3 py-2.5 rounded-xl text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer aria-selected:bg-[var(--bg-elevated)] aria-selected:text-[var(--text-primary)] transition-colors"
              >
                <span>Event Lifecycle Showcase</span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">/#features</span>
              </Command.Item>

              <Command.Item
                value="agents"
                onSelect={() => runCommand(() => router.push("/#agents"))}
                className="flex items-center justify-between gap-2 min-h-[44px] px-3 py-2.5 rounded-xl text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer aria-selected:bg-[var(--bg-elevated)] aria-selected:text-[var(--text-primary)] transition-colors"
              >
                <span>4-Agent Bento Matrix</span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">/#agents</span>
              </Command.Item>

              <Command.Item
                value="demo"
                onSelect={() => runCommand(() => router.push("/#demo"))}
                className="flex items-center justify-between gap-2 min-h-[44px] px-3 py-2.5 rounded-xl text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer aria-selected:bg-[var(--bg-elevated)] aria-selected:text-[var(--text-primary)] transition-colors"
              >
                <span>Live Interactive Sandbox</span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">/#demo</span>
              </Command.Item>
            </Command.Group>

            {/* System Actions */}
            <Command.Group
              heading="Settings & Theme"
              className="text-[10px] text-mono text-[var(--text-muted)] px-3 py-1.5 font-bold mt-2"
            >
              <Command.Item
                value="toggle theme"
                onSelect={() => runCommand(toggleTheme)}
                className="flex items-center justify-between gap-2 min-h-[44px] px-3 py-2.5 rounded-xl text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer aria-selected:bg-[var(--bg-elevated)] aria-selected:text-[var(--text-primary)] transition-colors"
              >
                <span>Toggle Theme Mode</span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  {theme === "dark" ? "Light Paper" : "Night Ink"}
                </span>
              </Command.Item>
            </Command.Group>
          </Command.List>

          {/* Footer Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[var(--bg-elevated)] border-t border-[var(--border-default)] text-[11px] text-[var(--text-muted)] font-mono">
            <span>Navigation: ↑ ↓ Enter</span>
            <span>{siteConfig.siteName} Living Paper</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
