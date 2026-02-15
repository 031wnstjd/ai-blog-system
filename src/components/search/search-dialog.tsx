'use client';

import { useSearch } from '@/hooks/use-search';
import { SearchResultItem } from './search-result-item';
import { useEffect, useRef } from 'react';

/**
 * Full-screen modal search dialog with keyboard shortcuts.
 * Opens with Cmd+K, closes with ESC or click outside.
 * Features debounced search, loading states, and keyboard navigation.
 */
export function SearchDialog() {
  const { isOpen, close, query, results, isSearching, search } = useSearch();
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input when dialog opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-20 animate-in fade-in duration-200"
      onClick={() => close()}
    >
      <div
        className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden animate-in slide-in-from-top-4 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="border-b border-zinc-200 dark:border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            {/* Search Icon */}
            <svg
              className="h-5 w-5 text-zinc-400 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>

            {/* Search Input Field */}
            <input
              ref={inputRef}
              type="text"
              placeholder="Search posts by title, excerpt, or tags..."
              value={query}
              onChange={(e) => search(e.target.value)}
              className="flex-1 bg-transparent outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
              autoComplete="off"
              spellCheck="false"
            />

            {/* ESC Hint */}
            <kbd className="hidden sm:inline-block px-2 py-1 text-xs bg-zinc-100 dark:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 font-mono">
              ESC
            </kbd>
          </div>
        </div>

        {/* Results Area */}
        <div className="max-h-96 overflow-y-auto p-2">
          {isSearching ? (
            // Loading State
            <div className="p-8 text-center">
              <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-600 dark:border-zinc-700 dark:border-t-zinc-400" />
              <p className="mt-3 text-sm text-zinc-500">Searching...</p>
            </div>
          ) : results.length > 0 ? (
            // Results List
            <div className="space-y-1">
              {results.map((result) => (
                <SearchResultItem
                  key={result.slug}
                  result={result}
                  onSelect={() => close()}
                />
              ))}
            </div>
          ) : query.trim() ? (
            // No Results State
            <div className="p-8 text-center">
              <svg
                className="mx-auto h-12 w-12 text-zinc-300 dark:text-zinc-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="mt-3 text-sm text-zinc-500">
                No results found for <strong className="text-zinc-700 dark:text-zinc-300">&ldquo;{query}&rdquo;</strong>
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Try different keywords or check your spelling
              </p>
            </div>
          ) : (
            // Empty State (no query entered)
            <div className="p-8 text-center">
              <svg
                className="mx-auto h-12 w-12 text-zinc-300 dark:text-zinc-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <p className="mt-3 text-sm text-zinc-500">
                Start typing to search posts
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Search across titles, excerpts, and tags
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
