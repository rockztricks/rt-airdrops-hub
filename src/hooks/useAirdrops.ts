import { useState, useEffect, useCallback } from 'react';
import { fetchAirdrops, isAirtableConfigured, AirtableAirdrop } from '@/services/airtableService';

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

const CACHE_KEY = 'airdrops_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface CacheData {
  airdrops: AirtableAirdrop[];
  timestamp: number;
}

const getCache = (): CacheData | null => {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const data = JSON.parse(cached) as CacheData;
      if (Date.now() - data.timestamp < CACHE_DURATION) {
        return data;
      }
    }
  } catch {
    // Ignore cache errors
  }
  return null;
};

const setCache = (airdrops: AirtableAirdrop[]) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({
      airdrops,
      timestamp: Date.now(),
    }));
  } catch {
    // Ignore cache errors
  }
};

interface UseAirdropsReturn {
  airdrops: AirtableAirdrop[];
  isLoading: boolean;
  error: string | null;
  isUsingAirtable: boolean;
  refetch: () => Promise<void>;
}

export const useAirdrops = (): UseAirdropsReturn => {
  const [airdrops, setAirdrops] = useState<AirtableAirdrop[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUsingAirtable, setIsUsingAirtable] = useState(false);

  const loadAirdrops = useCallback(async (skipCache = false) => {
    console.log('[Airtable Debug] Starting loadAirdrops, skipCache:', skipCache);
    setIsLoading(true);
    setError(null);

    // Check cache first (unless skipping)
    if (!skipCache) {
      const cached = getCache();
      if (cached) {
        console.log('[Airtable Debug] Using cached data:', cached.airdrops.length, 'items');
        setAirdrops(cached.airdrops);
        setIsUsingAirtable(true);
        setIsLoading(false);
        return;
      }
    }

    // Check if Airtable is configured
    const configured = isAirtableConfigured();
    console.log('[Airtable Debug] Airtable configured:', configured);
    
    if (!configured) {
      console.log('[Airtable Debug] Using mock data - Airtable not configured');
      setAirdrops(mockAirdrops);
      setIsUsingAirtable(false);
      setIsLoading(false);
      return;
    }

    try {
      console.log('[Airtable Debug] Fetching from Airtable...');
      const data = await fetchAirdrops();
      console.log('[Airtable Debug] Airtable fetch successful:', data.length, 'items');
      setAirdrops(data);
      setIsUsingAirtable(true);
      setCache(data);
    } catch (err) {
      console.error('[Airtable Debug] Failed to fetch from Airtable:', err);
      setError('Failed to load airdrops. Using cached data.');
      setAirdrops(mockAirdrops);
      setIsUsingAirtable(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refetch = useCallback(async () => {
    await loadAirdrops(true);
  }, [loadAirdrops]);

  useEffect(() => {
    loadAirdrops();

    // Auto-refresh every 5 minutes
    const interval = setInterval(() => {
      loadAirdrops(true);
    }, CACHE_DURATION);

    return () => clearInterval(interval);
  }, [loadAirdrops]);

  return { airdrops, isLoading, error, isUsingAirtable, refetch };
};
