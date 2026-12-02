"use client";

import { useEffect, type RefObject } from "react";
import { registerPointerTarget, subscribeGlobalPointer, useMotionCapabilities } from "@/lib/perf";

/**
 * Updates CSS custom properties (--pointer-x, --pointer-y, --pointer-rx, --pointer-ry)
 * via the shared delegated pointer manager using cached rects (zero layout thrash).
 */
export function usePointerVars(targetRef?: RefObject<HTMLElement | null>) {
  const { tier, reduced, coarse } = useMotionCapabilities();
  const isEnabled = tier === "high" && !reduced && !coarse;

  useEffect(() => {
    if (!isEnabled) return;

    if (targetRef?.current) {
      const node = targetRef.current;
      return registerPointerTarget(node, {
        onMove: (localX, localY, rect) => {
          const w = rect.width || 1;
          const h = rect.height || 1;
          const px = (localX / w) * 100;
          const py = (localY / h) * 100;
          const rx = (localY / h - 0.5) * -12;
          const ry = (localX / w - 0.5) * 12;

          node.style.setProperty("--pointer-x", `${px.toFixed(2)}%`);
          node.style.setProperty("--pointer-y", `${py.toFixed(2)}%`);
          node.style.setProperty("--pointer-rx", `${rx.toFixed(2)}deg`);
          node.style.setProperty("--pointer-ry", `${ry.toFixed(2)}deg`);
        },
      });
    }

    const root = document.documentElement;
    return subscribeGlobalPointer(({ clientX, clientY }) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const px = (clientX / w) * 100;
      const py = (clientY / h) * 100;
      const rx = (clientY / h - 0.5) * -12;
      const ry = (clientX / w - 0.5) * 12;

      root.style.setProperty("--pointer-x", `${px.toFixed(2)}%`);
      root.style.setProperty("--pointer-y", `${py.toFixed(2)}%`);
      root.style.setProperty("--pointer-rx", `${rx.toFixed(2)}deg`);
      root.style.setProperty("--pointer-ry", `${ry.toFixed(2)}deg`);
    });
  }, [targetRef, isEnabled]);
}
