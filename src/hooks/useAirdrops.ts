import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchAirdrops, isAirtableConfigured, AirtableAirdrop } from '@/services/airtableService';
import { getCachedData, setCachedData, clearCache, getCacheAge, CACHE_KEYS } from '@/utils/cache';

// Fallback mock data when Airtable is not configured
const mockAirdrops: AirtableAirdrop[] = [
  {
    id: "1",
    name: "LayerZero",
    subtitle: "Cross-chain messaging protocol with confirmed airdrop",
    image: "/placeholder.svg",
    status: "active",
    network: "Multi-chain",
    category: "Infrastructure",
    rating: 4.8,
    reward: "$500-$5,000",
    participants: "2.5M+",
    timeRequired: "30 min",
    verified: true,
  },
  {
    id: "2",
    name: "zkSync Era",
    subtitle: "Layer 2 scaling solution with airdrop speculation",
    image: "/placeholder.svg",
    status: "active",
    network: "Ethereum L2",
    category: "Layer 2",
    rating: 4.7,
    reward: "$200-$2,000",
    participants: "1.8M+",
    timeRequired: "45 min",
    verified: true,
  },
  {
    id: "3",
    name: "Scroll",
    subtitle: "ZK Rollup for Ethereum scaling",
    image: "/placeholder.svg",
    status: "upcoming",
    network: "Ethereum L2",
    category: "Layer 2",
    rating: 4.5,
    reward: "$100-$1,500",
    participants: "900K+",
    timeRequired: "20 min",
    verified: true,
  },
  {
    id: "4",
    name: "Base",
    subtitle: "Coinbase's Layer 2 network",
    image: "/placeholder.svg",
    status: "active",
    network: "Ethereum L2",
    category: "Layer 2",
    rating: 4.6,
    reward: "$150-$1,000",
    participants: "3.2M+",
    timeRequired: "15 min",
    verified: true,
  },
  {
    id: "5",
    name: "Linea",
    subtitle: "ConsenSys zkEVM rollup",
    image: "/placeholder.svg",
    status: "active",
    network: "Ethereum L2",
    category: "Layer 2",
    rating: 4.4,
    reward: "$100-$800",
    participants: "1.2M+",
    timeRequired: "25 min",
    verified: true,
  },
  {
    id: "6",
    name: "Starknet",
    subtitle: "ZK-STARK based Layer 2",
    image: "/placeholder.svg",
    status: "ending-soon",
    network: "Ethereum L2",
    category: "Layer 2",
    rating: 4.9,
    reward: "$300-$3,000",
    participants: "2.1M+",
    timeRequired: "40 min",
    verified: true,
  },
  {
    id: "7",
    name: "Monad",
    subtitle: "High-performance EVM blockchain",
    image: "/placeholder.svg",
    status: "upcoming",
    network: "Monad",
    category: "Layer 1",
    rating: 4.3,
    reward: "TBA",
    participants: "500K+",
    timeRequired: "15 min",
    verified: false,
  },
  {
    id: "8",
    name: "Berachain",
    subtitle: "Proof of Liquidity consensus",
    image: "/placeholder.svg",
    status: "active",
    network: "Berachain",
    category: "Layer 1",
    rating: 4.7,
    reward: "$200-$2,500",
    participants: "800K+",
    timeRequired: "35 min",
    verified: true,
  },
  {
    id: "9",
    name: "Eigenlayer",
    subtitle: "Restaking protocol for Ethereum",
    image: "/placeholder.svg",
    status: "active",
    network: "Ethereum",
    category: "DeFi",
    rating: 4.8,
    reward: "$400-$4,000",
    participants: "1.5M+",
    timeRequired: "20 min",
    verified: true,
  },
];

const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes
const AUTO_REFRESH_INTERVAL = 5 * 60 * 1000; // 5 minutes

interface UseAirdropsReturn {
  airdrops: AirtableAirdrop[];
  isLoading: boolean;
  isBackgroundRefreshing: boolean;
  error: string | null;
  isUsingAirtable: boolean;
  isUsingCache: boolean;
  lastUpdated: number | null;
  lastUpdatedText: string;
  refetch: () => Promise<void>;
}

export const useAirdrops = (): UseAirdropsReturn => {
  const [airdrops, setAirdrops] = useState<AirtableAirdrop[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isBackgroundRefreshing, setIsBackgroundRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUsingAirtable, setIsUsingAirtable] = useState(false);
  const [isUsingCache, setIsUsingCache] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [lastUpdatedText, setLastUpdatedText] = useState('');
  const isInitialLoad = useRef(true);

  // Update "last updated" text periodically
  useEffect(() => {
    if (!lastUpdated) {
      setLastUpdatedText('');
      return;
    }

    const updateText = () => {
      setLastUpdatedText(`Updated ${getCacheAge(lastUpdated)}`);
    };

    updateText();
    const interval = setInterval(updateText, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [lastUpdated]);

  const loadAirdrops = useCallback(async (options: { 
    skipCache?: boolean; 
    silent?: boolean;
  } = {}) => {
    const { skipCache = false, silent = false } = options;
    
    console.log('[Airtable] Starting loadAirdrops', { skipCache, silent });
    
    if (!silent) {
      setIsLoading(true);
    } else {
      setIsBackgroundRefreshing(true);
    }

    // Check cache first for instant load (unless skipping)
    if (!skipCache) {
      const cached = getCachedData<AirtableAirdrop[]>(CACHE_KEYS.AIRDROPS, true);
      if (cached) {
        console.log('[Airtable] Using cached data:', cached.data.length, 'items', cached.isExpired ? '(expired)' : '(fresh)');
        setAirdrops(cached.data);
        setLastUpdated(cached.timestamp);
        setIsUsingCache(true);
        setIsUsingAirtable(true);
        
        // If cache is fresh, we're done
        if (!cached.isExpired) {
          setIsLoading(false);
          setIsBackgroundRefreshing(false);
          setError(null);
          isInitialLoad.current = false;
          return;
        }
        
        // Cache is expired but we have data - show it and refresh in background
        if (!silent && isInitialLoad.current) {
          setIsLoading(false);
        }
      }
    }

    // Check if Airtable is configured
    const configured = isAirtableConfigured();
    console.log('[Airtable] Configured:', configured);
    
    if (!configured) {
      console.log('[Airtable] Using mock data - not configured');
      setAirdrops(mockAirdrops);
      setIsUsingAirtable(false);
      setIsUsingCache(false);
      setLastUpdated(Date.now());
      setIsLoading(false);
      setIsBackgroundRefreshing(false);
      setError(null);
      isInitialLoad.current = false;
      return;
    }

    try {
      console.log('[Airtable] Fetching from Airtable...');
      const data = await fetchAirdrops();
      console.log('[Airtable] Fetch successful:', data.length, 'items');
      
      // Check if data actually changed (for silent refresh)
      const hasChanged = JSON.stringify(data) !== JSON.stringify(airdrops);
      
      if (hasChanged || !silent) {
        setAirdrops(data);
        setLastUpdated(Date.now());
      }
      
      setIsUsingAirtable(true);
      setIsUsingCache(false);
      setError(null);
      
      // Update cache
      setCachedData(CACHE_KEYS.AIRDROPS, data, CACHE_DURATION);
    } catch (err) {
      console.error('[Airtable] Fetch failed:', err);
      
      // Try to use expired cache on error
      const cached = getCachedData<AirtableAirdrop[]>(CACHE_KEYS.AIRDROPS, true);
      if (cached) {
        console.log('[Airtable] Using expired cache as fallback');
        setAirdrops(cached.data);
        setLastUpdated(cached.timestamp);
        setIsUsingCache(true);
        setError('Failed to refresh. Using cached data.');
      } else {
        // No cache available, use mock data
        console.log('[Airtable] No cache, using mock data');
        setAirdrops(mockAirdrops);
        setIsUsingCache(false);
        setError('Failed to load airdrops. Showing sample data.');
      }
      setIsUsingAirtable(false);
    } finally {
      setIsLoading(false);
      setIsBackgroundRefreshing(false);
      isInitialLoad.current = false;
    }
  }, [airdrops]);

  const refetch = useCallback(async () => {
    console.log('[Airtable] Manual refresh triggered');
    clearCache(CACHE_KEYS.AIRDROPS);
    await loadAirdrops({ skipCache: true, silent: false });
  }, [loadAirdrops]);

  // Initial load
  useEffect(() => {
    loadAirdrops();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-refresh every 5 minutes (silent)
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('[Airtable] Auto-refresh triggered');
      loadAirdrops({ skipCache: true, silent: true });
    }, AUTO_REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [loadAirdrops]);

  return { 
    airdrops, 
    isLoading, 
    isBackgroundRefreshing,
    error, 
    isUsingAirtable, 
    isUsingCache,
    lastUpdated,
    lastUpdatedText,
    refetch 
  };
};
