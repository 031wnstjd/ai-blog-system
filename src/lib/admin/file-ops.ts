/**
 * Admin File Operations
 *
 * Server-side file operations for managing blog posts.
 * These functions use Node.js fs module and should only be called from Server Actions or API routes.
 */

import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import { requireAuth } from './auth';

const POSTS_DIR = path.join(process.cwd(), 'content/posts');
const DRAFTS_DIR = path.join(process.cwd(), 'content/drafts');

// Ensure directories exist
async function ensureDirectories() {
  await fs.mkdir(POSTS_DIR, { recursive: true });
  await fs.mkdir(DRAFTS_DIR, { recursive: true });
}

export interface PostData {
  title: string;
  slug: string;
  excerpt: string;
  tags: string[];
  author: string;
  date: string;
  content: string;
  coverImage?: string;
  category?: string;
  series?: string;
  seriesOrder?: number;
}

export interface PostListItem {
  slug: string;
  title: string;
  status: 'published' | 'draft';
  date: string;
  author: string;
  tags: string[];
  excerpt: string;
}

/**
 * Create a new post (published)
 */
export async function createPost(data: PostData): Promise<void> {
  requireAuth();
  await ensureDirectories();

  const { content, slug, ...frontmatter } = data;
  const markdown = matter.stringify(content, frontmatter);
  const filePath = path.join(POSTS_DIR, `${slug}.md`);

  // Check if file already exists
  try {
    await fs.access(filePath);
    throw new Error(`Post with slug "${slug}" already exists`);
  } catch {
    // File doesn't exist, proceed
  }

  await fs.writeFile(filePath, markdown, 'utf-8');
}

/**
 * Save post as draft
 */
export async function saveDraft(data: PostData): Promise<void> {
  requireAuth();
  await ensureDirectories();

  const { content, slug, ...frontmatter } = data;
  const markdown = matter.stringify(content, frontmatter);
  const filePath = path.join(DRAFTS_DIR, `${slug}.md`);

  await fs.writeFile(filePath, markdown, 'utf-8');
}

/**
 * Update existing post (published or draft)
 */
export async function updatePost(
  slug: string,
  data: PostData,
  status: 'published' | 'draft'
): Promise<void> {
  requireAuth();
  await ensureDirectories();

  const { content, slug: newSlug, ...frontmatter } = data;
  const markdown = matter.stringify(content, frontmatter);

  const oldDir = status === 'published' ? POSTS_DIR : DRAFTS_DIR;
  const oldPath = path.join(oldDir, `${slug}.md`);

  // If slug changed, we need to handle rename
  if (slug !== newSlug) {
    const newPath = path.join(oldDir, `${newSlug}.md`);

    // Check if new slug already exists
    try {
      await fs.access(newPath);
      throw new Error(`Post with slug "${newSlug}" already exists`);
    } catch {
      // File doesn't exist, proceed
    }

    // Write new file and delete old one
    await fs.writeFile(newPath, markdown, 'utf-8');
    await fs.unlink(oldPath);
  } else {
    // Just update the file
    await fs.writeFile(oldPath, markdown, 'utf-8');
  }
}

/**
 * Delete a post (published or draft)
 */
export async function deletePost(
  slug: string,
  status: 'published' | 'draft'
): Promise<void> {
  requireAuth();

  const dir = status === 'published' ? POSTS_DIR : DRAFTS_DIR;
  const filePath = path.join(dir, `${slug}.md`);

  await fs.unlink(filePath);
}

/**
 * Publish a draft (move from drafts to posts)
 */
export async function publishDraft(slug: string): Promise<void> {
  requireAuth();
  await ensureDirectories();

  const draftPath = path.join(DRAFTS_DIR, `${slug}.md`);
  const postPath = path.join(POSTS_DIR, `${slug}.md`);

  // Check if published version already exists
  try {
    await fs.access(postPath);
    throw new Error(`Published post with slug "${slug}" already exists`);
  } catch {
    // File doesn't exist, proceed
  }

  // Read draft content
  const content = await fs.readFile(draftPath, 'utf-8');

  // Write to posts and delete from drafts
  await fs.writeFile(postPath, content, 'utf-8');
  await fs.unlink(draftPath);
}

/**
 * Unpublish a post (move from posts to drafts)
 */
export async function unpublishPost(slug: string): Promise<void> {
  requireAuth();
  await ensureDirectories();

  const postPath = path.join(POSTS_DIR, `${slug}.md`);
  const draftPath = path.join(DRAFTS_DIR, `${slug}.md`);

  // Check if draft version already exists
  try {
    await fs.access(draftPath);
    throw new Error(`Draft with slug "${slug}" already exists`);
  } catch {
    // File doesn't exist, proceed
  }

  // Read post content
  const content = await fs.readFile(postPath, 'utf-8');

  // Write to drafts and delete from posts
  await fs.writeFile(draftPath, content, 'utf-8');
  await fs.unlink(postPath);
}

/**
 * Get post data for editing
 */
export async function getPostForEditing(
  slug: string,
  status: 'published' | 'draft'
): Promise<PostData | null> {
  requireAuth();

  const dir = status === 'published' ? POSTS_DIR : DRAFTS_DIR;
  const filePath = path.join(dir, `${slug}.md`);

  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    const { data, content } = matter(fileContent);

    return {
      slug,
      title: data.title ?? '',
      excerpt: data.excerpt ?? '',
      tags: data.tags ?? [],
      author: data.author ?? '',
      date: data.date ?? '',
      content,
      coverImage: data.coverImage,
      category: data.category,
      series: data.series,
      seriesOrder: data.seriesOrder,
    };
  } catch {
    return null;
  }
}

/**
 * Get all posts (published and drafts) for admin listing
 */
export async function getAllPostsForAdmin(): Promise<PostListItem[]> {
  requireAuth();
  await ensureDirectories();

  const posts: PostListItem[] = [];

  // Get published posts
  try {
    const publishedFiles = await fs.readdir(POSTS_DIR);
    for (const filename of publishedFiles.filter((f) => f.endsWith('.md'))) {
      const slug = filename.replace(/\.md$/, '');
      const filePath = path.join(POSTS_DIR, filename);
      const fileContent = await fs.readFile(filePath, 'utf-8');
      const { data } = matter(fileContent);

      posts.push({
        slug,
        title: data.title ?? '',
        status: 'published',
        date: data.date ?? '',
        author: data.author ?? '',
        tags: data.tags ?? [],
        excerpt: data.excerpt ?? '',
      });
    }
  } catch {
    // Posts directory doesn't exist or is empty
  }

  // Get drafts
  try {
    const draftFiles = await fs.readdir(DRAFTS_DIR);
    for (const filename of draftFiles.filter((f) => f.endsWith('.md'))) {
      const slug = filename.replace(/\.md$/, '');
      const filePath = path.join(DRAFTS_DIR, filename);
      const fileContent = await fs.readFile(filePath, 'utf-8');
      const { data } = matter(fileContent);

      posts.push({
        slug,
        title: data.title ?? '',
        status: 'draft',
        date: data.date ?? '',
        author: data.author ?? '',
        tags: data.tags ?? [],
        excerpt: data.excerpt ?? '',
      });
    }
  } catch {
    // Drafts directory doesn't exist or is empty
  }

  // Sort by date (newest first)
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

/**
 * Generate a slug from a title
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
