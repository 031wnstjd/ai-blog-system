import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { BlogPost, BlogPostMeta, Series } from "./types";
import { processMarkdown } from "./markdown";
import { calculateReadingTime } from "./reading-time";

const POSTS_DIR = path.join(process.cwd(), "content/posts");

/**
 * Get raw markdown content for a post (without HTML processing)
 * Used for analytics and word counting
 */
export function getPostMarkdown(slug: string): string | null {
  const filePath = path.join(POSTS_DIR, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { content } = matter(fileContent);

  return content;
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));

  const posts: BlogPostMeta[] = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const filePath = path.join(POSTS_DIR, filename);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);

    // Ensure date is always a string (gray-matter can parse YAML dates as Date objects)
    const dateValue = data.date instanceof Date
      ? data.date.toISOString().split('T')[0]
      : (data.date ?? "");

    return {
      slug,
      title: data.title ?? "",
      date: dateValue,
      author: data.author ?? "",
      tags: data.tags ?? [],
      excerpt: data.excerpt ?? "",
      coverImage: data.coverImage,
      readingTime: calculateReadingTime(content),
      series: data.series,
      seriesOrder: data.seriesOrder,
      category: data.category,
    };
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

/**
 * Get a blog post by slug with processed HTML content
 * The content is processed server-side with syntax highlighting
 */
export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const filePath = path.join(POSTS_DIR, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);

  // Process markdown to HTML with syntax highlighting
  const htmlContent = await processMarkdown(content);

  // Ensure date is always a string (gray-matter can parse YAML dates as Date objects)
  const dateValue = data.date instanceof Date
    ? data.date.toISOString().split('T')[0]
    : (data.date ?? "");

  return {
    slug,
    title: data.title ?? "",
    date: dateValue,
    author: data.author ?? "",
    tags: data.tags ?? [],
    excerpt: data.excerpt ?? "",
    coverImage: data.coverImage,
    content: htmlContent,
    readingTime: calculateReadingTime(content),
    series: data.series,
    seriesOrder: data.seriesOrder,
    category: data.category,
  };
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getAllTags(): string[] {
  const posts = getAllPosts();
  const tagSet = new Set<string>();

  for (const post of posts) {
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }

  return Array.from(tagSet).sort();
}

/**
 * Get all posts that have a specific tag
 * Case-insensitive tag matching
 */
export function getPostsByTag(tag: string): BlogPostMeta[] {
  const allPosts = getAllPosts();
  return allPosts.filter((post) =>
    post.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );
}

/**
 * Get tag statistics with post counts
 * Returns tags sorted by count (descending)
 */
export function getTagStats(): { tag: string; count: number }[] {
  const posts = getAllPosts();
  const tagMap = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.tags) {
      tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Get all posts in a specific series, sorted by seriesOrder
 */
export function getPostsBySeries(seriesName: string): BlogPostMeta[] {
  const allPosts = getAllPosts();
  return allPosts
    .filter((post) => post.series === seriesName)
    .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
}

/**
 * Get all posts in a specific category
 */
export function getPostsByCategory(category: string): BlogPostMeta[] {
  const allPosts = getAllPosts();
  return allPosts.filter(
    (post) => post.category?.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Get all series with post counts and posts
 * Returns series sorted by name
 */
export function getAllSeries(): Series[] {
  const posts = getAllPosts();
  const seriesMap = new Map<string, BlogPostMeta[]>();

  for (const post of posts) {
    if (post.series) {
      const existing = seriesMap.get(post.series) ?? [];
      seriesMap.set(post.series, [...existing, post]);
    }
  }

  return Array.from(seriesMap.entries())
    .map(([name, posts]) => ({
      name,
      count: posts.length,
      posts: posts.sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0)),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Get all unique categories
 * Returns categories sorted alphabetically
 */
export function getAllCategories(): string[] {
  const posts = getAllPosts();
  const categorySet = new Set<string>();

  for (const post of posts) {
    if (post.category) {
      categorySet.add(post.category);
    }
  }

  return Array.from(categorySet).sort();
}
