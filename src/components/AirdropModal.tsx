import { useEffect } from "react";
import { X, Star, CheckCircle2, ExternalLink, Bookmark, BookmarkCheck, Zap, DollarSign, Shield, Calendar, Eye, Clock, Tag } from "lucide-react";
import { AirtableAirdrop } from "@/hooks/useAirdrops";
import { useBookmarks } from "@/hooks/useBookmarks";

interface AirdropModalProps {
  airdrop: AirtableAirdrop;
  onClose: () => void;
}

const formatDate = (dateStr?: string) => {
  if (!dateStr) return null;
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
};

const daysUntil = (dateStr?: string) => {
  if (!dateStr) return null;
  try {
    const diff = new Date(dateStr).getTime() - Date.now();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  } catch {
    return null;
  }
};

const statusLabel: Record<string, string> = {
  active: "Live",
  upcoming: "Upcoming",
  "ending-soon": "Ending Soon",
  ended: "Ended",
};

const statusClass: Record<string, string> = {
  active: "status-active",
  upcoming: "status-upcoming",
  "ending-soon": "bg-orange-500/20 text-orange-400 border border-orange-500/30",
  ended: "status-ended",
};

const AirdropModal = ({ airdrop, onClose }: AirdropModalProps) => {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const bookmarked = isBookmarked(airdrop.id, "airdrop");
  const daysLeft = daysUntil(airdrop.endDate);
  const isUrgent = daysLeft !== null && daysLeft > 0 && daysLeft <= 7;

  // Lock body scroll & ESC key
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 animate-fade-in"
      style={{ backdropFilter: "blur(8px)" }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80"
        onClick={onClose}
        aria-hidden
      />

      {/* Modal card */}
      <div
        className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto glass-card border border-white/10 rounded-2xl shadow-2xl animate-scale-in scrollbar-hide"
        style={{ animationDuration: "0.25s" }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-black/40 hover:bg-white/10 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Featured image banner */}
        {typeof airdrop.image === "string" &&
          airdrop.image !== "/placeholder.svg" && (
            <div className="w-full h-40 overflow-hidden rounded-t-2xl">
              <img
                src={airdrop.image}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          )}

        <div className="p-5 sm:p-6 space-y-5">
          {/* Header */}
          <div className="flex items-start gap-4">
            <img
              src={
                typeof airdrop.image === "string"
                  ? airdrop.image
                  : "/placeholder.svg"
              }
              alt={airdrop.name}
              className="w-14 h-14 rounded-xl object-cover bg-muted shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl font-bold text-foreground">
                  {airdrop.name}
                </h2>
                {airdrop.verified && (
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                )}
              </div>

              {/* Badges row */}
              <div className="flex flex-wrap gap-2 mt-2">
                <span
                  className={`status-badge text-[10px] ${statusClass[airdrop.status] ?? "status-ended"}`}
                >
                  {statusLabel[airdrop.status] ?? airdrop.status}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {airdrop.category}
                </span>
                {airdrop.network && airdrop.network !== "Unknown" && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    {airdrop.network}
                  </span>
                )}
              </div>

              {/* Rating */}
              {airdrop.rating > 0 && (
                <div className="flex items-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${i < airdrop.rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground/30"}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          {airdrop.description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {airdrop.description}
            </p>
          )}

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="glass-card rounded-lg p-3 text-center">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                Reward
              </p>
              <p className="text-sm font-bold text-foreground truncate">
                {airdrop.reward}
              </p>
            </div>
            <div className="glass-card rounded-lg p-3 text-center">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                Participants
              </p>
              <p className="text-sm font-bold text-foreground truncate">
                {airdrop.participants}
              </p>
            </div>
            <div className="glass-card rounded-lg p-3 text-center">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                Time
              </p>
              <p className="text-sm font-bold text-foreground truncate">
                {airdrop.timeRequired}
              </p>
            </div>
          </div>

          {/* Info rows */}
          <div className="space-y-2.5 text-sm">
            {airdrop.funding && (
              <div className="flex items-center gap-3 text-muted-foreground">
                <DollarSign className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Funding Raised</span>
                <span className="ml-auto font-medium text-foreground">
                  {airdrop.funding}
                </span>
              </div>
            )}
            {airdrop.backedBy && (
              <div className="flex items-center gap-3 text-muted-foreground">
                <Shield className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>Backed By</span>
                <span className="ml-auto font-medium text-foreground text-right max-w-[180px] truncate">
                  {airdrop.backedBy}
                </span>
              </div>
            )}
            {airdrop.startDate && (
              <div className="flex items-center gap-3 text-muted-foreground">
                <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Start Date</span>
                <span className="ml-auto font-medium text-foreground">
                  {formatDate(airdrop.startDate)}
                </span>
              </div>
            )}
            {airdrop.endDate && (
              <div className="flex items-center gap-3 text-muted-foreground">
                <Calendar className="w-4 h-4 text-orange-400 shrink-0" />
                <span>End Date</span>
                <span className="ml-auto font-medium text-foreground">
                  {formatDate(airdrop.endDate)}
                </span>
              </div>
            )}
            {(airdrop.views ?? 0) > 0 && (
              <div className="flex items-center gap-3 text-muted-foreground">
                <Eye className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Views</span>
                <span className="ml-auto font-medium text-foreground">
                  {airdrop.views?.toLocaleString()}
                </span>
              </div>
            )}
            {airdrop.dateAdded && (
              <div className="flex items-center gap-3 text-muted-foreground">
                <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                <span>Date Added</span>
                <span className="ml-auto font-medium text-foreground">
                  {formatDate(airdrop.dateAdded)}
                </span>
              </div>
            )}
          </div>

          {/* Requirements */}
          {airdrop.requirements && airdrop.requirements.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2">
                How to Participate
              </h3>
              <div className="space-y-2">
                {airdrop.requirements.map((req, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {airdrop.tags && airdrop.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {airdrop.tags.map((tag, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-secondary text-muted-foreground border border-white/5"
                >
                  <Tag className="w-3 h-3" />
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Blog post link */}
          {airdrop.blogPostLink && (
            <a
              href={airdrop.blogPostLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-white/10 bg-secondary/50 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
            >
              Read Full Guide
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {/* Urgency banner */}
          {isUrgent && (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-300 text-sm font-medium">
              <Zap className="w-4 h-4 shrink-0" />
              Ending in {daysLeft} day{daysLeft !== 1 ? "s" : ""} — act fast!
            </div>
          )}

          {/* Action buttons – sticky */}
          <div className="flex gap-3 pt-1 sticky bottom-0 bg-card/90 backdrop-blur-sm -mx-5 sm:-mx-6 px-5 sm:px-6 pb-5 sm:pb-6 -mb-5 sm:-mb-6">
            {airdrop.taskLink ? (
              <a
                href={airdrop.taskLink}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-button flex-1 min-h-[44px] flex items-center justify-center gap-2 text-sm rounded-lg"
              >
                Join Now
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <button
                disabled
                className="flex-1 min-h-[44px] flex items-center justify-center gap-2 text-sm rounded-lg bg-secondary text-muted-foreground cursor-not-allowed"
              >
                Coming Soon
              </button>
            )}
            <button
              onClick={() => toggleBookmark(airdrop.id, "airdrop")}
              className={`min-h-[44px] px-4 rounded-lg border transition-colors flex items-center gap-2 text-sm font-medium ${
                bookmarked
                  ? "border-purple-500/40 bg-purple-500/15 text-purple-300"
                  : "border-white/10 bg-secondary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {bookmarked ? (
                <BookmarkCheck className="w-4 h-4" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
              {bookmarked ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AirdropModal;
