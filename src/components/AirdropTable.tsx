import { Star, Bookmark, ExternalLink, ChevronUp, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Airdrop } from "./AirdropCard";
import { useBookmarks } from "@/hooks/useBookmarks";
import { HighlightMatch } from "./SearchBar";
import { SortOption } from "@/hooks/useFilters";

interface AirdropTableProps {
  airdrops: Airdrop[];
  searchQuery?: string;
  sortBy: SortOption;
  onSort: (sort: SortOption) => void;
}

type Column = {
  key: string;
  label: string;
  sortAsc?: SortOption;
  sortDesc?: SortOption;
  className?: string;
};

const columns: Column[] = [
  { key: 'name', label: 'Name', sortAsc: 'name-az', sortDesc: 'name-za', className: 'text-left' },
  { key: 'status', label: 'Status', className: 'text-center' },
  { key: 'network', label: 'Network', className: 'text-left hidden md:table-cell' },
  { key: 'category', label: 'Category', className: 'text-left hidden lg:table-cell' },
  { key: 'reward', label: 'Reward', sortAsc: 'reward-low', sortDesc: 'reward-high', className: 'text-right' },
  { key: 'participants', label: 'Participants', sortAsc: 'participants-low', sortDesc: 'participants-high', className: 'text-right hidden md:table-cell' },
  { key: 'rating', label: 'Rating', sortAsc: 'rating-low', sortDesc: 'rating-high', className: 'text-center hidden sm:table-cell' },
  { key: 'actions', label: '', className: 'text-right' },
];

const statusColors = {
  live: 'bg-emerald-500/20 text-emerald-400',
  'ending-soon': 'bg-orange-500/20 text-orange-400',
  new: 'bg-blue-500/20 text-blue-400',
  hot: 'bg-red-500/20 text-red-400',
};

const statusLabels = {
  live: 'Live',
  'ending-soon': 'Ending',
  new: 'New',
  hot: 'Hot',
};

const AirdropTable = ({ airdrops, searchQuery, sortBy, onSort }: AirdropTableProps) => {
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const handleSort = (column: Column) => {
    if (!column.sortAsc || !column.sortDesc) return;
    
    // Toggle between asc/desc
    if (sortBy === column.sortDesc) {
      onSort(column.sortAsc);
    } else {
      onSort(column.sortDesc);
    }
  };

  const getSortIcon = (column: Column) => {
    if (!column.sortAsc) return null;
    if (sortBy === column.sortAsc) return <ChevronUp className="w-4 h-4" />;
    if (sortBy === column.sortDesc) return <ChevronDown className="w-4 h-4" />;
    return <ChevronDown className="w-4 h-4 opacity-30" />;
  };

  return (
    <div className="glass-card overflow-hidden animate-fade-in">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              {columns.map(col => (
                <th 
                  key={col.key}
                  className={`px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider ${col.className || ''}`}
                >
                  {col.sortAsc ? (
                    <button
                      onClick={() => handleSort(col)}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      {col.label}
                      {getSortIcon(col)}
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {airdrops.map((airdrop, index) => {
              const bookmarked = isBookmarked(airdrop.id, 'airdrop');
              
              return (
                <tr 
                  key={airdrop.id}
                  className="hover:bg-white/5 transition-colors animate-fade-in opacity-0"
                  style={{ animationDelay: `${index * 30}ms`, animationFillMode: 'forwards' }}
                >
                  {/* Name */}
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600/30 via-purple-600/30 to-pink-600/30 flex items-center justify-center shrink-0">
                        {typeof airdrop.image === 'string' && airdrop.image.startsWith('http') ? (
                          <img 
                            src={airdrop.image} 
                            alt=""
                            className="w-full h-full object-cover rounded-lg"
                            loading="lazy"
                          />
                        ) : (
                          <span className="text-lg">{airdrop.image || '🪂'}</span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium truncate">
                          {searchQuery ? (
                            <HighlightMatch text={airdrop.name} query={searchQuery} />
                          ) : (
                            airdrop.name
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground truncate max-w-[200px]">
                          {airdrop.subtitle}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-4 text-center">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[airdrop.status]}`}>
                      {statusLabels[airdrop.status]}
                    </span>
                  </td>

                  {/* Network */}
                  <td className="px-4 py-4 text-sm text-muted-foreground hidden md:table-cell">
                    {airdrop.network}
                  </td>

                  {/* Category */}
                  <td className="px-4 py-4 text-sm text-muted-foreground hidden lg:table-cell">
                    {airdrop.category}
                  </td>

                  {/* Reward */}
                  <td className="px-4 py-4 text-right">
                    <span className="text-emerald-400 font-medium">{airdrop.reward}</span>
                  </td>

                  {/* Participants */}
                  <td className="px-4 py-4 text-right text-sm text-muted-foreground hidden md:table-cell">
                    {airdrop.participants}
                  </td>

                  {/* Rating */}
                  <td className="px-4 py-4 hidden sm:table-cell">
                    <div className="flex items-center justify-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3 h-3 ${i < airdrop.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`} 
                        />
                      ))}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => toggleBookmark(airdrop.id, 'airdrop')}
                        className={`p-2 rounded-lg transition-colors ${
                          bookmarked 
                            ? 'bg-primary/20 text-primary' 
                            : 'text-muted-foreground hover:text-foreground hover:bg-white/10'
                        }`}
                        aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
                      >
                        <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
                      </button>
                      <button aria-label="View airdrop details" className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {airdrops.length === 0 && (
        <div className="p-8 text-center text-muted-foreground">
          No airdrops found matching your criteria
        </div>
      )}
    </div>
  );
};

export default AirdropTable;
