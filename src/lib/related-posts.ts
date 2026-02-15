import { getAllPosts } from "./blog";
import { BlogPostMeta } from "./types";

/**
 * Calculate Jaccard similarity between two sets of tags
 * Jaccard Index = |intersection(A, B)| / |union(A, B)|
 * Returns a value between 0 (no similarity) and 1 (identical)
 */
function jaccardSimilarity(tagsA: string[], tagsB: string[]): number {
  // Normalize tags to lowercase for case-insensitive comparison
  const setA = new Set(tagsA.map((t) => t.toLowerCase()));
  const setB = new Set(tagsB.map((t) => t.toLowerCase()));

  // Calculate intersection: tags that exist in both sets
  const intersection = new Set([...setA].filter((x) => setB.has(x)));

  // Calculate union: all unique tags from both sets
  const union = new Set([...setA, ...setB]);

  // Avoid division by zero
  if (union.size === 0) {
    return 0;
  }

  return intersection.size / union.size;
}

/**
 * Post with its similarity score to the current post
 */
interface ScoredPost extends BlogPostMeta {
  similarityScore: number;
}

/**
 * Get related posts based on tag similarity using Jaccard index
 *
 * @param currentSlug - Slug of the current post to find related posts for
 * @param maxResults - Maximum number of related posts to return (default: 3)
 * @returns Array of related posts sorted by similarity score (highest first)
 *
 * Algorithm:
 * 1. Get all posts except the current one
 * 2. Calculate Jaccard similarity score for each post
 * 3. Sort by similarity score (descending)
 * 4. Return top N posts with non-zero similarity
 * 5. If no similar posts found, return most recent posts
 */
export function getRelatedPosts(
  currentSlug: string,
  maxResults: number = 3
): BlogPostMeta[] {
  const allPosts = getAllPosts();

  // Find the current post
  const currentPost = allPosts.find((p) => p.slug === currentSlug);

  if (!currentPost) {
    // If current post not found, return empty array
    return [];
  }

  // Filter out the current post
  const otherPosts = allPosts.filter((p) => p.slug !== currentSlug);

  // If there are no other posts, return empty array
  if (otherPosts.length === 0) {
    return [];
  }

  // Calculate similarity scores for all other posts
  const scoredPosts: ScoredPost[] = otherPosts.map((post) => ({
    ...post,
    similarityScore: jaccardSimilarity(currentPost.tags, post.tags),
  }));

  // Sort by similarity score (descending)
  scoredPosts.sort((a, b) => b.similarityScore - a.similarityScore);

  // Filter posts with non-zero similarity
  const similarPosts = scoredPosts.filter((p) => p.similarityScore > 0);

  // If we have similar posts, return top N (strip extra fields)
  if (similarPosts.length > 0) {
    return similarPosts.slice(0, maxResults).map((p) => ({
      slug: p.slug,
      title: p.title,
      date: p.date,
      author: p.author,
      tags: p.tags,
      excerpt: p.excerpt,
      coverImage: p.coverImage,
      readingTime: p.readingTime,
      category: p.category,
      series: p.series,
      seriesOrder: p.seriesOrder,
    }));
  }

  // Fallback: if no similar posts found, return most recent posts
  // This ensures we always show something if there are other posts available
  return otherPosts.slice(0, maxResults);
}

/**
 * Check if there are related posts for a given slug
 * Useful for conditional rendering
 */
export function hasRelatedPosts(currentSlug: string): boolean {
  const related = getRelatedPosts(currentSlug, 1);
  return related.length > 0;
}

// Export the similarity function for testing purposes
export { jaccardSimilarity };
