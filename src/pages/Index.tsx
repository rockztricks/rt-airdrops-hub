import { useState, lazy, Suspense, useCallback, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import AirdropGrid from "@/components/AirdropGrid";
import SEOHead from "@/components/SEOHead";
import BackToTop from "@/components/BackToTop";
import PullToRefresh from "@/components/PullToRefresh";
import SearchBar from "@/components/SearchBar";
import FilterPanel from "@/components/FilterPanel";
import SortDropdown from "@/components/SortDropdown";
import ViewModeToggle from "@/components/ViewModeToggle";
import AirdropListItem from "@/components/AirdropListItem";
import AirdropTable from "@/components/AirdropTable";
import AirdropModal from "@/components/AirdropModal";
import { useAirdrops, AirtableAirdrop } from "@/hooks/useAirdrops";
import { useFilters, CATEGORY_OPTIONS, SortOption } from "@/hooks/useFilters";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { toast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { blogPosts } from "@/data/blogPosts";
import { Calendar, ArrowRight } from "lucide-react";
import { Airdrop } from "@/components/AirdropCard";

// Lazy load non-critical components
const Newsletter = lazy(() => import("@/components/Newsletter"));
const ParticleNetwork = lazy(() => import("@/components/ParticleNetwork"));

const Index = () => {
  const { airdrops, refetch, isLoading, error, isBackgroundRefreshing, lastUpdatedText, isUsingCache } = useAirdrops();
  const { isBookmarked } = useBookmarks();
  const {
    filters,
    debouncedSearch,
    updateFilter,
    toggleArrayFilter,
    clearFilters,
    hasActiveFilters,
    activeFilterCount,
  } = useFilters();
  
  const isMobile = useIsMobile();
  const searchRef = useRef<HTMLInputElement>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAirdrop, setSelectedAirdrop] = useState<AirtableAirdrop | null>(null);

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onSearch: () => searchRef.current?.focus(),
    onEscape: () => {
      if (filters.search) updateFilter('search', '');
    },
    onPrevPage: () => setCurrentPage(p => Math.max(1, p - 1)),
    onNextPage: () => setCurrentPage(p => p + 1),
    onCategorySelect: (index) => {
      const cats = ['all', ...CATEGORY_OPTIONS.map(c => c.toLowerCase())];
      if (cats[index]) {
        updateFilter('categories', index === 0 ? [] : [cats[index]]);
      }
    },
  });

  // Generate search suggestions from airdrop data
  const searchSuggestions = useMemo(() => {
    const names = airdrops.map(a => a.name);
    const categories = [...new Set(airdrops.map(a => a.category))];
    const networks = [...new Set(airdrops.map(a => a.network))];
    return [...names, ...categories, ...networks];
  }, [airdrops]);

  // Filter and sort airdrops
  const filteredAirdrops = useMemo(() => {
    let result = [...airdrops];

    // Search filter
    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter(a => 
        a.name.toLowerCase().includes(query) ||
        a.subtitle.toLowerCase().includes(query) ||
        a.category.toLowerCase().includes(query) ||
        a.network.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      result = result.filter(a => 
        filters.categories.includes(a.category.toLowerCase())
      );
    }

    // Status filter
    if (filters.statuses.length > 0) {
      const statusMap: Record<string, string[]> = {
        'live': ['active'],
        'ending-soon': ['ending-soon'],
        'new': ['upcoming'],
        'hot': ['active', 'ending-soon'],
      };
      result = result.filter(a => {
        return filters.statuses.some(s => {
          const mapped = statusMap[s] || [s];
          return mapped.includes(a.status);
        });
      });
    }

    // Network filter
    if (filters.networks.length > 0) {
      result = result.filter(a => 
        filters.networks.includes(a.network.toLowerCase())
      );
    }

    // Verified filter
    if (filters.verifiedOnly) {
      result = result.filter(a => a.verified);
    }

    // Bookmarked filter
    if (filters.bookmarkedOnly) {
      result = result.filter(a => isBookmarked(a.id, 'airdrop'));
    }

    // Sort
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'newest':
          return 0; // Assume already sorted by newest from API
        case 'oldest':
          return 0; // Reverse of newest
        case 'reward-high':
          return parseReward(b.reward) - parseReward(a.reward);
        case 'reward-low':
          return parseReward(a.reward) - parseReward(b.reward);
        case 'participants-high':
          return parseParticipants(b.participants) - parseParticipants(a.participants);
        case 'participants-low':
          return parseParticipants(a.participants) - parseParticipants(b.participants);
        case 'rating-high':
          return b.rating - a.rating;
        case 'rating-low':
          return a.rating - b.rating;
        case 'name-az':
          return a.name.localeCompare(b.name);
        case 'name-za':
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });

    return result;
  }, [airdrops, debouncedSearch, filters, isBookmarked]);

  // Map to component format
  const mappedAirdrops = useMemo(() => {
    return filteredAirdrops.map(airdrop => ({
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
      featured: airdrop.verified,
      taskLink: airdrop.taskLink,
    }));
  }, [filteredAirdrops]);

  const handleDetails = useCallback((cardAirdrop: Airdrop) => {
    const original = airdrops.find(a => a.id === cardAirdrop.id);
    if (original) setSelectedAirdrop(original);
  }, [airdrops]);

  const handlePullRefresh = useCallback(async () => {
    try {
      await refetch();
      toast({
        title: "Refreshed!",
        description: "Data has been updated.",
      });
    } catch {
      toast({
        title: "Refresh failed",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  }, [refetch]);

  const content = (
    <div className="min-h-screen bg-background relative">
      <SEOHead />
      <Suspense fallback={null}>
        <ParticleNetwork />
      </Suspense>
      <Header />
      <main className="relative z-10" role="main">
        <HeroSection />
        
        {/* Search, Filter & View Controls */}
        <section className="py-6 md:py-8" aria-label="Search and filter controls">
          <div className="container mx-auto px-4 space-y-4">
            {/* Search Bar */}
            <div className="glass-card p-2">
              <SearchBar
                value={filters.search}
                onChange={(v) => updateFilter('search', v)}
                resultCount={debouncedSearch ? filteredAirdrops.length : undefined}
                totalCount={airdrops.length}
                suggestions={searchSuggestions}
              />
            </div>

            {/* Controls Row */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Filter Panel */}
              <div className="flex-1">
                <FilterPanel
                  filters={filters}
                  onUpdateFilter={updateFilter}
                  onToggleArrayFilter={toggleArrayFilter}
                  onClearFilters={clearFilters}
                  hasActiveFilters={hasActiveFilters}
                  activeFilterCount={activeFilterCount}
                />
              </div>

              {/* Sort & View */}
              <div className="flex items-start gap-2">
                <SortDropdown
                  value={filters.sortBy}
                  onChange={(v) => updateFilter('sortBy', v)}
                />
                <ViewModeToggle
                  value={filters.viewMode}
                  onChange={(v) => updateFilter('viewMode', v)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section id="airdrops" className="py-4 md:py-8">
          <div className="container mx-auto px-4">
            {/* Results header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
                  {hasActiveFilters ? 'Filtered' : 'All'}{" "}
                  <span className="gradient-text">Airdrops</span>
                </h2>
                <p className="text-muted-foreground text-sm mt-1">
                  {filteredAirdrops.length} of {airdrops.length} opportunities
                  {isUsingCache && <span className="ml-2 text-yellow-500">📦 Cached</span>}
                </p>
              </div>
              {lastUpdatedText && (
                <span className="text-xs text-muted-foreground">{lastUpdatedText}</span>
              )}
            </div>

            {/* Render based on view mode */}
            {filters.viewMode === 'grid' && (
              <AirdropGrid 
                category="all" 
                externalAirdrops={mappedAirdrops}
                searchQuery={debouncedSearch}
                onDetails={handleDetails}
              />
            )}
            
            {filters.viewMode === 'list' && (
              <div className="space-y-3">
                {mappedAirdrops.map((airdrop, index) => (
                  <AirdropListItem 
                    key={airdrop.id} 
                    airdrop={airdrop as any}
                    searchQuery={debouncedSearch}
                    index={index}
                  />
                ))}
              </div>
            )}
            
            {filters.viewMode === 'table' && (
              <AirdropTable
                airdrops={mappedAirdrops as any}
                searchQuery={debouncedSearch}
                sortBy={filters.sortBy}
                onSort={(v) => updateFilter('sortBy', v)}
              />
            )}
          </div>
        </section>

        {/* Latest Blog Posts Section */}
        <section className="py-12 md:py-16" aria-label="Latest articles">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
                  Latest <span className="gradient-text">Articles</span>
                </h2>
                <p className="text-muted-foreground text-sm mt-1">
                  Stay informed with our latest guides and insights
                </p>
              </div>
              <Link 
                to="/blog" 
                className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.slice(0, 3).map((post, index) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group glass-card overflow-hidden hover:border-purple-500/30 transition-all duration-300 hover:scale-[1.02] animate-fade-in-up opacity-0"
                  style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                >
                  {/* Thumbnail */}
                  <div className="relative h-40 overflow-hidden bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 flex items-center justify-center">
                    <span className="text-5xl">{post.featuredImage}</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                      {post.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                      <span className="text-muted-foreground/50">•</span>
                      <span>{post.readTime} read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Suspense fallback={<div className="py-20" />}>
          <Newsletter />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      {selectedAirdrop && (
        <AirdropModal
          airdrop={selectedAirdrop}
          onClose={() => setSelectedAirdrop(null)}
        />
      )}
    </div>
  );

  // Wrap with pull-to-refresh on mobile
  if (isMobile) {
    return (
      <PullToRefresh onRefresh={handlePullRefresh}>
        {content}
      </PullToRefresh>
    );
  }

  return content;
};

// Helper functions
function parseReward(reward: string): number {
  const match = reward.match(/\$?([\d,]+)/);
  if (match) {
    return parseInt(match[1].replace(/,/g, ''), 10);
  }
  return 0;
}

function parseParticipants(participants: string): number {
  const match = participants.match(/([\d.]+)([KMB]?)/i);
  if (match) {
    let num = parseFloat(match[1]);
    const suffix = match[2].toUpperCase();
    if (suffix === 'K') num *= 1000;
    if (suffix === 'M') num *= 1000000;
    if (suffix === 'B') num *= 1000000000;
    return num;
  }
  return 0;
}

function mapStatus(status: string): 'live' | 'ending-soon' | 'new' | 'hot' {
  const statusMap: Record<string, 'live' | 'ending-soon' | 'new' | 'hot'> = {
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

export default Index;
