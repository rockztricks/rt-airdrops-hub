import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import CategoryFilter from "@/components/CategoryFilter";
import AirdropGrid from "@/components/AirdropGrid";
import Newsletter from "@/components/Newsletter";
import FloatingParticles from "@/components/FloatingParticles";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <div className="min-h-screen bg-background relative">
      <FloatingParticles />
      <Header />
      <main className="relative z-10">
        <HeroSection />
        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <AirdropGrid category={activeCategory} />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
