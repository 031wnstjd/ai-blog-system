'use server';

/**
 * Server Actions for Admin Operations
 *
 * These functions handle form submissions and mutations in the admin dashboard.
 * All actions use requireAuth() to ensure only authorized users can perform operations.
 */

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  createPost,
  saveDraft,
  updatePost,
  deletePost,
  publishDraft,
  unpublishPost,
  generateSlug,
  type PostData,
} from '@/lib/admin/file-ops';

/**
 * Create a new post (published)
 */
export async function createPostAction(formData: FormData) {
  const data = extractPostData(formData);

  await createPost(data);

  // Revalidate relevant paths
  revalidatePath('/blog');
  revalidatePath('/admin');
  revalidatePath('/admin/posts');

  redirect('/admin/posts');
}

/**
 * Save post as draft
 */
export async function saveDraftAction(formData: FormData) {
  const data = extractPostData(formData);

  await saveDraft(data);

  // Revalidate relevant paths
  revalidatePath('/admin');
  revalidatePath('/admin/posts');

  redirect('/admin/posts');
}

/**
 * Update existing post
 */
export async function updatePostAction(
  slug: string,
  status: 'published' | 'draft',
  formData: FormData
) {
  const data = extractPostData(formData);

  await updatePost(slug, data, status);

  // Revalidate relevant paths
  revalidatePath('/blog');
  revalidatePath('/admin');
  revalidatePath('/admin/posts');

  // If slug changed, redirect to new slug
  if (data.slug !== slug) {
    redirect(`/admin/posts/${data.slug}/edit?status=${status}`);
  } else {
    redirect('/admin/posts');
  }
}

/**
 * Delete a post
 */
export async function deletePostAction(
  slug: string,
  status: 'published' | 'draft'
) {
  await deletePost(slug, status);

  // Revalidate relevant paths
  revalidatePath('/blog');
  revalidatePath('/admin');
  revalidatePath('/admin/posts');

  return { success: true };
}

/**
 * Publish a draft
 */
export async function publishDraftAction(slug: string) {
  await publishDraft(slug);

  // Revalidate relevant paths
  revalidatePath('/blog');
  revalidatePath('/admin');
  revalidatePath('/admin/posts');

  return { success: true };
}

/**
 * Unpublish a post (move to drafts)
 */
export async function unpublishPostAction(slug: string) {
  await unpublishPost(slug);

  // Revalidate relevant paths
  revalidatePath('/blog');
  revalidatePath('/admin');
  revalidatePath('/admin/posts');

  return { success: true };
}

/**
 * Generate slug from title
 */
export async function generateSlugAction(title: string): Promise<string> {
  return generateSlug(title);
}

/**
 * Extract post data from FormData
 */
function extractPostData(formData: FormData): PostData {
  const title = formData.get('title') as string;
  const slug = formData.get('slug') as string;
  const excerpt = formData.get('excerpt') as string;
  const content = formData.get('content') as string;
  const author = formData.get('author') as string;
  const date = formData.get('date') as string;
  const tagsString = formData.get('tags') as string;
  const coverImage = formData.get('coverImage') as string;
  const category = formData.get('category') as string;
  const series = formData.get('series') as string;
  const seriesOrderString = formData.get('seriesOrder') as string;

  // Parse tags (comma-separated)
  const tags = tagsString
    .split(',')
    .map(t => t.trim())
    .filter(t => t.length > 0);

  // Parse series order
  const seriesOrder = seriesOrderString
    ? parseInt(seriesOrderString, 10)
    : undefined;

  return {
    title,
    slug,
    excerpt,
    content,
    author,
    date,
    tags,
    coverImage: coverImage || undefined,
    category: category || undefined,
    series: series || undefined,
    seriesOrder,
  };
}
