# CampusAI Design System Specification

## 1. Philosophical Foundation & Aesthetic Concept
**CampusAI** is designed around a single unifying principle: **"The Intelligent Campus Companion & Student Hub."**
Rather than a generic chatbot or an abstract multi-agent DAG compiler, the interface is a purposeful, modern, and welcoming university intelligence system.

The aesthetic blends **futuristic student companion interfaces** with **high-precision university portals**:
- Deep cyber-midnight background (`#080B11`) with luminous glassmorphism (`rgba(15, 22, 38, 0.7)`).
- Friendly 3D Robot Companion (Sparky) built with Three.js WebGL canvas, complete with top telemetry loading, mid-air 360° descent, welcoming wave animations, and contextual pop-up speech bubbles.
- Modern high-contrast typography hierarchy using **Plus Jakarta Sans** for headlines and **Inter** for crisp UI body text.

---

## 2. Color System & Campus Agent Tokens

### Base Environments
| Token | Hex | Role | Usage |
|---|---|---|---|
| `--bg-dark` | `#080B11` | Primary background | Core midnight space background |
| `--bg-card` | `#0F1626` | Surface level 1 | Agent cards, event cards, demo workbench |
| `--bg-card-subtle` | `#141E33` | Surface level 2 | Form controls, interactive pills, hover states |
| `--border-dark` | `rgba(255, 255, 255, 0.08)` | Hairline borders | Clean structural separation |
| `--border-dark-hover` | `rgba(99, 102, 241, 0.35)` | Accent borders | Hover states and interactive focus rings |

### Signature Campus Agent Hues
Each domain agent possesses a dedicated signature color used across badges, borders, icons, and telemetry:

| Agent | Hue Name | Hex | RGB Accent | Purpose & Role |
|---|---|---|---|---|
| **Event Agent** | Emerald Cyan | `#10B981` | `rgba(16, 185, 129, 0.15)` | RAG Event Discovery, RSVP & Digital QR Tickets |
| **Academic & Support Agent** | Warm Amber | `#F59E0B` | `rgba(245, 158, 11, 0.15)` | Faculty Hours, Library Schedules & Handbook QA |
| **Career & Placement Agent** | Electric Indigo | `#6366F1` | `rgba(99, 102, 241, 0.15)` | Campus Hiring Drives, ATS Resumes & Mock Interviews |
| **Health & Wellness Agent** | Gentle Rose | `#EC4899` | `rgba(236, 72, 153, 0.15)` | Confidential Counseling, Box Breathing & Clinic Info |

---

## 3. Typography & Type Scale

The typography is built around a modern, welcoming, and legible hierarchy:
1. **Headlines (`font-display`)**: *Plus Jakarta Sans* (Oversized, weights 700-800, tight tracking `-0.02em`, leading `1.05`).
2. **Interface UI (`font-sans-ui`)**: *Inter* (Clean grotesk, weights 400-600, high legibility for student reading).
3. **Telemetry & Code (`font-mono-code`)**: *JetBrains Mono* (High precision for ticket UUIDs, latency metrics, and agent badges).

---

## 4. 3D Robot Companion Behavior
- **Initialization**: Fixed telemetry progress bar across top edge (0% → 100% in ~0.7s).
- **Descent & Aerodynamic 360° Spin**: Robot swoops from the top center down to the bottom-right corner while executing a 360-degree rotation (`Math.PI * 2`) around its Y-axis with dynamic pitch and bank.
- **Settling & Idle Floating**: Gentle sinusoidal hover bobbing (`Math.sin(time * 2.2) * 0.08`).
- **Interactive Waving**: Right shoulder pivot elevates and forearm waves back and forth smoothly with sine wave oscillations.
- **Interactive Speech Bubble**: Welcome pop-up appears with greeting, student action prompts, and cycling tip chips.
- **Cursor Tracking**: Robot head and LED eyes softly track user mouse coordinates across the viewport.
