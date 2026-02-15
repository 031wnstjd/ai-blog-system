'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { searchPostsAction, type SearchResult } from '@/app/actions/search';

export function useSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Search function with debouncing
  const search = useCallback((q: string) => {
    setQuery(q);

    if (!q.trim()) {
      setResults([]);
      setIsSearching(false);
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      return;
    }

    setIsSearching(true);

    // Clear previous timeout
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Debounce search by 300ms
    debounceTimerRef.current = setTimeout(async () => {
      const searchResults = await searchPostsAction(q);
      setResults(searchResults);
      setIsSearching(false);
    }, 300);
  }, []);

  // Close dialog and reset state
  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setResults([]);
    setIsSearching(false);
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
  }, []);

  // Keyboard shortcuts: Cmd+K to open, ESC to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }

      if (e.key === 'Escape') {
        close();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [close]);

  return {
    isOpen,
    setIsOpen,
    close,
    query,
    results,
    isSearching,
    search,
  };
}
