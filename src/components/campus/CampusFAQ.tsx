"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PLACEHOLDER_FAQS } from "@/lib/placeholderStats";
import { campusAgentColors } from "./AgentGlyphs";

export function CampusFAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative py-24 border-t border-[var(--border-default)]" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-default)] surface-glass text-mono text-[11px] mb-4 shadow-sm select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--agent-health)] animate-pulse" />
            <span>CLARITY & PROTOCOL</span>
            <span className="text-[var(--text-faint)]">•</span>
            <span>FREQUENT INQUIRIES</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            Frequently answered questions.
          </h2>
        </div>

        {/* ── Accordion List ── */}
        <div className="space-y-4">
          {PLACEHOLDER_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const agentColor = campusAgentColors[faq.agent]?.hex || "#059669";

            return (
              <div
                key={faq.id}
                className="surface rounded-2xl border border-[var(--border-default)] shadow-sm overflow-hidden paper-crease transition-all"
              >
                <h3 className="m-0 text-sm sm:text-base font-display font-bold">
                  <button
                    type="button"
                    onClick={() => toggle(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="w-full p-5 sm:p-6 min-h-[44px] text-left flex items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: agentColor }}
                      />
                      <span className="font-display font-bold text-sm sm:text-base text-[var(--text-primary)] break-words">
                        {faq.question}
                      </span>
                    </span>

                    {/* Ink Plus Icon that rotates into a cross */}
                    <span
                      aria-hidden="true"
                      className={`w-6 h-6 rounded-full surface-elevated border border-[var(--border-default)] flex items-center justify-center text-xs font-mono text-[var(--text-muted)] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-default)]/60 bg-[var(--bg-elevated)]/40">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
