# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
Next.js 16 blog platform with built-in analytics, markdown content management, and Chart.js visualizations.

## Technology Stack
- **Framework**: Next.js 16.1.6 with App Router and Turbopack
- **Runtime**: React 19.2.3
- **Language**: TypeScript 5 (strict mode)
- **Styling**: Tailwind CSS 4 with @tailwindcss/typography
- **Content**: Markdown with gray-matter frontmatter parsing
- **Rendering**: react-markdown with remark-gfm for GFM support
- **Analytics**: Chart.js 4.5 via react-chartjs-2
- **Dates**: date-fns for date formatting and parsing
- **Package Manager**: npm (uses pnpm lockfiles in node_modules)

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
pnpm run dev

# Production build
pnpm run build

# Start production server
pnpm start

# Run linter
pnpm run lint
```

## Architecture

### Content Management
- Blog posts stored as Markdown files with frontmatter
- **Published posts**: `content/posts/*.md`
- **Draft posts**: `content/drafts/*.md`
- **Images**: `public/images/blog/`
- Frontmatter schema:
  ```yaml
  ---
  title: "Post Title"
  date: "YYYY-MM-DD"
  author: "Author Name"
  tags: ["tag1", "tag2"]
  excerpt: "Brief summary"
  coverImage: "/images/blog/cover.jpg"  # optional
  ---
  ```

### Core Data Layer (`src/lib/`)
- **`blog.ts`**: Primary content API
  - `getAllPosts()` → sorted list of published posts (newest first)
  - `getPostBySlug(slug)` → full post with content
  - `getAllSlugs()` → all published post slugs
  - `getAllTags()` → unique tags across all posts
- **`analytics.ts`**: Analytics computation
  - `computeAnalytics()` → aggregated stats (post counts, tags, word counts, monthly distribution)
  - Analyzes both published and draft posts
  - Word/character counting for content metrics
- **`types.ts`**: TypeScript interfaces for BlogPost, BlogPostMeta, AnalyticsData, etc.

### Routing Structure
- `/` → Home page (main blog list)
- `/blog` → Blog listing page
- `/blog/[slug]` → Individual post page (dynamic route)
- `/analytics` → Analytics dashboard with charts and tables

### Component Organization
- **Layout components**: `header.tsx` (navigation)
- **Blog components**: `blog-card.tsx`, `blog-list.tsx`, `markdown-renderer.tsx`
- **Analytics components**: `analytics/summary-cards.tsx`, `analytics/top-tags-table.tsx`, `analytics/posts-table.tsx`
- **Chart components**: `charts/tag-distribution-chart.tsx`, `charts/monthly-posts-chart.tsx`, `charts/top-tags-chart.tsx`

### Server vs Client Components
- Default to Server Components (no 'use client' directive)
- Use `'use client'` only when required for:
  - Chart.js visualization components (react-chartjs-2)
  - Interactive UI elements with event handlers
  - Components using hooks like useState, useEffect

## Coding Conventions

### File Naming
- Components: `kebab-case.tsx` (e.g., `blog-card.tsx`)
- Types/utilities: `kebab-case.ts`
- PascalCase for component names in code

### TypeScript
- Strict mode enabled
- Avoid `any` types
- Use interfaces from `src/lib/types.ts`
- Path alias: `@/*` → `./src/*`

### Styling
- Tailwind utility classes preferred
- Minimize custom CSS
- Mobile-first responsive design
- Dark mode classes available (e.g., `dark:bg-zinc-900`)

### Content Parsing
- Use `gray-matter` for frontmatter extraction
- Markdown rendering via `react-markdown` with `remark-gfm`
- Typography plugin for prose styling: `prose dark:prose-invert`

## Important Notes

### WSL2 Considerations
- If `@next/swc-linux-x64-gnu` binary becomes corrupted, run:
  ```bash
  rm -rf node_modules && npm install
  ```
- Parent directory `package-lock.json` warnings can be ignored

### Metadata & SEO
- Set appropriate `<title>` and `description` metadata in page components
- Use `export const metadata: Metadata` pattern
- Template pattern in root layout: `%s | AI Blog`

### Static Generation
- Blog posts use static generation with dynamic routes
- `generateStaticParams` in `[slug]/page.tsx` for build-time generation
- Analytics page computes at request time (Server Component)

## Adding New Features

### Adding a New Blog Post
1. Create `content/posts/my-post.md` with proper frontmatter
2. Add cover image to `public/images/blog/` if needed
3. Post will automatically appear in listings and analytics

### Adding a New Route
1. Create file in `src/app/` following App Router conventions
2. Export metadata for SEO
3. Prefer Server Components unless interactivity required

### Adding a New Chart Type
1. Create client component in `src/components/charts/`
2. Use `'use client'` directive
3. Import Chart.js components from `react-chartjs-2`
4. Follow existing chart component patterns for consistent styling
