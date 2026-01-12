import { useState, useCallback, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export type SortOption = 
  | 'newest' | 'oldest' 
  | 'reward-high' | 'reward-low'
  | 'participants-high' | 'participants-low'
  | 'deadline-soon' | 'deadline-later'
  | 'rating-high' | 'rating-low'
  | 'name-az' | 'name-za';

export type ViewMode = 'grid' | 'list' | 'table';

export interface FilterState {
  search: string;
  categories: string[];
  statuses: string[];
  networks: string[];
  rewardMin: number;
  rewardMax: number;
  verifiedOnly: boolean;
  deadlineFilter: 'all' | '1week' | '1month' | '3months';
  bookmarkedOnly: boolean;
  sortBy: SortOption;
  viewMode: ViewMode;
}

const DEFAULT_FILTERS: FilterState = {
  search: '',
  categories: [],
  statuses: [],
  networks: [],
  rewardMin: 0,
  rewardMax: 5000,
  verifiedOnly: false,
  deadlineFilter: 'all',
  bookmarkedOnly: false,
  sortBy: 'newest',
  viewMode: 'grid',
};

const VIEW_MODE_KEY = 'rt-airdrops-view-mode';

// Safe localStorage access
const getSavedViewMode = (): ViewMode => {
  try {
    const saved = localStorage.getItem(VIEW_MODE_KEY);
    if (saved === 'grid' || saved === 'list' || saved === 'table') {
      return saved;
    }
  } catch {
    // localStorage not available
  }
  return 'grid';
};

export const useFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize with defaults first, then hydrate from URL/localStorage
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  // Hydrate filters from URL params and localStorage on mount
  useEffect(() => {
    if (isInitialized) return;
    
    const savedViewMode = getSavedViewMode();
    
    setFilters({
      search: searchParams.get('search') || '',
      categories: searchParams.get('categories')?.split(',').filter(Boolean) || [],
      statuses: searchParams.get('statuses')?.split(',').filter(Boolean) || [],
      networks: searchParams.get('networks')?.split(',').filter(Boolean) || [],
      rewardMin: parseInt(searchParams.get('rewardMin') || '0', 10),
      rewardMax: parseInt(searchParams.get('rewardMax') || '5000', 10),
      verifiedOnly: searchParams.get('verified') === 'true',
      deadlineFilter: (searchParams.get('deadline') as FilterState['deadlineFilter']) || 'all',
      bookmarkedOnly: searchParams.get('bookmarked') === 'true',
      sortBy: (searchParams.get('sort') as SortOption) || 'newest',
      viewMode: savedViewMode,
    });
    
    setIsInitialized(true);
  }, [searchParams, isInitialized]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 300);
    return () => clearTimeout(timer);
  }, [filters.search]);

  // Sync filters to URL params (only after initialization)
  useEffect(() => {
    if (!isInitialized) return;
    
    const params = new URLSearchParams();
    
    if (filters.search) params.set('search', filters.search);
    if (filters.categories.length) params.set('categories', filters.categories.join(','));
    if (filters.statuses.length) params.set('statuses', filters.statuses.join(','));
    if (filters.networks.length) params.set('networks', filters.networks.join(','));
    if (filters.rewardMin > 0) params.set('rewardMin', String(filters.rewardMin));
    if (filters.rewardMax < 5000) params.set('rewardMax', String(filters.rewardMax));
    if (filters.verifiedOnly) params.set('verified', 'true');
    if (filters.deadlineFilter !== 'all') params.set('deadline', filters.deadlineFilter);
    if (filters.bookmarkedOnly) params.set('bookmarked', 'true');
    if (filters.sortBy !== 'newest') params.set('sort', filters.sortBy);

    setSearchParams(params, { replace: true });
  }, [filters, setSearchParams, isInitialized]);

  // Save view mode to localStorage
  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem(VIEW_MODE_KEY, filters.viewMode);
    } catch {
      // localStorage not available
    }
  }, [filters.viewMode, isInitialized]);

  const updateFilter = useCallback(<K extends keyof FilterState>(
    key: K, 
    value: FilterState[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const toggleArrayFilter = useCallback(<K extends 'categories' | 'statuses' | 'networks'>(
    key: K,
    value: string
  ) => {
    setFilters(prev => {
      const arr = prev[key];
      const newArr = arr.includes(value) 
        ? arr.filter(v => v !== value)
        : [...arr, value];
      return { ...prev, [key]: newArr };
    });
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(prev => ({
      ...DEFAULT_FILTERS,
      viewMode: prev.viewMode, // Preserve view mode
    }));
  }, []);

  const hasActiveFilters = useMemo(() => {
    return (
      filters.search !== '' ||
      filters.categories.length > 0 ||
      filters.statuses.length > 0 ||
      filters.networks.length > 0 ||
      filters.rewardMin > 0 ||
      filters.rewardMax < 5000 ||
      filters.verifiedOnly ||
      filters.deadlineFilter !== 'all' ||
      filters.bookmarkedOnly
    );
  }, [filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.categories.length) count += filters.categories.length;
    if (filters.statuses.length) count += filters.statuses.length;
    if (filters.networks.length) count += filters.networks.length;
    if (filters.verifiedOnly) count++;
    if (filters.deadlineFilter !== 'all') count++;
    if (filters.bookmarkedOnly) count++;
    if (filters.rewardMin > 0 || filters.rewardMax < 5000) count++;
    return count;
  }, [filters]);

  return {
    filters,
    debouncedSearch,
    updateFilter,
    toggleArrayFilter,
    clearFilters,
    hasActiveFilters,
    activeFilterCount,
    setFilters,
  };
};

// Sort options for dropdown
export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'reward-high', label: 'Highest Reward' },
  { value: 'reward-low', label: 'Lowest Reward' },
  { value: 'participants-high', label: 'Most Participants' },
  { value: 'participants-low', label: 'Least Participants' },
  { value: 'rating-high', label: 'Highest Rating' },
  { value: 'rating-low', label: 'Lowest Rating' },
  { value: 'name-az', label: 'Name (A-Z)' },
  { value: 'name-za', label: 'Name (Z-A)' },
];

// Filter option constants
export const STATUS_OPTIONS = [
  { value: 'live', label: 'Live', color: 'emerald' },
  { value: 'ending-soon', label: 'Ending Soon', color: 'orange' },
  { value: 'new', label: 'New', color: 'blue' },
  { value: 'hot', label: 'Hot', color: 'red' },
];

export const NETWORK_OPTIONS = [
  'Ethereum',
  'Ethereum L2',
  'Multi-chain',
  'Polygon',
  'Arbitrum',
  'Optimism',
  'Base',
  'Solana',
  'BNB Chain',
];

export const CATEGORY_OPTIONS = [
  'DeFi',
  'Gaming',
  'NFT',
  'AI',
  'Infrastructure',
  'Layer 2',
  'Layer 1',
];

export const DEADLINE_OPTIONS = [
  { value: 'all', label: 'Any time' },
  { value: '1week', label: 'Within 1 week' },
  { value: '1month', label: 'Within 1 month' },
  { value: '3months', label: 'Within 3 months' },
];
