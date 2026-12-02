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
    kicker: "AGENT 01 · SEMANTIC RAG",
    description:
      "Ask in plain language for weekend hackathons, workshops, or club nights and claim cryptographic passes in one tap.",
    agent: "event",
    cta: { label: "Explore Events", href: "#features" },
  },
  {
    id: "agent-support",
    title: "Support Agent",
    kicker: "AGENT 02 · HANDBOOK QA",
    description:
      "Zero-hallucination answers grounded in official campus bylaws, exam schedules, and faculty office-hour directories.",
    agent: "support",
    cta: { label: "Test Handbook QA", href: "#demo" },
  },
  {
    id: "agent-placement",
    title: "Placement Agent",
    kicker: "AGENT 03 · CAREER RADAR",
    description:
      "Track visiting engineering drives, audit ATS resume keyword coverage, and rehearse technical rounds before cutoffs.",
    agent: "placement",
    cta: { label: "Preview Radar", href: "#agents" },
  },
  {
    id: "agent-health",
    title: "Health Agent",
    kicker: "AGENT 04 · STUDENT CARE",
    description:
      "Private 4-4-4 respiratory pacing, calibrated relaxation audio, and confidential wellness center booking anytime.",
    agent: "health",
    cta: { label: "Open Sanctuary", href: "/signup" },
  },
  {
    id: "moment-hackathon-pass",
    title: "Hackathon Gate Pass",
    kicker: "MOMENT · OFFLINE QR",
    description:
      "Signed SHA-256 entry passes stay cached in your wallet and verify at Tech Lab 4 doors in under 80ms—even offline.",
    agent: "event",
    cta: { label: "Get Free Pass", href: "/signup" },
  },
  {
    id: "moment-exam-timeline",
    title: "Finals Week Timeline",
    kicker: "MOMENT · SECTION §4.2",
    description:
      "Pull verified seating charts, late-night shuttle rules, and grace-period policies without hunting through 80-page PDFs.",
    agent: "support",
    cta: { label: "Try Live Query", href: "#demo" },
  },
  {
    id: "moment-mock-interview",
    title: "Mock Technical Loop",
    kicker: "MOMENT · ATS + DSA",
    description:
      "Benchmark distributed systems and backend fundamentals against target company rubrics before campus interviews begin.",
    agent: "placement",
    cta: { label: "Start Prep", href: "/signup" },
  },
  {
    id: "moment-breathing-break",
    title: "4-Minute Reset Loop",
    kicker: "MOMENT · BOX BREATHING",
    description:
      "Step away from marathon lab sprints with guided 4-4-4 breathing cycles and 40Hz focus or 432Hz calm soundscapes.",
    agent: "health",
    cta: { label: "Take a Breather", href: "/signup" },
  },
  {
    id: "moment-library-hours",
    title: "24/7 Library Access",
    kicker: "MOMENT · CAMPUS NIGHTS",
    description:
      "Check real-time Central Reading Room wing availability, campus Wi-Fi portals, and overnight ID badge requirements.",
    agent: "support",
    cta: { label: "Ask Support", href: "#demo" },
  },
  {
    id: "moment-placement-drive",
    title: "SDE Drive Eligibility",
    kicker: "MOMENT · CUTOFF MATCH",
    description:
      "See every upcoming internship and full-time drive filtered by your CGPA, branch prerequisites, and skill-vector match.",
    agent: "placement",
    cta: { label: "Claim Profile", href: "/signup" },
  },
  {
    id: "moment-workshop-rsvp",
    title: "Team Workshop RSVP",
    kicker: "MOMENT · SMART MATCH",
    description:
      "Spot open 4-member hackathon squads, PyTorch lab seats, and speaker Q&As tailored to your department interests.",
    agent: "event",
    cta: { label: "Join Campus Hub", href: "/signup" },
  },
  {
    id: "moment-counseling-booking",
    title: "Confidential Counseling",
    kicker: "MOMENT · 100% PRIVATE",
    description:
      "Reserve 1-on-1 Wellness Center slots in Block C without linking sensitive notes to academic records or faculty portals.",
    agent: "health",
    cta: { label: "Student Sign In", href: "/login" },
  },
] as const;
