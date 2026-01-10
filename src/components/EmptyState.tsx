import { Inbox, Search, RefreshCw, Filter } from "lucide-react";

interface EmptyStateProps {
  icon?: "inbox" | "search" | "filter";
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  showFilterHint?: boolean;
}

const iconMap = {
  inbox: Inbox,
  search: Search,
  filter: Filter,
};

const EmptyState = ({
  icon = "inbox",
  title = "No Airdrops Available",
  message = "We couldn't find any airdrops matching your criteria.",
  actionLabel = "Refresh",
  onAction,
  showFilterHint = true,
}: EmptyStateProps) => {
  const IconComponent = iconMap[icon];

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      {/* Icon with gradient background */}
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-xl" />
        <div className="relative w-20 h-20 rounded-full bg-slate-800/80 flex items-center justify-center border border-white/10">
          <IconComponent className="w-10 h-10 text-muted-foreground" />
        </div>
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold mb-2">{title}</h3>

      {/* Message */}
      <p className="text-muted-foreground max-w-md mb-6">{message}</p>

      {/* Action button */}
      {onAction && (
        <button
          onClick={onAction}
          className="flex items-center gap-2 px-6 py-3 glow-button font-medium transition-all hover:scale-105"
        >
          <RefreshCw className="w-4 h-4" />
          {actionLabel}
        </button>
      )}

      {/* Filter hint */}
      {showFilterHint && (
        <p className="mt-6 text-sm text-muted-foreground">
          <Filter className="w-4 h-4 inline-block mr-1" />
          Try adjusting your filters or selecting a different category
        </p>
      )}
    </div>
  );
};

export default EmptyState;
