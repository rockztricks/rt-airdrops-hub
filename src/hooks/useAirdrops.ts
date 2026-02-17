import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchAirdrops as apiFetchAirdrops } from '@/lib/airtable';
import { getCachedData, setCachedData, clearCache, getCacheAge, CACHE_KEYS } from '@/utils/cache';

export interface AirtableAirdrop {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  status: 'active' | 'upcoming' | 'ending-soon' | 'ended';
  network: string;
  category: string;
  rating: number;
  reward: string;
  participants: string;
  timeRequired: string;
  verified: boolean;
  description?: string;
  requirements?: string[];
  externalLink?: string;
  taskLink?: string;
  blogPostLink?: string;
  funding?: string;
  backedBy?: string;
  startDate?: string;
  endDate?: string;
  tags?: string[];
  views?: number;
  dateAdded?: string;
}

const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes
const AUTO_REFRESH_INTERVAL = 5 * 60 * 1000; // 5 minutes

interface UseAirdropsReturn {
  airdrops: AirtableAirdrop[];
  isLoading: boolean;
  isBackgroundRefreshing: boolean;
  error: string | null;
  isUsingCache: boolean;
  lastUpdated: number | null;
  lastUpdatedText: string;
  refetch: () => Promise<void>;
}

/**
 * Map raw Airtable record fields to the AirtableAirdrop shape.
 * The serverless proxy returns objects like { id, Name, Status, Category, ... }.
 */
export function mapRecord(r: Record<string, unknown>): AirtableAirdrop {
  const statusRaw = ((r.Status as string) || 'active').toLowerCase().replace(' ', '-');
  const status = (['active', 'upcoming', 'ending-soon', 'ended'].includes(statusRaw)
    ? statusRaw
    : 'active') as AirtableAirdrop['status'];

  const logoArr = Array.isArray(r.Logo) ? r.Logo as Array<{ url: string }> : [];
  const featuredImage = typeof r['Featured Image'] === 'string' ? r['Featured Image'] : '';
  const rawImage = logoArr?.[0]?.url || featuredImage || '/placeholder.svg';
  const image = typeof rawImage === 'string' ? rawImage : '/placeholder.svg';

  return {
    id: r.id as string,
    name: (r.Name as string) || 'Unknown',
    subtitle: (r.Subtitle as string) || '',
    image,
    status,
    network: (r.Network as string) || 'Unknown',
    category: (r.Category as string) || 'Other',
    rating: (r.Rating as number) || 4,
    reward: (r.Reward as string) || (r['Reward Pool'] as string) || 'TBA',
    participants: (r.Participants as string) || '0',
    timeRequired: (r['Completion Time'] as string) || (r.timeRequired as string) || '—',
    verified: (r.Verified as boolean) || false,
    description: r.Description as string | undefined,
    requirements: typeof r.Requirements === 'string' ? (r.Requirements as string).split('\n').filter(Boolean) : [],
    externalLink: r['External Link'] as string | undefined,
    taskLink: r['Task Link'] as string | undefined,
    blogPostLink: r['Blog Post Link'] as string | undefined,
    funding: r.Funding as string | undefined,
    backedBy: r['Backed By'] as string | undefined,
    startDate: r['Start Date'] as string | undefined,
    endDate: r['End Date'] as string | undefined,
    tags: typeof r.Tags === 'string' ? (r.Tags as string).split(',').map(t => t.trim()).filter(Boolean) : Array.isArray(r.Tags) ? r.Tags as string[] : undefined,
    views: (r.Views as number) || 0,
    dateAdded: r['Date Added'] as string | undefined,
  };
}

export const useAirdrops = (): UseAirdropsReturn => {
  const [airdrops, setAirdrops] = useState<AirtableAirdrop[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isBackgroundRefreshing, setIsBackgroundRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUsingCache, setIsUsingCache] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [lastUpdatedText, setLastUpdatedText] = useState('');
  const isInitialLoad = useRef(true);

  // Update "last updated" text periodically
  useEffect(() => {
    if (!lastUpdated) { setLastUpdatedText(''); return; }
    const updateText = () => setLastUpdatedText(`Updated ${getCacheAge(lastUpdated)}`);
    updateText();
    const interval = setInterval(updateText, 10000);
    return () => clearInterval(interval);
  }, [lastUpdated]);

  const loadAirdrops = useCallback(async (options: { skipCache?: boolean; silent?: boolean } = {}) => {
    const { skipCache = false, silent = false } = options;

    if (!silent) setIsLoading(true);
    else setIsBackgroundRefreshing(true);

    // Check cache first
    if (!skipCache) {
      const cached = getCachedData<AirtableAirdrop[]>(CACHE_KEYS.AIRDROPS, true);
      if (cached) {
        setAirdrops(cached.data);
        setLastUpdated(cached.timestamp);
        setIsUsingCache(true);
        if (!cached.isExpired) {
          setIsLoading(false);
          setIsBackgroundRefreshing(false);
          setError(null);
          isInitialLoad.current = false;
          return;
        }
        if (!silent && isInitialLoad.current) setIsLoading(false);
      }
    }

    try {
      const raw: Record<string, unknown>[] = await apiFetchAirdrops();
      const mapped = raw.map(mapRecord);
      setAirdrops(mapped);
      setLastUpdated(Date.now());
      setIsUsingCache(false);
      setError(null);
      setCachedData(CACHE_KEYS.AIRDROPS, mapped, CACHE_DURATION);
    } catch (err) {
      console.error('[Airtable] Fetch failed:', err);
      const cached = getCachedData<AirtableAirdrop[]>(CACHE_KEYS.AIRDROPS, true);
      if (cached) {
        setAirdrops(cached.data);
        setLastUpdated(cached.timestamp);
        setIsUsingCache(true);
        setError('Failed to refresh. Using cached data.');
      } else {
        setAirdrops([]);
        setError('Failed to load airdrops. Please try again later.');
      }
    } finally {
      setIsLoading(false);
      setIsBackgroundRefreshing(false);
      isInitialLoad.current = false;
    }
  }, []);

  const refetch = useCallback(async () => {
    clearCache(CACHE_KEYS.AIRDROPS);
    await loadAirdrops({ skipCache: true, silent: false });
  }, [loadAirdrops]);

  useEffect(() => { loadAirdrops(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const interval = setInterval(() => loadAirdrops({ skipCache: true, silent: true }), AUTO_REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [loadAirdrops]);

  return { airdrops, isLoading, isBackgroundRefreshing, error, isUsingCache, lastUpdated, lastUpdatedText, refetch };
};
