import { useState, useMemo, useEffect } from "react";
import AirdropCard, { Airdrop } from "./AirdropCard";
import { ChevronLeft, ChevronRight, RefreshCw, AlertCircle } from "lucide-react";
import { useAirdrops } from "@/hooks/useAirdrops";
import { Skeleton } from "@/components/ui/skeleton";

interface AirdropGridProps {
  category: string;
}

const ITEMS_PER_PAGE = 9;

// Skeleton loading card
const AirdropCardSkeleton = () => (
  <div className="glass-card p-4 space-y-4">
    <Skeleton className="h-40 w-full rounded-lg" />
    <Skeleton className="h-6 w-3/4" />
    <Skeleton className="h-4 w-full" />
    <div className="flex gap-2">
      <Skeleton className="h-6 w-16 rounded-full" />
      <Skeleton className="h-6 w-20 rounded-full" />
    </div>
    <div className="flex justify-between">
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-4 w-16" />
    </div>
    <Skeleton className="h-10 w-full rounded-lg" />
  </div>
);

const AirdropGrid = ({ category }: AirdropGridProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const { airdrops, isLoading, isBackgroundRefreshing, error, isUsingAirtable, isUsingCache, lastUpdatedText, refetch } = useAirdrops();
  const [isRetrying, setIsRetrying] = useState(false);
  
  const handleRetry = async () => {
    setIsRetrying(true);
    await refetch();
    setIsRetrying(false);
  };

  // Map Airtable data to component format
  const mappedAirdrops: Airdrop[] = useMemo(() => {
    return airdrops.map(airdrop => ({
      id: airdrop.id,
      name: airdrop.name,
      subtitle: airdrop.subtitle,
      image: airdrop.image.startsWith('http') ? airdrop.image : getEmojiForCategory(airdrop.category),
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
    if (category === "all") return mappedAirdrops;
    return mappedAirdrops.filter(
      (airdrop) => airdrop.category.toLowerCase() === category.toLowerCase()
    );
  }, [category, mappedAirdrops]);

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [category]);

  const totalPages = Math.ceil(filteredAirdrops.length / ITEMS_PER_PAGE);

  const paginatedAirdrops = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAirdrops.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAirdrops, currentPage]);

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

  return (
    <section id="airdrops" className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
              {category === "all" ? "All" : category}{" "}
              <span className="gradient-text">Airdrops</span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-base mt-1">
              {isLoading ? "Loading..." : `${filteredAirdrops.length} opportunities available`}
              {isUsingAirtable && !isUsingCache && (
                <span className="ml-2 text-xs text-primary">(Live data)</span>
              )}
              {isUsingCache && (
                <span className="ml-2 text-xs text-yellow-500">📦 Using cached data</span>
              )}
            </p>
            {lastUpdatedText && (
              <p className="text-xs text-muted-foreground mt-1">{lastUpdatedText}</p>
            )}
          </div>
          
          {/* Refresh button */}
          <button
            onClick={refetch}
            disabled={isLoading || isBackgroundRefreshing}
            className="flex items-center gap-2 px-3 py-2 glass-card hover:bg-white/10 transition-colors disabled:opacity-50"
            aria-label="Refresh airdrops"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading || isBackgroundRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline text-sm">Refresh</span>
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="flex items-center gap-2 p-4 mb-6 glass-card border border-yellow-500/50 text-yellow-500">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">{error}</p>
            <button
              onClick={handleRetry}
              disabled={isRetrying}
              className="ml-auto px-3 py-1 text-sm bg-yellow-500/20 hover:bg-yellow-500/30 rounded transition-colors flex items-center gap-2"
            >
              {isRetrying && <RefreshCw className="w-3 h-3 animate-spin" />}
              Retry
            </button>
          </div>
        )}

        {/* Loading state */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
            {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
              <AirdropCardSkeleton key={index} />
            ))}
          </div>
        ) : (
          <>
            {/* Grid - 1 col mobile, 2 col tablet, 3 col desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
              {paginatedAirdrops.map((airdrop, index) => (
                <AirdropCard key={airdrop.id} airdrop={airdrop} index={index} />
              ))}
            </div>

            {/* Empty state */}
            {filteredAirdrops.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No airdrops found in this category.
                </p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1 sm:gap-2">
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
