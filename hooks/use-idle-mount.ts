"use client";

import { useEffect, useState } from "react";

/**
 * Defers mounting non-critical UI (such as WebGL scenes) until the browser is idle
 * so initial paint and LCP are not delayed.
 */
export function useIdleMount(timeoutMs = 1500, fallbackDelayMs = 800): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setReady(true), { timeout: timeoutMs });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setReady(true), fallbackDelayMs);
    return () => window.clearTimeout(timer);
  }, [timeoutMs, fallbackDelayMs]);

  return ready;
}
