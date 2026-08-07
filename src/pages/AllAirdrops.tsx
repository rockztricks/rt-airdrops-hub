import React, { useState, useMemo, useCallback } from "react";
import { useProgressiveList } from "@/hooks/useProgressiveList";
import SEO from "@/components/SEO";
import { SearchX, Filter } from "lucide-react";
import AdUnit from "@/components/AdUnit";
import AirdropCardSkeleton from "@/components/skeletons/AirdropCardSkeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AirdropCard, { Airdrop } from "@/components/AirdropCard";
import AirdropModal from "@/components/AirdropModal";
import { useAirdrops, AirtableAirdrop } from "@/hooks/useAirdrops";
import { toCardAirdrop } from "@/utils/airdropHelpers";

const STATUS_OPTIONS = ["all", "active", "ended", "upcoming"];
const CATEGORY_OPTIONS = ["all", "Free", "Paid", "Testnet"];

const AllAirdrops = () => {
  const { airdrops, isLoading, error } = useAirdrops();
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [selectedAirdrop, setSelectedAirdrop] = useState<AirtableAirdrop | null>(null);

  const filtered = useMemo(() => {
    return airdrops.filter(a => {
      if (status !== "all" && a.status !== status) return false;
      if (category !== "all" && a.category !== category) return false;
      return true;
    });
  }, [airdrops, status, category]);

  const cardAirdrops = useMemo(() => filtered.map(toCardAirdrop), [filtered]);
  const { visibleItems: visibleAirdrops, sentinelRef, hasMore, loadMore } = useProgressiveList(cardAirdrops);

  const handleDetails = useCallback((card: Airdrop) => {
    const original = airdrops.find(a => a.id === card.id);
    if (original) setSelectedAirdrop(original);
  }, [airdrops]);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="All Crypto Airdrops"
        description="Browse all active, upcoming, and ended cryptocurrency airdrops. Filter by category and status."
        url="/airdrops"
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-10">
        <div className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
            All Airdrops
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            Browse, filter, and discover the latest crypto airdrops.
          </p>
        </div>

        <AdUnit adSlot="8162522744" adFormat="auto" className="mb-8" />

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-8 justify-center">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </div>

          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-40 glass-card border-white/10">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s === "all" ? "All Statuses" : s.charAt(0).toUpperCase() + s.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-40 glass-card border-white/10">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORY_OPTIONS.map((c) => (
                <SelectItem key={c} value={c}>
                  {c === "all" ? "All Categories" : c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <AirdropCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Error */}
        {!isLoading && error && (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-muted-foreground">
            <SearchX className="w-10 h-10" />
            <p className="text-lg font-medium">Something went wrong</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Empty */}
        {!isLoading && !error && cardAirdrops.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-muted-foreground">
            <SearchX className="w-10 h-10" />
            <p className="text-lg font-medium">No airdrops found</p>
            <p className="text-sm">Try adjusting your filters.</p>
          </div>
        )}

        {/* Grid — same card component as homepage */}
        {!isLoading && !error && cardAirdrops.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleAirdrops.map((a, i) => (
              <React.Fragment key={a.id}>
                <AirdropCard airdrop={a} index={i} onDetails={handleDetails} />
                {(i + 1) % 6 === 0 && i < visibleAirdrops.length - 1 && (
                  <div className="col-span-1 md:col-span-2 lg:col-span-3">
                    <AdUnit adSlot="3427535960" adFormat="autorelaxed" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {!isLoading && !error && hasMore && (
          <div ref={sentinelRef} className="flex justify-center mt-8">
            <button onClick={loadMore} className="px-6 py-3 min-h-[44px] glass-card hover:bg-white/10 transition-colors text-sm font-medium">
              Load More
            </button>
          </div>
        )}
      </main>

      <Footer />

      {selectedAirdrop && (
        <AirdropModal
          airdrop={selectedAirdrop}
          onClose={() => setSelectedAirdrop(null)}
        />
      )}
    </div>
  );
};

export default AllAirdrops;
