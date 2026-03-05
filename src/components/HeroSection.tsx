import { TrendingUp, Users, Gift, Target } from "lucide-react";

const HeroSection = () => {
  const stats = [
    { icon: TrendingUp, value: "150+", label: "Active Airdrops", color: "from-emerald-500 to-teal-500" },
    { icon: Users, value: "52K+", label: "Total Users", color: "from-blue-500 to-cyan-500" },
    { icon: Gift, value: "$2.5M+", label: "Rewards Distributed", color: "from-purple-500 to-pink-500" },
    { icon: Target, value: "94%", label: "Success Rate", color: "from-orange-500 to-red-500" },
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
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Premium Airdrops
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 md:mb-10 max-w-2xl mx-auto px-2">
            Earn free crypto from verified airdrops. We curate the best opportunities so you never miss out on life-changing rewards.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4" role="list" aria-label="Platform statistics">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass-card-hover p-4 md:p-6 group"
                role="listitem"
              >
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 md:mb-4 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`} aria-hidden="true">
                  <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <div className="text-xl md:text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-muted-foreground text-xs md:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
