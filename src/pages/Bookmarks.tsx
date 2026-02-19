import { useMemo, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Bookmark, ArrowLeft, Trash2, Loader2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BlogCard from "@/components/BlogCard";
import AirdropCard, { Airdrop } from "@/components/AirdropCard";
import AirdropModal from "@/components/AirdropModal";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useAirdrops, AirtableAirdrop } from "@/hooks/useAirdrops";
import { blogPosts } from "@/data/blogPosts";
import { toCardAirdrop } from "@/utils/airdropHelpers";

const Bookmarks = () => {
  const { bookmarks, getBookmarksByType, clearAllBookmarks } = useBookmarks();
  const { airdrops, isLoading } = useAirdrops();
  const [selectedAirdrop, setSelectedAirdrop] = useState<AirtableAirdrop | null>(null);

  const bookmarkedAirdrops = useMemo(() => {
    const airdropBookmarks = getBookmarksByType("airdrop");
    return airdrops.filter(a => airdropBookmarks.some(b => b.id === a.id));
  }, [getBookmarksByType, airdrops]);

  const cardAirdrops = useMemo(() => bookmarkedAirdrops.map(toCardAirdrop), [bookmarkedAirdrops]);

  const handleDetails = useCallback((card: Airdrop) => {
    const original = airdrops.find(a => a.id === card.id);
    if (original) setSelectedAirdrop(original);
  }, [airdrops]);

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
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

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
              <button onClick={clearAllBookmarks} className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4" /> Clear All
              </button>
            )}
          </div>

          {isEmpty ? (
            <div className="text-center py-20">
              <Bookmark className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
              <h2 className="text-xl font-semibold mb-2">No bookmarks yet</h2>
              <p className="text-muted-foreground mb-6">Start saving airdrops and blog posts to access them easily later.</p>
              <Link to="/" className="inline-flex items-center gap-2 glow-button">Explore Airdrops</Link>
            </div>
          ) : (
            <>
              {/* Bookmarked Airdrops */}
              {getBookmarksByType("airdrop").length > 0 && (
                <section className="mb-12">
                  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    Saved Airdrops ({bookmarkedAirdrops.length})
                  </h2>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-12 text-muted-foreground gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" /> Loading…
                    </div>
                  ) : cardAirdrops.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {cardAirdrops.map((a, i) => (
                        <AirdropCard key={a.id} airdrop={a} index={i} onDetails={handleDetails} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">Your bookmarked airdrops could not be found in current data.</p>
                  )}
                </section>
              )}

              {/* Bookmarked Posts */}
              {bookmarkedPosts.length > 0 && (
                <section>
                  <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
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

      {selectedAirdrop && (
        <AirdropModal
          airdrop={selectedAirdrop}
          onClose={() => setSelectedAirdrop(null)}
        />
      )}
    </div>
  );
};

export default Bookmarks;
