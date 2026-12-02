"use client";

import { useMotionCapabilities } from "@/lib/perf";

export function useReducedMotion(): boolean {
  return useMotionCapabilities().reduced;
}
