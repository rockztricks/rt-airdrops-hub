import { RefreshCw } from "lucide-react";
import { usePullToRefresh } from "@/hooks/usePullToRefresh";

interface PullToRefreshProps {
  onRefresh: () => Promise<void>;
  children: React.ReactNode;
}

const PullToRefresh = ({ onRefresh, children }: PullToRefreshProps) => {
  const { pullDistance, isRefreshing, progress } = usePullToRefresh({
    onRefresh,
    threshold: 80,
  });

  const showIndicator = pullDistance > 10 || isRefreshing;

  return (
    <div className="relative">
      {/* Pull indicator */}
      <div
        className="fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-200 ease-out pointer-events-none"
        style={{
          top: `${Math.min(pullDistance, 80) + 64}px`, // 64px for header
          opacity: showIndicator ? 1 : 0,
          transform: `translateX(-50%) scale(${0.5 + progress * 0.5})`,
        }}
        aria-hidden="true"
      >
        <div className="glass-card p-3 rounded-full shadow-lg">
          <RefreshCw
            className={`w-5 h-5 text-primary ${isRefreshing ? 'animate-spin' : ''}`}
            style={{
              transform: isRefreshing ? undefined : `rotate(${progress * 360}deg)`,
            }}
          />
        </div>
      </div>

      {/* Stretch effect on content */}
      <div
        style={{
          transform: pullDistance > 10 ? `translateY(${pullDistance * 0.3}px)` : undefined,
          transition: pullDistance > 10 ? 'none' : 'transform 0.2s ease-out',
        }}
      >
        {children}
      </div>

      {/* Screen reader announcement */}
      {isRefreshing && (
        <div className="sr-only" role="status" aria-live="polite">
          Refreshing content...
        </div>
      )}
    </div>
  );
};

export default PullToRefresh;
