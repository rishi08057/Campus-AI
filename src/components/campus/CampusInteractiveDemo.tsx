"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CampusAgentType, campusAgentColors, AgentGlyph } from "./AgentGlyphs";
import { Reveal, RevealText, Stagger, StaggerItem } from "./motion";

interface DemoScenario {
  id: string;
  name: string;
  agent: CampusAgentType;
  prompt: string;
  badge: string;
  response: {
    heading: string;
    body: string;
    metadata: { label: string; value: string }[];
    actionLabel: string;
    actionRoute: string;
  };
}

const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: "event-hunt",
    name: "Hackathon Discovery & RSVP",
    agent: "event",
    prompt: "Find AI/ML hackathons or hands-on workshops this weekend with open registrations.",
    badge: "EVENT RAG SEARCH",
    response: {
      heading: "Found 2 Matching Events in Vector Database:",
      body: "1. Campus HackNova 2026: 24-hour Generative AI hackathon at Tech Block 4. Team size: 2-4. Free lunch provided. 2. PyTorch & Agentic Workflows: Hands-on workshop in Lab 201 on Saturday, 10:00 AM.",
      metadata: [
        { label: "Vector Confidence", value: "94.8% Match" },
        { label: "Ticket Availability", value: "Open (42 spots left)" },
        { label: "Check-in Format", value: "QR Digital Pass" },
      ],
      actionLabel: "View Live Events & RSVP",
      actionRoute: "/agents/event/events",
    },
  },
  {
    id: "campus-support",
    name: "Library Timings & Wi-Fi Setup",
    agent: "support",
    prompt: "What are the central library working hours during exam week and how do I connect to campus eduroam?",
    badge: "CAMPUS HELPDESK",
    response: {
      heading: "Official Campus Policy & Guidelines:",
      body: "During end-semester examination weeks, the Central Library reading halls are open 24/7 with active security. For Wi-Fi: Connect to 'Campus-Secure-5G', select WPA2-Enterprise with PEAP/MSCHAPv2, and authenticate using your Student Roll Number and Portal Password.",
      metadata: [
        { label: "Source", value: "2026 Student Handbook §4.2" },
        { label: "Library Access", value: "24/7 (ID Scan required)" },
        { label: "Helpdesk Cabin", value: "Admin Block Room 104" },
      ],
      actionLabel: "Chat with Support Agent",
      actionRoute: "/agents/support",
    },
  },
  {
    id: "placement-radar",
    name: "Campus Hiring Drive Radar",
    agent: "placement",
    prompt: "Which software companies are visiting next month and what are the CGPA cutoffs?",
    badge: "CAREER RADAR",
    response: {
      heading: "Upcoming Campus Engineering Drives:",
      body: "Microsoft (SDE-1, 7.5 CGPA min, Online Assessment on Dec 2), Google (Software Intern, 8.0 CGPA min, Resume shortlist on Dec 8), and Atlassian (Platform Eng, 7.0 CGPA min). Your profile matches 3 out of 3. Would you like to run an ATS resume audit?",
      metadata: [
        { label: "Total Open Drives", value: "8 Companies" },
        { label: "Student Eligibility", value: "Eligible (CGPA >= 7.5)" },
        { label: "Prep Module", value: "DSA Mock Interview Ready" },
      ],
      actionLabel: "Launch Placement Prep",
      actionRoute: "/agents/placement",
    },
  },
  {
    id: "wellness-pacer",
    name: "Stress Relief & Counseling",
    agent: "health",
    prompt: "I am feeling overwhelmed by semester deadlines. Can I schedule a confidential counseling appointment?",
    badge: "STUDENT WELLNESS",
    response: {
      heading: "Confidential Student Care & Wellness:",
      body: "You're not alone, and it's completely normal to feel stressed during project submission weeks. Confidential 1-on-1 counseling appointments are available Monday through Saturday with licensed campus psychologists at the Health Center (Block C, Room 102).",
      metadata: [
        { label: "Confidentiality", value: "100% Private (No academic record)" },
        { label: "Next Open Slot", value: "Tomorrow, 2:30 PM" },
        { label: "Immediate Relief", value: "Guided 4-4-4 Box Breathing" },
      ],
      actionLabel: "Open Wellness Sanctuary",
      actionRoute: "/agents/health",
    },
  },
];

export function CampusInteractiveDemo() {
  const [selectedScenarioId, setSelectedScenarioId] = useState("event-hunt");

  const currentScenario =
    DEMO_SCENARIOS.find((s) => s.id === selectedScenarioId) || DEMO_SCENARIOS[0];
  const color = campusAgentColors[currentScenario.agent];

  return (
    <section id="demo" className="relative py-24 border-b border-white/[0.08] bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A0A] border border-white/[0.08] text-xs font-mono text-[#A1A1AA] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse" />
              <span>INTERACTIVE AGENT WORKBENCH</span>
            </div>
          </Reveal>

          <RevealText
            as="h2"
            delay={0.1}
            duration={0.7}
            stagger={0.04}
            className="font-sans font-bold text-3xl sm:text-5xl text-white tracking-[-0.02em] leading-[1.1] mb-4"
          >
            Test Real Campus Prompts,{" "}
            <span className="accent-text">Live.</span>
          </RevealText>

          <Reveal delay={0.25}>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed font-sans">
              Experience how CampusAI provides precise, contextual answers without hallucinations or generic replies.
            </p>
          </Reveal>
        </div>

        {/* Demo Console Shell (Fades in and scales from 0.96 to 1) */}
        <Reveal
          scale={0.96}
          duration={0.8}
          delay={0.15}
          className="max-w-5xl mx-auto rounded-3xl bg-[#0A0A0A] border border-white/[0.08] shadow-2xl overflow-hidden"
        >
          {/* Top Scenario Selector Bar */}
          <div className="p-4 sm:p-6 bg-black border-b border-white/[0.08] flex flex-wrap gap-2 items-center justify-between">
            <span className="text-xs font-mono text-[#71717A]">
              Select a Student Use Case:
            </span>

            <div className="flex flex-wrap gap-2">
              {DEMO_SCENARIOS.map((scenario) => {
                const isActive = scenario.id === selectedScenarioId;
                const scColor = campusAgentColors[scenario.agent];
                return (
                  <button
                    key={scenario.id}
                    onClick={() => setSelectedScenarioId(scenario.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-sans font-medium transition flex items-center gap-2 ${
                      isActive
                        ? "bg-[#18181B] text-white shadow-sm border border-white/[0.2]"
                        : "text-[#A1A1AA] hover:text-white bg-[#0A0A0A] border border-white/[0.08]"
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: scColor.hex }}
                    />
                    <span>{scenario.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Console Body: Chat Messages Appear One by One */}
          <Stagger stagger={0.18} delay={0.2} className="p-6 sm:p-8 space-y-6">
            {/* 1. Student Prompt Box (User message first) */}
            <StaggerItem y={16} className="rounded-2xl bg-black border border-white/[0.08] p-5">
              <div className="flex items-center justify-between text-xs font-mono text-[#71717A] mb-2">
                <span className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#18181B] border border-white/[0.1] text-white font-bold flex items-center justify-center text-xs">
                    S
                  </span>
                  <span className="text-[#A1A1AA]">Student Prompt</span>
                </span>
                <span className="text-[#22D3EE] font-bold">{currentScenario.badge}</span>
              </div>
              <p className="text-sm sm:text-base font-normal text-white italic font-sans">
                &ldquo;{currentScenario.prompt}&rdquo;
              </p>
            </StaggerItem>

            {/* 2. Agent Response Box (Agent reply second) */}
            <StaggerItem y={16} className="rounded-2xl border border-white/[0.08] bg-black p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-xl border flex items-center justify-center"
                    style={{
                      backgroundColor: "#0A0A0A",
                      borderColor: color.borderRgba,
                    }}
                  >
                    <AgentGlyph type={currentScenario.agent} size={18} color={color.hex} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-sans">
                      {color.name} Response
                    </h4>
                    <span className="text-[10px] font-mono text-[#71717A]">
                      RAG Verified · 0.28s Latency
                    </span>
                  </div>
                </div>

                <span
                  className="px-2.5 py-1 rounded-full text-[10px] font-mono border font-semibold"
                  style={{
                    backgroundColor: "#0A0A0A",
                    color: color.hex,
                    borderColor: color.borderRgba,
                  }}
                >
                  ACTIVE AGENT
                </span>
              </div>

              {/* Response Text */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-white font-sans">
                  {currentScenario.response.heading}
                </p>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed font-sans">
                  {currentScenario.response.body}
                </p>
              </div>

              {/* 3. Metadata Pill Strip & Action Button (Third item) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/[0.08]">
                {currentScenario.response.metadata.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#0A0A0A] border border-white/[0.08]">
                    <span className="text-[10px] font-mono text-[#71717A] block mb-0.5">
                      {item.label}
                    </span>
                    <span className="text-xs font-semibold text-white font-sans">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-2 flex justify-end">
                <Link
                  href={currentScenario.response.actionRoute}
                  className="btn-primary px-5 py-2.5 text-xs font-semibold flex items-center gap-2"
                >
                  <span>{currentScenario.response.actionLabel}</span>
                  <span>→</span>
                </Link>
              </div>
            </StaggerItem>
          </Stagger>
        </Reveal>
      </div>
    </section>
  );
}
