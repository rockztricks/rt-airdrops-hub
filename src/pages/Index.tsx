import { useState, lazy, Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import CategoryFilter from "@/components/CategoryFilter";
import AirdropGrid from "@/components/AirdropGrid";
import SEOHead from "@/components/SEOHead";
import BackToTop from "@/components/BackToTop";

// Lazy load non-critical components
const Newsletter = lazy(() => import("@/components/Newsletter"));
const FloatingParticles = lazy(() => import("@/components/FloatingParticles"));

const Index = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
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
};

export default Index;
