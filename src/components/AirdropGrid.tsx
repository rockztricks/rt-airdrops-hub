import { useState, useMemo } from "react";
import AirdropCard, { Airdrop } from "./AirdropCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

const allAirdrops: Airdrop[] = [
  {
    id: "1",
    name: "LayerZero",
    subtitle: "Cross-chain messaging protocol for omnichain interoperability",
    image: "🌐",
    status: "hot",
    network: "Multi-chain",
    category: "Infrastructure",
    rating: 5,
    reward: "$500-5K",
    participants: "2.1M",
    timeRequired: "30 min",
  },
  {
    id: "2",
    name: "zkSync Era",
    subtitle: "Ethereum L2 scaling with zero-knowledge proofs",
    image: "⚡",
    status: "live",
    network: "zkSync",
    category: "DeFi",
    rating: 5,
    reward: "$200-2K",
    participants: "3.5M",
    timeRequired: "20 min",
  },
  {
    id: "3",
    name: "Scroll",
    subtitle: "Native zkEVM Layer 2 for Ethereum scaling",
    image: "📜",
    status: "live",
    network: "Scroll",
    category: "Infrastructure",
    rating: 4,
    reward: "$100-1K",
    participants: "1.8M",
    timeRequired: "15 min",
  },
  {
    id: "4",
    name: "Starknet",
    subtitle: "Validity rollup with Cairo programming language",
    image: "🔷",
    status: "new",
    network: "Starknet",
    category: "Infrastructure",
    rating: 5,
    reward: "$300-3K",
    participants: "1.2M",
    timeRequired: "45 min",
  },
  {
    id: "5",
    name: "Linea",
    subtitle: "ConsenSys zkEVM rollup with voyage campaigns",
    image: "🔲",
    status: "live",
    network: "Linea",
    category: "DeFi",
    rating: 4,
    reward: "$150-1.5K",
    participants: "2.8M",
    timeRequired: "25 min",
  },
  {
    id: "6",
    name: "Blast",
    subtitle: "L2 with native yield for ETH and stablecoins",
    image: "💥",
    status: "hot",
    network: "Blast",
    category: "DeFi",
    rating: 4,
    reward: "$100-500",
    participants: "1.5M",
    timeRequired: "10 min",
  },
  {
    id: "7",
    name: "Berachain",
    subtitle: "Proof of Liquidity consensus blockchain",
    image: "🐻",
    status: "ending-soon",
    network: "Berachain",
    category: "DeFi",
    rating: 5,
    reward: "$200-2K",
    participants: "800K",
    timeRequired: "30 min",
  },
  {
    id: "8",
    name: "Monad",
    subtitle: "High-performance EVM compatible blockchain",
    image: "🟣",
    status: "new",
    network: "Monad",
    category: "Infrastructure",
    rating: 4,
    reward: "$300-1K",
    participants: "500K",
    timeRequired: "20 min",
  },
  {
    id: "9",
    name: "Hyperlane",
    subtitle: "Permissionless interoperability layer",
    image: "🔗",
    status: "live",
    network: "Multi-chain",
    category: "Infrastructure",
    rating: 4,
    reward: "$100-800",
    participants: "600K",
    timeRequired: "25 min",
  },
  {
    id: "10",
    name: "Zora",
    subtitle: "NFT marketplace protocol on L2",
    image: "🎨",
    status: "live",
    network: "Zora",
    category: "NFT",
    rating: 4,
    reward: "$50-300",
    participants: "1.2M",
    timeRequired: "15 min",
  },
  {
    id: "11",
    name: "Eigen Layer",
    subtitle: "Restaking infrastructure for Ethereum",
    image: "🔐",
    status: "hot",
    network: "Ethereum",
    category: "DeFi",
    rating: 5,
    reward: "$500-5K",
    participants: "400K",
    timeRequired: "30 min",
  },
  {
    id: "12",
    name: "Dymension",
    subtitle: "Network of modular blockchains",
    image: "🌀",
    status: "ending-soon",
    network: "Dymension",
    category: "Infrastructure",
    rating: 4,
    reward: "$100-500",
    participants: "700K",
    timeRequired: "20 min",
  },
  {
    id: "13",
    name: "Fuel Network",
    subtitle: "Modular execution layer for Ethereum",
    image: "⛽",
    status: "new",
    network: "Fuel",
    category: "Infrastructure",
    rating: 4,
    reward: "$200-1K",
    participants: "350K",
    timeRequired: "35 min",
  },
  {
    id: "14",
    name: "Illuvium",
    subtitle: "Open-world RPG adventure game",
    image: "🎮",
    status: "live",
    network: "Ethereum",
    category: "Gaming",
    rating: 4,
    reward: "$50-500",
    participants: "250K",
    timeRequired: "45 min",
  },
  {
    id: "15",
    name: "Bittensor",
    subtitle: "Decentralized AI network",
    image: "🧠",
    status: "live",
    network: "Bittensor",
    category: "AI",
    rating: 5,
    reward: "$100-1K",
    participants: "180K",
    timeRequired: "40 min",
  },
  {
    id: "16",
    name: "Ritual",
    subtitle: "AI infrastructure network",
    image: "✨",
    status: "new",
    network: "Ritual",
    category: "AI",
    rating: 4,
    reward: "$200-800",
    participants: "120K",
    timeRequired: "25 min",
  },
  {
    id: "17",
    name: "Grass",
    subtitle: "Decentralized data layer for AI",
    image: "🌿",
    status: "hot",
    network: "Grass",
    category: "AI",
    rating: 4,
    reward: "$50-300",
    participants: "2M",
    timeRequired: "5 min",
  },
  {
    id: "18",
    name: "Polymarket",
    subtitle: "Decentralized prediction market",
    image: "📊",
    status: "live",
    network: "Polygon",
    category: "DeFi",
    rating: 4,
    reward: "$100-500",
    participants: "300K",
    timeRequired: "20 min",
  },
];

interface AirdropGridProps {
  category: string;
}

const ITEMS_PER_PAGE = 9;

const AirdropGrid = ({ category }: AirdropGridProps) => {
  const [currentPage, setCurrentPage] = useState(1);

  const filteredAirdrops = useMemo(() => {
    if (category === "all") return allAirdrops;
    return allAirdrops.filter(
      (airdrop) => airdrop.category.toLowerCase() === category.toLowerCase()
    );
  }, [category]);

  const totalPages = Math.ceil(filteredAirdrops.length / ITEMS_PER_PAGE);

  const paginatedAirdrops = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAirdrops.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAirdrops, currentPage]);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage, "...", totalPages);
      }
    }
    return pages;
  };

  return (
    <section id="airdrops" className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
              {category === "all" ? "All" : category}{" "}
              <span className="gradient-text">Airdrops</span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-base mt-1">
              {filteredAirdrops.length} opportunities available
            </p>
          </div>
        </div>

        {/* Grid - 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
          {paginatedAirdrops.map((airdrop, index) => (
            <AirdropCard key={airdrop.id} airdrop={airdrop} index={index} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-1 sm:gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3 sm:px-4 py-2 min-h-[44px] glass-card disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Previous</span>
            </button>

            <div className="flex items-center gap-1">
              {getPageNumbers().map((page, index) =>
                page === "..." ? (
                  <span key={index} className="px-2 sm:px-3 py-2 text-muted-foreground">
                    ...
                  </span>
                ) : (
                  <button
                    key={index}
                    onClick={() => goToPage(page as number)}
                    className={`min-w-[40px] min-h-[44px] w-10 h-10 rounded-lg font-medium transition-all duration-200 ${
                      currentPage === page
                        ? "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-lg"
                        : "glass-card hover:bg-white/10"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
            </div>

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3 sm:px-4 py-2 min-h-[44px] glass-card disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default AirdropGrid;
