import { useEffect, useCallback } from 'react';

interface ShortcutHandlers {
  onSearch?: () => void;
  onEscape?: () => void;
  onPrevPage?: () => void;
  onNextPage?: () => void;
  onCategorySelect?: (index: number) => void;
}

export const useKeyboardShortcuts = (handlers: ShortcutHandlers) => {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Skip if user is typing in an input
    const target = e.target as HTMLElement;
    const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;
    
    // Allow escape even in inputs
    if (e.key === 'Escape' && handlers.onEscape) {
      handlers.onEscape();
      return;
    }
    
    if (isInput) return;

    switch (e.key) {
      case '/':
        e.preventDefault();
        handlers.onSearch?.();
        break;
      case 'ArrowLeft':
        if (e.metaKey || e.ctrlKey) {
          e.preventDefault();
          handlers.onPrevPage?.();
        }
        break;
      case 'ArrowRight':
        if (e.metaKey || e.ctrlKey) {
          e.preventDefault();
          handlers.onNextPage?.();
        }
        break;
      case '1':
      case '2':
      case '3':
      case '4':
      case '5':
        if (!e.metaKey && !e.ctrlKey && !e.altKey) {
          handlers.onCategorySelect?.(parseInt(e.key, 10) - 1);
        }
        break;
    }
  }, [handlers]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};
