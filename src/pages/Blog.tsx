import { useState, useMemo, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import SEOHead from "@/components/SEOHead";
import BackToTop from "@/components/BackToTop";
import { useBlogPosts } from "@/hooks/useBlogPosts";
import { Search, ArrowLeft, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

// Lazy load non-critical components
const FloatingParticles = lazy(() => import("@/components/FloatingParticles"));

const ITEMS_PER_PAGE = 9;

// Loading skeleton for blog cards
const BlogCardSkeleton = () => (
  <div className="glass-card p-4 space-y-4">
    <Skeleton className="h-40 w-full rounded-lg bg-white/5" />
    <Skeleton className="h-4 w-20 rounded bg-white/5" />
    <Skeleton className="h-6 w-full rounded bg-white/5" />
    <Skeleton className="h-4 w-3/4 rounded bg-white/5" />
    <div className="flex items-center gap-3">
      <Skeleton className="h-8 w-8 rounded-full bg-white/5" />
      <Skeleton className="h-4 w-24 rounded bg-white/5" />
    </div>
  </div>
);

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  
  const { posts, isLoading, error, isUsingWordPress } = useBlogPosts();

  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return posts;
    const query = searchQuery.toLowerCase();
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }, [searchQuery, posts]);

  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPosts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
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
    <div className="min-h-screen bg-background relative">
      <SEOHead 
        title="Blog - RT Airdrops | Crypto Guides & Insights"
        description="Latest cryptocurrency airdrop insights, step-by-step guides, and market analysis. Learn how to participate in airdrops safely."
      />
      <Suspense fallback={null}>
        <FloatingParticles />
      </Suspense>
      <Header />
      <main className="pt-20 md:pt-24 pb-16 md:pb-20 relative z-10" role="main">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8 md:mb-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4 md:mb-6 group min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-2 -mx-2"
              aria-label="Go back to home page"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
              Back to Home
            </Link>

            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-3 md:mb-4">
                <span className="gradient-text">Blog</span>
              </h1>
              <p className="text-muted-foreground text-base md:text-lg lg:text-xl max-w-2xl mx-auto px-2">
                Latest crypto airdrop insights, guides, and market analysis
              </p>
              {isUsingWordPress && (
                <span className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 text-xs bg-emerald-500/20 text-emerald-400 rounded-full">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  Powered by WordPress
                </span>
              )}
            </div>
          </div>

          {/* Hero Search */}
          <div className="max-w-2xl mx-auto mb-8 md:mb-12">
            <div className="glass-card p-2">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" aria-hidden="true" />
                <label htmlFor="blog-search" className="sr-only">Search articles</label>
                <input
                  id="blog-search"
                  type="search"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-12 pr-4 py-3 md:py-4 min-h-[44px] bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 glass-card border-yellow-500/30 bg-yellow-500/10">
              <p className="text-yellow-400 text-sm">{error}</p>
            </div>
          )}

          {/* Loading State */}
          {isLoading ? (
            <>
              <div className="mb-6 md:mb-8">
                <div className="flex items-center gap-2 text-muted-foreground text-sm md:text-base">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Loading articles...
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
                {[...Array(6)].map((_, i) => (
                  <BlogCardSkeleton key={i} />
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Results Count */}
              <div className="mb-6 md:mb-8">
                <p className="text-muted-foreground text-sm md:text-base">
                  {filteredPosts.length} article{filteredPosts.length !== 1 ? "s" : ""} found
                  {searchQuery && ` for "${searchQuery}"`}
                </p>
              </div>

              {/* Blog Grid - 1 col mobile, 2 col tablet, 3 col desktop */}
              {paginatedPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
                  {paginatedPosts.map((post, index) => (
                    <BlogCard key={post.id} post={post} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 md:py-16">
                  <div className="text-5xl md:text-6xl mb-4">📭</div>
                  <h3 className="text-lg md:text-xl font-semibold mb-2">No articles found</h3>
                  <p className="text-muted-foreground text-sm md:text-base">
                    Try adjusting your search terms or browse all articles.
                  </p>
                  <button
                    onClick={() => setSearchQuery("")}
                    className="mt-4 px-6 py-2 min-h-[44px] glass-card hover:bg-white/10 transition-colors"
                  >
                    Clear Search
                  </button>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <nav className="flex items-center justify-center gap-1 sm:gap-2" aria-label="Blog pagination">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="flex items-center gap-1 px-3 sm:px-4 py-2 min-h-[44px] glass-card disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label="Go to previous page"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Previous</span>
                  </button>

                  <div className="flex items-center gap-1">
                    {getPageNumbers().map((page, index) =>
                      page === "..." ? (
                        <span key={index} className="px-2 sm:px-3 py-2 text-muted-foreground" aria-hidden="true">
                          ...
                        </span>
                      ) : (
                        <button
                          key={index}
                          onClick={() => goToPage(page as number)}
                          className={`min-w-[40px] min-h-[44px] w-10 h-10 rounded-lg font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            currentPage === page
                              ? "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-lg"
                              : "glass-card hover:bg-white/10"
                          }`}
                          aria-label={`Go to page ${page}`}
                          aria-current={currentPage === page ? "page" : undefined}
                        >
                          {page}
                        </button>
                      )
                    )}
                  </div>

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="flex items-center gap-1 px-3 sm:px-4 py-2 min-h-[44px] glass-card disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label="Go to next page"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </nav>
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
