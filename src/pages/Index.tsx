import { useState, lazy, Suspense, useCallback } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import CategoryFilter from "@/components/CategoryFilter";
import AirdropGrid from "@/components/AirdropGrid";
import SEOHead from "@/components/SEOHead";
import BackToTop from "@/components/BackToTop";
import PullToRefresh from "@/components/PullToRefresh";
import { useAirdrops } from "@/hooks/useAirdrops";
import { toast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

// Lazy load non-critical components
const Newsletter = lazy(() => import("@/components/Newsletter"));
const FloatingParticles = lazy(() => import("@/components/FloatingParticles"));

const Index = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const { refetch } = useAirdrops();
  const isMobile = useIsMobile();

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
        <FloatingParticles />
      </Suspense>
      <Header />
      <main className="relative z-10" role="main">
        <HeroSection />
        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <AirdropGrid category={activeCategory} />
        <Suspense fallback={<div className="py-20" />}>
          <Newsletter />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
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

export default Index;
