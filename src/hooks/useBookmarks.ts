import { useState, useEffect, useCallback } from 'react';

export interface BookmarkItem {
  id: string;
  type: 'airdrop' | 'post';
  timestamp: number;
}

const BOOKMARKS_KEY = 'rt-airdrops-bookmarks';

export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);

  // Load bookmarks from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(BOOKMARKS_KEY);
      if (stored) {
        setBookmarks(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load bookmarks:', error);
    }
  }, []);

  // Save bookmarks to localStorage whenever they change
  const saveBookmarks = useCallback((items: BookmarkItem[]) => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(items));
      setBookmarks(items);
    } catch (error) {
      console.error('Failed to save bookmarks:', error);
    }
  }, []);

  const addBookmark = useCallback((id: string, type: 'airdrop' | 'post') => {
    setBookmarks(prev => {
      const newBookmark: BookmarkItem = { id, type, timestamp: Date.now() };
      const updated = [...prev.filter(b => !(b.id === id && b.type === type)), newBookmark];
      try {
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error('Failed to save bookmarks:', error);
      }
      return updated;
    });
  }, []);

  const removeBookmark = useCallback((id: string, type: 'airdrop' | 'post') => {
    setBookmarks(prev => {
      const updated = prev.filter(b => !(b.id === id && b.type === type));
      try {
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error('Failed to save bookmarks:', error);
      }
      return updated;
    });
  }, []);

  const toggleBookmark = useCallback((id: string, type: 'airdrop' | 'post') => {
    setBookmarks(prev => {
      const exists = prev.some(b => b.id === id && b.type === type);
      let updated: BookmarkItem[];
      if (exists) {
        updated = prev.filter(b => !(b.id === id && b.type === type));
      } else {
        const newBookmark: BookmarkItem = { id, type, timestamp: Date.now() };
        updated = [...prev, newBookmark];
      }
      try {
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error('Failed to save bookmarks:', error);
      }
      return updated;
    });
  }, []);

  const isBookmarked = useCallback((id: string, type: 'airdrop' | 'post') => {
    return bookmarks.some(b => b.id === id && b.type === type);
  }, [bookmarks]);

  const getBookmarksByType = useCallback((type: 'airdrop' | 'post') => {
    return bookmarks.filter(b => b.type === type).sort((a, b) => b.timestamp - a.timestamp);
  }, [bookmarks]);

  const clearAllBookmarks = useCallback(() => {
    saveBookmarks([]);
  }, [saveBookmarks]);

  return {
    bookmarks,
    bookmarkCount: bookmarks.length,
    addBookmark,
    removeBookmark,
    toggleBookmark,
    isBookmarked,
    getBookmarksByType,
    clearAllBookmarks,
  };
};
