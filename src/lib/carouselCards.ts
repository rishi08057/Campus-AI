import type { CampusAgentType } from "@/components/campus/AgentGlyphs";

export interface CarouselCardItem {
  id: string;
  title: string;
  kicker: string;
  description: string;
  agent: CampusAgentType;
  cta: {
    label: string;
    href: string;
  };
}

/**
 * 12 Living Paper cards for the landing page Arc Carousel:
 * 4 domain specialists + 8 campus moments (strictly public routes).
 */
export const CAROUSEL_CARDS: readonly CarouselCardItem[] = [
  {
    id: "agent-event",
    title: "Event Agent",
    kicker: "AGENT 01 · EVENT SEARCH",
    description:
      "Search upcoming campus workshops and events by topic or category and claim SVG QR passes in one tap.",
    agent: "event",
    cta: { label: "Explore Events", href: "/#features" },
  },
  {
    id: "agent-support",
    title: "Support Agent",
    kicker: "AGENT 02 · HANDBOOK HELP",
    description:
      "Conversational guidance for academic schedules, building directions, and student handbook policies.",
    agent: "support",
    cta: { label: "Test Handbook QA", href: "/#demo" },
  },
  {
    id: "agent-placement",
    title: "Placement Agent",
    kicker: "AGENT 03 · CAREER RADAR",
    description:
      "Organize technical mock interviews, aptitude drills, and resume preparation directly alongside chat.",
    agent: "placement",
    cta: { label: "Preview Agents", href: "/#agents" },
  },
  {
    id: "agent-health",
    title: "Health Agent",
    kicker: "AGENT 04 · STUDENT CARE",
    description:
      "Browser-based 4-4-4 respiratory pacing and optional Web Audio frequency soundscapes for focus or rest.",
    agent: "health",
    cta: { label: "Open Sanctuary", href: "/signup" },
  },
  {
    id: "moment-hackathon-pass",
    title: "Hackathon Gate Pass",
    kicker: "WORKFLOW · QR TICKETS",
    description:
      "Event tickets live inside an overlapping wallet stack and scan directly via the organizer webcam check-in view.",
    agent: "event",
    cta: { label: "Get Free Pass", href: "/signup" },
  },
  {
    id: "moment-exam-timeline",
    title: "Finals Week Queries",
    kicker: "WORKFLOW · SUPPORT CHAT",
    description:
      "Keep academic timetable questions, leave rules, and campus queries organized in local conversation sheets.",
    agent: "support",
    cta: { label: "Try Live Query", href: "/#demo" },
  },
  {
    id: "moment-mock-interview",
    title: "Mock Technical Loop",
    kicker: "WORKFLOW · INTERVIEW PREP",
    description:
      "Review algorithmic and system design prompts cleanly through the dedicated Placement Agent workspace.",
    agent: "placement",
    cta: { label: "Start Prep", href: "/signup" },
  },
  {
    id: "moment-breathing-break",
    title: "4-4-4 Breathing Loop",
    kicker: "WORKFLOW · BOX BREATHING",
    description:
      "Step away from marathon study sessions with guided 4-4-4 breathing cycles and optional 40Hz / 432Hz tones.",
    agent: "health",
    cta: { label: "Take a Breather", href: "/signup" },
  },
  {
    id: "moment-campus-help",
    title: "Campus Navigation",
    kicker: "WORKFLOW · CAMPUS GUIDE",
    description:
      "Quick access to campus building lookups, faculty office hours prompts, and facility guidance.",
    agent: "support",
    cta: { label: "Ask Support", href: "/#demo" },
  },
  {
    id: "moment-placement-drive",
    title: "Aptitude & Drive Prep",
    kicker: "WORKFLOW · CAREER PREP",
    description:
      "Track interview readiness across quantitative drills, coding prompts, and resume keyword checklists.",
    agent: "placement",
    cta: { label: "Claim Profile", href: "/signup" },
  },
  {
    id: "moment-workshop-rsvp",
    title: "Team Workshop RSVP",
    kicker: "WORKFLOW · SMART MATCH",
    description:
      "Filter campus events by category and browse tailored recommendations matched to your student profile.",
    agent: "event",
    cta: { label: "Join Campus Hub", href: "/signup" },
  },
  {
    id: "moment-immersive-calm",
    title: "Immersive Breathing Mode",
    kicker: "WORKFLOW · FOCUS RESET",
    description:
      "Switch to full-viewport box breathing mode with color-coded inhale, hold, and exhale cues on any screen.",
    agent: "health",
    cta: { label: "Student Sign In", href: "/login" },
  },
] as const;
