import { TrendingUp, Users, Gift, Target } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const stats = [
    { icon: TrendingUp, value: "150+", label: "Active Airdrops", color: "text-emerald-400", bg: "bg-emerald-500/20" },
    { icon: Users, value: "52K+", label: "Total Users", color: "text-blue-400", bg: "bg-blue-500/20" },
    { icon: Gift, value: "$2.5M+", label: "Rewards Distributed", color: "text-purple-400", bg: "bg-purple-500/20" },
    { icon: Target, value: "94%", label: "Success Rate", color: "text-orange-400", bg: "bg-orange-500/20" },
  ];

  return (
    <section className="relative pt-24 md:pt-32 pb-12 md:pb-16 overflow-hidden" aria-labelledby="hero-heading">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-8 md:mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card mb-6" role="status" aria-live="polite">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" aria-hidden="true" />
            <span className="text-sm text-muted-foreground">Live Airdrops Available Now</span>
          </div>

          {/* Headline */}
          <h1 id="hero-heading" className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold mb-4 md:mb-6 leading-tight">
            Discover{" "}
            <span className="animate-text-shimmer">
              Premium Airdrops
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-sm sm:text-base md:text-lg mb-8 md:mb-10 mx-auto px-2" style={{ color: "#94A3B8", maxWidth: "600px" }}>
            Your #1 source for verified crypto airdrops. We hunt, test, and deliver the best free token opportunities — so you never miss a reward.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-10" role="list" aria-label="Platform statistics">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="hero-stat-card group relative rounded-xl p-[1px] transition-all duration-300 hover:shadow-[0_0_24px_rgba(232,71,76,0.25),0_0_48px_rgba(155,39,175,0.15)]"
                role="listitem"
              >
                <div className="rounded-xl p-4 md:p-6 h-full" style={{ background: "#13162A" }}>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center mb-3 md:mb-4 mx-auto bg-white/5" aria-hidden="true">
                    <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white/70" />
                  </div>
                  <div className="text-xl md:text-3xl font-bold mb-1 hero-stat-value">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm" style={{ color: "#94A3B8" }}>{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/airdrops"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:brightness-110 hover:scale-[1.03] active:scale-[0.97]"
              style={{ background: "linear-gradient(90deg, #E8474C, #9B27AF)" }}
            >
              Explore Airdrops
            </Link>
            <Link
              to="/blog"
              className="hero-outline-btn inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
            >
              Read Our Blog
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
