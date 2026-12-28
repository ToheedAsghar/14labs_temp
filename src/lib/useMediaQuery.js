"use client";

import { useCallback, useSyncExternalStore } from "react";

// Whether a media query matches, live. `null` on the server and during the first
// paint, so callers can tell "not known yet" from "no".
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query]
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => null);
}

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
export const useDarkScheme = () => useMediaQuery("(prefers-color-scheme: dark)");

const subscribeToTab = (onChange) => {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
};

// False while the browser tab is hidden.
export const useTabVisible = () => useSyncExternalStore(subscribeToTab, () => !document.hidden, () => true);
