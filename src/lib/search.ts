import { Index } from 'flexsearch';

export interface SearchResult {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
}

let searchIndex: Index | null = null;
let postsMap: Map<string, SearchResult> | null = null;

/**
 * Builds search index from provided posts data.
 * This runs on the client side with pre-fetched data.
 * Index is cached after first build for performance.
 */
export function buildSearchIndex(posts: SearchResult[]) {
  if (searchIndex && postsMap) {
    return { index: searchIndex, posts: postsMap };
  }

  // Initialize FlexSearch with optimized settings
  searchIndex = new Index({
    tokenize: 'forward', // Prefix matching for better autocomplete
    cache: true, // Cache search results
    resolution: 9, // Higher resolution for better accuracy
  });

  postsMap = new Map();

  // Index each post with combined searchable content
  posts.forEach((post) => {
    const searchableContent = `${post.title} ${post.excerpt} ${post.tags.join(' ')}`;
    searchIndex!.add(post.slug, searchableContent);
    postsMap!.set(post.slug, post);
  });

  return { index: searchIndex, posts: postsMap };
}

/**
 * Search posts by query string.
 * Returns up to 10 matching results.
 */
export function searchPosts(posts: SearchResult[], query: string): SearchResult[] {
  if (!query.trim()) return [];

  const { index, posts: postsMapData } = buildSearchIndex(posts);
  const results = index.search(query, { limit: 10 });

  return results
    .map((slug) => postsMapData.get(String(slug)))
    .filter((post): post is SearchResult => post !== undefined);
}
