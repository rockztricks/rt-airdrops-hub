import { useState, useEffect, lazy, Suspense, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import AirdropGrid from "@/components/AirdropGrid";
import SEO from "@/components/SEO";
import BackToTop from "@/components/BackToTop";
import PullToRefresh from "@/components/PullToRefresh";
import AirdropModal from "@/components/AirdropModal";
import { useAirdrops, AirtableAirdrop } from "@/hooks/useAirdrops";
import { toast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { ArrowRight } from "lucide-react";
import { Airdrop } from "@/components/AirdropCard";
import { toCardAirdrop } from "@/utils/airdropHelpers";
import ArticleCard from "@/components/ArticleCard";
import { fetchWordPressPosts, type WordPressPost } from "@/lib/wordpress";
import { Skeleton } from "@/components/ui/skeleton";

const Newsletter = lazy(() => import("@/components/Newsletter"));
const ParticleNetwork = lazy(() => import("@/components/ParticleNetwork"));

const Index = () => {
  const { airdrops, refetch, lastUpdatedText } = useAirdrops();
  const isMobile = useIsMobile();
  const [articles, setArticles] = useState<WordPressPost[]>([]);
  const [articlesLoading, setArticlesLoading] = useState(true);
  const [articlesError, setArticlesError] = useState(false);

  const [selectedAirdrop, setSelectedAirdrop] = useState<AirtableAirdrop | null>(null);

  useEffect(() => {
    fetchWordPressPosts(1, 6)
      .then(data => setArticles(data.posts))
      .catch(() => setArticlesError(true))
      .finally(() => setArticlesLoading(false));
  }, []);

  const latestAirdrops = useMemo(() => airdrops.slice(0, 6).map(toCardAirdrop), [airdrops]);

  const handleDetails = useCallback((cardAirdrop: Airdrop) => {
    const original = airdrops.find(a => a.id === cardAirdrop.id);
    if (original) setSelectedAirdrop(original);
  }, [airdrops]);

  const handlePullRefresh = useCallback(async () => {
    try {
      await refetch();
      toast({ title: "Refreshed!", description: "Data has been updated." });
    } catch {
      toast({ title: "Refresh failed", description: "Please try again.", variant: "destructive" });
    }
  }, [refetch]);

  const content = (
    <div className="min-h-screen bg-background relative">
      <SEO
        title="Discover Free Crypto Airdrops"
        description="Find the latest cryptocurrency airdrops, guides, and tutorials. Join active airdrops and earn free tokens."
        url="/"
      />
      <Suspense fallback={null}>
        <ParticleNetwork />
      </Suspense>
      <Header />
      <main className="relative z-10" role="main">
        <HeroSection />

        {/* Latest Airdrops Section */}
        <section id="airdrops" className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            {/* Section Heading */}
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Latest <span className="gradient-text">Airdrops</span>
              </h2>
              <p className="text-muted-foreground text-sm mt-2">
                Discover the newest crypto airdrops
              </p>
              {lastUpdatedText && (
                <span className="text-xs text-muted-foreground mt-1 block">{lastUpdatedText}</span>
              )}
            </div>

            {/* 6-Card Grid */}
            <AirdropGrid
              category="all"
              externalAirdrops={latestAirdrops}
              onDetails={handleDetails}
            />

            {/* View All Button */}
            <div className="flex justify-center mt-10">
              <Link
                to="/airdrops"
                className="glow-button px-8 py-3 text-base font-semibold flex items-center gap-2 rounded-xl"
              >
                Explore More
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Latest Articles Section */}
        <section className="py-8 md:py-12" aria-label="Latest articles">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Latest <span className="gradient-text">Articles</span>
              </h2>
              <p className="text-muted-foreground text-sm mt-2">
                Stay updated with crypto airdrop guides
              </p>
            </div>

            {articlesLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden">
                    <Skeleton className="aspect-video w-full bg-white/5" />
                    <div className="p-4 space-y-3">
                      <Skeleton className="h-5 w-3/4 bg-white/5" />
                      <Skeleton className="h-4 w-full bg-white/5" />
                      <Skeleton className="h-4 w-2/3 bg-white/5" />
                    </div>
                  </div>
                ))}
              </div>
            ) : articlesError ? (
              <p className="text-center text-muted-foreground text-sm">Failed to load articles.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.slice(0, 6).map(post => (
                  <Link key={post.id} to={`/${post.slug}`}>
                    <ArticleCard post={post} />
                  </Link>
                ))}
              </div>
            )}

            <div className="flex justify-center mt-10">
              <Link
                to="/blog"
                className="glow-button px-8 py-3 text-base font-semibold flex items-center gap-2 rounded-xl"
              >
                View All Articles
                <ArrowRight className="w-5 h-5" />
              </Link>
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

  if (isMobile) {
    return (
      <PullToRefresh onRefresh={handlePullRefresh}>
        {content}
      </PullToRefresh>
    );
  }

  return content;
};

export default Index;
