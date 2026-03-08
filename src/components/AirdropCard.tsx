import { Star, Bookmark, Clock, Users, Gift, ExternalLink, Flame, Zap, Timer, Sparkles, Loader2 } from "lucide-react";
import { useState } from "react";
import { useBookmarks } from "@/hooks/useBookmarks";

export interface Airdrop {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  status: "live" | "ending-soon" | "new" | "hot";
  network: string;
  category: string;
  rating: number;
  reward: string;
  participants: string;
  timeRequired: string;
  featured?: boolean;
  taskLink?: string;
}

interface AirdropCardProps {
  airdrop: Airdrop;
  onDetails?: (airdrop: Airdrop) => void;
}

const statusConfig = {
  live: { label: "Live", icon: Zap, class: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
  "ending-soon": { label: "Ending Soon", icon: Timer, class: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
  new: { label: "New", icon: Sparkles, class: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  hot: { label: "Hot", icon: Flame, class: "bg-red-500/20 text-red-400 border-red-500/30" },
};

interface AirdropCardPropsWithIndex extends AirdropCardProps {
  index?: number;
  onDetails?: (airdrop: Airdrop) => void;
}

const AirdropCard = ({ airdrop, index = 0, onDetails }: AirdropCardPropsWithIndex) => {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [justBookmarked, setJustBookmarked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const bookmarked = isBookmarked(airdrop.id, 'airdrop');
  const status = statusConfig[airdrop.status];
  const StatusIcon = status.icon;

  const handleBookmark = () => {
    toggleBookmark(airdrop.id, 'airdrop');
    if (!bookmarked) {
      setJustBookmarked(true);
      setTimeout(() => setJustBookmarked(false), 300);
    }
  };

  const isLive = airdrop.status === "live";
  const isHttpImage = typeof airdrop.image === 'string' && airdrop.image.startsWith('http');
  const isEmoji = !isHttpImage && airdrop.image.length <= 4;

  return (
    <article 
      className="group relative glass-card card-premium overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_-5px_rgba(232,71,76,0.15),0_8px_30px_-5px_rgba(155,39,175,0.15)] hover:border-white/20 animate-fade-in-up opacity-0"
      style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
      aria-label={`${airdrop.name} airdrop - ${status.label}`}
    >
      {/* Featured Image */}
      <div className="relative h-44 overflow-hidden" aria-hidden="true">
        {/* Gradient background - always visible as base */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-purple-600/30 to-pink-600/30" />
        
        {/* Loading shimmer */}
        {isHttpImage && !imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-[length:200%_100%] animate-shimmer flex items-center justify-center">
            <Loader2 className="w-6 h-6 text-muted-foreground animate-spin" />
          </div>
        )}

        {/* HTTP Image with lazy loading and fade-in */}
        {isHttpImage && !imageError && (
          <img
            src={airdrop.image}
            alt={airdrop.name}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'
            }`}
          />
        )}

        {/* Emoji fallback */}
        {(isEmoji || imageError) && (
          <div className="absolute inset-0 flex items-center justify-center text-6xl transition-transform duration-500 group-hover:scale-110">
            {isEmoji ? airdrop.image : '🪂'}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        
        {/* Status Badge */}
        <div className={`absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${status.class} ${isLive ? 'animate-status-pulse' : ''}`}>
          <StatusIcon className={`w-3.5 h-3.5 ${isLive ? 'animate-pulse' : ''}`} aria-hidden="true" />
          {status.label}
        </div>

        {/* Bookmark Button */}
        <button
          onClick={handleBookmark}
          aria-label={bookmarked ? `Remove ${airdrop.name} from bookmarks` : `Bookmark ${airdrop.name}`}
          aria-pressed={bookmarked}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            bookmarked
              ? "bg-primary text-primary-foreground"
              : "bg-black/40 backdrop-blur-sm text-white/70 hover:text-white hover:bg-black/60"
          } ${justBookmarked ? 'animate-bookmark-pop' : ''}`}
        >
          <Bookmark className={`w-4 h-4 transition-all duration-300 ${bookmarked ? "fill-current" : ""}`} aria-hidden="true" />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title & Subtitle */}
        <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
          {airdrop.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-1">
          {airdrop.subtitle}
        </p>

        {/* Tags */}
        <div className="flex items-center gap-2 mb-4">
          <span className="px-2.5 py-1 bg-white/5 rounded-md text-xs text-muted-foreground">
            {airdrop.network}
          </span>
          <span className="px-2.5 py-1 bg-white/5 rounded-md text-xs text-muted-foreground">
            {airdrop.category}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < airdrop.rating
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-white/20"
              }`}
            />
          ))}
          <span className="ml-2 text-sm text-muted-foreground">
            ({airdrop.rating}.0)
          </span>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="text-center p-2 bg-white/5 rounded-lg">
            <Gift className="w-4 h-4 mx-auto mb-1 text-emerald-400" />
            <div className="text-xs text-muted-foreground">Reward</div>
            <div className="text-sm font-semibold">{airdrop.reward}</div>
          </div>
          <div className="text-center p-2 bg-white/5 rounded-lg">
            <Users className="w-4 h-4 mx-auto mb-1 text-blue-400" />
            <div className="text-xs text-muted-foreground">Joined</div>
            <div className="text-sm font-semibold">{airdrop.participants}</div>
          </div>
          <div className="text-center p-2 bg-white/5 rounded-lg">
            <Clock className="w-4 h-4 mx-auto mb-1 text-purple-400" />
            <div className="text-xs text-muted-foreground">Time</div>
            <div className="text-sm font-semibold">{airdrop.timeRequired}</div>
          </div>
        </div>

        {/* Buttons - min 44px touch targets */}
        <div className="flex gap-3">
          <button 
            onClick={() => onDetails?.(airdrop)}
            className="flex-1 min-h-[44px] py-2.5 glass-card text-sm font-medium hover:bg-white/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={`View details for ${airdrop.name}`}
          >
            Details
          </button>
          {airdrop.taskLink ? (
            <a 
              href={airdrop.taskLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[44px] py-2.5 glow-button text-sm flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] transition-transform"
              aria-label={`Join ${airdrop.name} airdrop`}
            >
              Join Now
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <button 
              disabled
              className="flex-1 min-h-[44px] py-2.5 bg-secondary text-muted-foreground text-sm flex items-center justify-center gap-2 rounded-lg cursor-not-allowed"
              aria-label="Task link coming soon"
            >
              Coming Soon
            </button>
          )}
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5" />
      </div>
    </article>
  );
};

export default AirdropCard;
