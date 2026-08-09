import { useEffect, useState } from "react";

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void) => number;
  cancelIdleCallback?: (id: number) => void;
};

/**
 * Returns true only after LCP has been reported, the page has fully loaded,
 * and the browser is idle. Keeps heavy animation work off the critical path.
 */
export function useDeferredIdle(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    let lcpTimeoutId: number | undefined;
    let observer: PerformanceObserver | undefined;
    const w = window as IdleWindow;

    const schedule = () => {
      if (cancelled) return;
      if (typeof w.requestIdleCallback === "function") {
        idleId = w.requestIdleCallback(() => {
          if (!cancelled) setReady(true);
        });
      } else {
        timeoutId = window.setTimeout(() => {
          if (!cancelled) setReady(true);
        }, 200);
      }
    };

    const afterLoad = () => {
      if (cancelled) return;
      if (document.readyState === "complete") schedule();
      else window.addEventListener("load", schedule, { once: true });
    };

    // Wait for LCP before doing anything, so particles never compete with it.
    let lcpDone = false;
    const onLcp = () => {
      if (lcpDone || cancelled) return;
      lcpDone = true;
      observer?.disconnect();
      if (lcpTimeoutId !== undefined) window.clearTimeout(lcpTimeoutId);
      afterLoad();
    };

    if (typeof PerformanceObserver === "function") {
      try {
        observer = new PerformanceObserver(() => onLcp());
        observer.observe({ type: "largest-contentful-paint", buffered: true });
        // Safety net: LCP entries stop after user interaction, so cap the wait.
        lcpTimeoutId = window.setTimeout(onLcp, 4000);
      } catch {
        afterLoad();
      }
    } else {
      afterLoad();
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId !== undefined && typeof w.cancelIdleCallback === "function") {
        w.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      if (lcpTimeoutId !== undefined) window.clearTimeout(lcpTimeoutId);
      observer?.disconnect();
    };
  }, []);

  return ready;
}
