import { useState, useEffect } from "react";
import { fetchAirdrops } from "@/lib/airtable";
import AirdropModal from "@/components/AirdropModal";
import { AirtableAirdrop, mapRecord } from "@/hooks/useAirdrops";
import {
  Loader2,
  SearchX,
  ExternalLink,
  Clock,
  DollarSign,
  Users,
  Shield,
  Filter,
  Sparkles,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface AirdropRecord {
  id: string;
  Name?: string;
  Status?: string;
  Category?: string;
  "Reward Pool"?: string;
  Funding?: string;
  "Backed By"?: string;
  "Days Remaining"?: number;
  Logo?: Array<{ url: string }>;
  [key: string]: unknown;
}

const STATUS_OPTIONS = ["all", "Active", "Ended", "Upcoming"];
const CATEGORY_OPTIONS = ["all", "Free", "Paid", "Testnet"];

const statusClass: Record<string, string> = {
  Active: "status-active",
  Upcoming: "status-upcoming",
  Ended: "status-ended",
};

const AllAirdrops = () => {
  const [airdrops, setAirdrops] = useState<AirdropRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [selectedAirdrop, setSelectedAirdrop] = useState<AirtableAirdrop | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchAirdrops({ status, category });
        if (!cancelled) {
          setAirdrops(data);
        }
      } catch (err) {
        console.error("Failed to fetch airdrops:", err);
        if (!cancelled) {
          setAirdrops([]);
          setError("Failed to load airdrops. Please try again later.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [status, category]);

  const logoUrl = (a: AirdropRecord) =>
    a.Logo?.[0]?.url ?? "/placeholder.svg";

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Page heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
            All Airdrops
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            Browse, filter, and discover the latest crypto airdrops.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-8 justify-center">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </div>

          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-40 glass-card border-white/10">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s === "all" ? "All Statuses" : s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-40 glass-card border-white/10">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORY_OPTIONS.map((c) => (
                <SelectItem key={c} value={c}>
                  {c === "all" ? "All Categories" : c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-muted-foreground">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="text-sm">Fetching airdrops…</span>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-muted-foreground">
            <SearchX className="w-10 h-10" />
            <p className="text-lg font-medium">Something went wrong</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && airdrops.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-muted-foreground">
            <SearchX className="w-10 h-10" />
            <p className="text-lg font-medium">No airdrops found</p>
            <p className="text-sm">Try adjusting your filters.</p>
          </div>
        )}

        {/* Grid */}
        {!loading && !error && airdrops.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {airdrops.map((a, i) => (
              <article
                key={a.id}
                className="group glass-card card-premium overflow-hidden animate-fade-in-up opacity-0"
                style={{ animationDelay: `${i * 80}ms`, animationFillMode: "forwards" }}
              >
                {/* Top section */}
                <div className="flex items-center gap-4 p-5 pb-3">
                  <img
                    src={logoUrl(a)}
                    alt={a.Name ?? "Project logo"}
                    className="w-12 h-12 rounded-xl object-cover bg-muted"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-base truncate group-hover:text-primary transition-colors">
                      {a.Name ?? "Unnamed"}
                    </h3>
                    {a.Status && (
                      <span className={`status-badge mt-1 inline-block ${statusClass[a.Status] ?? "status-ended"}`}>
                        {a.Status}
                      </span>
                    )}
                  </div>
                </div>

                {/* Info rows */}
                <div className="px-5 space-y-2 text-sm">
                  {a.Category && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>Category:</span>
                      <span className="ml-auto font-medium text-foreground">{a.Category}</span>
                    </div>
                  )}
                  {a["Reward Pool"] && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <DollarSign className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Reward Pool:</span>
                      <span className="ml-auto font-medium text-foreground">{a["Reward Pool"]}</span>
                    </div>
                  )}
                  {a.Funding && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>Funding:</span>
                      <span className="ml-auto font-medium text-foreground">{a.Funding}</span>
                    </div>
                  )}
                  {a["Backed By"] && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Shield className="w-4 h-4 text-yellow-400 shrink-0" />
                      <span>Backed By:</span>
                      <span className="ml-auto font-medium text-foreground truncate max-w-[140px]">{a["Backed By"]}</span>
                    </div>
                  )}
                  {a["Days Remaining"] !== undefined && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                      <span>Days Left:</span>
                      <span className="ml-auto font-medium text-foreground">{a["Days Remaining"]}</span>
                    </div>
                  )}
                </div>

                {/* CTA */}
                <div className="p-5 pt-4">
                  <button
                    onClick={() => setSelectedAirdrop(mapRecord(a as unknown as Record<string, unknown>))}
                    className="glow-button w-full min-h-[44px] flex items-center justify-center gap-2 text-sm"
                  >
                    View Details
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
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

export default AllAirdrops;
