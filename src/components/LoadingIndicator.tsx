import { Loader2 } from "lucide-react";

interface LoadingIndicatorProps {
  /** Show as a small corner indicator for background operations */
  variant?: "corner" | "inline" | "bar";
  /** Loading message to display */
  message?: string;
  /** Whether the indicator is visible */
  isVisible?: boolean;
}

const LoadingIndicator = ({ 
  variant = "inline", 
  message,
  isVisible = true 
}: LoadingIndicatorProps) => {
  if (!isVisible) return null;

  if (variant === "corner") {
    return (
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 px-3 py-2 glass-card text-sm text-muted-foreground animate-fade-in">
        <Loader2 className="w-4 h-4 animate-spin text-primary" />
        <span>{message || "Syncing..."}</span>
      </div>
    );
  }

  if (variant === "bar") {
    return (
      <div className="fixed top-0 left-0 right-0 z-[100] h-1 bg-slate-800 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-loading-bar" />
      </div>
    );
  }

  // Default inline variant
  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <Loader2 className="w-4 h-4 animate-spin" />
      {message && <span className="text-sm">{message}</span>}
    </div>
  );
};

export default LoadingIndicator;
