import { AlertCircle, RefreshCw, Database, ExternalLink } from "lucide-react";
import { useState } from "react";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => Promise<void> | void;
  onUseCached?: () => void;
  hasCachedData?: boolean;
  showReportLink?: boolean;
}

const ErrorState = ({
  title = "Unable to Load Data",
  message = "Something went wrong while fetching the latest airdrops. Please try again.",
  onRetry,
  onUseCached,
  hasCachedData = false,
  showReportLink = true,
}: ErrorStateProps) => {
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = async () => {
    if (!onRetry) return;
    setIsRetrying(true);
    try {
      await onRetry();
    } finally {
      setIsRetrying(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center animate-fade-in">
      {/* Error icon with pulsing background */}
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-red-500/20 rounded-full blur-xl animate-pulse" />
        <div className="relative w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/30">
          <AlertCircle className="w-8 h-8 text-red-400" />
        </div>
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold mb-2 text-red-400">{title}</h3>

      {/* Message */}
      <p className="text-muted-foreground max-w-md mb-6">{message}</p>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        {onRetry && (
          <button
            onClick={handleRetry}
            disabled={isRetrying}
            className="flex items-center gap-2 px-6 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`w-4 h-4 ${isRetrying ? "animate-spin" : ""}`} />
            {isRetrying ? "Retrying..." : "Try Again"}
          </button>
        )}

        {hasCachedData && onUseCached && (
          <button
            onClick={onUseCached}
            className="flex items-center gap-2 px-6 py-3 glass-card hover:bg-white/10 font-medium transition-all"
          >
            <Database className="w-4 h-4" />
            Use Cached Data
          </button>
        )}
      </div>

      {/* Report issue link */}
      {showReportLink && (
        <a
          href="mailto:support@rtairdrops.com?subject=Data Loading Issue"
          className="mt-6 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ExternalLink className="w-3 h-3" />
          Report this issue
        </a>
      )}
    </div>
  );
};

export default ErrorState;
