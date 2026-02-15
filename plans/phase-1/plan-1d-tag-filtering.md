# Plan 1-D: Tag Filtering & Tag Pages

**Phase**: 1 (Core Experience Enhancement)
**Priority**: HIGH
**Estimated Effort**: 1 day
**Assigned Agent**: `coding-agent`

---

## Objective

Make tags interactive with dedicated tag pages, enabling users to filter posts by tag and browse tag-specific content.

---

## Prerequisites

- None (standalone feature)

---

## Files to Create

1. **`src/app/blog/tag/[tag]/page.tsx`**
   - Dynamic route for tag-filtered views
   - List posts with specific tag
   - Metadata with tag name

2. **`src/components/tag-chip.tsx`**
   - Reusable clickable tag component
   - Link to tag page
   - Hover states

3. **`src/app/blog/tags/page.tsx`** (optional)
   - All tags overview page
   - Tag cloud or list with post counts

---

## Files to Modify

1. **`src/lib/blog.ts`**
   - Add `getPostsByTag(tag: string): BlogPostMeta[]`
   - Add `getTagStats(): { tag: string; count: number }[]`

2. **`src/components/blog-card.tsx`**
   - Replace plain tag spans with `<TagChip>`

3. **`src/app/blog/page.tsx`**
   - Use `<TagChip>` for tags display

---

## Implementation Steps

### Step 1: Add Tag Utility Functions to blog.ts
```typescript
// src/lib/blog.ts

export function getPostsByTag(tag: string): BlogPostMeta[] {
  const allPosts = getAllPosts()
  return allPosts.filter((post) =>
    post.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  )
}

export function getTagStats(): { tag: string; count: number }[] {
  const posts = getAllPosts()
  const tagMap = new Map<string, number>()

  for (const post of posts) {
    for (const tag of post.tags) {
      tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1)
    }
  }

  return Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
}
```

### Step 2: Create TagChip Component
```typescript
// src/components/tag-chip.tsx
import Link from 'next/link'

interface Props {
  tag: string
  count?: number
  size?: 'sm' | 'md'
}

export function TagChip({ tag, count, size = 'sm' }: Props) {
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
  }

  return (
    <Link
      href={`/blog/tag/${encodeURIComponent(tag)}`}
      className={`inline-flex items-center gap-1 rounded-full bg-blue-100 hover:bg-blue-200 dark:bg-blue-900 dark:hover:bg-blue-800 transition-colors ${sizeClasses[size]}`}
    >
      <span className="font-medium text-blue-700 dark:text-blue-300">{tag}</span>
      {count !== undefined && (
        <span className="text-blue-600 dark:text-blue-400">({count})</span>
      )}
    </Link>
  )
}
```

### Step 3: Create Tag Page Route
```typescript
// src/app/blog/tag/[tag]/page.tsx
import { getPostsByTag, getAllTags } from '@/lib/blog'
import BlogList from '@/components/blog-list'
import type { Metadata } from 'next'

interface Props {
  params: { tag: string }
}

export async function generateStaticParams() {
  const tags = getAllTags()
  return tags.map((tag) => ({ tag: encodeURIComponent(tag) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tag = decodeURIComponent(params.tag)
  return {
    title: `Posts tagged with "${tag}"`,
    description: `Browse all blog posts tagged with ${tag}`,
  }
}

export default function TagPage({ params }: Props) {
  const tag = decodeURIComponent(params.tag)
  const posts = getPostsByTag(tag)

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-12">
        <nav className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
          <a href="/blog" className="hover:text-blue-600 dark:hover:text-blue-400">
            Blog
          </a>
          <span className="mx-2">/</span>
          <span>태그: {tag}</span>
        </nav>

        <h1 className="text-4xl font-bold">
          <span className="text-zinc-600 dark:text-zinc-400">#</span>
          {tag}
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          {posts.length}개의 포스트
        </p>
      </header>

      {posts.length > 0 ? (
        <BlogList posts={posts} />
      ) : (
        <p className="text-center text-zinc-500 dark:text-zinc-400">
          이 태그에 해당하는 포스트가 없습니다.
        </p>
      )}
    </div>
  )
}
```

### Step 4: Create All Tags Overview Page (Optional)
```typescript
// src/app/blog/tags/page.tsx
import { getTagStats } from '@/lib/blog'
import { TagChip } from '@/components/tag-chip'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'All Tags',
  description: 'Browse all blog tags and topics',
}

export default function TagsPage() {
  const tagStats = getTagStats()

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-bold">All Tags</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          {tagStats.length}개의 태그
        </p>
      </header>

      <div className="flex flex-wrap gap-3">
        {tagStats.map(({ tag, count }) => (
          <TagChip key={tag} tag={tag} count={count} size="md" />
        ))}
      </div>
    </div>
  )
}
```

### Step 5: Update BlogCard to Use TagChip
```typescript
// src/components/blog-card.tsx
import { TagChip } from './tag-chip'

export default function BlogCard({ post }: Props) {
  return (
    <article className="...">
      {/* ... existing code ... */}

      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <TagChip key={tag} tag={tag} />
          ))}
        </div>
      )}
    </article>
  )
}
```

### Step 6: Update Blog List Page
```typescript
// src/app/blog/page.tsx
// Make sure TagChip is used if tags are displayed on this page
// Otherwise, no changes needed since BlogCard handles it
```

### Step 7: Add Link to Tags Page in Header (Optional)
```typescript
// src/components/header.tsx
<Link href="/blog/tags" className="...">
  Tags
</Link>
```

---

## Type Changes

None required (existing types support tags)

---

## Testing Checklist

- [ ] Tag chips are clickable on blog cards
- [ ] Tag page shows correct filtered posts
- [ ] Tag page generates static params for all tags
- [ ] Tag page handles URL-encoded tags (spaces, special chars)
- [ ] Tag page shows post count
- [ ] Breadcrumb navigation works
- [ ] All tags overview page displays all tags with counts
- [ ] Tag chips have proper hover states
- [ ] Empty tag pages show appropriate message
- [ ] Tag links work from blog list and post detail pages
- [ ] No TypeScript errors
- [ ] Dark mode styles work correctly

---

## Rollback

To disable:
1. Delete `/blog/tag/[tag]` route
2. Delete `/blog/tags` route (if created)
3. Delete `tag-chip.tsx` component
4. Revert BlogCard to use plain `<span>` for tags
5. Remove tag utility functions from `blog.ts`

---

## Performance Impact

- **Build time**: +1-2 seconds (generating static params for all tags)
- **Bundle size**: +0.5KB (TagChip component)
- **Runtime**: No impact (static generation)

---

## Dependencies

None (uses Next.js built-in features)

---

## Success Criteria

✅ Users can click tags to filter posts
✅ Each tag has a dedicated page with filtered content
✅ Tag pages are statically generated
✅ All tags overview page shows tag statistics
✅ Tag navigation is intuitive and consistent
