import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Bookmark, ArrowLeft, Trash2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import AirdropCard, { Airdrop } from "@/components/AirdropCard";
import BlogCard from "@/components/BlogCard";
import { useBookmarks } from "@/hooks/useBookmarks";
import { blogPosts } from "@/data/blogPosts";

// Mock airdrops data - same as used in AirdropGrid
const airdrops: Airdrop[] = [
  {
    id: "1",
    name: "Arbitrum",
    subtitle: "Layer 2 scaling solution for Ethereum",
    image: "🔵",
    status: "live",
    network: "Ethereum",
    category: "Layer 2",
    rating: 5,
    reward: "$500+",
    participants: "125K",
    timeRequired: "30 min",
    featured: true,
  },
  {
    id: "2",
    name: "zkSync",
    subtitle: "ZK rollup for fast & cheap transactions",
    image: "⚡",
    status: "hot",
    network: "Ethereum",
    category: "Layer 2",
    rating: 5,
    reward: "$800+",
    participants: "89K",
    timeRequired: "45 min",
  },
  {
    id: "3",
    name: "LayerZero",
    subtitle: "Omnichain interoperability protocol",
    image: "🌐",
    status: "ending-soon",
    network: "Multi-chain",
    category: "Infrastructure",
    rating: 4,
    reward: "$1000+",
    participants: "256K",
    timeRequired: "60 min",
  },
  {
    id: "4",
    name: "Starknet",
    subtitle: "Permissionless decentralized ZK-Rollup",
    image: "🔷",
    status: "live",
    network: "Ethereum",
    category: "Layer 2",
    rating: 4,
    reward: "$400+",
    participants: "78K",
    timeRequired: "25 min",
  },
  {
    id: "5",
    name: "Scroll",
    subtitle: "Native zkEVM scaling solution",
    image: "📜",
    status: "new",
    network: "Ethereum",
    category: "Layer 2",
    rating: 4,
    reward: "$300+",
    participants: "45K",
    timeRequired: "20 min",
  },
  {
    id: "6",
    name: "Linea",
    subtitle: "ConsenSys-backed zkEVM network",
    image: "🔶",
    status: "live",
    network: "Ethereum",
    category: "Layer 2",
    rating: 4,
    reward: "$250+",
    participants: "67K",
    timeRequired: "35 min",
  },
];

const Bookmarks = () => {
  const { bookmarks, getBookmarksByType, clearAllBookmarks } = useBookmarks();

  const bookmarkedAirdrops = useMemo(() => {
    const airdropBookmarks = getBookmarksByType("airdrop");
    return airdrops.filter(a => airdropBookmarks.some(b => b.id === a.id));
  }, [getBookmarksByType]);

  const bookmarkedPosts = useMemo(() => {
    const postBookmarks = getBookmarksByType("post");
    return blogPosts.filter(p => postBookmarks.some(b => b.id === p.id));
  }, [getBookmarksByType]);

  const isEmpty = bookmarks.length === 0;

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="My Bookmarks | RT Airdrops"
        description="View your saved airdrops and blog posts. Manage your bookmarked content for easy access."
      />
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center">
                <Bookmark className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">My Bookmarks</h1>
                <p className="text-muted-foreground">
                  {bookmarks.length} saved item{bookmarks.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>

            {!isEmpty && (
              <button
                onClick={clearAllBookmarks}
                className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </button>
            )}
          </div>

          {isEmpty ? (
            <div className="text-center py-20">
              <Bookmark className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
              <h2 className="text-xl font-semibold mb-2">No bookmarks yet</h2>
              <p className="text-muted-foreground mb-6">
                Start saving airdrops and blog posts to access them easily later.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 glow-button"
              >
                Explore Airdrops
              </Link>
            </div>
          ) : (
            <>
              {/* Bookmarked Airdrops */}
              {bookmarkedAirdrops.length > 0 && (
                <section className="mb-12">
                  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <span className="text-2xl">🎁</span>
                    Saved Airdrops ({bookmarkedAirdrops.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bookmarkedAirdrops.map((airdrop, index) => (
                      <AirdropCard key={airdrop.id} airdrop={airdrop} index={index} />
                    ))}
                  </div>
                </section>
              )}

              {/* Bookmarked Posts */}
              {bookmarkedPosts.length > 0 && (
                <section>
                  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <span className="text-2xl">📚</span>
                    Saved Articles ({bookmarkedPosts.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bookmarkedPosts.map((post, index) => (
                      <BlogCard key={post.id} post={post} index={index} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Bookmarks;
