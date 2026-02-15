# Plan 1-F: SEO Enhancement Suite

**Phase**: 1 (Core Experience Enhancement)
**Priority**: HIGH
**Estimated Effort**: 1-2 days
**Assigned Agent**: `coding-agent`

---

## Objective

Maximize search engine visibility with sitemap, robots.txt, Open Graph images, JSON-LD structured data, and enhanced metadata.

---

## Prerequisites

- None (standalone feature)

---

## Files to Create

1. **`src/app/sitemap.ts`**
   - Dynamic sitemap generation
   - Include all posts, pages, tags

2. **`src/app/robots.ts`**
   - Robots.txt configuration
   - Sitemap reference

3. **`src/app/blog/[slug]/opengraph-image.tsx`**
   - Dynamic OG images per post
   - Use Next.js ImageResponse API

4. **`src/lib/structured-data.ts`**
   - JSON-LD generators
   - Schema.org types (WebSite, Blog, BlogPosting, Article)

---

## Files to Modify

1. **`src/app/layout.tsx`**
   - Add global JSON-LD for WebSite schema
   - Add canonical URL

2. **`src/app/blog/[slug]/page.tsx`**
   - Add BlogPosting JSON-LD
   - Enhanced metadata with Open Graph and Twitter cards
   - Add canonical URL

3. **`src/app/blog/page.tsx`**
   - Add Blog CollectionPage JSON-LD

---

## Implementation Steps

### Step 1: Create Sitemap
```typescript
// src/app/sitemap.ts
import { MetadataRoute } from 'next'
import { getAllPosts, getAllTags } from '@/lib/blog'

const BASE_URL = 'https://yourdomain.com' // Update with actual domain

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  const tags = getAllTags()

  // Post pages
  const postUrls = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // Tag pages
  const tagUrls = tags.map((tag) => ({
    url: `${BASE_URL}/blog/tag/${encodeURIComponent(tag)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }))

  // Static pages
  const staticPages = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/analytics`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    },
  ]

  return [...staticPages, ...postUrls, ...tagUrls]
}
```

### Step 2: Create Robots.txt
```typescript
// src/app/robots.ts
import { MetadataRoute } from 'next'

const BASE_URL = 'https://yourdomain.com' // Update with actual domain

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'], // Block if you add admin later
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
```

### Step 3: Create Structured Data Utilities
```typescript
// src/lib/structured-data.ts
import type { BlogPost } from './types'

const BASE_URL = 'https://yourdomain.com' // Update with actual domain

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AI Blog',
    description: 'AI와 기술에 대한 인사이트를 공유하는 블로그 플랫폼',
    url: BASE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BASE_URL}/blog?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function generateBlogSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'AI Blog',
    description: 'AI와 기술에 대한 인사이트',
    url: `${BASE_URL}/blog`,
  }
}

export function generateBlogPostingSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'AI Blog',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logo.png`, // Add logo if available
      },
    },
    image: post.coverImage ? `${BASE_URL}${post.coverImage}` : undefined,
    url: `${BASE_URL}/blog/${post.slug}`,
    keywords: post.tags.join(', '),
  }
}
```

### Step 4: Create Dynamic OG Images
```typescript
// src/app/blog/[slug]/opengraph-image.tsx
import { ImageResponse } from 'next/og'
import { getPostBySlug, getAllSlugs } from '@/lib/blog'

export const runtime = 'edge'
export const alt = 'Blog Post'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export async function generateImageParams() {
  const slugs = getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

export default async function Image({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    return new ImageResponse(<div>Post not found</div>)
  }

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          backgroundColor: '#09090b',
          padding: '60px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 'bold',
              color: '#ffffff',
              marginBottom: 20,
              lineHeight: 1.2,
            }}
          >
            {post.title}
          </div>

          <div
            style={{
              display: 'flex',
              gap: 12,
              marginTop: 20,
            }}
          >
            {post.tags.slice(0, 3).map((tag) => (
              <div
                key={tag}
                style={{
                  backgroundColor: '#3b82f6',
                  color: '#ffffff',
                  padding: '8px 16px',
                  borderRadius: 9999,
                  fontSize: 24,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: '#71717a',
            fontSize: 24,
          }}
        >
          <div>{post.author}</div>
          <div>{post.date}</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
```

### Step 5: Update Root Layout
```typescript
// src/app/layout.tsx
import { generateWebSiteSchema } from '@/lib/structured-data'

export const metadata: Metadata = {
  metadataBase: new URL('https://yourdomain.com'), // Update with actual domain
  title: {
    default: 'AI Blog',
    template: '%s | AI Blog',
  },
  description: 'AI와 기술에 대한 인사이트를 공유하는 블로그 플랫폼',
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://yourdomain.com',
    siteName: 'AI Blog',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateWebSiteSchema()),
          }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  )
}
```

### Step 6: Update Post Detail Page
```typescript
// src/app/blog/[slug]/page.tsx
import { generateBlogPostingSchema } from '@/lib/structured-data'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug)

  if (!post) {
    return { title: 'Post not found' }
  }

  const BASE_URL = 'https://yourdomain.com'

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: `${BASE_URL}/blog/${post.slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [`${BASE_URL}/blog/${post.slug}/opengraph-image`],
    },
    alternates: {
      canonical: `${BASE_URL}/blog/${post.slug}`,
    },
  }
}

export default function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug)
  const schema = generateBlogPostingSchema(post)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article>{/* ... existing content ... */}</article>
    </>
  )
}
```

### Step 7: Update Blog List Page
```typescript
// src/app/blog/page.tsx
import { generateBlogSchema } from '@/lib/structured-data'

export default function BlogPage() {
  const schema = generateBlogSchema()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div>{/* ... existing content ... */}</div>
    </>
  )
}
```

---

## Type Changes

None required

---

## Testing Checklist

- [ ] Sitemap accessible at `/sitemap.xml`
- [ ] Sitemap includes all posts, pages, and tags
- [ ] Robots.txt accessible at `/robots.txt`
- [ ] Robots.txt references sitemap
- [ ] OG images generate correctly for all posts
- [ ] OG images display in social media previews (test with Twitter/LinkedIn)
- [ ] JSON-LD validates (use Google Rich Results Test)
- [ ] Canonical URLs set on all pages
- [ ] Meta descriptions present and unique
- [ ] Open Graph tags present
- [ ] Twitter card tags present
- [ ] No duplicate content issues
- [ ] Lighthouse SEO score > 95

---

## Validation Tools

- **Google Rich Results Test**: https://search.google.com/test/rich-results
- **Schema Markup Validator**: https://validator.schema.org/
- **Open Graph Debugger**: https://www.opengraph.xyz/
- **Twitter Card Validator**: https://cards-dev.twitter.com/validator
- **Lighthouse SEO Audit**: Built into Chrome DevTools

---

## Rollback

To disable:
1. Delete `sitemap.ts` and `robots.ts`
2. Delete `opengraph-image.tsx` from post route
3. Remove JSON-LD scripts from pages
4. Delete `structured-data.ts`
5. Revert metadata changes in layout and pages

---

## Performance Impact

- **Build time**: +15-30 seconds (generating OG images for all posts)
- **Bundle size**: 0KB (server-side only)
- **Runtime**: No impact (static generation)

**Note**: OG image generation can be slow for many posts. Consider caching or generating on-demand in production.

---

## Dependencies

None (uses Next.js built-in APIs)

---

## Configuration Required

**Update BASE_URL in these files:**
- `src/app/sitemap.ts`
- `src/app/robots.ts`
- `src/lib/structured-data.ts`

**Add logo (optional but recommended):**
- Place `logo.png` in `/public/` directory for publisher logo

---

## Success Criteria

✅ Sitemap and robots.txt accessible and valid
✅ OG images display correctly in social media
✅ JSON-LD validates without errors
✅ Posts appear in Google Rich Results
✅ Lighthouse SEO score > 95
✅ Canonical URLs prevent duplicate content issues
