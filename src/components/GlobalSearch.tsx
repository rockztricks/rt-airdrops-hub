import { useState, useEffect, useRef } from "react";
import { Search, X, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

interface SearchResult {
  id: string;
  type: "airdrop" | "article";
  title: string;
  subtitle?: string;
  excerpt?: string;
  image?: string;
  url: string;
  category?: string;
}

export function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "airdrops" | "articles">("all");
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Open search with Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Search with debounce
  useEffect(() => {
    if (!query || query.length < 2) {
      setResults([]);
      return;
    }

    const debounce = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await response.json();
        setResults(data.results || []);
      } catch (error) {
        console.error("Search error:", error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(debounce);
  }, [query]);

  const filteredResults = results.filter((r) => {
    if (activeTab === "all") return true;
    if (activeTab === "airdrops") return r.type === "airdrop";
    if (activeTab === "articles") return r.type === "article";
    return true;
  });

  const handleClose = () => {
    setIsOpen(false);
    setQuery("");
    setResults([]);
    setActiveTab("all");
  };

  return (
    <>
      {/* Search Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-all text-muted-foreground hover:text-foreground text-sm"
        aria-label="Open search"
      >
        <Search className="w-4 h-4" aria-hidden="true" />
        <span className="hidden lg:inline">Search...</span>
        <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-white/10 rounded text-[10px] font-mono text-muted-foreground">
          ⌘K
        </kbd>
      </button>

      {/* Search Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh]">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Search Container */}
          <div
            ref={searchRef}
            className="relative w-full max-w-2xl mx-4 bg-background border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-scale-in"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
              <Search className="w-5 h-5 text-muted-foreground shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search airdrops and articles..."
                className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground text-base"
              />
              {loading && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
              <button
                onClick={handleClose}
                className="p-1 hover:bg-white/10 rounded text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Tabs */}
            {results.length > 0 && (
              <div className="flex gap-2 px-4 py-2 border-b border-white/10">
                <button
                  onClick={() => setActiveTab("all")}
                  className={`px-3 py-1 rounded-lg text-sm transition-all ${
                    activeTab === "all"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  All ({results.length})
                </button>
                <button
                  onClick={() => setActiveTab("airdrops")}
                  className={`px-3 py-1 rounded-lg text-sm transition-all ${
                    activeTab === "airdrops"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  Airdrops ({results.filter((r) => r.type === "airdrop").length})
                </button>
                <button
                  onClick={() => setActiveTab("articles")}
                  className={`px-3 py-1 rounded-lg text-sm transition-all ${
                    activeTab === "articles"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  Articles ({results.filter((r) => r.type === "article").length})
                </button>
              </div>
            )}

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto">
              {query.length < 2 && (
                <div className="p-8 text-center text-muted-foreground text-sm">
                  Type at least 2 characters to search...
                </div>
              )}

              {query.length >= 2 && !loading && filteredResults.length === 0 && (
                <div className="p-8 text-center text-muted-foreground text-sm">
                  No results found for "{query}"
                </div>
              )}

              {filteredResults.map((result) => (
                <Link
                  key={`${result.type}-${result.id}`}
                  to={result.url}
                  onClick={handleClose}
                  className="flex gap-4 p-4 hover:bg-white/5 transition-all border-b border-white/5 last:border-0"
                >
                  {result.image && (
                    <img
                      src={result.image}
                      alt=""
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-muted-foreground font-medium uppercase tracking-wide">
                        {result.type === "airdrop" ? "🎁 Airdrop" : "📚 Article"}
                      </span>
                      {result.category && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/20 text-primary font-medium">
                          {result.category}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-foreground truncate">
                      {result.title}
                    </h4>
                    {result.subtitle && (
                      <p className="text-xs text-muted-foreground truncate">{result.subtitle}</p>
                    )}
                    {result.excerpt && (
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                        {result.excerpt}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-white/10 text-[11px] text-muted-foreground">
              <span>Press ESC to close</span>
              <span>⌘K to open</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default GlobalSearch;
