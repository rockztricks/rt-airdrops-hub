import { useCallback, useEffect, useMemo, useRef, useState } from "react";

interface ProgressiveOptions {
  /** Items rendered on first paint */
  initial?: number;
  /** Items appended each time the sentinel becomes visible */
  step?: number;
  /** Lists at or below this size are rendered in full (no windowing) */
  threshold?: number;
}

/**
 * Renders long lists progressively to keep main-thread rendering work small.
 * Lists with <= `threshold` items are returned untouched.
 */
export function useProgressiveList<T>(
  items: T[],
  { initial = 6, step = 6, threshold = 9 }: ProgressiveOptions = {}
) {
  const isWindowed = items.length > threshold;
  const [count, setCount] = useState(initial);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Reset when the underlying list changes (filters, pagination, search)
  useEffect(() => {
    setCount(initial);
  }, [items, initial]);

  const hasMore = isWindowed && count < items.length;

  const loadMore = useCallback(() => {
    setCount((c) => Math.min(c + step, items.length));
  }, [step, items.length]);

  useEffect(() => {
    if (!hasMore) return;
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) loadMore();
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  const visibleItems = useMemo(
    () => (isWindowed ? items.slice(0, count) : items),
    [isWindowed, items, count]
  );

  return { visibleItems, sentinelRef, hasMore, loadMore };
}
