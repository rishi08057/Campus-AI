"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("campus-loaded", callback);
  return () => window.removeEventListener("campus-loaded", callback);
}

function getSnapshot() {
  if (typeof document === "undefined") return false;
  return document.documentElement.getAttribute("data-campus-loaded") === "true";
}

export function useLoaderReady(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
