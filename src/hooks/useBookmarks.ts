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
    const newBookmark: BookmarkItem = { id, type, timestamp: Date.now() };
    const updated = [...bookmarks.filter(b => !(b.id === id && b.type === type)), newBookmark];
    saveBookmarks(updated);
  }, [bookmarks, saveBookmarks]);

  const removeBookmark = useCallback((id: string, type: 'airdrop' | 'post') => {
    const updated = bookmarks.filter(b => !(b.id === id && b.type === type));
    saveBookmarks(updated);
  }, [bookmarks, saveBookmarks]);

  const toggleBookmark = useCallback((id: string, type: 'airdrop' | 'post') => {
    const exists = bookmarks.some(b => b.id === id && b.type === type);
    if (exists) {
      removeBookmark(id, type);
    } else {
      addBookmark(id, type);
    }
  }, [bookmarks, addBookmark, removeBookmark]);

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
