/**
 * CampusAI Performance Budget, Quality Tier Engine & Shared Pointer/Scroll Schedulers
 *
 * PERFORMANCE BUDGET:
 * - Target frame rate: 60 fps sustained on mid-range laptops ("high" / "medium" tiers),
 *   30+ fps on budget phones ("low" tier) with zero >50ms input-blocking tasks during scroll.
 * - Initial landing JS budget: < ~250 KB gzipped excluding lazy-loaded Three.js & cmdk chunks.
 * - Runtime schedulers:
 *   * 1 shared passive pointermove listener + 1 rAF flush for cursor, glow, spotlight, tilt & magnetics.
 *   * 1 shared passive scroll listener + rAF check for sticky/docked/navbar threshold booleans.
 *   * 1 one-time 30-frame frame-time probe per session (never remounts children on downgrade).
 */

import { useCallback, useSyncExternalStore } from "react";

export type QualityTier = "high" | "medium" | "low";

/** Toggle to `true` in development to show a lightweight FPS/tier pill in the corner. */
export const DEBUG_PERF = false;

/** Single opt-out switch for Lenis smooth scroll on desktop high-tier devices. */
export const ENABLE_SMOOTH_SCROLL = true;

const TIER_STORAGE_KEY = "campusai_perf_tier";
const PROBE_DONE_KEY = "campusai_perf_probed";

export interface CapabilitiesSnapshot {
  tier: QualityTier;
  reduced: boolean;
  coarse: boolean;
  lowPower: boolean;
}

const SERVER_SNAPSHOT: CapabilitiesSnapshot = {
  tier: "high",
  reduced: false,
  coarse: false,
  lowPower: false,
};

let cachedCapabilities: CapabilitiesSnapshot = SERVER_SNAPSHOT;
const tierSubscribers = new Set<() => void>();
let listenersAttached = false;
let probeScheduled = false;
let probedTierOverride: QualityTier | null = null;
let sparkyReady = false;
const sparkyReadyCallbacks = new Set<() => void>();

/**
 * Called by SparkyCanvas after its first render (or RobotCompanion when SVG fallback is used)
 * so the quality probe never runs before Three.js initialization completes.
 */
export function markSparkyReady() {
  if (sparkyReady) return;
  sparkyReady = true;
  sparkyReadyCallbacks.forEach((cb) => cb());
  sparkyReadyCallbacks.clear();
}

function waitForSparkyReady(timeoutMs = 2500): Promise<void> {
  if (sparkyReady) return Promise.resolve();
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      sparkyReadyCallbacks.delete(done);
      resolve();
    };
    sparkyReadyCallbacks.add(done);
    window.setTimeout(done, timeoutMs);
  });
}

export function getForcedQualityParam(): QualityTier | null {
  if (process.env.NODE_ENV !== "development" || typeof window === "undefined") {
    return null;
  }
  try {
    const param = new URLSearchParams(window.location.search).get("quality");
    if (param === "high" || param === "medium" || param === "low") {
      return param;
    }
  } catch {
    // ignore URL parse issues
  }
  return null;
}

function readSessionTier(): QualityTier | null {
  if (typeof window === "undefined") return null;
  try {
    const val = sessionStorage.getItem(TIER_STORAGE_KEY);
    if (val === "high" || val === "medium" || val === "low") return val;
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeSessionTier(tier: QualityTier) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(TIER_STORAGE_KEY, tier);
    sessionStorage.setItem(PROBE_DONE_KEY, "1");
  } catch {
    // ignore storage errors
  }
}

function markProbeDone() {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(PROBE_DONE_KEY, "1");
  } catch {
    // ignore
  }
}

function wasProbedThisSession(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return sessionStorage.getItem(PROBE_DONE_KEY) === "1";
  } catch {
    return false;
  }
}

function computeClientCapabilities(): CapabilitiesSnapshot {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;

  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const coarse = window.matchMedia?.("(pointer: coarse)").matches ?? false;

  const nav = typeof navigator !== "undefined" ? navigator : undefined;
  const cores = typeof nav?.hardwareConcurrency === "number" ? nav.hardwareConcurrency : 8;
  const mem =
    nav && "deviceMemory" in nav && typeof (nav as Navigator & { deviceMemory?: number }).deviceMemory === "number"
      ? (nav as Navigator & { deviceMemory?: number }).deviceMemory!
      : 8;
  const saveData = Boolean(
    nav &&
      "connection" in nav &&
      (nav as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  );

  const lowPower = Boolean(cores <= 4 || mem <= 4 || saveData);

  let tier: QualityTier = "high";
  const forcedDevTier = getForcedQualityParam();

  if (forcedDevTier) {
    tier = forcedDevTier;
  } else {
    if (reduced || saveData || cores <= 2 || mem <= 2) {
      tier = "low";
    } else if (coarse || cores <= 4 || mem <= 4) {
      tier = "medium";
    }

    const sessionOverride = probedTierOverride ?? readSessionTier();
    if (sessionOverride) {
      const rank: Record<QualityTier, number> = { low: 0, medium: 1, high: 2 };
      const clampedOverride: QualityTier =
        !coarse && sessionOverride === "low" ? "medium" : sessionOverride;
      if (rank[clampedOverride] < rank[tier]) {
        tier = clampedOverride;
      }
    }
  }

  if (
    cachedCapabilities.tier === tier &&
    cachedCapabilities.reduced === reduced &&
    cachedCapabilities.coarse === coarse &&
    cachedCapabilities.lowPower === lowPower
  ) {
    return cachedCapabilities;
  }

  cachedCapabilities = { tier, reduced, coarse, lowPower };
  return cachedCapabilities;
}

function syncDocumentQualityAttr(tier: QualityTier) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-quality", tier);
  }
}

function notifyTierSubscribers() {
  const next = computeClientCapabilities();
  syncDocumentQualityAttr(next.tier);
  tierSubscribers.forEach((cb) => cb());
}

function scheduleEarlyFrameProbe() {
  if (probeScheduled || typeof window === "undefined") return;
  probeScheduled = true;

  if (getForcedQualityParam() || wasProbedThisSession()) return;
  const initial = computeClientCapabilities();
  if (initial.tier === "low") {
    markProbeDone();
    return;
  }

  const runAfterLoadAndIdle = () => {
    window.setTimeout(() => {
      const runIdle = () => {
        void waitForSparkyReady(2500).then(() => {
          if (document.visibilityState !== "visible") {
            markProbeDone();
            return;
          }

          const WARMUP_FRAMES = 10;
          const MEASURE_FRAMES = 45;
          let frameIndex = 0;
          const deltas: number[] = [];
          let lastTs = performance.now();

          const step = (now: number) => {
            if (document.visibilityState !== "visible") {
              markProbeDone();
              return;
            }

            const delta = now - lastTs;
            lastTs = now;
            frameIndex += 1;

            if (frameIndex > WARMUP_FRAMES && delta > 0 && delta < 150) {
              deltas.push(delta);
            }

            if (deltas.length < MEASURE_FRAMES && frameIndex < WARMUP_FRAMES + MEASURE_FRAMES + 10) {
              requestAnimationFrame(step);
              return;
            }

            if (deltas.length < 15) {
              markProbeDone();
              return;
            }

            deltas.sort((a, b) => a - b);
            const median = deltas[Math.floor(deltas.length / 2)];

            if (median > 28) {
              const caps = computeClientCapabilities();
              let downgraded: QualityTier = caps.tier === "high" ? "medium" : "low";
              // Never downgrade a fine-pointer desktop to "low" from a single probe
              if (!caps.coarse && downgraded === "low") {
                downgraded = "medium";
              }
              if (downgraded !== caps.tier) {
                probedTierOverride = downgraded;
                writeSessionTier(downgraded);
                notifyTierSubscribers();
              } else {
                markProbeDone();
              }
            } else {
              markProbeDone();
            }
          };

          requestAnimationFrame(step);
        });
      };

      const winWithIdle = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      };
      if (typeof winWithIdle.requestIdleCallback === "function") {
        winWithIdle.requestIdleCallback(runIdle, { timeout: 1000 });
      } else {
        window.setTimeout(runIdle, 0);
      }
    }, 1500);
  };

  if (document.readyState === "complete") {
    runAfterLoadAndIdle();
  } else {
    window.addEventListener("load", runAfterLoadAndIdle, { once: true });
  }
}

function subscribeCapabilities(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  tierSubscribers.add(callback);
  syncDocumentQualityAttr(computeClientCapabilities().tier);

  if (!listenersAttached) {
    listenersAttached = true;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseQuery = window.matchMedia("(pointer: coarse)");
    const handleChange = () => notifyTierSubscribers();
    reducedQuery.addEventListener("change", handleChange);
    coarseQuery.addEventListener("change", handleChange);
  }

  scheduleEarlyFrameProbe();

  return () => {
    tierSubscribers.delete(callback);
  };
}

function getCapabilitiesSnapshot(): CapabilitiesSnapshot {
  return computeClientCapabilities();
}

function getCapabilitiesServerSnapshot(): CapabilitiesSnapshot {
  return SERVER_SNAPSHOT;
}

export function useMotionCapabilities(): CapabilitiesSnapshot {
  return useSyncExternalStore(
    subscribeCapabilities,
    getCapabilitiesSnapshot,
    getCapabilitiesServerSnapshot
  );
}

/**
 * SSR-safe quality tier hook (`"high" | "medium" | "low"`).
 * Stable `"high"` snapshot on server; updates smoothly via useSyncExternalStore without remounting parents.
 */
export function useQualityTier(): QualityTier {
  return useMotionCapabilities().tier;
}

/* ═══════════════════════════════════════════════════════════
   1. Shared Delegated Pointer Manager (1 listener + 1 rAF)
   ═══════════════════════════════════════════════════════════ */

export interface PointerFrameData {
  clientX: number;
  clientY: number;
  target: EventTarget | null;
  pointerType: string;
}

type GlobalPointerListener = (data: PointerFrameData) => void;
type GlobalLeaveListener = () => void;

export interface ElementPointerCallbacks {
  onMove: (localX: number, localY: number, rect: DOMRect) => void;
  onEnter?: () => void;
  onLeave?: () => void;
}

interface RegisteredPointerTarget {
  element: HTMLElement;
  callbacks: ElementPointerCallbacks;
  cachedRect: DOMRect | null;
  rectDirty: boolean;
  isHovered: boolean;
  isVisible: boolean;
}

const globalPointerListeners = new Set<GlobalPointerListener>();
const globalLeaveListeners = new Set<GlobalLeaveListener>();
const elementTargets = new Map<HTMLElement, RegisteredPointerTarget>();

let pointerManagerAttached = false;
let pointerRafId: number | null = null;
let latestPointerEvent: PointerFrameData | null = null;
let activeHoveredElement: HTMLElement | null = null;
let targetIntersectionObserver: IntersectionObserver | null = null;
let targetResizeObserver: ResizeObserver | null = null;

function markAllRectsDirty() {
  elementTargets.forEach((entry) => {
    entry.rectDirty = true;
  });
}

function getFreshRect(entry: RegisteredPointerTarget): DOMRect {
  if (!entry.cachedRect || entry.rectDirty) {
    entry.cachedRect = entry.element.getBoundingClientRect();
    entry.rectDirty = false;
  }
  return entry.cachedRect;
}

function flushPointerFrame() {
  pointerRafId = null;
  const data = latestPointerEvent;
  if (!data || document.visibilityState !== "visible") return;

  globalPointerListeners.forEach((fn) => fn(data));

  const targetNode = data.target instanceof Node ? data.target : null;
  let matchedEl: HTMLElement | null = null;

  if (targetNode) {
    let cursor: Node | null = targetNode;
    while (cursor && cursor !== document) {
      if (cursor instanceof HTMLElement && elementTargets.has(cursor)) {
        matchedEl = cursor;
        break;
      }
      cursor = cursor.parentNode;
    }
  }

  if (activeHoveredElement && activeHoveredElement !== matchedEl) {
    const prev = elementTargets.get(activeHoveredElement);
    if (prev && prev.isHovered) {
      prev.isHovered = false;
      prev.callbacks.onLeave?.();
    }
    activeHoveredElement = null;
  }

  if (matchedEl) {
    const entry = elementTargets.get(matchedEl);
    if (entry && entry.isVisible) {
      if (!entry.isHovered) {
        entry.isHovered = true;
        entry.rectDirty = true;
        activeHoveredElement = matchedEl;
        entry.callbacks.onEnter?.();
      }
      const rect = getFreshRect(entry);
      const localX = data.clientX - rect.left;
      const localY = data.clientY - rect.top;
      entry.callbacks.onMove(localX, localY, rect);
    }
  }
}

function handleWindowPointerMove(e: PointerEvent) {
  if (document.visibilityState !== "visible") return;
  // Ignore touch/pen events so mouse-only cursor/hover systems never trigger for touch/stylus
  if (e.pointerType && e.pointerType !== "mouse") return;
  latestPointerEvent = {
    clientX: e.clientX,
    clientY: e.clientY,
    target: e.target,
    pointerType: e.pointerType || "mouse",
  };
  if (pointerRafId === null) {
    pointerRafId = requestAnimationFrame(flushPointerFrame);
  }
}

function handleWindowPointerLeave() {
  if (pointerRafId !== null) {
    cancelAnimationFrame(pointerRafId);
    pointerRafId = null;
  }
  if (activeHoveredElement) {
    const prev = elementTargets.get(activeHoveredElement);
    if (prev && prev.isHovered) {
      prev.isHovered = false;
      prev.callbacks.onLeave?.();
    }
    activeHoveredElement = null;
  }
  globalLeaveListeners.forEach((fn) => fn());
}

function handleWindowMouseOut(e: MouseEvent) {
  if (!e.relatedTarget) {
    handleWindowPointerLeave();
  }
}

function ensurePointerManager() {
  if (pointerManagerAttached || typeof window === "undefined") return;
  pointerManagerAttached = true;

  window.addEventListener("pointermove", handleWindowPointerMove, { passive: true });
  document.addEventListener("mouseleave", handleWindowPointerLeave);
  window.addEventListener("mouseout", handleWindowMouseOut, { passive: true });
  window.addEventListener("blur", handleWindowPointerLeave);
  window.addEventListener("scroll", markAllRectsDirty, { passive: true });
  window.addEventListener("resize", markAllRectsDirty, { passive: true });

  if (typeof IntersectionObserver !== "undefined") {
    targetIntersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const item of entries) {
          const reg = elementTargets.get(item.target as HTMLElement);
          if (reg) {
            reg.isVisible = item.isIntersecting;
            if (!item.isIntersecting && reg.isHovered) {
              reg.isHovered = false;
              reg.callbacks.onLeave?.();
              if (activeHoveredElement === reg.element) {
                activeHoveredElement = null;
              }
            }
          }
        }
      },
      { rootMargin: "100px" }
    );
  }

  if (typeof ResizeObserver !== "undefined") {
    targetResizeObserver = new ResizeObserver((entries) => {
      for (const item of entries) {
        const reg = elementTargets.get(item.target as HTMLElement);
        if (reg) reg.rectDirty = true;
      }
    });
  }
}

function maybeTeardownPointerManager() {
  if (
    !pointerManagerAttached ||
    globalPointerListeners.size > 0 ||
    globalLeaveListeners.size > 0 ||
    elementTargets.size > 0
  ) {
    return;
  }

  pointerManagerAttached = false;
  if (pointerRafId !== null) {
    cancelAnimationFrame(pointerRafId);
    pointerRafId = null;
  }
  window.removeEventListener("pointermove", handleWindowPointerMove);
  document.removeEventListener("mouseleave", handleWindowPointerLeave);
  window.removeEventListener("mouseout", handleWindowMouseOut);
  window.removeEventListener("blur", handleWindowPointerLeave);
  window.removeEventListener("scroll", markAllRectsDirty);
  window.removeEventListener("resize", markAllRectsDirty);
  targetIntersectionObserver?.disconnect();
  targetIntersectionObserver = null;
  targetResizeObserver?.disconnect();
  targetResizeObserver = null;
  activeHoveredElement = null;
}

export function subscribeGlobalPointer(
  onMove: GlobalPointerListener,
  onLeave?: GlobalLeaveListener
): () => void {
  if (typeof window === "undefined") return () => {};
  ensurePointerManager();
  globalPointerListeners.add(onMove);
  if (onLeave) globalLeaveListeners.add(onLeave);

  return () => {
    globalPointerListeners.delete(onMove);
    if (onLeave) globalLeaveListeners.delete(onLeave);
    maybeTeardownPointerManager();
  };
}

export function registerPointerTarget(
  element: HTMLElement,
  callbacks: ElementPointerCallbacks
): () => void {
  if (typeof window === "undefined") return () => {};
  ensurePointerManager();

  const entry: RegisteredPointerTarget = {
    element,
    callbacks,
    cachedRect: null,
    rectDirty: true,
    isHovered: false,
    isVisible: true,
  };

  elementTargets.set(element, entry);
  targetIntersectionObserver?.observe(element);
  targetResizeObserver?.observe(element);

  return () => {
    if (activeHoveredElement === element) activeHoveredElement = null;
    targetIntersectionObserver?.unobserve(element);
    targetResizeObserver?.unobserve(element);
    elementTargets.delete(element);
    maybeTeardownPointerManager();
  };
}

/* ═══════════════════════════════════════════════════════════
   2. Shared Scroll Threshold Hook (1 passive scroll listener)
   ═══════════════════════════════════════════════════════════ */

interface ScrollThresholdSub {
  threshold: number;
  lastMatch: boolean;
  onChange: (matched: boolean) => void;
}

const scrollThresholdSubs = new Set<ScrollThresholdSub>();
let scrollListenerAttached = false;
let scrollRafId: number | null = null;

function flushScrollThresholds() {
  scrollRafId = null;
  const y = window.scrollY || 0;
  scrollThresholdSubs.forEach((sub) => {
    const matched = y > sub.threshold;
    if (matched !== sub.lastMatch) {
      sub.lastMatch = matched;
      sub.onChange(matched);
    }
  });
}

function handleSharedScroll() {
  if (scrollRafId === null) {
    scrollRafId = requestAnimationFrame(flushScrollThresholds);
  }
}

export function useScrollThreshold(thresholdPx: number): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined") return () => {};

      const sub: ScrollThresholdSub = {
        threshold: thresholdPx,
        lastMatch: (window.scrollY || 0) > thresholdPx,
        onChange: () => onStoreChange(),
      };
      scrollThresholdSubs.add(sub);

      if (!scrollListenerAttached) {
        scrollListenerAttached = true;
        window.addEventListener("scroll", handleSharedScroll, { passive: true });
      }

      return () => {
        scrollThresholdSubs.delete(sub);
        if (scrollThresholdSubs.size === 0 && scrollListenerAttached) {
          scrollListenerAttached = false;
          window.removeEventListener("scroll", handleSharedScroll);
          if (scrollRafId !== null) {
            cancelAnimationFrame(scrollRafId);
            scrollRafId = null;
          }
        }
      };
    },
    [thresholdPx]
  );

  const getSnapshot = useCallback(
    () => (typeof window !== "undefined" ? (window.scrollY || 0) > thresholdPx : false),
    [thresholdPx]
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
