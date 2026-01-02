import { useState } from "react";
import AirdropCard, { Airdrop } from "./AirdropCard";
import { Filter, Search } from "lucide-react";

const airdrops: Airdrop[] = [
  {
    id: "1",
    name: "LayerZero",
    description: "Cross-chain messaging protocol enabling omnichain interoperability. Complete bridge transactions to qualify.",
    logo: "🌐",
    value: "$500-5K",
    participants: "2.1M",
    deadline: "TBA",
    status: "active",
    difficulty: "medium",
    chain: "Multi-chain",
  },
  {
    id: "2",
    name: "zkSync Era",
    description: "Ethereum L2 scaling solution using zero-knowledge proofs. Interact with DeFi protocols on the network.",
    logo: "⚡",
    value: "$200-2K",
    participants: "3.5M",
    deadline: "Q1 2025",
    status: "active",
    difficulty: "easy",
    chain: "zkSync",
  },
  {
    id: "3",
    name: "Scroll",
    description: "Native zkEVM Layer 2 for Ethereum. Bridge and use dApps to become eligible for potential rewards.",
    logo: "📜",
    value: "$100-1K",
    participants: "1.8M",
    deadline: "Q2 2025",
    status: "active",
    difficulty: "easy",
    chain: "Scroll",
  },
  {
    id: "4",
    name: "Starknet",
    description: "Validity rollup for Ethereum scaling. Deploy contracts and interact with ecosystem to qualify.",
    logo: "🔷",
    value: "$300-3K",
    participants: "1.2M",
    deadline: "TBA",
    status: "upcoming",
    difficulty: "hard",
    chain: "Starknet",
  },
  {
    id: "5",
    name: "Linea",
    description: "ConsenSys zkEVM rollup. Complete voyage campaigns and bridge assets to the network.",
    logo: "🔲",
    value: "$150-1.5K",
    participants: "2.8M",
    deadline: "Q1 2025",
    status: "active",
    difficulty: "medium",
    chain: "Linea",
  },
  {
    id: "6",
    name: "Base",
    description: "Coinbase L2 built on Optimism. Already launched but potential future rewards for early users.",
    logo: "🔵",
    value: "$50-500",
    participants: "5M+",
    deadline: "Ended",
    status: "ended",
    difficulty: "easy",
    chain: "Base",
  },
];

const AirdropList = () => {
  const [filter, setFilter] = useState<"all" | "active" | "upcoming" | "ended">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAirdrops = airdrops.filter((airdrop) => {
    const matchesFilter = filter === "all" || airdrop.status === filter;
    const matchesSearch = airdrop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          airdrop.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="airdrops" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Airdrops</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Curated list of the most promising airdrops. We verify each opportunity to ensure legitimacy.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          {/* Search */}
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search airdrops..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-80 pl-10 pr-4 py-3 glass-card bg-card/40 border-white/10 focus:border-primary/50 focus:outline-none transition-colors"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-muted-foreground" />
            {(["all", "active", "upcoming", "ended"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filter === status
                    ? "bg-primary text-primary-foreground"
                    : "glass-card hover:bg-white/10"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Airdrop Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAirdrops.map((airdrop) => (
            <AirdropCard key={airdrop.id} airdrop={airdrop} />
          ))}
        </div>

        {filteredAirdrops.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No airdrops found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default AirdropList;
