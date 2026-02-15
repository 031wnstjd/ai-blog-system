# AI Blog System - Feature Diversification Strategy

> Generated: 2026-02-13
> Base: Next.js 16.1.6 + React 19 + TypeScript + Tailwind CSS 4 + Markdown

---

## 1. Current System Analysis

### Existing Architecture

```
ai-blog-system/
  src/
    app/
      page.tsx            -- Home (Hero + Recent Posts)
      layout.tsx          -- Root Layout (Header, Geist font)
      blog/
        page.tsx          -- Blog list (tags display, grid)
        [slug]/page.tsx   -- Post detail (Markdown render)
      analytics/
        page.tsx          -- Analytics dashboard (Chart.js)
    components/
      header.tsx          -- Navigation (responsive, sticky)
      blog-card.tsx       -- Post card (image, meta, tags)
      blog-list.tsx       -- Grid layout wrapper
      markdown-renderer.tsx  -- react-markdown + remark-gfm
      analytics/          -- Summary cards, tables
      charts/             -- Chart.js (bar, doughnut)
    lib/
      blog.ts             -- FS-based post reader (gray-matter)
      analytics.ts        -- Post analytics computation
      types.ts            -- TypeScript interfaces
      constants/colors.ts -- Chart color constants
  content/
    posts/                -- Published markdown files
    drafts/               -- Draft markdown files
```

### Identified Gaps

| Area                   | Current State                          | Gap                                            |
| ---------------------- | -------------------------------------- | ----------------------------------------------- |
| Search                 | None                                   | No way to find content                          |
| Tag Filtering          | Tags displayed but not clickable       | No tag-based navigation                         |
| Reading Experience     | Basic Markdown render                  | No TOC, reading time, code highlighting         |
| SEO                    | Basic metadata only                    | No sitemap, OG images, structured data          |
| Dark Mode              | CSS prefers-color-scheme only          | No manual toggle                                |
| Content Discovery      | Recent posts on home only              | No related posts, series, categories            |
| Social                 | None                                   | No sharing, comments                            |
| Performance            | No optimization                        | No image optimization config, no ISR            |
| Accessibility          | Minimal                                | No skip links, ARIA roles, focus management     |
| Content Management     | Manual file creation                   | No CLI tools, templates, or admin interface     |

---

## 2. Recommended Features (Priority Order)

### Tier 1 -- Core Experience (High Impact, Low-Medium Complexity)

| # | Feature                        | Impact | Complexity | Effort   |
|---|--------------------------------|--------|------------|----------|
| 1 | Full-Text Search               | HIGH   | MEDIUM     | 2-3 days |
| 2 | Tag Filtering & Tag Pages      | HIGH   | LOW        | 1 day    |
| 3 | Reading Time & TOC             | HIGH   | LOW        | 1 day    |
| 4 | Dark Mode Toggle               | MEDIUM | LOW        | 0.5 day  |
| 5 | Code Syntax Highlighting       | HIGH   | LOW        | 0.5 day  |
| 6 | SEO Enhancement Suite          | HIGH   | MEDIUM     | 1-2 days |

### Tier 2 -- Engagement & Discovery (Medium Impact, Medium Complexity)

| # | Feature                        | Impact | Complexity | Effort   |
|---|--------------------------------|--------|------------|----------|
| 7 | Related Posts                  | MEDIUM | MEDIUM     | 1 day    |
| 8 | Post Series / Categories       | MEDIUM | MEDIUM     | 1-2 days |
| 9 | Social Share Buttons           | MEDIUM | LOW        | 0.5 day  |
| 10| RSS Feed                       | MEDIUM | LOW        | 0.5 day  |
| 11| Newsletter Subscription        | MEDIUM | MEDIUM     | 1 day    |
| 12| Reading Progress Indicator     | LOW    | LOW        | 0.5 day  |

### Tier 3 -- Advanced Features (High Impact, High Complexity)

| # | Feature                        | Impact | Complexity | Effort   |
|---|--------------------------------|--------|------------|----------|
| 13| Comments System (Giscus)       | HIGH   | MEDIUM     | 1 day    |
| 14| Admin Dashboard / CMS          | HIGH   | HIGH       | 3-5 days |
| 15| i18n (Internationalization)    | MEDIUM | HIGH       | 3-4 days |
| 16| View Count & Reactions         | MEDIUM | MEDIUM     | 1-2 days |
| 17| AI-Powered Content Summary     | HIGH   | MEDIUM     | 1-2 days |
| 18| Image Gallery & Lightbox       | LOW    | MEDIUM     | 1 day    |

---

## 3. Feature Details

### Feature 1: Full-Text Search

**Problem**: Users have no way to find specific content across posts.

**Technical Approach**:
- Build a static search index at build time using `FlexSearch` (lightweight, fast)
- Generate `/public/search-index.json` during `next build`
- Client-side search component with debounced input
- Highlight matching terms in results

**Architecture**:
```
src/
  lib/
    search.ts              -- Build-time index generator
  app/
    api/search-index/
      route.ts             -- GET endpoint returning pre-built index
  components/
    search/
      search-dialog.tsx    -- Modal search (Cmd+K trigger)
      search-results.tsx   -- Result list with highlights
```

**Key Decisions**:
- FlexSearch over Algolia: Zero external dependency, no API keys, works offline
- Alternative: `fuse.js` for fuzzy matching (simpler but less performant)
- Cmd+K keyboard shortcut for power users

**Dependencies**: `flexsearch` (8KB gzipped)

---

### Feature 2: Tag Filtering & Tag Pages

**Problem**: Tags are displayed on blog cards but are not interactive.

**Technical Approach**:
- Add dynamic route `/blog/tag/[tag]` for tag-filtered views
- Make tag chips on blog list page clickable with URL query params
- Add `getPostsByTag()` utility to `blog.ts`
- Generate static params for all tags

**Architecture**:
```
src/
  app/
    blog/
      tag/
        [tag]/
          page.tsx         -- Tag-filtered post list
  lib/
    blog.ts                -- Add getPostsByTag()
  components/
    tag-chip.tsx            -- Reusable clickable tag component
```

**Key Decisions**:
- Dynamic route `/blog/tag/[tag]` over query params: Better SEO, shareable URLs
- `generateStaticParams` for SSG of all tag pages
- URL-encode tag names to handle special characters

---

### Feature 3: Reading Time & Table of Contents

**Problem**: No reading time estimate; long posts lack navigation.

**Technical Approach**:
- Calculate reading time from word count (200 WPM Korean, 250 WPM English)
- Extract headings from Markdown AST for TOC generation
- Sticky sidebar TOC on desktop, collapsible on mobile
- Intersection Observer for active heading highlighting

**Architecture**:
```
src/
  lib/
    reading-time.ts        -- Reading time calculator
    toc.ts                 -- Heading extraction from Markdown
  components/
    blog/
      reading-time.tsx     -- "X min read" badge
      table-of-contents.tsx -- Sticky TOC sidebar
```

**Key Decisions**:
- Parse headings from raw Markdown (regex) rather than DOM: Works in SSR
- Korean text detection for adjusted WPM calculation
- Scroll spy via Intersection Observer for performance

---

### Feature 4: Dark Mode Toggle

**Problem**: Dark mode depends solely on OS preference; no user control.

**Technical Approach**:
- Add theme context provider with `localStorage` persistence
- Toggle button in header with smooth transition
- Three states: light, dark, system
- Inline script in `<head>` to prevent FOUC (Flash of Unstyled Content)

**Architecture**:
```
src/
  components/
    theme-provider.tsx     -- Context provider, localStorage sync
    theme-toggle.tsx       -- Sun/Moon toggle button
  app/
    layout.tsx             -- Wrap with ThemeProvider
```

**Key Decisions**:
- `class` strategy over `media` for Tailwind dark mode: Enables manual control
- Inline `<script>` in layout to read localStorage before paint
- `next-themes` library as alternative (well-tested, handles edge cases)

**Dependencies**: `next-themes` (optional, 2KB)

---

### Feature 5: Code Syntax Highlighting

**Problem**: Code blocks render without syntax highlighting.

**Technical Approach**:
- Integrate `rehype-pretty-code` with `shiki` for server-side highlighting
- Support line numbers, line highlighting, file names
- Copy-to-clipboard button on code blocks
- Theme-aware syntax colors

**Architecture**:
```
src/
  components/
    markdown-renderer.tsx  -- Add rehype-pretty-code plugin
    code-block.tsx         -- Custom code block with copy button
```

**Key Decisions**:
- `shiki` over `Prism.js`: Better language support, no client-side JS
- Server-side highlighting: Zero client bundle impact
- Theme: `github-dark` / `github-light` matching dark mode state

**Dependencies**: `rehype-pretty-code`, `shiki`

---

### Feature 6: SEO Enhancement Suite

**Problem**: Minimal metadata; no sitemap, OG images, or structured data.

**Technical Approach**:
- Dynamic `sitemap.xml` via Next.js `sitemap.ts`
- `robots.txt` via Next.js `robots.ts`
- Open Graph image generation using `next/og` (ImageResponse)
- JSON-LD structured data for blog posts (Article schema)
- Canonical URLs

**Architecture**:
```
src/
  app/
    sitemap.ts             -- Dynamic sitemap generation
    robots.ts              -- Robots.txt
    blog/
      [slug]/
        opengraph-image.tsx -- Dynamic OG image per post
  lib/
    structured-data.ts     -- JSON-LD generators
```

**Key Decisions**:
- `next/og` for OG images: No external service, runs at edge
- JSON-LD over microdata: Cleaner, easier to maintain
- Per-post OG images with title, author, date rendered on canvas

---

### Feature 7: Related Posts

**Problem**: No content discovery after reading a post.

**Technical Approach**:
- Tag-based similarity scoring (Jaccard index)
- Display 3 related posts at the bottom of each post page
- Fallback to recent posts if no tag overlap
- Pre-compute relationships at build time

**Architecture**:
```
src/
  lib/
    related-posts.ts       -- Similarity computation
  components/
    blog/
      related-posts.tsx    -- Related posts grid
```

**Key Decisions**:
- Tag-based matching is sufficient for a Markdown-based blog
- Future: Consider TF-IDF or embedding-based similarity for larger content
- Cache computation results per build

---

### Feature 8: Post Series / Categories

**Problem**: No way to organize multi-part content or group by category.

**Technical Approach**:
- Extend frontmatter with `series` and `category` fields
- Create `/blog/series/[name]` and `/blog/category/[name]` routes
- Series navigation component (prev/next within series)
- Category index page

**Frontmatter Extension**:
```yaml
---
title: "Part 1: Introduction"
series: "nextjs-deep-dive"
seriesOrder: 1
category: "Tutorial"
---
```

**Architecture**:
```
src/
  app/
    blog/
      series/
        [name]/page.tsx
      category/
        [name]/page.tsx
  components/
    blog/
      series-nav.tsx       -- Prev/Next in series
      category-badge.tsx
  lib/
    blog.ts                -- Add getPostsBySeries(), getPostsByCategory()
    types.ts               -- Extend BlogPost interface
```

---

### Feature 9: Social Share Buttons

**Problem**: No easy way for readers to share posts.

**Technical Approach**:
- Native Web Share API with fallback
- Platform-specific share URLs (X/Twitter, LinkedIn, Facebook)
- Copy link to clipboard
- Share count display (optional, via API)

**Architecture**:
```
src/
  components/
    blog/
      share-buttons.tsx    -- Share button group
```

**Key Decisions**:
- Web Share API first (works natively on mobile)
- No third-party share widgets (privacy, performance)
- SVG icons, no external icon library dependency

---

### Feature 10: RSS Feed

**Problem**: No syndication support for feed readers.

**Technical Approach**:
- Generate RSS 2.0 and Atom feeds via Route Handler
- Include full content or excerpt in feed items
- Auto-discovery `<link>` in layout head

**Architecture**:
```
src/
  app/
    feed.xml/
      route.ts             -- RSS 2.0 feed
    atom.xml/
      route.ts             -- Atom feed
```

**Dependencies**: None (manual XML generation) or `feed` library

---

### Feature 11: Newsletter Subscription

**Problem**: No way to retain readers or notify about new content.

**Technical Approach**:
- Email collection form component
- Integration options: Buttondown, Resend, ConvertKit API
- Server Action for form submission
- Success/error state handling

**Architecture**:
```
src/
  app/
    api/subscribe/
      route.ts             -- Newsletter API endpoint
  components/
    newsletter-form.tsx    -- Subscription form
```

**Key Decisions**:
- Buttondown for simplicity (free tier, API-based)
- Alternative: Resend for transactional + marketing emails
- Server Action pattern for progressive enhancement

---

### Feature 12: Reading Progress Indicator

**Problem**: No visual cue for reading progress on long posts.

**Technical Approach**:
- Scroll-based progress bar at top of page
- `useEffect` with scroll event listener (passive)
- Thin, animated bar (2-3px)

**Architecture**:
```
src/
  components/
    blog/
      reading-progress.tsx -- Progress bar component
```

**Key Decisions**:
- CSS transform for animation (GPU-accelerated)
- Passive scroll listener for performance
- Only visible on post detail pages

---

### Feature 13: Comments System (Giscus)

**Problem**: No reader interaction or discussion capability.

**Technical Approach**:
- Giscus integration (GitHub Discussions-powered)
- Lazy load comments below post content
- Theme sync with dark mode
- Alternative: Utterances (GitHub Issues-based, simpler)

**Architecture**:
```
src/
  components/
    blog/
      comments.tsx         -- Giscus wrapper component
```

**Dependencies**: `@giscus/react`

**Key Decisions**:
- Giscus over custom solution: Zero backend, GitHub authentication
- Lazy load with Intersection Observer: No impact on initial page load
- Reactions support built-in

---

### Feature 14: Admin Dashboard / Lightweight CMS

**Problem**: Content management requires manual file editing.

**Technical Approach**:
- Protected admin route (`/admin`)
- Live Markdown editor with preview
- Draft management (create, edit, publish, delete)
- File upload for images
- Simple auth via environment variable or GitHub OAuth

**Architecture**:
```
src/
  app/
    admin/
      page.tsx             -- Dashboard overview
      posts/
        page.tsx           -- Post list management
        new/page.tsx       -- Create new post
        [slug]/
          edit/page.tsx    -- Edit existing post
      layout.tsx           -- Admin layout with sidebar
  lib/
    admin/
      auth.ts              -- Authentication logic
      file-ops.ts          -- Server-side file operations
```

**Key Decisions**:
- File-system operations via Server Actions (no database needed)
- Monaco Editor or CodeMirror for Markdown editing
- Split-pane editor (Markdown | Preview)
- This feature works only in development/local mode for security

**Dependencies**: `@monaco-editor/react` or `@codemirror/lang-markdown`

---

### Feature 15: i18n (Internationalization)

**Problem**: Content only in one language.

**Technical Approach**:
- Next.js middleware-based locale detection
- Separate content directories per locale
- UI string translations via JSON files
- Language switcher in header

**Architecture**:
```
content/
  ko/posts/
  en/posts/
src/
  app/
    [locale]/
      page.tsx
      blog/...
  lib/
    i18n/
      config.ts
      dictionaries/
        ko.json
        en.json
  middleware.ts
```

---

### Feature 16: View Count & Reactions

**Problem**: No engagement metrics visible to readers.

**Technical Approach**:
- Lightweight view counter using Upstash Redis (serverless)
- Reaction buttons (like, bookmark)
- Server Action for incrementing counts
- Display view count on post cards and detail pages

**Architecture**:
```
src/
  lib/
    views.ts               -- Redis-based view counter
    reactions.ts            -- Reaction store
  components/
    blog/
      view-counter.tsx
      reaction-buttons.tsx
  app/
    api/views/
      [slug]/route.ts      -- GET/POST view count
```

**Dependencies**: `@upstash/redis`

---

### Feature 17: AI-Powered Content Summary

**Problem**: No quick way to grasp post content without reading.

**Technical Approach**:
- Generate summaries at build time using OpenAI API
- Cache summaries in frontmatter or separate JSON
- Display as expandable section above post content
- Fallback to excerpt if API unavailable

**Architecture**:
```
src/
  lib/
    ai-summary.ts          -- OpenAI integration
  components/
    blog/
      ai-summary.tsx       -- Collapsible summary section
  scripts/
    generate-summaries.ts  -- Build-time summary generation
```

**Dependencies**: `openai`

---

### Feature 18: Image Gallery & Lightbox

**Problem**: No enhanced image viewing experience.

**Technical Approach**:
- Custom Markdown image renderer with lightbox
- Gallery component for multiple images
- Next/Image optimization integration
- Zoom and pan support

**Architecture**:
```
src/
  components/
    blog/
      image-lightbox.tsx   -- Full-screen image viewer
      image-gallery.tsx    -- Grid gallery component
```

---

## 4. Technology Stack Recommendations

### New Dependencies (by phase)

| Phase | Package                | Purpose                    | Size     |
|-------|------------------------|----------------------------|----------|
| 1     | `flexsearch`           | Full-text search           | ~8KB     |
| 1     | `rehype-pretty-code`   | Syntax highlighting        | ~15KB    |
| 1     | `shiki`                | Highlighting engine        | ~1MB*    |
| 1     | `next-themes`          | Dark mode management       | ~2KB     |
| 2     | `feed`                 | RSS/Atom generation        | ~12KB    |
| 2     | `@giscus/react`        | Comments system            | ~5KB     |
| 3     | `@upstash/redis`       | Serverless KV store        | ~20KB    |
| 3     | `openai`               | AI summary generation      | ~50KB    |

*shiki is loaded server-side only, does not affect client bundle

### Architecture Principles for Extensions

```
                    +---------------------+
                    |   Next.js App Router |
                    |   (Server Components)|
                    +----------+----------+
                               |
            +------------------+------------------+
            |                  |                  |
    +-------+-------+  +------+------+  +--------+--------+
    | Content Layer  |  | Feature     |  | External        |
    | (Filesystem)   |  | Components  |  | Services        |
    |                |  |             |  |                 |
    | - Markdown     |  | - Search    |  | - Giscus        |
    | - gray-matter  |  | - TOC       |  | - Upstash Redis |
    | - Frontmatter  |  | - Comments  |  | - OpenAI        |
    |                |  | - Share     |  | - RSS/Atom      |
    +-------+-------+  +------+------+  +--------+--------+
            |                  |                  |
    +-------+------------------+------------------+-------+
    |                   Shared Library                     |
    |   src/lib/ (types, utils, blog.ts, search.ts, ...)  |
    +-----------------------------------------------------+
```

### Component Organization Strategy

```
src/components/
  ui/                     -- Generic UI primitives
    button.tsx
    dialog.tsx
    tooltip.tsx
  blog/                   -- Blog-specific components
    table-of-contents.tsx
    reading-time.tsx
    reading-progress.tsx
    related-posts.tsx
    share-buttons.tsx
    comments.tsx
    series-nav.tsx
    ai-summary.tsx
    image-lightbox.tsx
  search/                 -- Search feature
    search-dialog.tsx
    search-results.tsx
  analytics/              -- Analytics (existing)
    summary-cards.tsx
    posts-table.tsx
    top-tags-table.tsx
  charts/                 -- Charts (existing)
    tag-distribution-chart.tsx
    monthly-posts-chart.tsx
    top-tags-chart.tsx
  layout/                 -- Layout components
    header.tsx
    footer.tsx
    theme-toggle.tsx
    newsletter-form.tsx
```

---

## 5. Implementation Roadmap

### Phase 1: Core Experience Enhancement (Week 1-2)

**Goal**: Transform the basic blog into a polished reading experience.

```
Phase 1 Sub-plans:
  Plan 1-A: Dark Mode Toggle
  Plan 1-B: Code Syntax Highlighting
  Plan 1-C: Reading Time & Table of Contents
  Plan 1-D: Tag Filtering & Tag Pages
  Plan 1-E: Full-Text Search
  Plan 1-F: SEO Enhancement Suite
```

**Execution Order**: 1-A -> 1-B -> 1-C -> 1-D -> 1-E -> 1-F

**Rationale**: Dark mode and syntax highlighting are quick wins that visibly improve the experience. Search and SEO are foundational features that benefit all subsequent work.

---

### Phase 2: Engagement & Discovery (Week 3-4)

**Goal**: Increase reader retention and content discoverability.

```
Phase 2 Sub-plans:
  Plan 2-A: Related Posts
  Plan 2-B: Post Series & Categories
  Plan 2-C: Social Share Buttons
  Plan 2-D: RSS Feed
  Plan 2-E: Reading Progress Indicator
  Plan 2-F: Comments System (Giscus)
```

**Execution Order**: 2-A -> 2-B -> 2-C -> 2-D -> 2-E -> 2-F

**Rationale**: Related posts and series/categories build the content graph. Social features and comments add community interaction.

---

### Phase 3: Advanced & AI Features (Week 5-8)

**Goal**: Add premium features that differentiate the platform.

```
Phase 3 Sub-plans:
  Plan 3-A: View Count & Reactions (Upstash Redis)
  Plan 3-B: Newsletter Subscription
  Plan 3-C: AI-Powered Content Summary
  Plan 3-D: Admin Dashboard / Lightweight CMS
  Plan 3-E: Image Gallery & Lightbox
  Plan 3-F: i18n (if needed)
```

**Execution Order**: 3-A -> 3-B -> 3-C -> 3-D -> 3-E -> 3-F

**Rationale**: External service integrations and complex features should be built on a stable foundation from Phases 1-2.

---

## 6. Sub-Plan Structure

Each feature should be implemented as an independent plan with the following structure:

```markdown
# Plan [Phase]-[Letter]: [Feature Name]

## Objective
One-sentence description of what this plan delivers.

## Prerequisites
- List of features or infrastructure that must exist first.

## Files to Create
- path/to/new-file.tsx -- Description

## Files to Modify
- path/to/existing-file.tsx -- What changes

## Implementation Steps
1. Step with specific detail
2. Step with specific detail
3. ...

## Type Changes (types.ts)
- New interfaces or extensions to existing ones

## Testing Checklist
- [ ] Feature works in light mode
- [ ] Feature works in dark mode
- [ ] Feature works on mobile
- [ ] Feature works with 0 posts
- [ ] Feature works with many posts
- [ ] No TypeScript errors
- [ ] No console errors

## Rollback
How to disable this feature without breaking others.
```

---

## 7. Detailed Sub-Plans

### Plan 1-A: Dark Mode Toggle

**Objective**: Allow users to manually switch between light/dark themes with persistence.

**Prerequisites**: None

**Files to Create**:
- `src/components/theme-provider.tsx` -- Context provider with localStorage sync
- `src/components/theme-toggle.tsx` -- Toggle button (sun/moon icons)

**Files to Modify**:
- `src/app/layout.tsx` -- Wrap children with ThemeProvider, add inline script
- `src/app/globals.css` -- Remove `@media (prefers-color-scheme: dark)` block, add `.dark` class rules
- `src/components/header.tsx` -- Add ThemeToggle to nav

**Implementation Steps**:
1. Install `next-themes` or implement custom provider
2. Create ThemeProvider wrapping `<html>` element with class strategy
3. Create ThemeToggle button with three states (light/dark/system)
4. Add inline script to `layout.tsx` to prevent FOUC
5. Update Tailwind config if needed for `darkMode: 'class'`
6. Test across all pages

**Estimated Effort**: 0.5 day

---

### Plan 1-B: Code Syntax Highlighting

**Objective**: Render code blocks with proper syntax highlighting and copy button.

**Prerequisites**: Plan 1-A (for theme-aware highlighting)

**Files to Create**:
- `src/components/blog/code-block.tsx` -- Custom code block with copy button

**Files to Modify**:
- `src/components/markdown-renderer.tsx` -- Add rehype-pretty-code plugin
- `src/app/globals.css` -- Add syntax highlighting CSS variables

**Implementation Steps**:
1. Install `rehype-pretty-code` and `shiki`
2. Configure rehype-pretty-code with theme options
3. Create CodeBlock component with copy-to-clipboard
4. Update MarkdownRenderer to use rehype plugin
5. Add CSS for line numbers and highlighted lines
6. Test with various language code blocks

**Estimated Effort**: 0.5 day

---

### Plan 1-C: Reading Time & TOC

**Objective**: Show estimated reading time and navigable table of contents for each post.

**Prerequisites**: None

**Files to Create**:
- `src/lib/reading-time.ts` -- Reading time calculator
- `src/lib/toc.ts` -- Heading extractor
- `src/components/blog/reading-time-badge.tsx` -- Display component
- `src/components/blog/table-of-contents.tsx` -- Sticky sidebar TOC

**Files to Modify**:
- `src/app/blog/[slug]/page.tsx` -- Add TOC sidebar layout and reading time
- `src/components/blog-card.tsx` -- Add reading time badge
- `src/lib/types.ts` -- Add `readingTime` to BlogPostMeta

**Implementation Steps**:
1. Implement `calculateReadingTime(content: string)` supporting Korean
2. Implement `extractHeadings(content: string)` returning heading tree
3. Create ReadingTimeBadge component
4. Create TableOfContents with scroll spy (Intersection Observer)
5. Update post detail layout to two-column on desktop (content + TOC)
6. Add reading time to blog cards

**Estimated Effort**: 1 day

---

### Plan 1-D: Tag Filtering & Tag Pages

**Objective**: Make tags interactive with dedicated tag pages and filtered views.

**Prerequisites**: None

**Files to Create**:
- `src/app/blog/tag/[tag]/page.tsx` -- Tag-filtered post list
- `src/components/tag-chip.tsx` -- Reusable clickable tag

**Files to Modify**:
- `src/lib/blog.ts` -- Add `getPostsByTag(tag: string)`
- `src/app/blog/page.tsx` -- Use TagChip instead of plain spans
- `src/components/blog-card.tsx` -- Use TagChip for tags

**Implementation Steps**:
1. Add `getPostsByTag()` to blog.ts
2. Create TagChip component as Link to `/blog/tag/[encoded-tag]`
3. Create tag page with generateStaticParams
4. Add tag count display
5. Update blog list page to use interactive TagChip
6. Add breadcrumb navigation on tag pages

**Estimated Effort**: 1 day

---

### Plan 1-E: Full-Text Search

**Objective**: Enable users to search across all blog content with Cmd+K shortcut.

**Prerequisites**: None

**Files to Create**:
- `src/lib/search.ts` -- Search index builder and searcher
- `src/components/search/search-dialog.tsx` -- Modal search UI
- `src/components/search/search-results.tsx` -- Results list

**Files to Modify**:
- `src/components/header.tsx` -- Add search trigger button
- `src/app/layout.tsx` -- Add SearchDialog to layout

**Implementation Steps**:
1. Install `flexsearch`
2. Build search index from all posts (title, excerpt, content, tags)
3. Create SearchDialog with Cmd+K keyboard shortcut
4. Implement debounced search with result highlighting
5. Add search trigger icon to header
6. Handle empty states and loading

**Estimated Effort**: 2-3 days

---

### Plan 1-F: SEO Enhancement Suite

**Objective**: Maximize search engine visibility with sitemap, OG images, and structured data.

**Prerequisites**: None

**Files to Create**:
- `src/app/sitemap.ts` -- Dynamic sitemap
- `src/app/robots.ts` -- Robots.txt
- `src/app/blog/[slug]/opengraph-image.tsx` -- Dynamic OG images
- `src/lib/structured-data.ts` -- JSON-LD generators

**Files to Modify**:
- `src/app/layout.tsx` -- Add global structured data, canonical URL
- `src/app/blog/[slug]/page.tsx` -- Add article structured data, enhanced metadata

**Implementation Steps**:
1. Create sitemap.ts using getAllSlugs()
2. Create robots.ts with sitemap reference
3. Create OG image route with ImageResponse
4. Implement JSON-LD for WebSite, Blog, BlogPosting schemas
5. Add canonical URLs to all pages
6. Enhance metadata with openGraph and twitter card properties

**Estimated Effort**: 1-2 days

---

## 8. Architecture Trade-offs & Decisions

### Decision 1: Static vs. Dynamic Content

**Choice**: Static generation with filesystem-based content (current approach)

**Rationale**: For a Markdown-based blog, static generation provides the best performance, simplest deployment, and zero infrastructure cost. The trade-off is that dynamic features (view counts, comments) require external services.

**Alternative Considered**: Database-backed content (PostgreSQL + Prisma). Rejected because it adds unnecessary complexity for the current scale.

---

### Decision 2: Search Implementation

**Choice**: Client-side search with FlexSearch

**Rationale**: No server infrastructure needed, works offline, instant results. The entire search index is downloaded once and cached by the browser.

**Alternative Considered**: Algolia. Better for large-scale content (1000+ posts) but requires external service, API keys, and has cost implications.

**When to Reconsider**: If content exceeds 500 posts, the client-side index may become too large (>2MB). At that point, migrate to server-side search with Algolia or Meilisearch.

---

### Decision 3: Comments System

**Choice**: Giscus (GitHub Discussions)

**Rationale**: Zero backend, free, Markdown support, GitHub authentication (target audience is developers), reactions support.

**Alternative Considered**: Custom comments with database. More flexible but requires authentication, moderation, and database infrastructure.

**When to Reconsider**: If target audience is non-developers, switch to Disqus or build custom with Supabase.

---

### Decision 4: State Management for New Features

**Choice**: React Context + Server Components

**Rationale**: Theme and search are the only features needing client-side state. React Context is sufficient. Server Components handle data fetching without client-side state management libraries.

**Alternative Considered**: Zustand, Jotai. Unnecessary complexity for the current feature set.

---

### Decision 5: External Service Dependencies

**Choice**: Minimize external dependencies; prefer build-time generation

| Feature       | Approach         | External Service |
|---------------|------------------|-----------------|
| Search        | Build-time index | None            |
| Comments      | Giscus           | GitHub          |
| View Counts   | Upstash Redis    | Upstash         |
| Newsletter    | Buttondown       | Buttondown      |
| AI Summary    | Build-time gen   | OpenAI          |

**Rationale**: Each external service is optional and the blog functions fully without any of them. Features degrade gracefully.

---

## 9. Risks & Mitigation

| Risk                                    | Probability | Impact | Mitigation                                        |
|-----------------------------------------|-------------|--------|---------------------------------------------------|
| Search index too large for client-side  | LOW         | MEDIUM | Set content threshold; migrate to server-side     |
| Shiki bundle increases build time       | MEDIUM      | LOW    | Server-only loading; cache transformations         |
| Feature bloat slows page load           | MEDIUM      | HIGH   | Bundle analysis per phase; lazy load non-critical  |
| External service downtime (Giscus)      | LOW         | LOW    | Graceful fallback; features are optional           |
| Dark mode FOUC                          | MEDIUM      | LOW    | Inline script technique; next-themes handles this  |
| Complex admin CMS security              | HIGH        | HIGH   | Local/dev-only mode initially; add auth later      |

---

## 10. Performance Budget

| Metric                  | Current  | Target (Phase 1) | Target (Phase 3) |
|-------------------------|----------|-------------------|-------------------|
| First Contentful Paint  | ~1.2s    | < 1.0s            | < 1.0s            |
| Largest Contentful Paint| ~2.0s    | < 1.5s            | < 1.8s            |
| Total JS Bundle (page)  | ~90KB    | < 120KB           | < 150KB           |
| Lighthouse Score        | ~85      | > 95              | > 90              |
| Time to Interactive     | ~1.5s    | < 1.2s            | < 1.5s            |

**Strategy**: Use `next/dynamic` for heavy components (charts, search dialog, comments), prefer Server Components, lazy load below-the-fold features.

---

## 11. Monitoring Checklist (Post-Implementation)

After each phase, verify:

- [ ] `next build` completes without errors
- [ ] All pages pass Lighthouse audit > 90
- [ ] No layout shift (CLS < 0.1)
- [ ] Bundle size within budget (check with `@next/bundle-analyzer`)
- [ ] All features work on mobile (320px+)
- [ ] Dark mode consistent across all new components
- [ ] TypeScript strict mode: zero `any` types
- [ ] No accessibility regressions (axe-core audit)

---

## Summary

This strategy transforms the current AI Blog System from a basic Markdown blog into a feature-rich, modern publishing platform through 18 carefully prioritized features across 3 phases. The architecture maintains the simplicity of filesystem-based content while selectively adding external services for interactive features. Each feature is designed as an independent sub-plan that can be implemented, tested, and rolled back without affecting others.

**Total Estimated Effort**: 4-8 weeks (depending on scope selection)
**Recommended Starting Point**: Plan 1-A (Dark Mode Toggle) -- immediate visual impact, minimal risk
