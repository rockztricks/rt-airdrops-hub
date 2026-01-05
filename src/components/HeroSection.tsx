import { Search, SlidersHorizontal, TrendingUp, Users, Gift, Target } from "lucide-react";
import { useState } from "react";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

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

          {/* Advanced Search Bar */}
          <div className="max-w-3xl mx-auto mb-8 md:mb-12">
            <div className="glass-card p-2 flex flex-col sm:flex-row items-stretch gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" aria-hidden="true" />
                <label htmlFor="hero-search" className="sr-only">Search airdrops</label>
                <input
                  id="hero-search"
                  type="search"
                  placeholder="Search airdrops..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 md:py-4 bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg text-foreground placeholder:text-muted-foreground min-h-[44px]"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  showFilters ? "bg-primary text-primary-foreground" : "glass-card hover:bg-white/10"
                }`}
                aria-expanded={showFilters}
                aria-controls="filter-panel"
                aria-label={showFilters ? "Hide filters" : "Show filters"}
              >
                <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
                <span className="hidden sm:inline">Filters</span>
              </button>
              <button className="glow-button whitespace-nowrap min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                Search
              </button>
            </div>

            {/* Filter Dropdown */}
            {showFilters && (
              <div id="filter-panel" className="glass-card mt-2 p-3 md:p-4 grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4" role="group" aria-label="Filter options">
                <div>
                  <label htmlFor="filter-network" className="sr-only">Filter by network</label>
                  <select id="filter-network" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/30 min-h-[44px]">
                    <option value="">All Networks</option>
                    <option value="ethereum">Ethereum</option>
                    <option value="bsc">BSC</option>
                    <option value="polygon">Polygon</option>
                    <option value="arbitrum">Arbitrum</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="filter-category" className="sr-only">Filter by category</label>
                  <select id="filter-category" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/30 min-h-[44px]">
                    <option value="">All Categories</option>
                    <option value="defi">DeFi</option>
                    <option value="gaming">Gaming</option>
                    <option value="nft">NFT</option>
                    <option value="ai">AI</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="filter-reward" className="sr-only">Filter by reward amount</label>
                  <select id="filter-reward" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/30 min-h-[44px]">
                    <option value="">Any Reward</option>
                    <option value="0-100">$0 - $100</option>
                    <option value="100-500">$100 - $500</option>
                    <option value="500+">$500+</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="filter-status" className="sr-only">Filter by status</label>
                  <select id="filter-status" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/30 min-h-[44px]">
                    <option value="">All Status</option>
                    <option value="live">Live</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="ending">Ending Soon</option>
                  </select>
                </div>
              </div>
            )}
          </div>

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
