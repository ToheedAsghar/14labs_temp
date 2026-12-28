"use client";

import { useEffect, useRef, useState } from "react";

const RESET_MS = 2000;

// Copies text. `status` is "idle", then "copied" or "failed" for two seconds.
export function useCopy() {
  const [status, setStatus] = useState("idle");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (text) => {
    let next = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "failed";
    }
    setStatus(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), RESET_MS);
  };
  return { status, copy };
}
