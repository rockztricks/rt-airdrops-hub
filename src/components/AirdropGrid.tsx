import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { useProgressiveList } from "@/hooks/useProgressiveList";
import AirdropCard, { Airdrop } from "./AirdropCard";
import { ChevronLeft, ChevronRight, RefreshCw, CheckCircle } from "lucide-react";
import { useAirdrops } from "@/hooks/useAirdrops";
import EmptyState from "./EmptyState";
import ErrorState from "./ErrorState";
import LoadingIndicator from "./LoadingIndicator";
import { toast } from "@/hooks/use-toast";

interface AirdropGridProps {
  category: string;
  externalAirdrops?: Airdrop[];
  searchQuery?: string;
  onDetails?: (airdrop: Airdrop) => void;
}

const ITEMS_PER_PAGE = 9;

// Premium skeleton card matching exact airdrop card design
const AirdropCardSkeleton = ({ index = 0 }: { index?: number }) => (
  <div 
    className="glass-card overflow-hidden animate-fade-in-up opacity-0"
    style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
  >
    {/* Image area */}
    <div className="relative h-44 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-[length:200%_100%] animate-shimmer" />
      {/* Status badge skeleton */}
      <div className="absolute top-3 left-3 w-20 h-7 rounded-full bg-slate-700/50" />
      {/* Bookmark skeleton */}
      <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-700/50" />
    </div>
    
    {/* Content area */}
    <div className="p-5 space-y-4">
      {/* Title */}
      <div className="h-6 w-3/4 rounded bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-[length:200%_100%] animate-shimmer" />
      
      {/* Subtitle */}
      <div className="h-4 w-full rounded bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-[length:200%_100%] animate-shimmer" />
      
      {/* Tags */}
      <div className="flex gap-2">
        <div className="h-6 w-16 rounded-md bg-slate-800/50" />
        <div className="h-6 w-20 rounded-md bg-slate-800/50" />
      </div>
      
      {/* Rating */}
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-4 h-4 rounded bg-slate-800/50" />
        ))}
        <div className="ml-2 w-10 h-4 rounded bg-slate-800/50" />
      </div>
      
      {/* Metrics */}
      <div className="grid grid-cols-3 gap-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="p-2 bg-slate-800/30 rounded-lg space-y-2">
            <div className="w-4 h-4 mx-auto rounded bg-slate-700/50" />
            <div className="h-3 w-12 mx-auto rounded bg-slate-700/50" />
            <div className="h-4 w-16 mx-auto rounded bg-slate-700/50" />
          </div>
        ))}
      </div>
      
      {/* Buttons */}
      <div className="flex gap-3 pt-1">
        <div className="flex-1 h-10 rounded-lg bg-slate-800/50" />
        <div className="flex-1 h-10 rounded-lg bg-gradient-to-r from-blue-600/30 via-purple-600/30 to-pink-600/30" />
      </div>
    </div>
  </div>
);

const AirdropGrid = ({ category, externalAirdrops, searchQuery, onDetails }: AirdropGridProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [showSuccessIndicator, setShowSuccessIndicator] = useState(false);
  const { 
    airdrops, 
    isLoading, 
    isBackgroundRefreshing, 
    error, 
    isUsingCache, 
    lastUpdatedText, 
    refetch 
  } = useAirdrops();

  // Use external airdrops if provided (for filtered views)
  const useExternal = externalAirdrops && externalAirdrops.length >= 0;

  // Handle refresh with success feedback
  const successTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (successTimerRef.current) clearTimeout(successTimerRef.current);
  }, []);

  const handleRefresh = useCallback(async () => {
    try {
      await refetch();
      setShowSuccessIndicator(true);
      toast({
        title: "Data refreshed successfully",
        description: "You're now viewing the latest airdrops.",
      });
      if (successTimerRef.current) clearTimeout(successTimerRef.current);
      successTimerRef.current = setTimeout(() => setShowSuccessIndicator(false), 2000);
    } catch {
      toast({
        title: "Refresh failed",
        description: "Unable to fetch latest data. Please try again.",
        variant: "destructive",
      });
    }
  }, [refetch]);

  // Map Airtable data to component format
  const mappedAirdrops: Airdrop[] = useMemo(() => {
    return airdrops.map(airdrop => ({
      id: airdrop.id,
      name: airdrop.name,
      subtitle: airdrop.subtitle,
      image: typeof airdrop.image === 'string' && airdrop.image.startsWith('http') ? airdrop.image : getEmojiForCategory(airdrop.category),
      status: mapStatus(airdrop.status),
      network: airdrop.network,
      category: airdrop.category,
      rating: Math.round(airdrop.rating),
      reward: airdrop.reward,
      participants: airdrop.participants,
      timeRequired: airdrop.timeRequired,
    }));
  }, [airdrops]);

  const filteredAirdrops = useMemo(() => {
    // If external airdrops provided, use those directly
    if (useExternal) return externalAirdrops!;
    
    if (category === "all") return mappedAirdrops;
    return mappedAirdrops.filter(
      (airdrop) => airdrop.category.toLowerCase() === category.toLowerCase()
    );
  }, [category, mappedAirdrops, useExternal, externalAirdrops]);

  // Reset to page 1 when category changes with smooth scroll
  useEffect(() => {
    setCurrentPage(1);
  }, [category]);

  const totalPages = Math.ceil(filteredAirdrops.length / ITEMS_PER_PAGE);

  const paginatedAirdrops = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAirdrops.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAirdrops, currentPage]);

  const { visibleItems: visibleAirdrops, sentinelRef, hasMore, loadMore } = useProgressiveList(paginatedAirdrops);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage, "...", totalPages);
      }
    }
    return pages;
  };

  const isRefreshing = isLoading || isBackgroundRefreshing;

  // Pagination component (reused in both modes)
  const PaginationControls = () => (
    totalPages > 1 ? (
      <div className="flex items-center justify-center gap-1 sm:gap-2 animate-fade-in">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex items-center gap-1 px-3 sm:px-4 py-2 min-h-[44px] glass-card disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        <div className="flex items-center gap-1">
          {getPageNumbers().map((page, index) =>
            page === "..." ? (
              <span key={index} className="px-2 sm:px-3 py-2 text-muted-foreground">
                ...
              </span>
            ) : (
              <button
                key={index}
                onClick={() => goToPage(page as number)}
                className={`min-w-[40px] min-h-[44px] w-10 h-10 rounded-lg font-medium transition-all duration-200 ${
                  currentPage === page
                    ? "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-lg"
                    : "glass-card hover:bg-white/10"
                }`}
              >
                {page}
              </button>
            )
          )}
        </div>

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex items-center gap-1 px-3 sm:px-4 py-2 min-h-[44px] glass-card disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    ) : null
  );

  // If using external airdrops (from Index.tsx with filters), render just the grid without section wrapper
  if (useExternal) {
    return (
      <>
        {filteredAirdrops.length === 0 ? (
          <EmptyState
            icon="filter"
            title="No Airdrops Found"
            message="No airdrops match your current filters."
            showFilterHint={true}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
              {visibleAirdrops.map((airdrop, index) => (
                <AirdropCard key={airdrop.id} airdrop={airdrop} index={index} onDetails={onDetails} />
              ))}
            </div>
            {hasMore && (
              <div ref={sentinelRef} className="flex justify-center mb-8 md:mb-12">
                <button onClick={loadMore} className="px-6 py-3 min-h-[44px] glass-card hover:bg-white/10 transition-colors text-sm font-medium">
                  Load More
                </button>
              </div>
            )}
            <PaginationControls />
          </>
        )}
      </>
    );
  }

  // Standalone mode with full section header (used when no external airdrops)
  return (
    <section id="airdrops" className="py-8 md:py-12 relative">
      {/* Background refresh loading bar */}
      {isBackgroundRefreshing && !isLoading && (
        <LoadingIndicator variant="bar" isVisible={true} />
      )}

      {/* Corner loading indicator for background refresh */}
      <LoadingIndicator 
        variant="corner" 
        message="Syncing data..." 
        isVisible={isBackgroundRefreshing && !isLoading} 
      />

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
              {category === "all" ? "All" : category}{" "}
              <span className="gradient-text">Airdrops</span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-base mt-1">
              {isLoading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block w-3 h-3 rounded-full bg-primary animate-pulse" />
                  Loading opportunities...
                </span>
              ) : (
                <>
                  {filteredAirdrops.length} opportunities available
                  {!isUsingCache && (
                    <span className="ml-2 text-xs text-emerald-400 inline-flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live data
                    </span>
                  )}
                  {isUsingCache && (
                    <span className="ml-2 text-xs text-yellow-500">📦 Using cached data</span>
                  )}
                </>
              )}
            </p>
            {lastUpdatedText && !isLoading && (
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                {showSuccessIndicator && (
                  <CheckCircle className="w-3 h-3 text-emerald-400 animate-success-check" />
                )}
                {lastUpdatedText}
              </p>
            )}
          </div>
        </div>

        {/* Error state - full error display when no data */}
        {error && !isLoading && filteredAirdrops.length === 0 && (
          <ErrorState
            title="Unable to Load Airdrops"
            message={error}
            onRetry={handleRefresh}
            hasCachedData={isUsingCache}
          />
        )}

        {/* Error banner - when we have data but refresh failed */}
        {error && filteredAirdrops.length > 0 && (
          <div className="flex items-center gap-3 p-4 mb-6 glass-card border border-yellow-500/30 text-yellow-400 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
            <p className="text-sm flex-1">{error}</p>
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-3 py-1.5 text-sm bg-yellow-500/20 hover:bg-yellow-500/30 rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
              Retry
            </button>
          </div>
        )}

        {/* Loading state with skeleton cards */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
            {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
              <AirdropCardSkeleton key={index} index={index} />
            ))}
          </div>
        ) : (
          <>
            {/* Empty state */}
            {filteredAirdrops.length === 0 && !error ? (
              <EmptyState
                icon={category === "all" ? "inbox" : "filter"}
                title={category === "all" ? "No Airdrops Available" : `No ${category} Airdrops`}
                message={
                  category === "all"
                    ? "There are currently no airdrops available. Check back soon for new opportunities!"
                    : `We couldn't find any airdrops in the ${category} category.`
                }
                onAction={handleRefresh}
                actionLabel="Refresh Data"
                showFilterHint={category !== "all"}
              />
            ) : (
              <>
                {/* Grid with staggered animation */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
                  {visibleAirdrops.map((airdrop, index) => (
                    <AirdropCard key={airdrop.id} airdrop={airdrop} index={index} onDetails={onDetails} />
                  ))}
                </div>

                {hasMore && (
                  <div ref={sentinelRef} className="flex justify-center mb-8 md:mb-12">
                    <button onClick={loadMore} className="px-6 py-3 min-h-[44px] glass-card hover:bg-white/10 transition-colors text-sm font-medium">
                      Load More
                    </button>
                  </div>
                )}

                {/* Pagination */}
                <PaginationControls />
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
};

// Helper functions
function mapStatus(status: string): Airdrop['status'] {
  const statusMap: Record<string, Airdrop['status']> = {
    'active': 'live',
    'upcoming': 'new',
    'ending-soon': 'ending-soon',
    'ended': 'live',
  };
  return statusMap[status] || 'live';
}

function getEmojiForCategory(category: string): string {
  const emojiMap: Record<string, string> = {
    'Infrastructure': '🌐',
    'DeFi': '💰',
    'Layer 2': '⚡',
    'Layer 1': '🔷',
    'NFT': '🎨',
    'Gaming': '🎮',
    'AI': '🧠',
    'Other': '✨',
  };
  return emojiMap[category] || '🪂';
}

export default AirdropGrid;
