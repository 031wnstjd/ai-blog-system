'use server';

import { getAllPosts } from '@/lib/blog';
import { Index } from 'flexsearch';

export interface SearchResult {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
}

/**
 * Server action for searching blog posts
 * Uses FlexSearch for fast, fuzzy matching
 */
export async function searchPostsAction(query: string): Promise<SearchResult[]> {
  if (!query.trim()) {
    return [];
  }

  const posts = getAllPosts();

  // Initialize FlexSearch with optimized settings
  const searchIndex = new Index({
    tokenize: 'forward', // Prefix matching for better autocomplete
    cache: true, // Cache search results
    resolution: 9, // Higher resolution for better accuracy
  });

  const postsMap = new Map<string, SearchResult>();

  // Index each post with combined searchable content
  posts.forEach((post) => {
    const searchableContent = `${post.title} ${post.excerpt} ${post.tags.join(' ')}`;
    searchIndex.add(post.slug, searchableContent);

    postsMap.set(post.slug, {
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      date: post.date,
      tags: post.tags,
    });
  });

  // Perform search
  const results = searchIndex.search(query, { limit: 10 });

  return results
    .map((slug) => postsMap.get(String(slug)))
    .filter((post): post is SearchResult => post !== undefined);
}
