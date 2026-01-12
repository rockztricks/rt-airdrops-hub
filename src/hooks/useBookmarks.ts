import { useSyncExternalStore, useCallback } from 'react';

export interface BookmarkItem {
  id: string;
  type: 'airdrop' | 'post';
  timestamp: number;
}

const BOOKMARKS_KEY = 'rt-airdrops-bookmarks';

// Shared store for bookmarks - this enables all components to share the same state
let bookmarks: BookmarkItem[] = [];
let listeners: Set<() => void> = new Set();

// Initialize from localStorage
try {
  const stored = localStorage.getItem(BOOKMARKS_KEY);
  if (stored) {
    bookmarks = JSON.parse(stored);
  }
} catch (error) {
  console.error('Failed to load bookmarks:', error);
}

const notifyListeners = () => {
  listeners.forEach(listener => listener());
};

const saveAndNotify = (newBookmarks: BookmarkItem[]) => {
  bookmarks = newBookmarks;
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
  } catch (error) {
    console.error('Failed to save bookmarks:', error);
  }
  notifyListeners();
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = () => bookmarks;

export const useBookmarks = () => {
  const currentBookmarks = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const addBookmark = useCallback((id: string, type: 'airdrop' | 'post') => {
    const newBookmark: BookmarkItem = { id, type, timestamp: Date.now() };
    const updated = [...bookmarks.filter(b => !(b.id === id && b.type === type)), newBookmark];
    saveAndNotify(updated);
  }, []);

  const removeBookmark = useCallback((id: string, type: 'airdrop' | 'post') => {
    const updated = bookmarks.filter(b => !(b.id === id && b.type === type));
    saveAndNotify(updated);
  }, []);

  const toggleBookmark = useCallback((id: string, type: 'airdrop' | 'post') => {
    const exists = bookmarks.some(b => b.id === id && b.type === type);
    let updated: BookmarkItem[];
    if (exists) {
      updated = bookmarks.filter(b => !(b.id === id && b.type === type));
    } else {
      const newBookmark: BookmarkItem = { id, type, timestamp: Date.now() };
      updated = [...bookmarks, newBookmark];
    }
    saveAndNotify(updated);
  }, []);

  const isBookmarked = useCallback((id: string, type: 'airdrop' | 'post') => {
    return currentBookmarks.some(b => b.id === id && b.type === type);
  }, [currentBookmarks]);

  const getBookmarksByType = useCallback((type: 'airdrop' | 'post') => {
    return currentBookmarks.filter(b => b.type === type).sort((a, b) => b.timestamp - a.timestamp);
  }, [currentBookmarks]);

  const clearAllBookmarks = useCallback(() => {
    saveAndNotify([]);
  }, []);

  return {
    bookmarks: currentBookmarks,
    bookmarkCount: currentBookmarks.length,
    addBookmark,
    removeBookmark,
    toggleBookmark,
    isBookmarked,
    getBookmarksByType,
    clearAllBookmarks,
  };
};
