import { useState, useEffect, useCallback } from 'react';

export interface RecentItem {
  id: string;
  type: 'airdrop' | 'post';
  timestamp: number;
}

const RECENT_KEY = 'rt-airdrops-recently-viewed';
const MAX_ITEMS = 10;

export const useRecentlyViewed = () => {
  const [recentItems, setRecentItems] = useState<RecentItem[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_KEY);
      if (stored) {
        setRecentItems(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load recently viewed:', error);
    }
  }, []);

  // Save to localStorage whenever items change
  const saveItems = useCallback((items: RecentItem[]) => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(items));
      setRecentItems(items);
    } catch (error) {
      console.error('Failed to save recently viewed:', error);
    }
  }, []);

  const addRecentItem = useCallback((id: string, type: 'airdrop' | 'post') => {
    const newItem: RecentItem = { id, type, timestamp: Date.now() };
    // Remove existing entry for this item, add to front, limit to MAX_ITEMS
    const filtered = recentItems.filter(item => !(item.id === id && item.type === type));
    const updated = [newItem, ...filtered].slice(0, MAX_ITEMS);
    saveItems(updated);
  }, [recentItems, saveItems]);

  const getRecentByType = useCallback((type: 'airdrop' | 'post') => {
    return recentItems.filter(item => item.type === type);
  }, [recentItems]);

  const clearRecentItems = useCallback(() => {
    saveItems([]);
  }, [saveItems]);

  return {
    recentItems,
    addRecentItem,
    getRecentByType,
    clearRecentItems,
  };
};
