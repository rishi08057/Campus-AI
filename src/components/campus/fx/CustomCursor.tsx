"use client";

import React, { useEffect, useRef } from "react";
import { frame, cancelFrame } from "framer-motion";
import { subscribeGlobalPointer, useMotionCapabilities } from "@/lib/perf";

type CursorMode = "default" | "link" | "drag" | "native";

/**
 * Tactile Ink-Dot Custom Cursor (desktop "high" quality tier, mouse pointerType only).
 *
 * Design: dot = instant, ring = trailing.
 * - The ink dot is anchored to a 0x0 layer positioned directly from the real pointer
 *   coordinates in the same frame (zero spring, zero smoothing, exact center hotspot).
 * - The subtle outer ring trails behind with frame-rate-independent exponential smoothing
 *   (lerp ~0.2 at 60Hz) driven by Framer Motion's shared `frame` loop, pausing once converged.
 * - Over text inputs, textareas, selects, and contenteditable regions, the custom cursor hides
 *   and restores the native cursor (`I-beam` / select pointer) for accessibility and precision.
 */
export function CustomCursor() {
  const { tier, reduced, coarse } = useMotionCapabilities();
  const isEnabled = tier === "high" && !reduced && !coarse;

  const dotLayerRef = useRef<HTMLDivElement | null>(null);
  const dotVisualRef = useRef<HTMLDivElement | null>(null);
  const ringLayerRef = useRef<HTMLDivElement | null>(null);
  const ringVisualRef = useRef<HTMLDivElement | null>(null);
  const dragBadgeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    const dotLayer = dotLayerRef.current;
    const dotVisual = dotVisualRef.current;
    const ringLayer = ringLayerRef.current;
    const ringVisual = ringVisualRef.current;
    const dragBadge = dragBadgeRef.current;

    if (!isEnabled || !dotLayer || !dotVisual || !ringLayer || !ringVisual || !dragBadge) {
      html.classList.remove("has-custom-cursor");
      return;
    }

    let visible = false;
    let pressed = false;
    let mode: CursorMode = "default";
    let nativeClassActive = false;

    let targetX = -999;
    let targetY = -999;
    let ringX = -999;
    let ringY = -999;
    let ringLoopActive = false;

    const setNativeCursorHidden = (hide: boolean) => {
      if (nativeClassActive === hide) return;
      nativeClassActive = hide;
      html.classList.toggle("has-custom-cursor", hide);
    };

    const syncVisualStates = () => {
      const showCursor = visible && mode !== "native";
      const opacityStr = showCursor ? "1" : "0";
      dotLayer.style.opacity = opacityStr;
      ringLayer.style.opacity = opacityStr;

      const dotPressScale = pressed ? 0.8 : 1;
      const dotModeScale = mode === "link" ? 0.72 : 1;
      dotVisual.style.transform = `translate3d(-50%, -50%, 0) scale(${(dotPressScale * dotModeScale).toFixed(3)})`;

      const ringPressScale = pressed ? 0.88 : 1;
      const ringModeScale = mode === "link" ? 1.45 : mode === "drag" ? 1.15 : 1;
      ringVisual.style.transform = `translate3d(-50%, -50%, 0) scale(${(ringPressScale * ringModeScale).toFixed(3)})`;
      ringVisual.style.opacity = mode === "link" ? "0.95" : mode === "drag" ? "0.7" : "0.42";
      ringVisual.style.borderColor = mode === "link" ? "var(--accent)" : "var(--text-primary)";
      ringVisual.style.backgroundColor = mode === "link" ? "var(--accent-soft)" : "transparent";

      const showDragBadge = showCursor && mode === "drag";
      dragBadge.style.opacity = showDragBadge ? "1" : "0";
      dragBadge.style.transform = showDragBadge
        ? "translate3d(14px, 14px, 0) scale(1)"
        : "translate3d(14px, 14px, 0) scale(0.9)";

      setNativeCursorHidden(showCursor);
    };

    const stopRingLoop = () => {
      if (!ringLoopActive) return;
      ringLoopActive = false;
      cancelFrame(onRingFrame);
    };

    const onRingFrame = (data: { delta: number }) => {
      if (!visible || mode === "native" || document.visibilityState !== "visible") {
        stopRingLoop();
        return;
      }

      // Frame-rate-independent ~0.2 lerp at 60fps (1 - (1 - 0.2)^(dt / 16.6667))
      const alpha = 1 - Math.pow(0.8, Math.min(data.delta, 64) / 16.6667);
      ringX += (targetX - ringX) * alpha;
      ringY += (targetY - ringY) * alpha;

      ringLayer.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;

      if (Math.abs(targetX - ringX) < 0.2 && Math.abs(targetY - ringY) < 0.2) {
        ringX = targetX;
        ringY = targetY;
        ringLayer.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        stopRingLoop();
      }
    };

    const startRingLoop = () => {
      if (ringLoopActive) return;
      ringLoopActive = true;
      frame.update(onRingFrame, true);
    };

    const hideCursor = () => {
      if (!visible && !nativeClassActive) return;
      visible = false;
      pressed = false;
      stopRingLoop();
      syncVisualStates();
    };

    const detectMode = (target: EventTarget | null): CursorMode => {
      const el = target instanceof Element ? target : null;
      if (!el) return "default";
      // Native form controls first: keep native I-beam / select pointer intact
      if (el.closest("input, textarea, select, option, [contenteditable='true']")) {
        return "native";
      }
      // Clickable links/buttons take precedence even inside draggable decks
      if (el.closest("a, button, [role='button'], summary, label[for]")) {
        return "link";
      }
      if (el.closest("[data-draggable='true']")) {
        return "drag";
      }
      return "default";
    };

    const unsubscribe = subscribeGlobalPointer(
      ({ clientX, clientY, target, pointerType }) => {
        if (pointerType !== "mouse") return;

        // Ignore far-edge scrollbar strips where native scrollbar hover should win
        const nearRightEdge = clientX >= document.documentElement.clientWidth;
        if (nearRightEdge) {
          hideCursor();
          return;
        }

        const nextMode = detectMode(target);
        const wasHidden = !visible || mode === "native";

        targetX = clientX;
        targetY = clientY;

        // Instant dot update (zero spring, zero smoothing)
        dotLayer.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;

        if (wasHidden || nextMode === "native") {
          ringX = clientX;
          ringY = clientY;
          ringLayer.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        }

        visible = true;
        if (mode !== nextMode) {
          mode = nextMode;
        }
        syncVisualStates();

        if (nextMode !== "native" && !wasHidden) {
          startRingLoop();
        } else if (nextMode === "native") {
          stopRingLoop();
        }
      },
      hideCursor
    );

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      if (!visible || mode === "native") return;
      pressed = true;
      syncVisualStates();
    };

    const handlePointerUp = () => {
      if (!pressed) return;
      pressed = false;
      syncVisualStates();
    };

    const handleVisibility = () => {
      if (document.visibilityState !== "visible") {
        hideCursor();
      }
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerUp, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      unsubscribe();
      stopRingLoop();
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      document.removeEventListener("visibilitychange", handleVisibility);
      setNativeCursorHidden(false);
    };
  }, [isEnabled]);

  if (!isEnabled) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Trailing Ring Layer (0x0 anchor; frame-rate-independent ~0.2 lerp) */}
      <div
        ref={ringLayerRef}
        className="fixed top-0 left-0 w-0 h-0 transition-opacity duration-150 ease-out"
        style={{ opacity: 0, transform: "translate3d(-999px, -999px, 0)" }}
      >
        <div
          ref={ringVisualRef}
          className="w-6 h-6 rounded-full border transition-[transform,opacity,border-color,background-color] duration-150 ease-out"
          style={{
            transform: "translate3d(-50%, -50%, 0) scale(1)",
            opacity: 0.42,
            borderColor: "var(--text-primary)",
          }}
        />
      </div>

      {/* Instant Dot + Offset Drag Badge Layer (0x0 anchor; zero smoothing) */}
      <div
        ref={dotLayerRef}
        className="fixed top-0 left-0 w-0 h-0 transition-opacity duration-100 ease-out"
        style={{ opacity: 0, transform: "translate3d(-999px, -999px, 0)" }}
      >
        <div
          ref={dotVisualRef}
          className="w-2.5 h-2.5 rounded-full bg-[var(--text-primary)] ring-1 ring-[var(--bg-surface)]/85 shadow-xs transition-transform duration-100 ease-out"
          style={{ transform: "translate3d(-50%, -50%, 0) scale(1)" }}
        />

        <div
          ref={dragBadgeRef}
          className="absolute top-0 left-0 px-2 py-0.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-surface)] text-[9px] font-mono tracking-wider font-semibold shadow-sm whitespace-nowrap transition-[transform,opacity] duration-150 ease-out"
          style={{
            opacity: 0,
            transform: "translate3d(14px, 14px, 0) scale(0.9)",
          }}
        >
          DRAG
        </div>
      </div>
    </div>
  );
}
