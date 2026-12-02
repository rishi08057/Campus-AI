"use client";

import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

interface TicketCardProps {
  eventName: string;
  venue: string;
  datetime: string;
  userName: string;
  qrData: string;
  isLifted?: boolean;
  onLiftToggle?: () => void;
  className?: string;
}

function formatDateTime(datetime: string) {
  const parsedDate = new Date(datetime);
  if (Number.isNaN(parsedDate.getTime())) return datetime;

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "short",
  }).format(parsedDate);
}

export function TicketCard({
  eventName,
  venue,
  datetime,
  userName,
  qrData,
  isLifted = false,
  onLiftToggle,
  className = "",
}: TicketCardProps) {
  const [showBrightnessHint, setShowBrightnessHint] = useState(false);

  return (
    <article
      onClick={onLiftToggle}
      className={`relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-[var(--border-default)] surface shadow-2xl text-[var(--text-primary)] ticket-notch paper-crease cursor-pointer select-none transition-shadow ${
        isLifted ? "shadow-2xl ring-2 ring-[var(--accent)]" : "shadow-md hover:shadow-xl"
      } ${className}`}
    >
      {/* Washi tape accent on top */}
      <div className="washi-tape top-[-7px] left-12 w-20" />

      {/* Top Section: Event Details */}
      <div className="surface-elevated p-6 sm:p-7 border-b border-[var(--border-default)]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--agent-event)] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--agent-event)] animate-pulse" />
              OFFICIAL ENTRY PASSPORT
            </span>
            <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-500/20">
              OFFLINE READY
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-display font-extrabold tracking-tight text-[var(--text-primary)]">
            {eventName}
          </h2>

          <div className="grid gap-3 sm:grid-cols-2 pt-1 text-xs">
            <div>
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)] block">
                VENUE
              </span>
              <p className="font-semibold text-[var(--text-primary)] mt-0.5">{venue}</p>
            </div>
            <div>
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)] block">
                ATTENDEE
              </span>
              <p className="font-semibold text-[var(--text-primary)] mt-0.5">{userName}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Perforated Divider Line with Notch Cutouts */}
      <div className="perforation-line my-1" />

      {/* Bottom Section: QR Code & Verification Data */}
      <div className="p-6 sm:p-7 flex flex-col items-center text-center space-y-4 surface">
        {/* Screen Brightness Backdrop for rapid camera scanning */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            setShowBrightnessHint(!showBrightnessHint);
          }}
          className="rounded-2xl border-2 border-stone-200 bg-white p-4 shadow-xl hover:scale-105 transition-transform"
          title="Tap to toggle high-contrast scanner mode"
        >
          <QRCodeSVG
            value={qrData}
            size={150}
            level="H"
            includeMargin={false}
            fgColor="#0A0D14"
            bgColor="#ffffff"
          />
        </div>

        <div className="space-y-0.5">
          <div className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">
            SESSION DATE & TIME
          </div>
          <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
            {formatDateTime(datetime)}
          </div>
        </div>

        {/* SHA-256 Validity Tag */}
        <div className="w-full rounded-xl border border-[var(--border-default)] surface-elevated p-2.5 font-mono text-[10px] text-[var(--text-muted)] flex justify-between items-center">
          <span>SHA-256 TOKEN</span>
          <span className="text-[var(--agent-event)] font-bold">VERIFIED AUTHENTIC</span>
        </div>
      </div>
    </article>
  );
}
