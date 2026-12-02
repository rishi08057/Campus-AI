# CampusAI Frontend Architecture & Technical Specification

> **Design Language**: "The Living Paper" v3 (Warm Parchment Light Paper default + opt-in Night Ink dark mode)  
> **Framework**: Next.js `^16.2.6` (App Router) · React `^19.1.0` · TypeScript `^5.8.3`  
> **Styling**: Tailwind CSS `^4.1.11` (`@tailwindcss/postcss`) · CSS Custom Properties (`src/app/globals.css`)  
> **Motion & 3D**: Framer Motion `^14.14.0` · Lenis `^1.3.27` · Three.js `^0.187.0` · `cmdk` `^1.1.1`  
> **Project Package**: `campus-ai-event-agent` (`0.1.0`)

---

## Table of Contents

1. [Executive Overview](#1-executive-overview)
2. [Technology Stack & Configuration](#2-technology-stack--configuration)
3. [Directory Structure](#3-directory-structure)
4. [Design System ("The Living Paper" & "Night Ink")](#4-design-system-the-living-paper--night-ink)
5. [Performance Budget, Adaptive Quality Tiers & Motion System](#5-performance-budget-adaptive-quality-tiers--motion-system)
6. [3D Robot Companion ("Sparky") Architecture](#6-3d-robot-companion-sparky-architecture)
7. [Routing, Layouts & Middleware Guard](#7-routing-layouts--middleware-guard)
8. [Complete Page & Route Inventory](#8-complete-page--route-inventory)
9. [Component Catalog](#9-component-catalog)
10. [API Client, Local Storage & Static Data Modules](#10-api-client-local-storage--static-data-modules)
11. [TypeScript Data Schemas](#11-typescript-data-schemas)
12. [Developer Scripts & Setup](#12-developer-scripts--setup)

---

## 1. Executive Overview

The **CampusAI** frontend is a Next.js App Router application designed around a tactile editorial paper aesthetic (**"The Living Paper"**). It fronts a multi-agent university assistant ecosystem spanning four domain specialists:

1. **Event Agent** (`/agents/event/*`): Event directory with client-side search and animated category filters, Gemini RAG multi-turn chat (`POST /chat`), personalized recommendations, RSVP modal, Apple-Wallet-style digital QR ticket stack (`qrcode.react`), and camera-based door check-in scanner (`html5-qrcode`).
2. **Academic & Support Agent** (`/agents/support`): Hub for faculty office hours, exam timelines, campus building locator, and student handbook QA, linking into the chat terminal.
3. **Career & Placement Agent** (`/agents/placement`): Hub for ATS resume optimization, technical mock interviewer, campus drive radar, and aptitude drill modules, linking into the chat terminal.
4. **Health & Wellness Agent** (`/agents/health`): Confidential wellness sanctuary featuring a client-side Web Audio API binaural sine-wave synthesizer (`432 Hz`, `40 Hz`, `528 Hz`) with a live `<canvas>` `AnalyserNode` oscilloscope waveform, a 4-4-4 box breathing pacer, and a full-screen immersive breathing mode.

---

## 2. Technology Stack & Configuration

### Core Dependencies (`package.json`)

| Category | Package | Version | Purpose |
|---|---|---|---|
| **Framework** | `next` | `^16.2.6` | App Router, Route Groups, Middleware, `next/dynamic`, `next/font/google` |
| **UI Runtime** | `react`, `react-dom` | `^19.1.0` | React 19 concurrent UI & `useSyncExternalStore` state synchronization |
| **Language** | `typescript` | `^5.8.3` | Strict type-checking (`strict: true`, path alias `@/*` -> `./src/*`) |
| **Styling** | `tailwindcss`, `@tailwindcss/postcss`, `postcss`, `autoprefixer` | `^4.1.11` / `^8.5.6` / `^10.4.21` | Tailwind CSS v4 with CSS variable tokens & custom dark variant |
| **Motion** | `framer-motion`, `lenis` | `^14.14.0`, `^1.3.27` | Springs, scroll-linked animations, `layoutId` pills, desktop smooth scrolling |
| **3D Graphics** | `three`, `@types/three` | `^0.187.0` | Procedural WebGL companion droid ("Sparky") |
| **Command Palette** | `cmdk` | `^1.1.1` | Accessible `⌘K` / `Ctrl+K` command menu (lazy-loaded on trigger) |
| **QR Ticketing** | `qrcode.react`, `html5-qrcode` | `^4.2.0`, `^2.3.8` | SVG QR pass generation & live camera QR scanning |
| **Networking & IDs** | `axios`, `uuid` | `^1.9.0`, `^14.0.0` | HTTP client with Bearer token interceptor & UUIDv4 chat session IDs |
| **Linting** | `eslint`, `eslint-config-next` | `^9.31.0`, `^16.2.6` | `eslint-config-next/core-web-vitals` (`--max-warnings=0`) |

### Root Config Files

* **`next.config.mjs`**: Enables `reactStrictMode: true` and configures `images.remotePatterns` for `https://images.unsplash.com`.
* **`postcss.config.mjs`**: Registers `@tailwindcss/postcss`.
* **`eslint.config.mjs`**: Exports `eslint-config-next/core-web-vitals`.
* **`tsconfig.json`**: Targets `ES2017`, `strict: true`, `jsx: "react-jsx"`, `moduleResolution: "bundler"`, and path mapping `@/* -> ./src/*`.
* **`tailwind.config.ts`**: Legacy Tailwind config defining `ink: "#0f172a"` (Tailwind v4 styling is primarily driven by `@import "tailwindcss";` in `src/app/globals.css`).

---

## 3. Directory Structure

```text
src/
├── middleware.ts                         # Cookie-based route guard for protected & auth routes
├── app/
│   ├── globals.css                       # Living Paper / Night Ink CSS tokens, textures, utilities
│   ├── layout.tsx                        # Root layout, Google Fonts, ThemeProvider, SmoothScroll, CustomCursor, Loader
│   ├── (public)/
│   │   ├── layout.tsx                    # Public shell: ScrollProgressBar + CampusNavbar + CampusFooter
│   │   ├── page.tsx                      # Landing page composing CampusHero + dynamic below-the-fold sections
│   │   ├── login/page.tsx                # Split-screen telemetry showcase + student login form
│   │   └── signup/page.tsx               # Split-screen showcase + 2-step student registration & interests picker
│   ├── (authenticated)/
│   │   ├── layout.tsx                    # Authenticated shell: Mobile header + collapsible Sidebar
│   │   ├── dashboard/page.tsx            # Student Command Hub (Odometers, holographic QR pass spotlight, agent grid)
│   │   ├── profile/page.tsx              # Student Node Identity Sheet, registered & saved event grids
│   │   └── agents/
│   │       ├── event/
│   │       │   ├── page.tsx              # Event Agent Mission Hub (6 module cards)
│   │       │   ├── chat/page.tsx         # Dual-pane RAG chat with localStorage session sidebar
│   │       │   ├── check-in/page.tsx     # Venue gate QR scanner with verification & haptic feedback
│   │       │   ├── events/page.tsx       # Searchable, category-filtered campus event directory
│   │       │   ├── my-events/page.tsx    # Tabbed registered passes & saved bookmarks manager
│   │       │   ├── my-tickets/page.tsx   # Apple-Wallet-style overlapping vertical ticket stack
│   │       │   ├── recommendations/page.tsx # Personalized neural recommendation grid
│   │       │   └── tickets/[eventId]/page.tsx # Individual digital event passport view
│   │       ├── health/page.tsx           # Web Audio synthesizer, waveform canvas, 4-4-4 box breathing & immersive mode
│   │       ├── placement/page.tsx        # Career & placement module hub
│   │       └── support/page.tsx          # Academic & support module hub
│   └── admin/
│       └── dashboard/page.tsx            # Admin Telemetry Hub (StatCards, event performance table, print export)
├── components/
│   ├── admin/StatCard.tsx                # Telemetry metric card
│   ├── campus/                           # Landing sections, Sparky 3D/SVG, CommandPalette, Loader, AgentGlyphs
│   │   ├── fx/                           # CustomCursor, SmoothScroll, pointer/tilt/spotlight/stamp/odometer effects
│   │   └── motion/                       # ScrollProgressBar, Reveal, RevealText, Stagger, Counter, hooks
│   ├── chat/                             # ChatBox, ChatHistory, InputArea, MessageBubble, TypingIndicator
│   ├── events/                           # EventCard, EventFilters, EventResults, QRScanner, RecommendationCard, RegistrationModal, SearchBar, TicketCard
│   ├── layout/                           # Sidebar (active), Navbar (legacy fallback)
│   ├── theme/ThemeProvider.tsx           # Light Paper / Night Ink theme context using useSyncExternalStore
│   └── ui/                               # Button, Container, Input primitives
├── lib/
│   ├── api/                              # client.ts, auth.ts, events.ts, recommendations.ts, admin.ts, index.ts
│   ├── auth.ts                           # Document cookie reader helper
│   ├── carouselCards.ts                  # 12 Living Paper cards for CampusArcCarousel
│   ├── chatStorage.ts                    # Multi-session localStorage chat persistence
│   ├── motion.ts                         # Shared easing curves, springs, and Framer Motion variants
│   ├── perf.ts                           # Quality tier engine, 30/45-frame probe, shared pointer & scroll schedulers
│   └── placeholderStats.ts               # Typed mock metrics, activity ticker, testimonials, FAQs
└── types/                                # chat.ts, event.ts, recommendation.ts, user.ts
```

---

## 4. Design System ("The Living Paper" & "Night Ink")

### Theme Engine (`src/components/theme/ThemeProvider.tsx` & `src/app/layout.tsx`)

* **Default & Opt-In Dark Mode**: Defaults to `data-theme="light"` ("Light Paper"). Users can toggle to `data-theme="dark"` ("Night Ink") from `CampusNavbar` or `CampusFooter` (or via `CommandPalette`).
* **Zero-FOUC Script**: An inline `<script>` in `src/app/layout.tsx` reads `localStorage.getItem('campusai_theme_v2')` synchronously before hydration and sets `data-theme` on `<html>` (`suppressHydrationWarning` is enabled on `<html>`).
* **State Synchronization**: `ThemeProvider` uses `useSyncExternalStore` subscribed to `storage` and custom `campusai-theme-change` events, allowing non-React consumers (such as `SparkyCanvas.tsx`) to react immediately to theme switches.

### Color & Surface Tokens (`src/app/globals.css`)

#### Light Paper (`:root`)

| Token | Value | Purpose |
|---|---|---|
| `--bg-canvas` | `#FAF8F5` | Warm ivory/parchment base background |
| `--bg-surface` | `#FFFFFF` | Crisp index card / paper surface |
| `--bg-elevated` | `#F4F1EA` | Raised warm paper container |
| `--bg-glass` | `rgba(255, 255, 255, 0.90)` | Navbar / modal frosted paper |
| `--bg-surface-translucent` | `rgba(255, 255, 255, 0.92)` | Translucent card/pill paper without blur overdraw |
| `--border-default` / `hover` / `active` | `rgba(0,0,0,0.08)` / `0.16` / `0.28` | Hairline pencil rule borders |
| `--text-primary` | `#121316` | Deep carbon ink (16.5:1 WCAG AAA contrast on canvas) |
| `--text-secondary` | `#475569` | Slate 600 ink for body copy |
| `--text-muted` / `--text-faint` | `#526075` / `#64748B` | Graphite & slate metadata labels |
| `--accent` / `--accent-from` / `--accent-to` | `#6D28D9` / `#6D28D9` / `#2563EB` | Electric violet to deep cobalt gradient |
| `--agent-event` / `soft` | `#047857` / `rgba(4, 120, 87, 0.11)` | Deep Emerald |
| `--agent-support` / `soft` | `#B45309` / `rgba(180, 83, 9, 0.11)` | Deep Amber |
| `--agent-placement` / `soft` | `#4F46E5` / `rgba(79, 70, 229, 0.11)` | Royal Indigo |
| `--agent-health` / `soft` | `#BE185D` / `rgba(190, 24, 93, 0.11)` | Deep Rose |
| `--stamp-blend` | `multiply` | Ink stamp blend mode on paper |

#### Night Ink (`[data-theme="dark"]`)

* **Surfaces**: `--bg-canvas: #0E0F13`, `--bg-surface: #16181F`, `--bg-elevated: #1E222B`, `--bg-glass: rgba(14, 15, 19, 0.88)`, `--bg-surface-translucent: rgba(22, 24, 31, 0.92)`.
* **Typography**: `--text-primary: #F4F1EA`, `--text-secondary: #94A3B8`, `--text-muted: #8B9BB0`, `--text-faint: #64748B`.
* **Accents**: `--accent: #8B5CF6`, `--accent-to: #3B82F6`, `--agent-event: #10B981`, `--agent-support: #F59E0B`, `--agent-placement: #818CF8`, `--agent-health: #FB7185`, `--stamp-blend: normal`.

### Typography (`src/app/layout.tsx` & `src/app/globals.css`)

Four Google Fonts are loaded via `next/font/google` with `display: "swap"`:
* **Display (`--font-display`)**: `Space_Grotesk` (weights `600`, `700`) — `font-weight: 700`, `letter-spacing: -0.03em`, `line-height: 1.08`. Responsive heading scale: `h1: clamp(3rem, 6vw, 5.25rem)`, `h2: clamp(2rem, 4vw, 3.25rem)`, `h3: clamp(1.25rem, 2.5vw, 1.75rem)`.
* **Body (`--font-body`)**: `Inter` (weights `400`, `500`, `600`) — `line-height: 1.6`, `p, .prose` constrained to `max-width: 60ch`.
* **Mono (`--font-mono`)**: `JetBrains_Mono` (weights `400`, `500`) — `.text-mono` (`11px`, `letter-spacing: 0.14em`, uppercase, `tabular-nums`) and `.tnum`.
* **Handwriting (`--font-handwriting`)**: `Caveat` (weights `500`, `700`) — used for editorial marginalia (e.g., Handbook §4.2 verification note).

### Tactile Surface & Paper Textures (`src/app/globals.css`)

* **Stipple Dot Grid**: `radial-gradient(var(--grid-dot-color) 1px, transparent 1px)` at `24px` intervals on `body`.
* **Pre-Baked Stipple Grain Tile**: Fixed `body::before` `64x64` SVG dot pattern (`opacity: 0.036` light / `0.032` dark, `contain: strict`, `pointer-events: none`, zero `feTurbulence` SVG filter rasterization). Hidden under `[data-quality="low"]`.
* **Paper Utilities**: `.surface`, `.surface-elevated`, `.surface-glass` (translucent without blur), `.surface-glass-nav` (`backdrop-filter: blur(10px)` disabled in `low` tier), `.paper-crease`, `.ticket-notch` (left/right semi-circular cutouts), `.perforation-line` (`2px dashed`), `.washi-tape` (angled translucent tape strip), `.btn-primary`, `.btn-secondary`, `.accent-gradient`, `.accent-text`.

---

## 5. Performance Budget, Adaptive Quality Tiers & Motion System

### Quality Tier Engine & Shared Schedulers (`src/lib/perf.ts`)

`src/lib/perf.ts` provides a centralized capability store and shared event schedulers so interactive effects never leak listeners or remount React trees:

* **Quality Tiers (`"high" | "medium" | "low"`)**:
  * Determined via `useMotionCapabilities()` / `useQualityTier()` (`useSyncExternalStore`, SSR snapshot `"high"`) and written to `<html data-quality="...">`.
  * **Static signals**: `prefers-reduced-motion: reduce`, `(pointer: coarse)`, `navigator.hardwareConcurrency`, `navigator.deviceMemory`, `navigator.connection.saveData`, and dev-only URL override (`?quality=high|medium|low`).
  * **Early Frame-Time Probe**: Runs once per session (persisted in `sessionStorage` keys `campusai_perf_tier` / `campusai_perf_probed`) after Sparky initializes (`waitForSparkyReady`). Samples up to 45 `rAF` frames after 10 warmup frames; if median frame delta exceeds `28ms`, steps down `high` -> `medium` (never downgrading fine-pointer desktops to `low` from a single probe).
* **Shared Delegated Pointer Manager**: `subscribeGlobalPointer` and `registerPointerTarget` share **one** passive `pointermove` listener and **one** `rAF` flush, caching `DOMRect`s via `IntersectionObserver` and `ResizeObserver` and ignoring non-mouse pointers (`e.pointerType !== "mouse"`).
* **Shared Scroll Threshold Hook**: `useScrollThreshold(thresholdPx)` multiplexes scroll boolean checks (`CampusNavbar`, `LandingClientShell`, `CampusStickyCTA`) over **one** passive `scroll` listener + `rAF`.
* **Smooth Scrolling (`SmoothScroll.tsx`)**: Wraps the app in Lenis (`lerp: 0.1`, `duration: 1.1`) driven by Framer Motion's `frame.update` loop—active only when `ENABLE_SMOOTH_SCROLL` is `true`, `tier === "high"`, `!reduced`, and `!coarse`. Pauses when `document.visibilityState !== "visible"`.
* **Dev Perf Overlay (`PerfDebugOverlay.tsx`)**: Renders a corner FPS + quality tier badge only in development when `DEBUG_PERF === true` or `?quality=` is set (`null` in production).

### Motion Tokens (`src/lib/motion.ts`)

* `DEFAULT_EASE = [0.16, 1, 0.3, 1]`
* `SPRING_TACTILE` (`stiffness: 320, damping: 28, mass: 0.8`)
* `SPRING_SNAPPY` (`stiffness: 450, damping: 32, mass: 0.5`)
* `SPRING_BOUNCE` (`stiffness: 400, damping: 18, mass: 0.8`)
* `SPRING_GENTLE` (`stiffness: 180, damping: 24, mass: 1`)
* `REDUCED_TRANSITION`, `FADE_UP_VARIANTS`, `STAGGER_CONTAINER`, `STAGGER_ITEM`

### FX & Motion Primitives

* **`src/components/campus/fx/`**:
  * `CustomCursor.tsx`: Desktop `high`-tier mouse-only ink dot (zero lag) + trailing ring (`lerp ~0.2` on Framer Motion `frame.update`) + `DRAG` pill over `[data-draggable="true"]`. Dynamically toggles `html.has-custom-cursor` and restores native cursors over form controls (`input`, `textarea`, `select`, `option`, `contenteditable`) and right-edge scrollbars.
  * `MagneticButton.tsx`: Cursor-attracted CTA with pencil-scribble hover SVG (`high` tier fine-pointer only).
  * `SpotlightCard.tsx`: Radial gradient spotlight updating `--spotlight-x` / `--spotlight-y` on the overlay leaf node with zero parent re-renders.
  * `TiltCard.tsx`: 3D perspective tilt (`maxTilt = 6` default) with spring return.
  * `PaperCard.tsx`: Tactile sheet supporting `surface`, `elevated`, `perforated`, `pinned`, and `washi` variants plus organic micro-tilt.
  * `InkUnderline.tsx`: Hand-drawn SVG stroke underline (`pathLength` reveal) with static bar fallback.
  * `Stamp.tsx`: Rubber ink stamp (`VERIFIED`, `REJECTED`, etc.) with slam spring physics.
  * `ScrambleText.tsx`: 400ms single-pass glyph decode writing directly to `textContent` while keeping the final string in `aria-label` and `sr-only`.
  * `Odometer.tsx`: Tabular-numeral `rAF` counter writing directly to `textContent` while keeping the final number accessible in `sr-only`.
  * `usePointerVars.ts`: Updates `--pointer-x`, `--pointer-y`, `--pointer-rx`, `--pointer-ry`.
  * `useScrollVelocity.ts`: MotionValue-based scroll velocity tracker with zero React re-renders.
  * `useReducedMotionSafe.ts`: Combines `useMotionCapabilities()` with `shouldSimplifyMotion: reduced || coarse || tier === "low"`.
  * `useKonamiCode.ts`: Detects `↑ ↑ ↓ ↓ ← → ← → B A` outside text inputs.
* **`src/components/campus/motion/`**:
  * `ScrollProgressBar.tsx`: 2px top gradient progress bar (`useScroll` + `useSpring`, disabled on `low` or `reduced`).
  * `Reveal.tsx`, `RevealText.tsx`, `Stagger.tsx` (`StaggerItem`), `Counter.tsx` (`AnimatedCounter`), `useLoaderReady.ts`, `useReducedMotion.ts`.

---

## 6. 3D Robot Companion ("Sparky") Architecture

Implemented across `RobotCompanion.tsx`, `SparkyCanvas.tsx`, `SparkyFallback.tsx`, and `SparkyEmptyState.tsx`:

* **Strict Single WebGL Context**: `SparkyCanvas.tsx` tracks `activeWebGLOwners` so at most one Three.js `WebGLRenderer` runs at a time (`size="hero"` only, `antialias: false`, `ACESFilmicToneMapping`, `maxDpr` `1.5` on `high` / `1.0` on `medium`).
* **Automatic Vector Fallback (`SparkyFallback.tsx`)**: Used whenever `size === "docked"`, `tier === "low"`, `lowPower === true`, `reduced === true`, or WebGL initialization fails (triggering `markSparkyReady()` immediately).
* **Procedural Three.js Rig (`SparkyCanvas.tsx`)**:
  * Constructed entirely from parametric geometries (capsule torso, torus chest ring, spherical head, obsidian visor, blinking LED eye spheres, capsule ear pods, articulated arms, and radial soft shadow texture) using `MeshStandardMaterial`.
  * Dynamically switches eye/chest pigment colors and left-hand 3D props by active agent:
    * `event`: glowing emerald ticket (`BoxGeometry`)
    * `support`: amber handbook (`BoxGeometry`)
    * `placement`: indigo briefcase (`BoxGeometry`)
    * `health`: pulsing rotating rose heart (`OctahedronGeometry`)
  * Features sinusoidal hover bobbing, scroll-velocity pitch lean, cursor-tracking head/eyes via `subscribeGlobalPointer`, periodic blinking, initial wave gesture, and theme-reactive 3-point + rim lighting (`campusai-theme-change`).
  * Automatically pauses its `rAF` loop when scrolled out of viewport (`IntersectionObserver`) or when the tab is hidden (`visibilitychange`), and disposes all geometries, materials, textures, and the renderer on unmount.
* **Docked Mode & Konami Easter Egg (`RobotCompanion.tsx`)**:
  * Mounted in `LandingClientShell.tsx` once `useScrollThreshold(550)` is true.
  * Renders a floating `SparkyFallback` in the bottom-right corner with a speech bubble (`⌘K` hint, 4 agent quick-switch dots, and a celebratory 360° backflip message unlocked via `useKonamiCode`).

---

## 7. Routing, Layouts & Middleware Guard

### Route Protection Middleware (`src/middleware.ts`)

* Inspects the `token` cookie (`request.cookies.get('token')?.value`).
* **Protected Routes** (`/profile/:path*`, `/agents/:path*`, `/dashboard/:path*`): Redirects unauthenticated visitors to `/login?from=<pathname>`.
* **Auth Routes** (`/login`, `/signup`): Redirects already-authenticated visitors to `/dashboard`.
* Note: `/admin/dashboard` resides outside `(authenticated)` and `(public)` and is not included in `middleware.ts`'s `matcher`.

### Layout Hierarchy

```text
src/app/layout.tsx (RootLayout: Fonts, Zero-FOUC Theme Script, ThemeProvider, SmoothScroll, CustomCursor, Loader)
├── src/app/(public)/layout.tsx (ScrollProgressBar, CampusNavbar, <main>, CampusFooter)
│   ├── /                   -> Landing page
│   ├── /login              -> Student sign-in
│   └── /signup             -> 2-step student onboarding
├── src/app/(authenticated)/layout.tsx (Mobile sticky top bar, backdrop overlay, collapsible Sidebar, <main className="lg:pl-64">)
│   ├── /dashboard
│   ├── /profile
│   └── /agents/
│       ├── event (+ /chat, /check-in, /events, /my-events, /my-tickets, /recommendations, /tickets/[eventId])
│       ├── support
│       ├── placement
│       └── health
└── src/app/admin/dashboard/page.tsx (Standalone telemetry page)
```

---

## 8. Complete Page & Route Inventory

### Public Routes (`src/app/(public)/`)

1. **`/` (`src/app/(public)/page.tsx`)**
   * Mounts `LandingClientShell` (lazy-loaded `RobotCompanion` docked mode, `CampusStickyCTA`, `PerfDebugOverlay`, `CursorGlow`), above-the-fold `CampusHero` & `CampusLiveTicker`, followed by `next/dynamic` (`ssr: true`) below-the-fold sections:
     * **`CampusHero`**: Eyebrow pill, kinetic headline (*"Your campus life, entirely autonomous."*) with `InkUnderline`, `MagneticButton` CTAs (`/signup`, `#demo`), hero `RobotCompanion`, auto-cycling 4-agent Mission Feed card with zero-re-render `TypewriterReply` and pause/play toggle, plus velocity-reactive `ProofMarquee`.
     * **`CampusLiveTicker`**: Rotating 5-item activity feed from `PLACEHOLDER_CAMPUS_ACTIVITIES`.
     * **`CampusArcCarousel`**: Circular arc deck showcasing all 12 items from `CAROUSEL_CARDS` (windowed DOM, pointer drag with inertia coasting, horizontal trackpad swipe, keyboard `ArrowLeft`/`ArrowRight`/`Home`/`End`, WCAG 2.2.2 Pause/Play control, and horizontal scroll-snap fallback when `reduced` motion is active).
     * **`CampusAgentsGrid`**: Asymmetric Bento Grid (`7 + 5` and `6 + 6` columns) using `TiltCard` + `SpotlightCard`:
       * Event Agent: draggable & tappable/flippable QR ticket revealing SHA-256 hash.
       * Health Agent: animated 4-4-4 breathing orb with countdown.
       * Placement Agent: `94/100` `Odometer` ATS audit score + animated SVG progress ring.
       * Support Agent: highlighted Student Handbook §4.2.1 snippet with Caveat handwritten note.
     * **`CampusEventFeatures`**: Scroll-scrubbed (`min-h-[260vh]`, sticky `h-screen`) 4-stage pipeline on desktop fine-pointer devices (`01 Semantic Discovery` -> `02 Profile Matching` -> `03 Instant QR Pass` -> `04 Gate Scan & Verification` with scanning laser + `VERIFIED` `Stamp`); collapses to a natural stacked layout on mobile/coarse/low tiers.
     * **`CampusLiveTryIt`**: Inline command workbench with 4 preset query buttons, editable prompt input, and simulated agent synthesis panel.
     * **`CampusComparison`**: 5-row contrast scorecard table comparing Traditional Campus Friction vs. CampusAI Living Paper (with `sr-only` `Unsupported:` / `Supported:` prefixes).
     * **`CampusMetrics`**: 4 `Odometer` telemetry cards (`< 180ms`, `< 80ms`, `1,240+`, `4`) and oversized outlined `"AUTONOMY"` typographic poster.
     * **`CampusTestimonials`**: 4-card tactile corkboard (`PLACEHOLDER_TESTIMONIALS`, alternating washi-taped polaroids and pinned notes, draggable on desktop `high` tier).
     * **`CampusFAQ`**: 4-item accordion (`PLACEHOLDER_FAQS`) with animated height expansion and rotating `+` indicator.
     * **`CampusCTA`**: Primary `/signup` and `/login` CTAs, optional keyboard-operable tearable souvenir passport card (`✂ TEAR PERFORATION`), and organizer link to `/agents/event/check-in`.

2. **`/login` (`src/app/(public)/login/page.tsx`)**
   * Split-screen layout: desktop `LoginShowcase` (simulated real-time campus activity feed + agent status chips) alongside credential form (`email`, `password`). Submits via `login()` and navigates to `/dashboard`.

3. **`/signup` (`src/app/(public)/signup/page.tsx`)**
   * Split-screen layout: desktop `SignupShowcase` + 2-step onboarding card:
     * **Step 1**: Full Name, University Email, Password (min 8 characters), Confirm Password.
     * **Step 2**: 15 selectable interest chips (`ai-ml`, `web-dev`, `mobile`, `data-science`, `cybersecurity`, `cloud`, `robotics`, `blockchain`, `game-dev`, `design`, `competitive`, `research`, `entrepreneurship`, `finance`, `wellness`). Submits `{ email, password, name }` to `signup()` and redirects to `/dashboard`.

### Authenticated Core Routes (`src/app/(authenticated)/`)

4. **`/dashboard` (`src/app/(authenticated)/dashboard/page.tsx`)**
   * Loads `getUserProfile()`, `getRegisteredEvents()`, `getSavedEvents()`, and `getRecommendations()` in parallel (`Promise.allSettled`).
   * Renders briefing header with time-based greeting and Node ID, 4 telemetry cards (`Odometer` counters), `TiltCard` + `SpotlightCard` holographic foil (`conic-gradient`) primary ticket spotlight with QR modal (`campus-ai:ticket:${profile?.id || 0}:${event.id}`) or `SparkyEmptyState`, and 4 specialized agent launch tiles.

5. **`/profile` (`src/app/(authenticated)/profile/page.tsx`)**
   * Displays the Authenticated Student Node Profile card (corner `+` calibration marks, Node ID, department, academic year, verification status, `#interest` tags), Registered Passports grid, and Bookmarked Events grid using `EventCard` and `SparkyEmptyState`.

### Agent Mission Routes (`src/app/(authenticated)/agents/`)

6. **`/agents/event` (`src/app/(authenticated)/agents/event/page.tsx`)**
   * Mission Hub featuring 6 module cards routing to `events`, `chat`, `recommendations`, `my-events`, `my-tickets`, and `check-in`.

7. **`/agents/event/events` (`src/app/(authenticated)/agents/event/events/page.tsx`)**
   * Fetches `GET /events` (plus `getSavedEvents` & `getRegisteredEvents` when a `token` cookie is present). Provides real-time client-side search (`SearchBar`), animated category filter pills (`EventFilters`), and results grid (`EventResults`).

8. **`/agents/event/chat` (`src/app/(authenticated)/agents/event/chat/page.tsx`)**
   * Dual-pane RAG terminal: left sidebar lists saved `localStorage` sessions (`chatStorage.ts`) with turn counts, `New Paper Sheet` (`uuidv4`) creator, and session deletion; right panel mounts `ChatBox` (`POST /chat`).

9. **`/agents/event/recommendations` (`src/app/(authenticated)/agents/event/recommendations/page.tsx`)**
   * Fetches `getRecommendations()` (and registration/saved state if `token` cookie exists) and renders `RecommendationCard` tiles, loading skeletons, error state, or `SparkyEmptyState`.

10. **`/agents/event/my-events` (`src/app/(authenticated)/agents/event/my-events/page.tsx`)**
    * Tabbed view toggling between `Registered Passes` and `Saved Bookmarks`, combined with `SearchBar` filtering and `EventCard` grids.

11. **`/agents/event/my-tickets` (`src/app/(authenticated)/agents/event/my-tickets/page.tsx`)**
    * Overlapping Apple-Wallet-style vertical stack of `TicketCard` components. Tapping a card smoothly springs it forward (`SPRING_BOUNCE`) with an action link to `/agents/event/tickets/[eventId]`.

12. **`/agents/event/tickets/[eventId]` (`src/app/(authenticated)/agents/event/tickets/[eventId]/page.tsx`)**
    * Dynamic passport page matching `eventId` against `getRegisteredEvents()` and rendering the full `TicketCard` with `campus-ai:ticket:${user.id}:${event.id}` QR payload.

13. **`/agents/event/check-in` (`src/app/(authenticated)/agents/event/check-in/page.tsx`)**
    * Door verification interface using `QRScanner` (`html5-qrcode`). Validates `campus-ai:ticket:{userId}:{eventId}` payloads against `getRegisteredEvents()`, triggers `navigator.vibrate` haptics, renders `VERIFIED` / `REJECTED` `Stamp` overlays with a self-drawing checkmark SVG, and includes `[Simulate Valid]` / `[Simulate Invalid]` controls for testing without a camera.

14. **`/agents/support` (`src/app/(authenticated)/agents/support/page.tsx`)**
    * 4 academic helpdesk module cards (Faculty Office Hours, Exam & Project Timelines, Campus Building Locator, Administrative Handbook QA) linking into `/agents/event/chat`.

15. **`/agents/placement` (`src/app/(authenticated)/agents/placement/page.tsx`)**
    * 4 career prep module cards (ATS Resume Optimization, Technical Mock Interviewer, Campus Drive Radar, Aptitude Drill Engine) linking into `/agents/event/chat`.

16. **`/agents/health` (`src/app/(authenticated)/agents/health/page.tsx`)**
    * Client-side Web Audio API sine oscillator (`432 Hz`, `40 Hz`, `528 Hz`) routed through a `GainNode` and `AnalyserNode` (`fftSize = 256`) driving a live 400×70 `<canvas>` waveform visualizer.
    * Includes a 4-4-4 box breathing pacer cycling every 4 seconds (`Inhale` `#10B981`, `Hold` `#0EA5E9`, `Exhale` `#F43F5E`), a full-screen Immersive Breathing Mode (`Esc` to close), and the `1800-CAMPUS-CARE (24/7)` hotline panel.

### Admin Route (`src/app/admin/`)

17. **`/admin/dashboard` (`src/app/admin/dashboard/page.tsx`)**
    * Displays 4 `StatCard` telemetry tiles (Total Events, Registered Users, Total Registrations, Attendance Rate) and an Event Performance Stream table with fill-rate progress bars and an `Export Report` (`window.print()`) trigger. Backed by `getAdminStats()`.

---

## 9. Component Catalog

### Landing, Companion & Shell Modules (`src/components/campus/`)

| Component | Role |
|---|---|
| `CampusNavbar.tsx` | Fixed public header with brand mark, section links (`#features`, `#agents`, `#demo`), `⌘K` palette trigger (lazy-loads `CommandPalette`), `ThemeProvider` toggle, `/login` & `/signup` CTAs, and mobile dropdown |
| `CommandPalette.tsx` | `cmdk` dialog modal with focus restoration, `ESC` handling, agent/section/theme shortcuts, and `coffee` / `flip` / `hackathon` easter eggs |
| `LandingClientShell.tsx` | Client island conditionally mounting docked `RobotCompanion`, `CampusStickyCTA`, `CursorGlow`, and `PerfDebugOverlay` |
| `CampusHero.tsx` | Hero headline, `InkUnderline`, `RobotCompanion`, auto-cycling agent Mission Feed (`TypewriterReply`), `ProofMarquee` |
| `CampusLiveTicker.tsx` | Auto-rotating campus activity strip |
| `CampusArcCarousel.tsx` | 12-card fanned arc deck with continuous `frame.update` glide, drag inertia, wheel swipe, keyboard nav, and Pause/Play control |
| `CampusAgentsGrid.tsx` | 4-tile asymmetric Bento 2.0 showcase |
| `CampusEventFeatures.tsx` | Scroll-scrubbed 4-stage event & QR verification narrative |
| `CampusLiveTryIt.tsx` | Embedded sandbox query workbench |
| `CampusComparison.tsx` | 5-row Living Paper comparison scorecard |
| `CampusMetrics.tsx` | 4-card `Odometer` metrics strip + `"AUTONOMY"` poster display |
| `CampusTestimonials.tsx` | Draggable corkboard polaroids & sticky notes |
| `CampusFAQ.tsx` | Expandable FAQ accordion |
| `CampusCTA.tsx` | Closing conversion section with interactive tearable ticket perforation |
| `CampusFooter.tsx` | 3-column footer with theme switcher and WCAG AAA / zero-tracking badges |
| `CampusStickyCTA.tsx` | Floating bottom mini-CTA pill shown after scrolling past `650px` |
| `RobotCompanion.tsx` | Orchestrates hero WebGL `SparkyCanvas` vs. `SparkyFallback` and docked speech bubble |
| `SparkyCanvas.tsx` | Three.js procedural 3D Sparky implementation (single WebGL context) |
| `SparkyFallback.tsx` | Lightweight vector SVG Sparky for docked mode, reduced motion, low power, and `low` quality tier |
| `SparkyEmptyState.tsx` | Reusable Living Paper empty-state card with `SparkyFallback` and optional CTA |
| `AgentGlyphs.tsx` | `AgentGlyph` SVG icons and `campusAgentColors` metadata dictionary for `event`, `support`, `placement`, `health`, and `orchestrator` |
| `Loader.tsx` | Non-blocking 2px top progress bar setting `data-campus-loaded="true"` and firing `campus-loaded` |
| `PerfDebugOverlay.tsx` | Development-only FPS & active quality tier badge |
| `CursorGlow.tsx` | No-op component (`return null`) retained to avoid double-cursor lag and full-layer pointer repaints |
| `CampusInteractiveDemo.tsx` | Legacy dark-styled demo component (unmounted on `/`; superseded by `CampusLiveTryIt.tsx`) |

### Layout, Chat, Events, Admin & UI Primitives

* **Navigation (`src/components/layout/`)**:
  * `Sidebar.tsx`: Collapsible desktop rail (`256px` <-> `80px` spring animation) and mobile slide-out drawer with `layoutId="sidebarActivePill"` active indicator, 9 authenticated links, and `logout()` button.
  * `Navbar.tsx`: Legacy fallback navbar (not mounted by `(public)` or `(authenticated)` layouts).
* **Chat (`src/components/chat/`)**:
  * `ChatBox.tsx`: Multi-turn RAG chat container (`POST /chat`), localStorage sync (`chatStorage.ts`), standby/inking status pill, error banner.
  * `ChatHistory.tsx`: Scrollable turn log with 4 clickable empty-state query suggestions.
  * `InputArea.tsx`: Multi-line textarea (`Enter` to send, `Shift+Enter` for newline), character counter (`/1000`), and `Clear Draft`.
  * `MessageBubble.tsx`: Rotate-settling user/assistant bubbles with optional streaming caret.
  * `TypingIndicator.tsx`: Animated self-drawing ink wave & nib SVG indicator.
* **Events & Ticketing (`src/components/events/`)**:
  * `EventCard.tsx`: Event card with formatted date/time, spring-bounced bookmark toggle (`saveEvent`), RSVP modal trigger, and passport link.
  * `EventFilters.tsx`: Category filter pills with Framer Motion `layoutId="activeFilterPill"` indicator.
  * `EventResults.tsx`: Responsive 3-column grid with 6-card loading skeleton, error retry state, and empty radar state.
  * `SearchBar.tsx`: Search input with clear button and spinner.
  * `RegistrationModal.tsx`: Confirmation dialog invoking `registerForEvent` and linking to `/agents/event/tickets/[eventId]`.
  * `RecommendationCard.tsx`: Displays AI recommendation label, match confidence percentage, RSVP trigger, and bookmark heart toggle.
  * `TicketCard.tsx`: Boarding-pass card with washi tape, perforation cutouts, high-contrast `QRCodeSVG` (`level="H"`), and SHA-256 verification badge.
  * `QRScanner.tsx`: Wraps `Html5QrcodeScanner` (`html5-qrcode`) with styled viewfinder controls.
* **Admin & UI (`src/components/admin/`, `src/components/ui/`)**:
  * `StatCard.tsx`: Metric card with optional trend pill and description.
  * `Button.tsx`: Pill button (`primary`, `secondary`, `outline`, `ghost`; `sm`, `md`, `lg`; `isLoading`).
  * `Container.tsx`: Max-width layout wrapper (`default: 1270px`, `wide: 1800px`, `narrow: 960px`).
  * `Input.tsx`: Labeled text input with error and helper text slots.

---

## 10. API Client, Local Storage & Static Data Modules

### HTTP Client (`src/lib/api/client.ts`)

* Base URL: `process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || "http://localhost:8000"`.
* Axios instance (`timeout: 15000`, `Content-Type: application/json`) with a request interceptor that reads the `token` cookie from `document.cookie` and attaches `Authorization: Bearer <token>`.

### API Functions (`src/lib/api/`)

| Module | Function / Call | Endpoint & Behavior |
|---|---|---|
| `auth.ts` | `signup(userData)` | `POST /auth/signup` -> `UserOut` |
| `auth.ts` | `login(email, password)` | `POST /auth/login` (`FormData`, `application/x-www-form-urlencoded`) -> `Token`; sets `document.cookie` `token=...; path=/; SameSite=Lax` |
| `auth.ts` | `logout()` | Expires the `token` cookie client-side |
| `auth.ts` | `getUserProfile()` | `GET /profile` -> `UserProfile` |
| `events.ts` | `registerForEvent(registration)` | `POST /events/register` -> `EventRegistrationResponse` |
| `events.ts` | `saveEvent(saveReq)` | `POST /events/save` -> `EventSaveResponse` |
| `events.ts` | `getSavedEvents()` | `GET /events/saved` -> `Event[]` |
| `events.ts` | `getRegisteredEvents()` | `GET /events/registered` -> `Event[]` |
| `recommendations.ts` | `getRecommendations()` | `GET /recommendations` -> `Recommendation[]` |
| `admin.ts` | `getAdminStats()` | Fetches `GET /events` and augments with mocked totals (`totalUsers: 1250`, mocked registrations & `avgAttendance: 88`) |
| *Direct in pages/components* | `events/page.tsx`, `ChatBox.tsx` | `GET /events` (`Event[]`) and `POST /chat` (`ChatRequest` -> `ChatSuccessResponse \| string`) |

### Client Storage & Mock Data Modules

* **`src/lib/chatStorage.ts`**: Persists multi-session chat histories in `localStorage` under `campusai_chat_sessions` (map of `ChatSession`) and `campusai_session_ids` (ordered ID array), capped at `MAX_MESSAGES = 100` per session.
* **`src/lib/auth.ts`**: Exports `getCookie(name: string)`.
* **`src/lib/carouselCards.ts`**: Exports `CAROUSEL_CARDS` (12 cards across the 4 agents and 8 campus moments).
* **`src/lib/placeholderStats.ts`**: Exports typed demo data (`PLACEHOLDER_STATS`, `PLACEHOLDER_CAMPUS_ACTIVITIES`, `PLACEHOLDER_TESTIMONIALS`, `PLACEHOLDER_FAQS`).

---

## 11. TypeScript Data Schemas

Defined in `src/types/`:

```typescript
// src/types/event.ts
export interface Event {
  id: number;
  title: string;
  description: string;
  venue: string;
  category: string;
  datetime: string;
}

export interface EventRegistration {
  userId: number;
  eventId: number;
}

export interface EventRegistrationResponse {
  message: string;
  success: boolean;
  registration: EventRegistration;
}

export interface EventSave {
  userId: number;
  eventId: number;
}

export interface EventSaveResponse {
  message: string;
  success: boolean;
  saved: boolean;
  eventId: number;
}

// src/types/user.ts
export interface UserProfile {
  id: number;
  name: string;
  department: string;
  year: string;
  interests: string[];
}

export interface UserCreate {
  email: string;
  password: string;
  name?: string;
}

export interface UserOut {
  id: number;
  email: string;
  name?: string;
  created_at: string;
}

export interface Token {
  access_token: string;
  token_type: string;
}

// src/types/recommendation.ts
export type RecommendationReason =
  | "category-match"
  | "trending"
  | "personalized"
  | "new"
  | "nearby"
  | "popular";

export interface Recommendation {
  event: Event;
  reason: RecommendationReason;
  confidence?: number;
  score?: number;
}

// src/types/chat.ts
export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  role: ChatRole;
  content: string;
  timestamp?: number;
}

export interface ChatRequest {
  message: string;
  history?: ChatMessage[];
  session_id?: string;
}

export interface ChatSuccessResponse {
  reply?: string;
  response?: string;
  message?: string;
  content?: string;
  session_id?: string;
  [key: string]: unknown;
}
```

---

## 12. Developer Scripts & Setup

### Environment Variables

* `NEXT_PUBLIC_API_BASE_URL` (optional; defaults to `http://localhost:8000` in `src/lib/api/client.ts`).

### Commands (`package.json`)

```bash
# Install dependencies
npm install

# Run development server (Next.js App Router on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run ESLint with zero warnings allowed
npm run lint

# Run TypeScript typecheck
npx tsc --noEmit
```
