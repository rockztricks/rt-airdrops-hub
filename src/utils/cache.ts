// Cache utility for localStorage with error handling

const DEFAULT_CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

export interface CacheOptions {
  duration?: number; // in milliseconds
  key: string;
}

/**
 * Get cached data from localStorage
 * Returns null if cache doesn't exist, is corrupted, or expired
 * If allowExpired is true, returns expired data with isExpired flag
 */
export const getCachedData = <T>(
  key: string,
  allowExpired = false
): { data: T; timestamp: number; isExpired: boolean } | null => {
  try {
    const cached = localStorage.getItem(key);
    if (!cached) return null;

    const entry = JSON.parse(cached) as CacheEntry<T>;
    const now = Date.now();
    const isExpired = now >= entry.expiresAt;

    if (isExpired && !allowExpired) {
      return null;
    }

    return {
      data: entry.data,
      timestamp: entry.timestamp,
      isExpired,
    };
  } catch (error) {
    console.warn(`[Cache] Error reading cache for key "${key}":`, error);
    // Clear corrupted cache
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore removal errors
    }
    return null;
  }
};

/**
 * Set data in localStorage cache
 */
export const setCachedData = <T>(
  key: string,
  data: T,
  duration: number = DEFAULT_CACHE_DURATION
): boolean => {
  try {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      expiresAt: Date.now() + duration,
    };
    localStorage.setItem(key, JSON.stringify(entry));
    return true;
  } catch (error) {
    console.warn(`[Cache] Error setting cache for key "${key}":`, error);
    // Might be quota exceeded, try to clear old caches
    try {
      clearExpiredCaches();
      localStorage.setItem(key, JSON.stringify({
        data,
        timestamp: Date.now(),
        expiresAt: Date.now() + duration,
      }));
      return true;
    } catch {
      return false;
    }
  }
};

/**
 * Clear specific cache by key
 */
export const clearCache = (key: string): boolean => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.warn(`[Cache] Error clearing cache for key "${key}":`, error);
    return false;
  }
};

/**
 * Clear all caches that match a prefix
 */
export const clearCachesByPrefix = (prefix: string): number => {
  let cleared = 0;
  try {
    const keys = Object.keys(localStorage);
    for (const key of keys) {
      if (key.startsWith(prefix)) {
        localStorage.removeItem(key);
        cleared++;
      }
    }
  } catch (error) {
    console.warn(`[Cache] Error clearing caches with prefix "${prefix}":`, error);
  }
  return cleared;
};

/**
 * Clear all expired caches (useful for storage management)
 */
export const clearExpiredCaches = (): number => {
  let cleared = 0;
  try {
    const keys = Object.keys(localStorage);
    const now = Date.now();
    
    for (const key of keys) {
      try {
        const cached = localStorage.getItem(key);
        if (cached) {
          const entry = JSON.parse(cached);
          if (entry.expiresAt && now >= entry.expiresAt) {
            localStorage.removeItem(key);
            cleared++;
          }
        }
      } catch {
        // Not a cache entry, skip
      }
    }
  } catch (error) {
    console.warn('[Cache] Error clearing expired caches:', error);
  }
  return cleared;
};

/**
 * Get cache age in a human-readable format
 */
export const getCacheAge = (timestamp: number): string => {
  const now = Date.now();
  const diffMs = now - timestamp;
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);

  if (diffSeconds < 10) {
    return 'just now';
  } else if (diffSeconds < 60) {
    return `${diffSeconds} seconds ago`;
  } else if (diffMinutes === 1) {
    return '1 minute ago';
  } else if (diffMinutes < 60) {
    return `${diffMinutes} minutes ago`;
  } else if (diffHours === 1) {
    return '1 hour ago';
  } else {
    return `${diffHours} hours ago`;
  }
};

// Cache keys constants
export const CACHE_KEYS = {
  AIRDROPS: 'rtairdrops_cache',
  BLOG_POSTS: 'rtairdrops_blog_cache',
} as const;
