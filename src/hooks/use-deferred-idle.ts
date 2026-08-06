import { useEffect, useState } from "react";

/**
 * Returns true only after the page has fully loaded and the browser is idle.
 * Used to keep heavy animation work off the critical rendering path.
 */
export function useDeferredIdle(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;

    const schedule = () => {
      if (cancelled) return;
      if ("requestIdleCallback" in window) {
        idleId = (window as Window & {
          requestIdleCallback: (cb: IdleRequestCallback) => number;
        }).requestIdleCallback(() => {
          if (!cancelled) setReady(true);
        });
      } else {
        timeoutId = window.setTimeout(() => {
          if (!cancelled) setReady(true);
        }, 200);
      }
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        (window as Window & {
          cancelIdleCallback: (id: number) => void;
        }).cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return ready;
}
