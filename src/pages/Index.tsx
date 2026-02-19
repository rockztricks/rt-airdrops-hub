import { useState, lazy, Suspense, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import AirdropGrid from "@/components/AirdropGrid";
import SEOHead from "@/components/SEOHead";
import BackToTop from "@/components/BackToTop";
import PullToRefresh from "@/components/PullToRefresh";
import AirdropModal from "@/components/AirdropModal";
import { useAirdrops, AirtableAirdrop } from "@/hooks/useAirdrops";
import { toast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { blogPosts } from "@/data/blogPosts";
import { Calendar, ArrowRight } from "lucide-react";
import { Airdrop } from "@/components/AirdropCard";

const Newsletter = lazy(() => import("@/components/Newsletter"));
const ParticleNetwork = lazy(() => import("@/components/ParticleNetwork"));

const Index = () => {
  const { airdrops, refetch, isUsingCache, lastUpdatedText } = useAirdrops();
  const isMobile = useIsMobile();
  const [selectedAirdrop, setSelectedAirdrop] = useState<AirtableAirdrop | null>(null);

  // Only show first 6 airdrops on homepage
  const latestAirdrops = useMemo(() => {
    return airdrops.slice(0, 6).map(airdrop => ({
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
  }, [airdrops]);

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
      <SEOHead />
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
                🎁 Latest <span className="gradient-text">Airdrops</span>
              </h2>
              <p className="text-muted-foreground text-sm mt-2">
                Discover the newest crypto airdrops
                {isUsingCache && <span className="ml-2 text-yellow-500">📦 Cached</span>}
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
                  <div className="relative h-40 overflow-hidden bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 flex items-center justify-center">
                    <span className="text-5xl">{post.featuredImage}</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                      {post.category}
                    </div>
                  </div>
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

  if (isMobile) {
    return (
      <PullToRefresh onRefresh={handlePullRefresh}>
        {content}
      </PullToRefresh>
    );
  }

  return content;
};

function mapStatus(status: string): 'live' | 'ending-soon' | 'new' | 'hot' {
  const statusMap: Record<string, 'live' | 'ending-soon' | 'new' | 'hot'> = {
    'active': 'live', 'upcoming': 'new', 'ending-soon': 'ending-soon', 'ended': 'live',
  };
  return statusMap[status] || 'live';
}

function getEmojiForCategory(category: string): string {
  const emojiMap: Record<string, string> = {
    'Infrastructure': '🌐', 'DeFi': '💰', 'Layer 2': '⚡', 'Layer 1': '🔷',
    'NFT': '🎨', 'Gaming': '🎮', 'AI': '🧠', 'Other': '✨',
  };
  return emojiMap[category] || '🪂';
}

export default Index;
