import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import AirdropList from "@/components/AirdropList";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AirdropList />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
