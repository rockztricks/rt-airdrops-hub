import { useState } from 'react';
import { 
  SlidersHorizontal, X, Check, ChevronDown, ChevronUp,
  Sparkles, Flame, Timer, Zap, Shield
} from 'lucide-react';
import { 
  FilterState, 
  STATUS_OPTIONS, 
  NETWORK_OPTIONS, 
  CATEGORY_OPTIONS,
  DEADLINE_OPTIONS,
} from '@/hooks/useFilters';
import { Slider } from '@/components/ui/slider';

interface FilterPanelProps {
  filters: FilterState;
  onUpdateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onToggleArrayFilter: (key: 'categories' | 'statuses' | 'networks', value: string) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  activeFilterCount: number;
}

const FilterPanel = ({
  filters,
  onUpdateFilter,
  onToggleArrayFilter,
  onClearFilters,
  hasActiveFilters,
  activeFilterCount,
}: FilterPanelProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['categories', 'status']));

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(section)) {
        next.delete(section);
      } else {
        next.add(section);
      }
      return next;
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'live': return Zap;
      case 'ending-soon': return Timer;
      case 'new': return Sparkles;
      case 'hot': return Flame;
      default: return Sparkles;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'emerald';
      case 'ending-soon': return 'orange';
      case 'new': return 'blue';
      case 'hot': return 'red';
      default: return 'gray';
    }
  };

  return (
    <div className="glass-card overflow-hidden">
      {/* Toggle Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors min-h-[48px]"
        aria-expanded={isExpanded}
        aria-controls="filter-content"
      >
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="w-5 h-5 text-muted-foreground" />
          <span className="font-medium">Filters</span>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-medium rounded-full">
              {activeFilterCount} active
            </span>
          )}
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        )}
      </button>

      {/* Filter Content */}
      {isExpanded && (
        <div id="filter-content" className="border-t border-white/10 p-4 space-y-6 animate-fade-in">
          {/* Categories */}
          <FilterSection 
            title="Category" 
            isExpanded={expandedSections.has('categories')}
            onToggle={() => toggleSection('categories')}
          >
            <div className="flex flex-wrap gap-2">
              {CATEGORY_OPTIONS.map(cat => (
                <FilterChip
                  key={cat}
                  label={cat}
                  isActive={filters.categories.includes(cat.toLowerCase())}
                  onClick={() => onToggleArrayFilter('categories', cat.toLowerCase())}
                />
              ))}
            </div>
          </FilterSection>

          {/* Status */}
          <FilterSection 
            title="Status" 
            isExpanded={expandedSections.has('status')}
            onToggle={() => toggleSection('status')}
          >
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map(status => {
                const Icon = getStatusIcon(status.value);
                const color = getStatusColor(status.value);
                return (
                  <FilterChip
                    key={status.value}
                    label={status.label}
                    icon={<Icon className="w-3.5 h-3.5" />}
                    isActive={filters.statuses.includes(status.value)}
                    onClick={() => onToggleArrayFilter('statuses', status.value)}
                    color={color}
                  />
                );
              })}
            </div>
          </FilterSection>

          {/* Networks */}
          <FilterSection 
            title="Network" 
            isExpanded={expandedSections.has('networks')}
            onToggle={() => toggleSection('networks')}
          >
            <div className="flex flex-wrap gap-2">
              {NETWORK_OPTIONS.map(network => (
                <FilterChip
                  key={network}
                  label={network}
                  isActive={filters.networks.includes(network.toLowerCase())}
                  onClick={() => onToggleArrayFilter('networks', network.toLowerCase())}
                />
              ))}
            </div>
          </FilterSection>

          {/* Reward Range */}
          <FilterSection 
            title={`Reward: $${filters.rewardMin} - $${filters.rewardMax}${filters.rewardMax >= 5000 ? '+' : ''}`}
            isExpanded={expandedSections.has('reward')}
            onToggle={() => toggleSection('reward')}
          >
            <div className="pt-2 px-2">
              <Slider
                value={[filters.rewardMin, filters.rewardMax]}
                min={0}
                max={5000}
                step={100}
                onValueChange={([min, max]) => {
                  onUpdateFilter('rewardMin', min);
                  onUpdateFilter('rewardMax', max);
                }}
                className="w-full"
              />
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>$0</span>
                <span>$5,000+</span>
              </div>
            </div>
          </FilterSection>

          {/* Deadline */}
          <FilterSection 
            title="Deadline" 
            isExpanded={expandedSections.has('deadline')}
            onToggle={() => toggleSection('deadline')}
          >
            <div className="flex flex-wrap gap-2">
              {DEADLINE_OPTIONS.map(option => (
                <FilterChip
                  key={option.value}
                  label={option.label}
                  isActive={filters.deadlineFilter === option.value}
                  onClick={() => onUpdateFilter('deadlineFilter', option.value as FilterState['deadlineFilter'])}
                />
              ))}
            </div>
          </FilterSection>

          {/* Additional Options */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <label className="flex items-center gap-3 cursor-pointer min-h-[44px]">
              <div 
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                  filters.verifiedOnly 
                    ? 'bg-primary border-primary' 
                    : 'border-white/30 hover:border-white/50'
                }`}
                onClick={() => onUpdateFilter('verifiedOnly', !filters.verifiedOnly)}
              >
                {filters.verifiedOnly && <Check className="w-3 h-3 text-primary-foreground" />}
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-sm">Verified only</span>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer min-h-[44px]">
              <div 
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                  filters.bookmarkedOnly 
                    ? 'bg-primary border-primary' 
                    : 'border-white/30 hover:border-white/50'
                }`}
                onClick={() => onUpdateFilter('bookmarkedOnly', !filters.bookmarkedOnly)}
              >
                {filters.bookmarkedOnly && <Check className="w-3 h-3 text-primary-foreground" />}
              </div>
              <span className="text-sm">My bookmarks only</span>
            </label>
          </div>

          {/* Clear All */}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="w-full py-3 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors flex items-center justify-center gap-2 min-h-[44px]"
            >
              <X className="w-4 h-4" />
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
};

// Collapsible section component
const FilterSection = ({ 
  title, 
  isExpanded, 
  onToggle, 
  children 
}: { 
  title: string; 
  isExpanded: boolean; 
  onToggle: () => void;
  children: React.ReactNode;
}) => (
  <div>
    <button
      onClick={onToggle}
      className="flex items-center justify-between w-full text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
    >
      <span>{title}</span>
      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
    </button>
    {isExpanded && <div className="mt-2">{children}</div>}
  </div>
);

// Filter chip component
const FilterChip = ({ 
  label, 
  isActive, 
  onClick,
  icon,
  color = 'primary',
}: { 
  label: string; 
  isActive: boolean; 
  onClick: () => void;
  icon?: React.ReactNode;
  color?: string;
}) => {
  const colorClasses = {
    primary: isActive ? 'bg-primary/20 text-primary border-primary/30' : '',
    emerald: isActive ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : '',
    orange: isActive ? 'bg-orange-500/20 text-orange-400 border-orange-500/30' : '',
    blue: isActive ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' : '',
    red: isActive ? 'bg-red-500/20 text-red-400 border-red-500/30' : '',
  };

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm border transition-all min-h-[36px] active:scale-95 ${
        isActive 
          ? colorClasses[color as keyof typeof colorClasses] || colorClasses.primary
          : 'border-white/10 text-muted-foreground hover:bg-white/5 hover:text-foreground'
      }`}
      aria-pressed={isActive}
    >
      {icon}
      {label}
      {isActive && <Check className="w-3 h-3 ml-1" />}
    </button>
  );
};

export default FilterPanel;
