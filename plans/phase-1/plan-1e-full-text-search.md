# Plan 1-E: Full-Text Search

**Phase**: 1 (Core Experience Enhancement)
**Priority**: HIGH
**Estimated Effort**: 2-3 days
**Assigned Agent**: `coding-agent`

---

## Objective

Implement client-side full-text search across all blog posts with Cmd+K keyboard shortcut and modal search interface.

---

## Prerequisites

- None (standalone feature)

---

## Files to Create

1. **`src/lib/search.ts`**
   - Build search index from posts
   - FlexSearch integration
   - Search query handler

2. **`src/components/search/search-dialog.tsx`**
   - Modal search interface
   - Keyboard navigation
   - Result list

3. **`src/components/search/search-result-item.tsx`**
   - Individual search result display
   - Highlight matching terms

4. **`src/hooks/use-search.ts`**
   - Custom hook for search logic
   - Debounced input
   - State management

---

## Files to Modify

1. **`src/components/header.tsx`**
   - Add search trigger button
   - Cmd+K hint

2. **`src/app/layout.tsx`**
   - Add SearchDialog component

---

## Implementation Steps

### Step 1: Install FlexSearch
```bash
npm install flexsearch
npm install --save-dev @types/flexsearch
```

### Step 2: Create Search Utility
```typescript
// src/lib/search.ts
import FlexSearch from 'flexsearch'
import { getAllPosts } from './blog'
import type { BlogPostMeta } from './types'

export interface SearchResult {
  slug: string
  title: string
  excerpt: string
  date: string
  tags: string[]
}

let searchIndex: FlexSearch.Index | null = null
let postsMap: Map<string, SearchResult> | null = null

export function buildSearchIndex() {
  if (searchIndex && postsMap) {
    return { index: searchIndex, posts: postsMap }
  }

  const posts = getAllPosts()

  searchIndex = new FlexSearch.Index({
    tokenize: 'forward',
    cache: true,
    resolution: 9,
  })

  postsMap = new Map()

  posts.forEach((post) => {
    const searchableContent = `${post.title} ${post.excerpt} ${post.tags.join(' ')}`
    searchIndex!.add(post.slug, searchableContent)

    postsMap!.set(post.slug, {
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      date: post.date,
      tags: post.tags,
    })
  })

  return { index: searchIndex, posts: postsMap }
}

export function searchPosts(query: string): SearchResult[] {
  if (!query.trim()) return []

  const { index, posts } = buildSearchIndex()
  const results = index.search(query, { limit: 10 })

  return results
    .map((slug) => posts.get(String(slug)))
    .filter((post): post is SearchResult => post !== undefined)
}
```

### Step 3: Create Search Hook
```typescript
// src/hooks/use-search.ts
'use client'

import { useState, useEffect, useCallback } from 'react'
import { searchPosts, type SearchResult } from '@/lib/search'

export function useSearch() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const search = useCallback((q: string) => {
    setQuery(q)

    if (!q.trim()) {
      setResults([])
      return
    }

    setIsSearching(true)
    // Debounce search
    const timeoutId = setTimeout(() => {
      const searchResults = searchPosts(q)
      setResults(searchResults)
      setIsSearching(false)
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }

      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return {
    isOpen,
    setIsOpen,
    query,
    results,
    isSearching,
    search,
  }
}
```

### Step 4: Create SearchResultItem Component
```typescript
// src/components/search/search-result-item.tsx
import Link from 'next/link'
import type { SearchResult } from '@/lib/search'

interface Props {
  result: SearchResult
  onSelect: () => void
}

export function SearchResultItem({ result, onSelect }: Props) {
  return (
    <Link
      href={`/blog/${result.slug}`}
      onClick={onSelect}
      className="block rounded-lg p-4 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
    >
      <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
        {result.title}
      </h3>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 mb-2">
        {result.excerpt}
      </p>
      <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-500">
        <time>{result.date}</time>
        {result.tags.length > 0 && (
          <div className="flex gap-1">
            {result.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
```

### Step 5: Create SearchDialog Component
```typescript
// src/components/search/search-dialog.tsx
'use client'

import { useSearch } from '@/hooks/use-search'
import { SearchResultItem } from './search-result-item'

export function SearchDialog() {
  const { isOpen, setIsOpen, query, results, isSearching, search } = useSearch()

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-20"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="bg-white dark:bg-zinc-900 rounded-lg shadow-2xl w-full max-w-2xl mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="border-b border-zinc-200 dark:border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <svg
              className="h-5 w-5 text-zinc-400"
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
            <input
              type="text"
              placeholder="Search posts..."
              value={query}
              onChange={(e) => search(e.target.value)}
              className="flex-1 bg-transparent outline-none text-zinc-900 dark:text-zinc-100"
              autoFocus
            />
            <kbd className="px-2 py-1 text-xs bg-zinc-100 dark:bg-zinc-800 rounded">
              ESC
            </kbd>
          </div>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto p-2">
          {isSearching ? (
            <div className="p-8 text-center text-zinc-500">Searching...</div>
          ) : results.length > 0 ? (
            <div className="space-y-1">
              {results.map((result) => (
                <SearchResultItem
                  key={result.slug}
                  result={result}
                  onSelect={() => setIsOpen(false)}
                />
              ))}
            </div>
          ) : query.trim() ? (
            <div className="p-8 text-center text-zinc-500">
              No results found for "{query}"
            </div>
          ) : (
            <div className="p-8 text-center text-zinc-500">
              Type to search posts...
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
```

### Step 6: Add Search Trigger to Header
```typescript
// src/components/header.tsx
'use client'

import { useState } from 'react'

export default function Header() {
  const [showSearch, setShowSearch] = useState(false)

  return (
    <header className="...">
      {/* ... existing nav ... */}

      <button
        onClick={() => setShowSearch(true)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="text-sm">Search</span>
        <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs bg-white dark:bg-zinc-900 rounded">
          ⌘K
        </kbd>
      </button>
    </header>
  )
}
```

### Step 7: Add SearchDialog to Layout
```typescript
// src/app/layout.tsx
import { SearchDialog } from '@/components/search/search-dialog'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <main>{children}</main>
        <SearchDialog />
      </body>
    </html>
  )
}
```

---

## Type Changes

None required (types defined in search.ts)

---

## Testing Checklist

- [ ] Cmd+K (or Ctrl+K on Windows) opens search dialog
- [ ] ESC closes search dialog
- [ ] Search input is auto-focused when dialog opens
- [ ] Search results update as user types (debounced)
- [ ] Clicking a result navigates to post and closes dialog
- [ ] Clicking outside dialog closes it
- [ ] Empty state shows when no query
- [ ] No results state shows for queries with no matches
- [ ] Search works for titles, excerpts, and tags
- [ ] Search is case-insensitive
- [ ] Loading state shows during search
- [ ] Works on mobile (no Cmd+K, but button works)
- [ ] Dark mode styles work correctly
- [ ] No TypeScript errors

---

## Rollback

To disable:
1. Remove `<SearchDialog>` from layout
2. Remove search trigger button from header
3. Delete `src/components/search/` directory
4. Delete `src/lib/search.ts`
5. Delete `src/hooks/use-search.ts`
6. `npm uninstall flexsearch @types/flexsearch`

---

## Performance Impact

- **Build time**: +5-10 seconds (indexing all posts)
- **Bundle size**: +8KB (FlexSearch library)
- **Runtime**: Index built on first search, then cached in memory
- **Memory**: ~500KB for 100 posts (scales linearly)

**Optimization**: Index is built lazily on first search, not at page load.

---

## Dependencies

```json
{
  "flexsearch": "^0.7.43",
  "@types/flexsearch": "^0.7.6"
}
```

---

## Alternative: Fuse.js (Fuzzy Search)

If you prefer fuzzy matching over exact matching:
```bash
npm install fuse.js
```

Fuse.js is simpler but slightly larger (~12KB) and slower for large datasets.

---

## Future Enhancements

- [ ] Highlight matching terms in results
- [ ] Recent searches history
- [ ] Search filters (by tag, date range)
- [ ] Keyboard navigation (arrow keys to select results)
- [ ] Analytics: track popular search queries

---

## Success Criteria

✅ Users can quickly search all content with Cmd+K
✅ Search results are relevant and fast (< 300ms)
✅ Search dialog is accessible via keyboard and mouse
✅ Mobile-friendly interface
✅ Works offline (client-side index)
