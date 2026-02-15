'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createPostAction, saveDraftAction, updatePostAction } from '@/app/actions/admin';
import type { PostData } from '@/lib/admin/file-ops';
import { MarkdownPreview } from './markdown-preview';

interface PostEditorProps {
  mode: 'create' | 'edit';
  initialData?: PostData;
  initialStatus?: 'published' | 'draft';
}

export function PostEditor({ mode, initialData, initialStatus }: PostEditorProps) {
  const router = useRouter();
  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [title, setTitle] = useState(initialData?.title ?? '');
  const [slug, setSlug] = useState(initialData?.slug ?? '');
  const [excerpt, setExcerpt] = useState(initialData?.excerpt ?? '');
  const [content, setContent] = useState(initialData?.content ?? '');
  const [author, setAuthor] = useState(initialData?.author ?? '');
  const [date, setDate] = useState(initialData?.date ?? new Date().toISOString().split('T')[0]);
  const [tags, setTags] = useState(initialData?.tags.join(', ') ?? '');
  const [coverImage, setCoverImage] = useState(initialData?.coverImage ?? '');
  const [category, setCategory] = useState(initialData?.category ?? '');
  const [series, setSeries] = useState(initialData?.series ?? '');
  const [seriesOrder, setSeriesOrder] = useState(initialData?.seriesOrder?.toString() ?? '');

  // Auto-generate slug from title
  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    if (mode === 'create' && !slug) {
      const generatedSlug = newTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      setSlug(generatedSlug);
    }
  };

  const handleSubmit = async (action: 'publish' | 'draft') => {
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('slug', slug);
    formData.append('excerpt', excerpt);
    formData.append('content', content);
    formData.append('author', author);
    formData.append('date', date);
    formData.append('tags', tags);
    formData.append('coverImage', coverImage);
    formData.append('category', category);
    formData.append('series', series);
    formData.append('seriesOrder', seriesOrder);

    try {
      if (mode === 'create') {
        if (action === 'publish') {
          await createPostAction(formData);
        } else {
          await saveDraftAction(formData);
        }
      } else {
        await updatePostAction(initialData!.slug, initialStatus!, formData);
      }
    } catch (error) {
      alert(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Preview Toggle */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowPreview(!showPreview)}
          className="px-4 py-2 bg-zinc-200 dark:bg-zinc-800 border border-black dark:border-white font-mono text-sm font-medium hover:bg-zinc-300 dark:hover:bg-zinc-700"
        >
          {showPreview ? 'HIDE PREVIEW' : 'SHOW PREVIEW'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor Form */}
        <div className={showPreview ? '' : 'lg:col-span-2'}>
          <form className="space-y-6">
            <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 space-y-6">
              <h2 className="text-2xl font-bold font-mono border-b-2 border-black dark:border-white pb-3">
                POST DETAILS
              </h2>

              <FormField label="TITLE" required>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white outline-none font-mono"
                  placeholder="Enter post title..."
                  required
                />
              </FormField>

              <FormField label="SLUG" required>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white outline-none font-mono"
                  placeholder="post-slug"
                  required
                />
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 font-mono">
                  URL: /blog/{slug || 'post-slug'}
                </p>
              </FormField>

              <FormField label="EXCERPT" required>
                <textarea
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white outline-none font-mono resize-none"
                  rows={3}
                  placeholder="Brief summary of the post..."
                  required
                />
              </FormField>

              <div className="grid grid-cols-2 gap-4">
                <FormField label="AUTHOR" required>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white outline-none font-mono"
                    placeholder="Author name"
                    required
                  />
                </FormField>

                <FormField label="DATE" required>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white outline-none font-mono"
                    required
                  />
                </FormField>
              </div>

              <FormField label="TAGS" required>
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white outline-none font-mono"
                  placeholder="tag1, tag2, tag3"
                  required
                />
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 font-mono">
                  Comma-separated list of tags
                </p>
              </FormField>

              <FormField label="COVER IMAGE">
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white outline-none font-mono"
                  placeholder="/images/blog/cover.jpg"
                />
              </FormField>

              <FormField label="CATEGORY">
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white outline-none font-mono"
                  placeholder="Category name"
                />
              </FormField>

              <div className="grid grid-cols-2 gap-4">
                <FormField label="SERIES">
                  <input
                    type="text"
                    value={series}
                    onChange={(e) => setSeries(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white outline-none font-mono"
                    placeholder="Series name"
                  />
                </FormField>

                <FormField label="SERIES ORDER">
                  <input
                    type="number"
                    value={seriesOrder}
                    onChange={(e) => setSeriesOrder(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white outline-none font-mono"
                    placeholder="1"
                    min="1"
                  />
                </FormField>
              </div>
            </div>

            {/* Content Editor */}
            <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 space-y-4">
              <h2 className="text-2xl font-bold font-mono border-b-2 border-black dark:border-white pb-3">
                CONTENT
              </h2>

              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 focus:border-black dark:focus:border-white outline-none font-mono resize-none"
                rows={20}
                placeholder="Write your post content in Markdown..."
                required
              />

              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                Supports Markdown with GitHub Flavored Markdown extensions
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-4 justify-end">
              <button
                type="button"
                onClick={() => router.push('/admin/posts')}
                className="px-6 py-3 bg-zinc-200 dark:bg-zinc-800 border-2 border-black dark:border-white font-mono font-bold hover:bg-zinc-300 dark:hover:bg-zinc-700"
                disabled={isSubmitting}
              >
                CANCEL
              </button>
              {mode === 'create' && (
                <button
                  type="button"
                  onClick={() => handleSubmit('draft')}
                  className="px-6 py-3 bg-amber-500 text-black border-2 border-black dark:border-white font-mono font-bold hover:bg-amber-600"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'SAVING...' : 'SAVE AS DRAFT'}
                </button>
              )}
              <button
                type="button"
                onClick={() => handleSubmit('publish')}
                className="px-6 py-3 bg-emerald-500 text-black border-2 border-black dark:border-white font-mono font-bold hover:bg-emerald-600"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'SAVING...' : mode === 'create' ? 'PUBLISH POST' : 'UPDATE POST'}
              </button>
            </div>
          </form>
        </div>

        {/* Live Preview */}
        {showPreview && (
          <div className="lg:sticky lg:top-8 h-fit">
            <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6 space-y-4">
              <h2 className="text-2xl font-bold font-mono border-b-2 border-black dark:border-white pb-3">
                PREVIEW
              </h2>
              <MarkdownPreview
                title={title}
                excerpt={excerpt}
                content={content}
                author={author}
                date={date}
                tags={tags.split(',').map(t => t.trim()).filter(Boolean)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function FormField({
  label,
  required = false,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-mono font-bold mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}
