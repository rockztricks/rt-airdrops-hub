import { ArrowRight, Sparkles, TrendingUp, Shield } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-hero-gradient opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card mb-8 animate-float">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-muted-foreground">Discover the Latest Crypto Airdrops</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
            Claim Free{" "}
            <span className="gradient-text">Crypto Tokens</span>
            <br />
            Before Anyone Else
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Stay ahead of the curve with curated airdrop opportunities. We verify, you claim. 
            Never miss another life-changing airdrop.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="glow-button flex items-center gap-2 text-lg px-8 py-4">
              Explore Airdrops
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="glass-card-hover px-8 py-4 font-semibold flex items-center gap-2">
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="glass-card p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <span className="text-3xl font-bold">150+</span>
              </div>
              <p className="text-muted-foreground text-sm">Active Airdrops</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-blue-400" />
                <span className="text-3xl font-bold">$2.5M+</span>
              </div>
              <p className="text-muted-foreground text-sm">Value Distributed</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span className="text-3xl font-bold">50K+</span>
              </div>
              <p className="text-muted-foreground text-sm">Happy Users</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
