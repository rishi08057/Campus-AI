"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  animate,
  cancelFrame,
  frame,
  motion,
  useMotionValue,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "framer-motion";
import { CAROUSEL_CARDS, type CarouselCardItem } from "@/lib/carouselCards";
import { SPRING_SNAPPY, SPRING_TACTILE } from "@/lib/motion";
import { useMotionCapabilities } from "@/lib/perf";
import { AgentGlyph, campusAgentColors } from "./AgentGlyphs";

const TOTAL_CARDS = CAROUSEL_CARDS.length;

/** Continuous conveyor glide speed in cards per second (delta-time normalized). */
export const CAROUSEL_AUTO_SPEED_CARDS_PER_SEC = 0.35;

/** Delay in ms before resuming continuous glide after a click/arrow navigation. */
const CLICK_RESUME_DELAY_MS = 2000;

function modIndex(index: number): number {
  return ((index % TOTAL_CARDS) + TOTAL_CARDS) % TOTAL_CARDS;
}

type ViewportMode = "desktop" | "tablet" | "mobile";

const VIEWPORT_GEOMETRY: Record<
  ViewportMode,
  { halfVisible: number; radius: number; angleStepDeg: number; dragPxPerCard: number }
> = {
  desktop: { halfVisible: 2, radius: 1320, angleStepDeg: 10, dragPxPerCard: 230 },
  tablet: { halfVisible: 1, radius: 1120, angleStepDeg: 10, dragPxPerCard: 200 },
  mobile: { halfVisible: 1, radius: 920, angleStepDeg: 9.5, dragPxPerCard: 170 },
};

interface ArcCardSlideProps {
  virtualSlot: number;
  card: CarouselCardItem;
  position: MotionValue<number>;
  radius: number;
  angleStepDeg: number;
  halfVisible: number;
  isFocused: boolean;
  isLowTier: boolean;
  onSelectSlot: (slot: number) => void;
  wasDraggedRef: React.MutableRefObject<boolean>;
}

function ArcCardSlide({
  virtualSlot,
  card,
  position,
  radius,
  angleStepDeg,
  halfVisible,
  isFocused,
  isLowTier,
  onSelectSlot,
  wasDraggedRef,
}: ArcCardSlideProps) {
  const agentTheme = campusAgentColors[card.agent];
  const logicalIndex = modIndex(virtualSlot);

  const x = useTransform(position, (pos) => {
    const rad = ((virtualSlot - pos) * angleStepDeg * Math.PI) / 180;
    return Math.sin(rad) * radius;
  });

  const y = useTransform(position, (pos) => {
    const rad = ((virtualSlot - pos) * angleStepDeg * Math.PI) / 180;
    return (1 - Math.cos(rad)) * radius;
  });

  const rotate = useTransform(position, (pos) => (virtualSlot - pos) * angleStepDeg);

  const scale = useTransform(position, (pos) =>
    Math.max(0.74, 1 - Math.abs(virtualSlot - pos) * 0.08)
  );

  const opacity = useTransform(position, (pos) => {
    const absD = Math.abs(virtualSlot - pos);
    if (absD <= halfVisible) {
      return 1 - absD * 0.1;
    }
    const edgeBase = 1 - halfVisible * 0.1;
    return Math.max(0, edgeBase * (1 - (absD - halfVisible)));
  });

  const zIndex = useTransform(position, (pos) =>
    Math.max(1, Math.round(30 - Math.abs(virtualSlot - pos) * 8))
  );

  const dimOpacity = useTransform(position, (pos) =>
    Math.min(0.14, Math.abs(virtualSlot - pos) * 0.055)
  );

  const handleCardClick = (e: React.MouseEvent) => {
    if (wasDraggedRef.current) {
      e.preventDefault();
      return;
    }
    if (!isFocused) {
      e.preventDefault();
      onSelectSlot(virtualSlot);
    }
  };

  return (
    <motion.article
      role="group"
      aria-roledescription="slide"
      aria-label={`${logicalIndex + 1} of ${TOTAL_CARDS}: ${card.title}`}
      aria-hidden={!isFocused}
      onClick={handleCardClick}
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        zIndex,
      }}
      className={`absolute top-6 left-1/2 -ml-[128px] sm:-ml-[148px] w-[256px] sm:w-[296px] h-[328px] sm:h-[344px] rounded-2xl border select-none flex flex-col justify-between p-5 sm:p-6 ${
        isLowTier
          ? "surface border-[var(--border-default)] shadow-sm"
          : isFocused
          ? "surface border-[var(--border-active)] shadow-[var(--shadow-floating)] paper-crease"
          : "surface border-[var(--border-default)] shadow-[var(--shadow-ambient)] cursor-pointer"
      }`}
    >
      {/* Top Pigment Accent Strip */}
      <div
        className="absolute top-0 left-4 right-4 h-[3px] rounded-b-full"
        style={{ backgroundColor: agentTheme.hex }}
      />

      {/* Washi tape accent on focused card (skipped on low tier) */}
      {!isLowTier && isFocused && (
        <div className="washi-tape top-[-7px] left-1/2 -translate-x-1/2 w-20" />
      )}

      {/* Subtle Dimming Overlay for Off-Center Cards */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          opacity: dimOpacity,
          backgroundColor: "var(--bg-canvas)",
        }}
      />

      {/* Top Row: Kicker + Corner Glyph */}
      <div className="relative z-10 flex items-start justify-between gap-2 pt-1">
        <span
          className="text-mono text-[10px] font-bold leading-snug"
          style={{ color: agentTheme.hex }}
        >
          {card.kicker}
        </span>

        <div
          className="w-8 h-8 rounded-xl border flex items-center justify-center shrink-0"
          style={{
            backgroundColor: agentTheme.bgRgba,
            borderColor: agentTheme.borderRgba,
          }}
        >
          <AgentGlyph type={card.agent} size={16} color={agentTheme.hex} />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 my-auto py-3">
        <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)] tracking-[-0.025em] leading-tight">
          {card.title}
        </h3>
        <p className="mt-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-4">
          {card.description}
        </p>
      </div>

      {/* Bottom Row: Card Index + Nearest-Center Tabbable CTA */}
      <div className="relative z-10 pt-3 border-t border-[var(--border-default)] flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] text-[var(--text-muted)] tabular-nums">
          {String(logicalIndex + 1).padStart(2, "0")} / {TOTAL_CARDS}
        </span>

        <Link
          href={card.cta.href}
          tabIndex={isFocused ? 0 : -1}
          aria-hidden={!isFocused}
          onClick={(e) => {
            if (!isFocused || wasDraggedRef.current) {
              e.preventDefault();
            }
          }}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-transform duration-150 active:scale-[0.97] ${
            isFocused
              ? "text-white shadow-sm"
              : "text-[var(--text-muted)] bg-[var(--bg-elevated)] pointer-events-none"
          }`}
          style={isFocused ? { backgroundColor: agentTheme.hex } : undefined}
        >
          <span>{card.cta.label}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </motion.article>
  );
}

/**
 * Circular Arc Card Carousel for the Living Paper landing page.
 * Runs a continuous conveyor loop driven by Framer Motion's shared `frame` loop,
 * wraps seamlessly across all 12 cards, blends drag inertia smoothly back into auto-glide,
 * pauses on hover/focus/drag/offscreen/hidden/manual-pause, and degrades calmly under reduced motion.
 */
export function CampusArcCarousel() {
  const { tier, reduced } = useMotionCapabilities();
  const isLowTier = tier === "low";

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const reducedScrollRef = useRef<HTMLDivElement | null>(null);

  const position = useMotionValue(0);
  const [activeSlot, setActiveSlot] = useState(0);
  const activeSlotRef = useRef(0);

  // SSR-safe desktop default; updated inside useEffect to prevent hydration mismatches
  const [viewportMode, setViewportMode] = useState<ViewportMode>("desktop");

  // Loop pause controls: manual Pause button persists until Play; hover/focus/drag/offscreen pause temporarily
  const [isPausedByControl, setIsPausedByControl] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [isDraggingUI, setIsDraggingUI] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const animControlsRef = useRef<AnimationPlaybackControls | null>(null);
  const isSettlingClickRef = useRef(false);
  const velocityRef = useRef<number>(CAROUSEL_AUTO_SPEED_CARDS_PER_SEC);
  const resumeAtMsRef = useRef<number>(0);

  const wasDraggedRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const wheelTimerRef = useRef<number | null>(null);

  const dragStateRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    startPos: number;
    lastX: number;
    lastTime: number;
    prevX: number;
    prevTime: number;
    lockedHorizontal: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    startPos: 0,
    lastX: 0,
    lastTime: 0,
    prevX: 0,
    prevTime: 0,
    lockedHorizontal: false,
  });

  // Sync viewport geometry post-mount
  useEffect(() => {
    const updateViewport = () => {
      const w = window.innerWidth;
      if (w >= 1024) setViewportMode("desktop");
      else if (w >= 640) setViewportMode("tablet");
      else setViewportMode("mobile");
    };
    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  // Track viewport visibility so offscreen carousel stops ticking
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: "80px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sync nearest integer slot ONLY when Math.round(position) changes (zero per-frame re-renders)
  useEffect(() => {
    const unsubscribe = position.on("change", (latest) => {
      const rounded = Math.round(latest);
      if (rounded !== activeSlotRef.current) {
        activeSlotRef.current = rounded;
        setActiveSlot(rounded);
      }
    });
    return () => unsubscribe();
  }, [position]);

  const snapToSlot = useCallback(
    (targetSlot: number, snappy = true) => {
      animControlsRef.current?.stop();

      if (reduced) {
        activeSlotRef.current = targetSlot;
        setActiveSlot(targetSlot);
        position.set(targetSlot);
        const container = reducedScrollRef.current;
        if (container) {
          const idx = modIndex(targetSlot);
          const child = container.children[idx] as HTMLElement | undefined;
          child?.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
        }
        return;
      }

      isSettlingClickRef.current = true;
      velocityRef.current = 0;
      resumeAtMsRef.current = performance.now() + CLICK_RESUME_DELAY_MS;

      animControlsRef.current = animate(position, targetSlot, {
        ...(snappy ? SPRING_SNAPPY : SPRING_TACTILE),
        onComplete: () => {
          isSettlingClickRef.current = false;
          resumeAtMsRef.current = performance.now() + CLICK_RESUME_DELAY_MS;
        },
        onStop: () => {
          isSettlingClickRef.current = false;
        },
      });
    },
    [position, reduced]
  );

  const goToLogicalIndex = useCallback(
    (targetIdx: number) => {
      const currentSlot = Math.round(position.get());
      const currentLogical = modIndex(currentSlot);
      let delta = targetIdx - currentLogical;
      if (delta > TOTAL_CARDS / 2) delta -= TOTAL_CARDS;
      if (delta < -TOTAL_CARDS / 2) delta += TOTAL_CARDS;
      snapToSlot(currentSlot + delta, true);
    },
    [position, snapToSlot]
  );

  const stepBy = useCallback(
    (delta: number) => {
      const currentSlot = Math.round(position.get());
      snapToSlot(currentSlot + delta, true);
    },
    [position, snapToSlot]
  );

  // Continuous delta-time conveyor + smooth drag-inertia easing on Framer Motion's shared frame loop
  const shouldConveyorRun =
    !reduced &&
    !isPausedByControl &&
    !isHovered &&
    !isFocusedWithin &&
    !isDraggingUI &&
    isInView;

  useEffect(() => {
    if (reduced || !isInView) return;

    const onFrame = (data: { delta: number }) => {
      if (document.visibilityState !== "visible") return;
      if (isDraggingUI || isSettlingClickRef.current) return;

      const dtSec = Math.min(data.delta, 64) / 1000;
      const pastClickCooldown = performance.now() >= resumeAtMsRef.current;
      const targetSpeed =
        shouldConveyorRun && pastClickCooldown ? CAROUSEL_AUTO_SPEED_CARDS_PER_SEC : 0;

      // Smoothly ease current velocity (e.g., drag coasting or resume from 0) toward targetSpeed
      const damping = Math.abs(velocityRef.current - targetSpeed) > 0.4 ? 3.2 : 4.5;
      velocityRef.current +=
        (targetSpeed - velocityRef.current) * (1 - Math.exp(-damping * dtSec));

      if (Math.abs(velocityRef.current) < 0.0005 && targetSpeed === 0) {
        velocityRef.current = 0;
        return;
      }

      let nextPos = position.get() + velocityRef.current * dtSec;
      // Keep virtual coordinates bounded cleanly by multiples of TOTAL_CARDS
      if (Math.abs(nextPos) > TOTAL_CARDS * 100) {
        const shift = Math.trunc(nextPos / TOTAL_CARDS) * TOTAL_CARDS;
        nextPos -= shift;
        activeSlotRef.current -= shift;
        setActiveSlot(activeSlotRef.current);
      }
      position.set(nextPos);
    };

    frame.update(onFrame, true);
    return () => cancelFrame(onFrame);
  }, [reduced, isInView, isDraggingUI, shouldConveyorRun, position]);

  useEffect(() => {
    return () => {
      animControlsRef.current?.stop();
      if (wheelTimerRef.current !== null) window.clearTimeout(wheelTimerRef.current);
    };
  }, []);

  const geometry = VIEWPORT_GEOMETRY[viewportMode];
  const activeLogicalIndex = modIndex(activeSlot);
  const activeCard = CAROUSEL_CARDS[activeLogicalIndex];
  const activeColor = campusAgentColors[activeCard.agent].hex;

  // ── Pointer Drag Handlers (pointer capture + multi-touch guard + velocity coast) ──
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || !e.isPrimary) return;
    if (dragStateRef.current.pointerId !== null) return;

    const now = performance.now();
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startPos: position.get(),
      lastX: e.clientX,
      lastTime: now,
      prevX: e.clientX,
      prevTime: now,
      lockedHorizontal: false,
    };
    wasDraggedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.lockedHorizontal) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        drag.pointerId = null;
        return;
      }
      if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
        drag.lockedHorizontal = true;
        wasDraggedRef.current = true;
        isSettlingClickRef.current = false;
        animControlsRef.current?.stop();
        velocityRef.current = 0;
        setIsDraggingUI(true);
        try {
          stageRef.current?.setPointerCapture(e.pointerId);
        } catch {
          // ignore if capture unavailable
        }
      } else {
        return;
      }
    }

    const now = performance.now();
    drag.prevX = drag.lastX;
    drag.prevTime = drag.lastTime;
    drag.lastX = e.clientX;
    drag.lastTime = now;

    position.set(drag.startPos - dx / geometry.dragPxPerCard);
  };

  const finishPointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (drag.pointerId !== e.pointerId) return;

    const wasLocked = drag.lockedHorizontal;
    drag.pointerId = null;
    drag.lockedHorizontal = false;
    setIsDraggingUI(false);

    if (wasLocked) {
      try {
        if (stageRef.current?.hasPointerCapture(e.pointerId)) {
          stageRef.current.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }

      // Apply release velocity as inertia; frame loop smoothly blends it back into auto-loop speed (no snap)
      const dt = Math.max(16, drag.lastTime - drag.prevTime);
      const vxPxPerSec = ((drag.lastX - drag.prevX) / dt) * 1000;
      const dragVelCardsPerSec = -vxPxPerSec / geometry.dragPxPerCard;
      velocityRef.current = Math.max(-5.5, Math.min(5.5, dragVelCardsPerSec));
      resumeAtMsRef.current = 0;

      window.setTimeout(() => {
        wasDraggedRef.current = false;
      }, 60);
    }
  };

  // ── Horizontal Trackpad / Wheel Swipe (Never hijacks vertical scroll) ──
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || reduced) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 4) {
        return;
      }
      e.preventDefault();
      wheelAccumRef.current += e.deltaX;

      if (Math.abs(wheelAccumRef.current) >= 85) {
        const dir = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        stepBy(dir);
      }

      if (wheelTimerRef.current !== null) window.clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 180);
    };

    stageEl.addEventListener("wheel", onWheel, { passive: false });
    return () => stageEl.removeEventListener("wheel", onWheel);
  }, [reduced, stepBy]);

  // ── Keyboard Navigation ──
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goToLogicalIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToLogicalIndex(TOTAL_CARDS - 1);
    }
  };

  const handleTogglePause = () => {
    if (reduced) return;
    setIsPausedByControl((prev) => {
      const next = !prev;
      if (!next) {
        resumeAtMsRef.current = 0;
      }
      return next;
    });
  };

  const isPlaying = !reduced && !isPausedByControl;

  // Build windowed slots around activeSlot (at most visible + 2 nodes)
  const windowSlots: number[] = [];
  for (let offset = -(geometry.halfVisible + 1); offset <= geometry.halfVisible + 1; offset++) {
    windowSlots.push(activeSlot + offset);
  }

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="CampusAI Specialists and Campus Moments"
      onKeyDown={handleKeyDown}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setIsHovered(false);
      }}
      onFocusCapture={() => setIsFocusedWithin(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusedWithin(false);
        }
      }}
      className="relative py-20 sm:py-24 border-t border-[var(--border-default)] overflow-x-clip min-h-[580px] sm:min-h-[620px]"
      style={{ backgroundColor: "var(--bg-canvas)" }}
    >
      {/* Subtle Active Agent Pigment Backdrop Wash (Contained) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(760px,100%)] h-[440px] rounded-full opacity-14 dark:opacity-20 mix-blend-multiply dark:mix-blend-screen transition-colors duration-300"
          style={{
            background: `radial-gradient(closest-side, ${activeColor} 0%, transparent 100%)`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-default)] surface-glass text-mono text-[11px] mb-4 shadow-sm select-none">
            <span
              className="w-1.5 h-1.5 rounded-full transition-colors duration-200"
              style={{ backgroundColor: activeColor }}
            />
            <span>INDEX CARD DECK</span>
            <span className="text-[var(--text-faint)]">•</span>
            <span>12 CAMPUS MOMENTS &amp; AGENTS</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            Every campus moment, on tactile paper.
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
            Drag the fanned deck, click any edge card, or use arrow keys to inspect all four agents and eight live student workflows.
          </p>
        </div>

        {/* ── Reduced-Motion Fallback: Calm Horizontal Scroll-Snap Strip ── */}
        {reduced ? (
          <div
            ref={reducedScrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 px-2"
            tabIndex={0}
            aria-label="Campus moments scroll list"
          >
            {CAROUSEL_CARDS.map((card, idx) => {
              const theme = campusAgentColors[card.agent];
              const isFocused = idx === activeLogicalIndex;
              return (
                <article
                  key={card.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${TOTAL_CARDS}: ${card.title}`}
                  className={`snap-center shrink-0 w-[270px] sm:w-[300px] min-h-[300px] rounded-2xl border p-5 flex flex-col justify-between surface ${
                    isFocused ? "border-[var(--border-active)] shadow-md" : "border-[var(--border-default)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-mono text-[10px] font-bold" style={{ color: theme.hex }}>
                      {card.kicker}
                    </span>
                    <AgentGlyph type={card.agent} size={16} color={theme.hex} />
                  </div>
                  <div className="my-4">
                    <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[var(--border-default)] flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      {String(idx + 1).padStart(2, "0")} / {TOTAL_CARDS}
                    </span>
                    <Link
                      href={card.cta.href}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: theme.hex }}
                    >
                      {card.cta.label} →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* ── Circular Arc Stage (Windowed DOM: at most visible + 2 nodes) ── */
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={finishPointerDrag}
            data-draggable="true"
            tabIndex={0}
            aria-label="Fanned card deck. Use left and right arrow keys to navigate."
            className={`relative mx-auto w-full h-[420px] sm:h-[445px] touch-pan-y overflow-x-clip outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-3xl ${
              isDraggingUI ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {windowSlots.map((slot) => {
              const card = CAROUSEL_CARDS[modIndex(slot)];
              return (
                <ArcCardSlide
                  key={slot}
                  virtualSlot={slot}
                  card={card}
                  position={position}
                  radius={geometry.radius}
                  angleStepDeg={geometry.angleStepDeg}
                  halfVisible={geometry.halfVisible}
                  isFocused={slot === activeSlot}
                  isLowTier={isLowTier}
                  onSelectSlot={(targetSlot) => snapToSlot(targetSlot, true)}
                  wasDraggedRef={wasDraggedRef}
                />
              );
            })}
          </div>
        )}

        {/* ── Accessible Controls, Ink-Line Indicator & Ticks ── */}
        <div className="mt-4 max-w-2xl mx-auto flex flex-col items-center gap-4">
          <div className="w-full max-w-md h-[2px] rounded-full bg-[var(--border-default)] overflow-hidden">
            <div
              className="h-full origin-left transition-transform duration-200 ease-out"
              style={{
                backgroundColor: activeColor,
                transform: `scaleX(${(activeLogicalIndex + 1) / TOTAL_CARDS})`,
              }}
            />
          </div>

          <div className="w-full flex flex-wrap items-center justify-between gap-3">
            {/* Prev / Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                aria-label="Previous card"
                className="w-11 h-11 rounded-full surface border border-[var(--border-default)] hover:border-[var(--border-hover)] flex items-center justify-center text-sm text-[var(--text-primary)] transition-transform duration-150 active:scale-[0.97] cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => stepBy(1)}
                aria-label="Next card"
                className="w-11 h-11 rounded-full surface border border-[var(--border-default)] hover:border-[var(--border-hover)] flex items-center justify-center text-sm text-[var(--text-primary)] transition-transform duration-150 active:scale-[0.97] cursor-pointer"
              >
                →
              </button>
            </div>

            {/* Clickable Ink Ticks */}
            <div className="flex items-center gap-1.5 flex-wrap justify-center" role="group" aria-label="Choose a card">
              {CAROUSEL_CARDS.map((card, idx) => {
                const isActive = idx === activeLogicalIndex;
                const tickColor = campusAgentColors[card.agent].hex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => goToLogicalIndex(idx)}
                    aria-label={`Show card ${idx + 1}: ${card.title}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`min-h-[36px] min-w-[28px] px-2 rounded-md font-mono text-[10px] transition-[border-color,color,transform] duration-150 active:scale-[0.97] cursor-pointer flex items-center justify-center ${
                      isActive
                        ? "surface border border-[var(--border-active)] font-bold text-[var(--text-primary)] shadow-xs"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full sm:mr-1"
                      style={{
                        backgroundColor: isActive ? tickColor : "var(--border-active)",
                      }}
                    />
                    <span className="hidden sm:inline">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* WCAG 2.2.2 Pause / Play Button (Persists manual pause until Play) */}
            <button
              type="button"
              onClick={handleTogglePause}
              disabled={reduced}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? "Pause carousel autoplay" : "Play carousel autoplay"}
              className="min-h-[44px] px-4 py-2 rounded-full surface border border-[var(--border-default)] hover:border-[var(--border-hover)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-transform duration-150 active:scale-[0.97] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
            >
              <span aria-hidden="true">{isPlaying ? "❚❚" : "▶"}</span>
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
