# Plan 1-C: Reading Time & Table of Contents

**Phase**: 1 (Core Experience Enhancement)
**Priority**: HIGH
**Estimated Effort**: 1 day
**Assigned Agent**: `coding-agent`

---

## Objective

Display estimated reading time on post cards and detail pages, and provide a navigable table of contents with scroll spy for long posts.

---

## Prerequisites

- None (standalone feature)

---

## Files to Create

1. **`src/lib/reading-time.ts`**
   - Reading time calculator
   - Korean/English text detection
   - Adjustable WPM rates

2. **`src/lib/toc.ts`**
   - Heading extraction from Markdown
   - Heading tree builder
   - Slug generation for anchor links

3. **`src/components/blog/reading-time-badge.tsx`**
   - Display component for reading time
   - Icon + text

4. **`src/components/blog/table-of-contents.tsx`**
   - Sticky sidebar TOC
   - Active heading highlight
   - Smooth scroll behavior
   - Intersection Observer for scroll spy

---

## Files to Modify

1. **`src/lib/types.ts`**
   - Add `readingTime?: number` to `BlogPostMeta` and `BlogPost`
   - Add `Heading` interface for TOC

2. **`src/lib/blog.ts`**
   - Calculate reading time when parsing posts
   - Export headings extraction utility

3. **`src/components/blog-card.tsx`**
   - Add `<ReadingTimeBadge>` to metadata section

4. **`src/app/blog/[slug]/page.tsx`**
   - Update layout to two-column (content + TOC) on desktop
   - Add reading time to header
   - Extract headings and pass to TOC

---

## Implementation Steps

### Step 1: Create Reading Time Utility
```typescript
// src/lib/reading-time.ts

const WORDS_PER_MINUTE_ENGLISH = 250
const WORDS_PER_MINUTE_KOREAN = 200

function isKorean(text: string): boolean {
  const koreanRegex = /[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/
  return koreanRegex.test(text)
}

export function calculateReadingTime(content: string): number {
  const trimmed = content.trim()
  if (!trimmed) return 0

  const hasKorean = isKorean(trimmed)
  const wpm = hasKorean ? WORDS_PER_MINUTE_KOREAN : WORDS_PER_MINUTE_ENGLISH

  const words = trimmed.split(/\s+/).length
  const minutes = Math.ceil(words / wpm)

  return minutes
}
```

### Step 2: Create TOC Extraction Utility
```typescript
// src/lib/toc.ts

export interface Heading {
  id: string
  text: string
  level: number
}

export function extractHeadings(markdown: string): Heading[] {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm
  const headings: Heading[] = []
  let match

  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')

    headings.push({ id, text, level })
  }

  return headings
}
```

### Step 3: Update Types
```typescript
// src/lib/types.ts

export interface Heading {
  id: string
  text: string
  level: number
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  author: string
  tags: string[]
  excerpt: string
  coverImage?: string
  content: string
  readingTime?: number  // NEW
}

export interface BlogPostMeta {
  slug: string
  title: string
  date: string
  author: string
  tags: string[]
  excerpt: string
  coverImage?: string
  readingTime?: number  // NEW
}
```

### Step 4: Update Blog.ts to Calculate Reading Time
```typescript
// src/lib/blog.ts
import { calculateReadingTime } from './reading-time'

export function getAllPosts(): BlogPostMeta[] {
  // ... existing code ...

  const posts: BlogPostMeta[] = files.map((filename) => {
    const slug = filename.replace(/\.md$/, '')
    const filePath = path.join(POSTS_DIR, filename)
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = matter(fileContent)

    return {
      slug,
      title: data.title ?? '',
      date: data.date ?? '',
      author: data.author ?? '',
      tags: data.tags ?? [],
      excerpt: data.excerpt ?? '',
      coverImage: data.coverImage,
      readingTime: calculateReadingTime(content),  // NEW
    }
  })

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getPostBySlug(slug: string): BlogPost | null {
  // ... existing code ...

  return {
    slug,
    title: data.title ?? '',
    date: data.date ?? '',
    author: data.author ?? '',
    tags: data.tags ?? [],
    excerpt: data.excerpt ?? '',
    coverImage: data.coverImage,
    content,
    readingTime: calculateReadingTime(content),  // NEW
  }
}
```

### Step 5: Create ReadingTimeBadge Component
```typescript
// src/components/blog/reading-time-badge.tsx

interface Props {
  minutes: number
}

export function ReadingTimeBadge({ minutes }: Props) {
  return (
    <span className="flex items-center gap-1 text-sm text-zinc-600 dark:text-zinc-400">
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      {minutes}분 읽기
    </span>
  )
}
```

### Step 6: Create TableOfContents Component
```typescript
// src/components/blog/table-of-contents.tsx
'use client'

import { useEffect, useState } from 'react'
import type { Heading } from '@/lib/types'

interface Props {
  headings: Heading[]
}

export function TableOfContents({ headings }: Props) {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '0px 0px -80% 0px' }
    )

    headings.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav className="sticky top-24 hidden lg:block">
      <h3 className="mb-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        목차
      </h3>
      <ul className="space-y-2 text-sm">
        {headings.map(({ id, text, level }) => (
          <li key={id} style={{ paddingLeft: `${(level - 1) * 12}px` }}>
            <a
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(id)?.scrollIntoView({
                  behavior: 'smooth',
                })
              }}
              className={`block hover:text-blue-600 dark:hover:text-blue-400 ${
                activeId === id
                  ? 'font-semibold text-blue-600 dark:text-blue-400'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
```

### Step 7: Update BlogCard
```typescript
// src/components/blog-card.tsx
import { ReadingTimeBadge } from './blog/reading-time-badge'

export default function BlogCard({ post }: Props) {
  return (
    <article>
      {/* ... existing code ... */}

      <div className="flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
        <time>{post.date}</time>
        {post.readingTime && <ReadingTimeBadge minutes={post.readingTime} />}
      </div>
    </article>
  )
}
```

### Step 8: Update Post Detail Page
```typescript
// src/app/blog/[slug]/page.tsx
import { extractHeadings } from '@/lib/toc'
import { TableOfContents } from '@/components/blog/table-of-contents'
import { ReadingTimeBadge } from '@/components/blog/reading-time-badge'

export default function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug)
  const headings = extractHeadings(post.content)

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="lg:grid lg:grid-cols-[1fr_250px] lg:gap-12">
        {/* Main content */}
        <article>
          <header className="mb-8">
            <h1>{post.title}</h1>
            <div className="flex items-center gap-4">
              <time>{post.date}</time>
              {post.readingTime && <ReadingTimeBadge minutes={post.readingTime} />}
            </div>
          </header>

          <MarkdownRenderer content={post.content} />
        </article>

        {/* TOC Sidebar */}
        <TableOfContents headings={headings} />
      </div>
    </div>
  )
}
```

---

## Type Changes

✅ Added `readingTime?: number` to `BlogPost` and `BlogPostMeta`
✅ Added `Heading` interface

---

## Testing Checklist

- [ ] Reading time displays on blog cards
- [ ] Reading time displays on post detail pages
- [ ] Reading time is accurate for Korean and English posts
- [ ] TOC displays all headings (h1-h6)
- [ ] TOC highlights active section while scrolling
- [ ] TOC is sticky on desktop
- [ ] TOC is hidden on mobile/tablet (< lg breakpoint)
- [ ] Smooth scroll works when clicking TOC links
- [ ] TOC handles posts with no headings gracefully
- [ ] No TypeScript errors
- [ ] No layout shift when TOC renders

---

## Rollback

To disable:
1. Remove `readingTime` from types
2. Remove reading time calculation from `blog.ts`
3. Remove `<ReadingTimeBadge>` from components
4. Remove `<TableOfContents>` from post detail page
5. Delete utility files (`reading-time.ts`, `toc.ts`)

---

## Performance Impact

- **Bundle size**: +2KB (TOC component with Intersection Observer)
- **Build time**: Negligible (reading time is simple calculation)
- **Runtime**: TOC uses passive observers, minimal impact

---

## Dependencies

None (uses native Intersection Observer API)

---

## Success Criteria

✅ Reading time displays accurately on all posts
✅ TOC provides easy navigation for long posts
✅ Active heading is highlighted while scrolling
✅ Mobile-friendly (TOC hidden on small screens)
