"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { AgentGlyph } from "@/components/campus/AgentGlyphs";
import { AgentChatWorkspace } from "@/components/chat/AgentChatWorkspace";

const PLACEMENT_QUICK_ACTIONS = [
  {
    label: "Resume Review",
    prompt:
      "Can you review my resume structure, suggest key sections to include, and share tips to optimize it for ATS systems?",
  },
  {
    label: "Coding Roadmap",
    prompt:
      "I want to improve my data structures and algorithms (DSA) skills. Can you create a step-by-step coding roadmap for me?",
  },
  {
    label: "Interview Preparation",
    prompt:
      "How should I prepare for technical and behavioral interviews? Can we run a mock interview session?",
  },
  {
    label: "Company Eligibility",
    prompt:
      "What are the typical eligibility criteria, CGPA requirements, and recruitment rounds for top tech companies?",
  },
  {
    label: "Aptitude Practice",
    prompt:
      "Can you provide some practice questions and key topics for quantitative, logical, and verbal aptitude tests?",
  },
  {
    label: "Career Guidance",
    prompt:
      "I am confused between software development, data science, and product management. Can you help guide my career choice?",
  },
];

export default function PlacementAgentPage() {
  return (
    <div
      className="min-h-dvh py-8 sm:py-10"
      style={{ backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
    >
      <Container size="wide">
        <div className="space-y-7">
          <div className="border-b border-[var(--border-default)] pb-6 space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--agent-placement)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--agent-placement)] animate-pulse" />
              <span>PLACEMENT AGENT · RECRUITING RADAR &amp; CAREER PREP</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl surface-elevated border border-[var(--agent-placement)]/40 flex items-center justify-center shrink-0">
                <AgentGlyph type="placement" size={22} color="var(--agent-placement)" />
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-[var(--text-primary)] break-words">
                Career &amp; Placement Agent
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
              Prepare for campus placements, coding interviews, ATS resume audits, aptitude drills, and company eligibility rounds.
            </p>
          </div>

          <AgentChatWorkspace
            agentType="placement"
            title="Placement Agent"
            subtitle="PLACEMENT AGENT // RAG INTELLIGENCE"
            emptySubtitle="Prepare for placements, coding interviews, resumes, aptitude tests, and career guidance."
            placeholder="Ask about resume optimization, DSA roadmaps, mock interviews, or hiring drives..."
            quickActions={PLACEMENT_QUICK_ACTIONS}
          />
        </div>
      </Container>
    </div>
  );
}
