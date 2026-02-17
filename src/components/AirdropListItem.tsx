import { Star, Bookmark, Clock, Users, Gift, ExternalLink, Shield } from "lucide-react";
import { Airdrop } from "./AirdropCard";
import { useBookmarks } from "@/hooks/useBookmarks";
import { HighlightMatch } from "./SearchBar";

interface AirdropListItemProps {
  airdrop: Airdrop;
  searchQuery?: string;
  index?: number;
}

const statusColors = {
  live: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'ending-soon': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  new: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  hot: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const statusLabels = {
  live: 'Live',
  'ending-soon': 'Ending Soon',
  new: 'New',
  hot: 'Hot',
};

const AirdropListItem = ({ airdrop, searchQuery, index = 0 }: AirdropListItemProps) => {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(airdrop.id, 'airdrop');

  return (
    <article 
      className="glass-card p-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-white/5 transition-all animate-fade-in-up opacity-0"
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
    >
      {/* Image/Icon */}
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600/30 via-purple-600/30 to-pink-600/30 flex items-center justify-center shrink-0">
        {typeof airdrop.image === 'string' && airdrop.image.startsWith('http') ? (
          <img 
            src={airdrop.image} 
            alt={airdrop.name}
            className="w-full h-full object-cover rounded-xl"
            loading="lazy"
          />
        ) : (
          <span className="text-2xl">{airdrop.image || '🪂'}</span>
        )}
      </div>

      {/* Main info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-bold text-lg truncate">
            {searchQuery ? (
              <HighlightMatch text={airdrop.name} query={searchQuery} />
            ) : (
              airdrop.name
            )}
          </h3>
          {airdrop.featured && (
            <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
          )}
          <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${statusColors[airdrop.status]}`}>
            {statusLabels[airdrop.status]}
          </span>
        </div>
        <p className="text-muted-foreground text-sm line-clamp-1">
          {searchQuery ? (
            <HighlightMatch text={airdrop.subtitle} query={searchQuery} />
          ) : (
            airdrop.subtitle
          )}
        </p>
        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
          <span className="px-2 py-0.5 bg-white/5 rounded">{airdrop.network}</span>
          <span className="px-2 py-0.5 bg-white/5 rounded">{airdrop.category}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-6 text-sm shrink-0">
        <div className="text-center">
          <div className="flex items-center gap-1 text-emerald-400">
            <Gift className="w-4 h-4" />
            <span className="font-semibold">{airdrop.reward}</span>
          </div>
          <span className="text-xs text-muted-foreground">Reward</span>
        </div>
        <div className="text-center hidden md:block">
          <div className="flex items-center gap-1 text-blue-400">
            <Users className="w-4 h-4" />
            <span className="font-semibold">{airdrop.participants}</span>
          </div>
          <span className="text-xs text-muted-foreground">Joined</span>
        </div>
        <div className="text-center hidden lg:block">
          <div className="flex items-center gap-1 text-purple-400">
            <Clock className="w-4 h-4" />
            <span className="font-semibold">{airdrop.timeRequired}</span>
          </div>
          <span className="text-xs text-muted-foreground">Time</span>
        </div>
        <div className="hidden sm:flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-3.5 h-3.5 ${i < airdrop.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`} 
            />
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={() => toggleBookmark(airdrop.id, 'airdrop')}
          className={`p-2.5 rounded-lg transition-colors min-w-[44px] min-h-[44px] ${
            bookmarked 
              ? 'bg-primary/20 text-primary' 
              : 'bg-white/5 text-muted-foreground hover:text-foreground hover:bg-white/10'
          }`}
          aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
        >
          <Bookmark className={`w-5 h-5 ${bookmarked ? 'fill-current' : ''}`} />
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 glow-button text-sm min-h-[44px]">
          Join
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};

export default AirdropListItem;
