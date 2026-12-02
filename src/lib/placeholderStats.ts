/**
 * CampusAI Telemetry, Social Proof & Activity Mock Data
 *
 * NOTE: This is typed placeholder data engineered for high-fidelity UI demonstration.
 * In production, wire these interfaces directly to your backend telemetry APIs.
 */

export interface CampusActivityItem {
  id: string;
  studentName: string;
  action: string;
  target: string;
  timeAgo: string;
  agent: "event" | "support" | "placement" | "health";
}

export interface CampusTestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  dept: string;
  rotation: number;
  type: "sticky" | "polaroid";
  avatarColor: string;
}

export interface CampusFAQItem {
  id: string;
  question: string;
  answer: string;
  agent: "event" | "support" | "placement" | "health";
}

export const PLACEHOLDER_STATS = {
  averageLatencyMs: 180,
  gateScanSpeedMs: 80,
  passesIssuedCount: 1240,
  autonomousSpecialistsCount: 4,
  satisfactionRate: 99.4,
  uptimePct: 99.98,
} as const;

export const PLACEHOLDER_CAMPUS_ACTIVITIES: CampusActivityItem[] = [
  {
    id: "act-1",
    studentName: "Priya S.",
    action: "claimed an offline pass to",
    target: "Campus HackNova 2026",
    timeAgo: "2m ago",
    agent: "event",
  },
  {
    id: "act-2",
    studentName: "Arjun M.",
    action: "checked into Tech Lab 4 via",
    target: "Gate Door 04 Scanner",
    timeAgo: "5m ago",
    agent: "event",
  },
  {
    id: "act-3",
    studentName: "Ananya R.",
    action: "audited SDE resume match for",
    target: "Google Fall Internship Drive",
    timeAgo: "9m ago",
    agent: "placement",
  },
  {
    id: "act-4",
    studentName: "Karan V.",
    action: "cited library night access rules in",
    target: "Student Handbook §4.2",
    timeAgo: "14m ago",
    agent: "support",
  },
  {
    id: "act-5",
    studentName: "Devansh T.",
    action: "completed a 4-minute box breathing loop in",
    target: "Health Sanctuary",
    timeAgo: "18m ago",
    agent: "health",
  },
];

export const PLACEHOLDER_TESTIMONIALS: CampusTestimonialItem[] = [
  {
    id: "test-1",
    quote: "No more waiting in 40-minute lines at the Tech Fest doors. The offline QR ticket scanned in under 80 milliseconds.",
    author: "Sneha Patel",
    role: "Lead Organizer",
    dept: "Computer Science '26",
    rotation: -1.2,
    type: "polaroid",
    avatarColor: "#059669",
  },
  {
    id: "test-2",
    quote: "Handbook citations are pinpoint accurate (§4.2). It saved me two office visits during exam clearances.",
    author: "Rahul Verma",
    role: "Undergraduate Student",
    dept: "Mechanical Engineering '27",
    rotation: 0.8,
    type: "sticky",
    avatarColor: "#D97706",
  },
  {
    id: "test-3",
    quote: "The ATS resume audit caught 4 missing distributed systems keywords before the Microsoft campus drive.",
    author: "Aditi Rao",
    role: "Placement Coordinator",
    dept: "AI & Data Science '26",
    rotation: -0.6,
    type: "polaroid",
    avatarColor: "#4F46E5",
  },
  {
    id: "test-4",
    quote: "The 40Hz binaural audio synthesizer in the Health Agent helped me calm down before my algorithmic finals.",
    author: "Vikram Nair",
    role: "President, Robotics Club",
    dept: "Electronics '25",
    rotation: 1.1,
    type: "sticky",
    avatarColor: "#DB2777",
  },
];

export const PLACEHOLDER_FAQS: CampusFAQItem[] = [
  {
    id: "faq-1",
    question: "How do offline QR tickets work without campus Wi-Fi?",
    answer: "Every digital ticket pass contains a cryptographically signed SHA-256 payload verified locally by the organizer camera scanner using the university public key—zero internet connection required at the door.",
    agent: "event",
  },
  {
    id: "faq-2",
    question: "Is academic handbook QA hallucination-free?",
    answer: "Yes. The Support Agent uses strict Retrieval-Augmented Generation (RAG) restricted to official university policies with exact section citations (e.g. §4.2.1). If information is unverified, it explicitly routes you to faculty office hours.",
    agent: "support",
  },
  {
    id: "faq-3",
    question: "How does the Placement Agent compute ATS resume scores?",
    answer: "Your resume is parsed against actual corporate JD keyword vectors, CGPA cutoffs, and departmental prerequisites, delivering a granular score out of 100 with clear keyword addition suggestions.",
    agent: "placement",
  },
  {
    id: "faq-4",
    question: "Is student wellness counseling data private?",
    answer: "100% confidential. Wellness interactions, breathing logs, and synthesizer sessions are stored locally in client session storage and never linked to student academic profiles or faculty portals.",
    agent: "health",
  },
];
