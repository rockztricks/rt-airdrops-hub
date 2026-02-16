import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { AirtableService } from "@/lib/airtable-service";
import { useBookmarks } from "@/hooks/useBookmarks";
import SocialShare from "@/components/SocialShare";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Loader2,
  ArrowLeft,
  ExternalLink,
  Clock,
  DollarSign,
  Users,
  Shield,
  Sparkles,
  CalendarDays,
  AlertTriangle,
  Bookmark,
  Tag,
  CheckCircle2,
  Share2,
} from "lucide-react";

interface AirdropRecord {
  id: string;
  Name?: string;
  Status?: string;
  Category?: string;
  Description?: string;
  "Reward Pool"?: string;
  Funding?: string;
  "Backed By"?: string;
  "Days Remaining"?: number;
  "Start Date"?: string;
  "End Date"?: string;
  Requirements?: string;
  Tags?: string[];
  "Task Link"?: string;
  Logo?: Array<{ url: string }>;
  [key: string]: unknown;
}

const statusClass: Record<string, string> = {
  Active: "status-active",
  Upcoming: "status-upcoming",
  Ended: "status-ended",
};

const AirdropDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [airdrop, setAirdrop] = useState<AirdropRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const bookmarked = id ? isBookmarked(id, "airdrop") : false;

  useEffect(() => {
    if (!id) {
      setError(true);
      setLoading(false);
      return;
    }
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError(false);
      const data = await AirtableService.fetchSingleAirdrop(id);
      if (!cancelled) {
        if (data) {
          setAirdrop(data);
        } else {
          setError(true);
        }
        setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [id]);

  const logoUrl = airdrop?.Logo?.[0]?.url ?? "/placeholder.svg";
  const daysRemaining = airdrop?.["Days Remaining"];
  const isUrgent = typeof daysRemaining === "number" && daysRemaining > 0 && daysRemaining <= 7;
  const requirementsList = airdrop?.Requirements
    ? airdrop.Requirements.split("\n").filter(Boolean)
    : [];
  const tags = airdrop?.Tags ?? [];
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex flex-col items-center justify-center py-32 gap-3 text-muted-foreground">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <span className="text-sm">Loading airdrop…</span>
        </div>
        <Footer />
      </div>
    );
  }

  // Error / Not found
  if (error || !airdrop) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex flex-col items-center justify-center py-32 gap-4 text-muted-foreground">
          <AlertTriangle className="w-10 h-10 text-destructive" />
          <p className="text-lg font-medium">Airdrop not found</p>
          <Link to="/airdrops" className="glow-button px-6 py-2 text-sm flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to All Airdrops
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Back link */}
        <Link
          to="/airdrops"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Airdrops
        </Link>

        {/* Urgency banner */}
        {isUrgent && (
          <div className="mb-6 flex items-center gap-3 px-4 py-3 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm font-medium animate-fade-in-up">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            Only {daysRemaining} day{daysRemaining !== 1 ? "s" : ""} remaining — act fast!
          </div>
        )}

        {/* Main card */}
        <article className="glass-card card-premium overflow-hidden animate-fade-in-up">
          {/* Header section */}
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5 border-b border-white/5">
            <img
              src={logoUrl}
              alt={airdrop.Name ?? "Logo"}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover bg-muted shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-2xl sm:text-3xl font-bold">{airdrop.Name ?? "Unnamed"}</h1>
                {airdrop.Status && (
                  <span className={`status-badge ${statusClass[airdrop.Status] ?? "status-ended"}`}>
                    {airdrop.Status}
                  </span>
                )}
              </div>
              {airdrop.Description && (
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  {airdrop.Description}
                </p>
              )}
            </div>
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 sm:p-8 border-b border-white/5">
            {airdrop.Category && (
              <InfoRow icon={<Sparkles className="w-4 h-4 text-purple-400" />} label="Category" value={airdrop.Category} />
            )}
            {airdrop["Reward Pool"] && (
              <InfoRow icon={<DollarSign className="w-4 h-4 text-emerald-400" />} label="Reward Pool" value={airdrop["Reward Pool"]} />
            )}
            {airdrop.Funding && (
              <InfoRow icon={<Users className="w-4 h-4 text-blue-400" />} label="Funding" value={airdrop.Funding} />
            )}
            {airdrop["Backed By"] && (
              <InfoRow icon={<Shield className="w-4 h-4 text-yellow-400" />} label="Backed By" value={airdrop["Backed By"]} />
            )}
            {airdrop["Start Date"] && (
              <InfoRow icon={<CalendarDays className="w-4 h-4 text-cyan-400" />} label="Start Date" value={airdrop["Start Date"]} />
            )}
            {airdrop["End Date"] && (
              <InfoRow icon={<CalendarDays className="w-4 h-4 text-orange-400" />} label="End Date" value={airdrop["End Date"]} />
            )}
            {daysRemaining !== undefined && (
              <InfoRow icon={<Clock className="w-4 h-4 text-orange-400" />} label="Days Remaining" value={String(daysRemaining)} />
            )}
          </div>

          {/* Requirements */}
          {requirementsList.length > 0 && (
            <div className="p-6 sm:p-8 border-b border-white/5">
              <h2 className="text-lg font-semibold mb-3">Requirements</h2>
              <ul className="space-y-2">
                {requirementsList.map((req, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tags */}
          {tags.length > 0 && (
            <div className="p-6 sm:p-8 border-b border-white/5">
              <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Tag className="w-4 h-4" /> Tags
              </h2>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {airdrop["Task Link"] && (
              <a
                href={airdrop["Task Link"] as string}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-button min-h-[44px] flex items-center justify-center gap-2 text-sm flex-1"
              >
                Participate Now
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            <button
              onClick={() => id && toggleBookmark(id, "airdrop")}
              className={`min-h-[44px] px-5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all border ${
                bookmarked
                  ? "bg-primary/20 border-primary/40 text-primary"
                  : "glass-card border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-current" : ""}`} />
              {bookmarked ? "Bookmarked" : "Bookmark"}
            </button>

            <button
              onClick={() => setShowShare((s) => !s)}
              className="min-h-[44px] px-5 glass-card border border-white/10 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:border-white/20 transition-all flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>

          {/* Share panel */}
          {showShare && (
            <div className="px-6 sm:px-8 pb-6 animate-fade-in-up">
              <SocialShare url={pageUrl} title={airdrop.Name ?? "Airdrop"} description={airdrop.Description} />
            </div>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
};

const InfoRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex items-center gap-3 text-sm">
    <span className="shrink-0">{icon}</span>
    <span className="text-muted-foreground">{label}:</span>
    <span className="ml-auto font-medium text-foreground truncate max-w-[180px]">{value}</span>
  </div>
);

export default AirdropDetail;
