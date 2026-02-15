import type { BlogPost } from './types'

const BASE_URL = 'https://yourdomain.com' // Update with actual domain in production

/**
 * Generate WebSite schema for root layout
 * Includes SearchAction for search functionality
 */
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

/**
 * Generate Blog schema for blog listing page
 */
export function generateBlogSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'AI Blog',
    description: 'AI와 기술에 대한 인사이트',
    url: `${BASE_URL}/blog`,
  }
}

/**
 * Generate BlogPosting schema for individual post pages
 * Includes author, publisher, and rich metadata
 */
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
