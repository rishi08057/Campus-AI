/**
 * CampusAI Sample Workflow & FAQ Copy
 *
 * Clearly labeled illustrative workflow items for the landing preview ticker
 * and factual FAQ accordion entries. No fabricated user metrics or testimonials.
 */

export interface CampusActivityItem {
  id: string;
  roleLabel: string;
  action: string;
  target: string;
  workflowTag: string;
  agent: "event" | "support" | "placement" | "health";
}

export interface CampusFAQItem {
  id: string;
  question: string;
  answer: string;
  agent: "event" | "support" | "placement" | "health";
}

export const PLACEHOLDER_CAMPUS_ACTIVITIES: CampusActivityItem[] = [
  {
    id: "act-1",
    roleLabel: "Student",
    action: "claims an SVG QR ticket in",
    target: "My Digital Wallet",
    workflowTag: "Sample workflow",
    agent: "event",
  },
  {
    id: "act-2",
    roleLabel: "Organizer",
    action: "scans attendee passes via",
    target: "Door QR Check-In",
    workflowTag: "Sample workflow",
    agent: "event",
  },
  {
    id: "act-3",
    roleLabel: "Candidate",
    action: "reviews interview modules in",
    target: "Placement Agent",
    workflowTag: "Sample workflow",
    agent: "placement",
  },
  {
    id: "act-4",
    roleLabel: "Scholar",
    action: "queries campus policies inside",
    target: "Support Agent Chat",
    workflowTag: "Sample workflow",
    agent: "support",
  },
  {
    id: "act-5",
    roleLabel: "Student",
    action: "starts a 4-4-4 cycle in",
    target: "Health Sanctuary",
    workflowTag: "Sample workflow",
    agent: "health",
  },
];

export const PLACEHOLDER_FAQS: CampusFAQItem[] = [
  {
    id: "faq-1",
    question: "How do digital QR tickets work at venue check-in?",
    answer:
      "After registering for an event, your ticket card renders a client-side QR code (`campus-ai:ticket:...`) stored in your ticket wallet so you can open it quickly at the venue gate scanner.",
    agent: "event",
  },
  {
    id: "faq-2",
    question: "What can I ask in the chat workspace?",
    answer:
      "You can start multi-turn conversations saved locally in your browser storage, submit follow-up questions with suggested quick prompts, and switch across campus agent workflows.",
    agent: "support",
  },
  {
    id: "faq-3",
    question: "What does the Placement Agent workspace include?",
    answer:
      "The Placement Hub organizes resume preparation, mock interview drills, drive awareness, and aptitude modules paired with direct access to the conversational assistant.",
    agent: "placement",
  },
  {
    id: "faq-4",
    question: "How does the Health & Wellness Sanctuary work?",
    answer:
      "The 4-4-4 Box Breathing pacer and optional Web Audio sine-wave frequency generator run locally in your browser without sending audio streams to a server.",
    agent: "health",
  },
];
