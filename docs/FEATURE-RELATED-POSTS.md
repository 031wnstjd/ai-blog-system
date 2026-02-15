# Related Posts Feature Documentation

## Feature Overview

The Related Posts feature provides intelligent content recommendations at the bottom of each blog post, using tag-based similarity to suggest relevant articles to readers.

## Visual Design

### Section Header
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
이어서 읽기
비슷한 주제의 다른 글들을 확인해보세요
```

### Layout
```
┌────────────────────┬────────────────────┬────────────────────┐
│ Related Post 1     │ Related Post 2     │ Related Post 3     │
│  ┌──────────────┐  │  ┌──────────────┐  │  ┌──────────────┐  │
│  │ Cover Image  │  │  │ Cover Image  │  │  │ Cover Image  │  │
│  └──────────────┘  │  └──────────────┘  │  └──────────────┘  │
│  Date · 5분 읽기   │  Date · 3분 읽기   │  Date · 7분 읽기   │
│  **Post Title**    │  **Post Title**    │  **Post Title**    │
│  Excerpt text...   │  Excerpt text...   │  Excerpt text...   │
│  [tag1] [tag2]     │  [tag1] [tag2]     │  [tag1] [tag2]     │
│  더 보기 →          │  더 보기 →          │  더 보기 →          │
└────────────────────┴────────────────────┴────────────────────┘
```

## Similarity Algorithm

### Jaccard Index Formula
```
similarity = |A ∩ B| / |A ∪ B|
```

Where:
- A = tags of current post
- B = tags of candidate post
- ∩ = intersection (common tags)
- ∪ = union (all unique tags)

### Example Calculation

**Post A**: `["React", "Hooks", "JavaScript"]`
**Post B**: `["React", "Hooks", "TypeScript"]`

```
Intersection: ["React", "Hooks"]         = 2 tags
Union:        ["React", "Hooks", "JavaScript", "TypeScript"] = 4 tags
Similarity:   2 / 4 = 0.5 = 50%
```

## Component Props

```typescript
interface RelatedPostsProps {
  currentSlug: string;  // Slug of current blog post
  maxResults?: number;  // Max posts to show (default: 3)
}
```

## Usage

```tsx
import { RelatedPosts } from "@/components/blog/related-posts";

export default function BlogPost({ slug }) {
  return (
    <div>
      {/* Blog post content */}

      <RelatedPosts currentSlug={slug} maxResults={3} />
    </div>
  );
}
```

## API Reference

### `getRelatedPosts(currentSlug, maxResults)`

Returns an array of related blog posts sorted by similarity score.

**Parameters:**
- `currentSlug` (string) - Slug of the current post
- `maxResults` (number) - Maximum number of results (default: 3)

**Returns:**
- `BlogPostMeta[]` - Array of related posts

**Behavior:**
1. Loads all published posts
2. Excludes current post
3. Calculates Jaccard similarity for each post
4. Sorts by similarity (descending)
5. Returns top N posts with similarity > 0
6. Falls back to recent posts if no matches found

### `jaccardSimilarity(tagsA, tagsB)`

Calculates similarity between two tag arrays.

**Parameters:**
- `tagsA` (string[]) - First set of tags
- `tagsB` (string[]) - Second set of tags

**Returns:**
- `number` - Similarity score between 0 and 1

**Features:**
- Case-insensitive comparison
- Handles empty arrays (returns 0)
- Deduplicates tags within sets

### `hasRelatedPosts(currentSlug)`

Checks if related posts exist for a given slug.

**Parameters:**
- `currentSlug` (string) - Slug to check

**Returns:**
- `boolean` - True if related posts exist

## Styling Customization

### Theme Variables

The component uses Tailwind utilities with these semantic tokens:

```css
/* Light Mode */
--bg-primary: white
--bg-secondary: zinc-100
--text-primary: zinc-900
--text-secondary: zinc-600
--text-muted: zinc-500
--border: zinc-200
--accent: blue-600

/* Dark Mode */
--bg-primary: zinc-900
--bg-secondary: zinc-800
--text-primary: zinc-100
--text-secondary: zinc-400
--text-muted: zinc-400
--border: zinc-800
--accent: blue-400
```

### Animation Timings

```css
hover:shadow-xl        → duration-300
hover:scale-110        → duration-500
gradient opacity       → duration-300
arrow translate        → transition-transform (default)
```

## Responsive Breakpoints

```css
/* Mobile: 1 column */
grid gap-8

/* Tablet (640px+): 2 columns */
sm:grid-cols-2

/* Desktop (1024px+): 3 columns */
lg:grid-cols-3
```

## Accessibility Features

### Semantic HTML
- `<section>` for the related posts container
- `<article>` for each post card
- `<h2>` for section heading
- `<h3>` for post titles
- `<time>` for dates

### ARIA Attributes
- `aria-hidden="true"` on decorative separators (·)
- Descriptive alt text on images
- Proper heading hierarchy

### Keyboard Navigation
- All cards are native `<Link>` components
- Full keyboard navigation support
- Focus indicators maintained

### Screen Readers
- Semantic structure announced correctly
- Metadata read in logical order
- Image alt text provides context

## Performance Characteristics

### Build Time
- Posts analyzed once during static generation
- O(n²) complexity for n posts (acceptable for <1000 posts)
- Typical build time impact: <100ms for 100 posts

### Runtime
- Zero client-side JavaScript required
- No hydration overhead
- Images lazy-loaded by Next.js
- Instant navigation (prefetched)

### Bundle Size
- No external dependencies
- ~5.3KB component file (uncompressed)
- Tree-shakeable TypeScript code

## Testing

### Manual Test Cases

1. **Post with similar content**:
   - Should show posts with overlapping tags
   - Highest similarity first

2. **Post with unique tags**:
   - Should fall back to recent posts
   - Always shows 3 posts (if available)

3. **Single post in system**:
   - Should render nothing (0 related posts)

4. **Case sensitivity**:
   - "React" and "react" should match
   - Mixed case tags handled correctly

5. **Empty tags**:
   - Posts without tags still show recommendations
   - Falls back to recent posts

### Automated Tests

See `/src/lib/__tests__/related-posts.test.ts` for:
- Jaccard similarity calculations
- Edge case handling
- Case insensitivity
- Empty array handling

## Common Patterns

### Custom Max Results
```tsx
{/* Show up to 6 related posts */}
<RelatedPosts currentSlug={slug} maxResults={6} />
```

### Conditional Rendering
```tsx
{hasRelatedPosts(slug) && (
  <RelatedPosts currentSlug={slug} />
)}
```

### Integration with Analytics
```tsx
<RelatedPosts
  currentSlug={slug}
  onClick={(relatedSlug) => {
    trackEvent('related_post_click', {
      from: slug,
      to: relatedSlug
    });
  }}
/>
```
*(Note: onClick would require client component conversion)*

## Troubleshooting

### No related posts showing
- Check if blog has more than 1 post
- Verify tags are defined in frontmatter
- Ensure slug is correct

### Wrong posts recommended
- Review tag overlap between posts
- Check tag casing consistency
- Verify similarity scores in logs

### Styling issues
- Check Tailwind CSS is configured
- Verify dark mode classes
- Test responsive breakpoints

## Future Enhancements

### Planned Features
- [ ] Similarity score display
- [ ] "Why recommended" tooltips
- [ ] Click-through tracking
- [ ] A/B testing different algorithms
- [ ] Content-based similarity (beyond tags)

### Potential Improvements
- TF-IDF for content analysis
- Reading time-based filtering
- Personalization with user preferences
- Cross-series recommendations
- "More like this" expansion

## Related Documentation

- `IMPLEMENTATION-2A.md` - Implementation details
- `/src/lib/related-posts.ts` - Source code
- `/src/components/blog/related-posts.tsx` - Component code
- Plan 2-A specification - Original requirements
