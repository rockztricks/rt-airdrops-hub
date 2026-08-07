import React, { useState, useEffect, useCallback, useRef, lazy, Suspense } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import SEO from "@/components/SEO";
import BackToTop from "@/components/BackToTop";
import { fetchWordPressPosts, type WordPressPost } from "@/lib/wordpress";
import { Search, ArrowLeft, Loader2 } from "lucide-react";
import ArticleCardSkeleton from "@/components/skeletons/ArticleCardSkeleton";
import AdUnit from "@/components/AdUnit";
import { useProgressiveList } from "@/hooks/useProgressiveList";

const FloatingParticles = lazy(() => import("@/components/DeferredFloatingParticles"));

const ITEMS_PER_PAGE = 12;


const Blog = () => {
  const navigate = useNavigate();
  const [articles, setArticles] = useState<WordPressPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [categories, setCategories] = useState<{ id: number; name: string; slug: string }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  const fetchArticles = useCallback(async (pageNum: number) => {
    try {
      setLoading(true);
      setError(false);

      const filters: { search?: string; categories?: string } = {};
      if (searchQuery) filters.search = searchQuery;
      if (selectedCategory) filters.categories = selectedCategory;

      const data = await fetchWordPressPosts(pageNum, ITEMS_PER_PAGE, filters);
      setArticles(data.posts);
      setTotalPages(data.pagination.totalPages);
      setPage(pageNum);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedCategory]);

  // Fetch categories once
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/wordpress?per_page=1&page=1", { signal: controller.signal })
      .then(res => res.json())
      .then(data => {
        const cats = new Map<number, { id: number; name: string; slug: string }>();
        data.posts?.forEach((p: WordPressPost) => {
          p._embedded?.["wp:term"]?.[0]?.forEach((c: { id: number; name: string; slug: string }) => {
            if (!cats.has(c.id)) cats.set(c.id, c);
          });
        });
        // Fetch more to get better category coverage
        fetch("/api/wordpress?per_page=50&page=1", { signal: controller.signal })
          .then(r => r.json())
          .then(d => {
            d.posts?.forEach((p: WordPressPost) => {
              p._embedded?.["wp:term"]?.[0]?.forEach((c: { id: number; name: string; slug: string }) => {
                if (!cats.has(c.id)) cats.set(c.id, c);
              });
            });
            setCategories(Array.from(cats.values()).sort((a, b) => a.name.localeCompare(b.name)));
          })
          .catch(() => setCategories(Array.from(cats.values())));
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  // Fetch on filter/search change
  useEffect(() => {
    fetchArticles(1);
  }, [fetchArticles]);

  const { visibleItems: visibleArticles, sentinelRef, hasMore, loadMore } = useProgressiveList(articles);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  }, [searchInput]);

  return (
    <div className="min-h-screen bg-background relative">
      <SEO
        title="Crypto Airdrop Guides & Tutorials"
        description="Learn how to participate in crypto airdrops with our detailed guides and tutorials."
        url="/blog"
      />
      <Suspense fallback={null}>
        <FloatingParticles />
      </Suspense>
      <Header />

      <main className="pt-20 md:pt-24 pb-16 md:pb-20 relative z-10">
        <div className="container mx-auto px-4">
          {/* Back + Header */}
          <div className="mb-8 md:mb-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4 md:mb-6 group min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-2 -mx-2"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-3 md:mb-4">
                <span className="gradient-text">Latest Articles</span>
              </h1>
              <p className="text-muted-foreground text-base md:text-lg lg:text-xl max-w-2xl mx-auto">
                Stay updated with crypto airdrop guides, insights, and market analysis
              </p>
            </div>
          </div>

          {/* Search + Category Filter */}
          <div className="max-w-3xl mx-auto mb-8 md:mb-12 flex flex-col sm:flex-row gap-3">
            <form onSubmit={handleSearch} className="flex-1 glass-card p-1.5">
              <div className="relative flex">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search articles..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 min-h-[44px] bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </form>

            {categories.length > 0 && (
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="glass-card px-4 py-3 min-h-[44px] bg-background border border-white/10 rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none cursor-pointer"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={String(cat.id)}>
                    {cat.name}
                  </option>
                ))}
              </select>
            )}
          </div>



          {error && (
            <div className="mb-6 p-4 glass-card border-yellow-500/30 bg-yellow-500/10 text-center">
              <p className="text-yellow-400 text-sm">Failed to load articles. Please try again.</p>
              <button onClick={() => fetchArticles(1)} className="mt-2 text-xs text-yellow-300 underline">
                Retry
              </button>
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div>
              <div className="mb-6 flex items-center gap-2 text-muted-foreground text-sm">
                <Loader2 className="w-4 h-4 animate-spin" />
                Loading articles...
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {[...Array(6)].map((_, i) => (
                  <ArticleCardSkeleton key={i} />
                ))}
              </div>
            </div>
          ) : articles.length === 0 ? (
            /* Empty State */
            <div className="text-center py-12 md:py-16">
              <div className="text-5xl md:text-6xl mb-4">📭</div>
              <h3 className="text-lg md:text-xl font-semibold mb-2">No articles found</h3>
              <p className="text-muted-foreground text-sm md:text-base">
                Try adjusting your search or category filter.
              </p>
              <button
                onClick={() => { setSearchInput(""); setSearchQuery(""); setSelectedCategory(""); }}
                className="mt-4 px-6 py-2 min-h-[44px] glass-card hover:bg-white/10 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              {/* Results count */}
              <p className="text-muted-foreground text-sm mb-6">
                Showing {articles.length} article{articles.length !== 1 ? "s" : ""}
                {searchQuery && ` for "${searchQuery}"`}
              </p>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
                {visibleArticles.map((post, index) => (
                  <React.Fragment key={post.id}>
                    <ArticleCard
                      post={post}
                      index={index}
                      onClick={() => navigate(`/${post.slug}`)}
                    />

                    {(index + 1) % 3 === 0 && index < visibleArticles.length - 1 && (
                      <div className="col-span-1 md:col-span-2 lg:col-span-3">
                        <AdUnit adSlot="9723016420" adFormat="fluid" adLayoutKey="-fb+5w+4e-db+86" />
                      </div>
                    )}
                  </React.Fragment>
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
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => fetchArticles(page - 1)}
                    disabled={page <= 1 || loading}
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl font-medium bg-white/5 border border-white/10 text-foreground hover:bg-white/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-muted-foreground">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    onClick={() => fetchArticles(page + 1)}
                    disabled={page >= totalPages || loading}
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl font-medium bg-gradient-to-r from-primary to-accent text-white hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default Blog;
