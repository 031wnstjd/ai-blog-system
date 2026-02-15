'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { PostListItem } from '@/lib/admin/file-ops';
import { deletePostAction, publishDraftAction, unpublishPostAction } from '@/app/actions/admin';

type FilterStatus = 'all' | 'published' | 'draft';

export function PostsTable({ posts }: { posts: PostListItem[] }) {
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);

  const filteredPosts = filter === 'all'
    ? posts
    : posts.filter(p => p.status === filter);

  const handleDelete = async (slug: string, status: 'published' | 'draft') => {
    if (!confirm(`Are you sure you want to delete "${slug}"? This cannot be undone.`)) {
      return;
    }

    setDeletingSlug(slug);
    try {
      await deletePostAction(slug, status);
      window.location.reload(); // Refresh to show updated list
    } catch (error) {
      alert(`Failed to delete post: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setDeletingSlug(null);
    }
  };

  const handlePublish = async (slug: string) => {
    try {
      await publishDraftAction(slug);
      window.location.reload();
    } catch (error) {
      alert(`Failed to publish draft: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleUnpublish = async (slug: string) => {
    if (!confirm(`Move "${slug}" to drafts?`)) {
      return;
    }

    try {
      await unpublishPostAction(slug);
      window.location.reload();
    } catch (error) {
      alert(`Failed to unpublish post: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex gap-2 border-b-2 border-black dark:border-white pb-4">
        <FilterTab
          active={filter === 'all'}
          onClick={() => setFilter('all')}
          count={posts.length}
        >
          ALL
        </FilterTab>
        <FilterTab
          active={filter === 'published'}
          onClick={() => setFilter('published')}
          count={posts.filter(p => p.status === 'published').length}
        >
          PUBLISHED
        </FilterTab>
        <FilterTab
          active={filter === 'draft'}
          onClick={() => setFilter('draft')}
          count={posts.filter(p => p.status === 'draft').length}
        >
          DRAFTS
        </FilterTab>
      </div>

      {/* Table */}
      {filteredPosts.length === 0 ? (
        <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-12 text-center">
          <p className="text-zinc-500 dark:text-zinc-400 font-mono">
            No posts found.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white overflow-hidden">
          <table className="w-full font-mono text-sm">
            <thead>
              <tr className="border-b-2 border-black dark:border-white bg-zinc-100 dark:bg-zinc-800">
                <th className="text-left p-4 font-bold">TITLE</th>
                <th className="text-left p-4 font-bold">STATUS</th>
                <th className="text-left p-4 font-bold">DATE</th>
                <th className="text-left p-4 font-bold">TAGS</th>
                <th className="text-right p-4 font-bold">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((post) => (
                <tr
                  key={`${post.status}-${post.slug}`}
                  className="border-b border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                >
                  <td className="p-4">
                    <div className="font-bold">{post.title}</div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      {post.slug}
                    </div>
                  </td>
                  <td className="p-4">
                    <StatusBadge status={post.status} />
                  </td>
                  <td className="p-4 text-zinc-600 dark:text-zinc-400">
                    {post.date}
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-zinc-200 dark:bg-zinc-700 px-2 py-1 border border-zinc-300 dark:border-zinc-600"
                        >
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="text-xs text-zinc-500">
                          +{post.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2 justify-end">
                      <Link
                        href={`/admin/posts/${post.slug}/edit?status=${post.status}`}
                        className="px-3 py-1 bg-blue-500 text-black text-xs font-bold border border-black dark:border-white hover:bg-blue-600"
                      >
                        EDIT
                      </Link>
                      {post.status === 'draft' && (
                        <button
                          onClick={() => handlePublish(post.slug)}
                          className="px-3 py-1 bg-emerald-500 text-black text-xs font-bold border border-black dark:border-white hover:bg-emerald-600"
                        >
                          PUBLISH
                        </button>
                      )}
                      {post.status === 'published' && (
                        <button
                          onClick={() => handleUnpublish(post.slug)}
                          className="px-3 py-1 bg-amber-500 text-black text-xs font-bold border border-black dark:border-white hover:bg-amber-600"
                        >
                          UNPUBLISH
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(post.slug, post.status)}
                        disabled={deletingSlug === post.slug}
                        className="px-3 py-1 bg-red-500 text-black text-xs font-bold border border-black dark:border-white hover:bg-red-600 disabled:opacity-50"
                      >
                        {deletingSlug === post.slug ? 'DELETING...' : 'DELETE'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function FilterTab({
  active,
  onClick,
  count,
  children,
}: {
  active: boolean;
  onClick: () => void;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 font-mono font-bold text-sm border-2 transition-colors ${
        active
          ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
          : 'bg-white dark:bg-zinc-900 text-black dark:text-white border-zinc-300 dark:border-zinc-700 hover:border-black dark:hover:border-white'
      }`}
    >
      {children} ({count})
    </button>
  );
}

function StatusBadge({ status }: { status: 'published' | 'draft' }) {
  const colorClass = status === 'published'
    ? 'bg-emerald-500'
    : 'bg-amber-500';

  return (
    <span className={`${colorClass} text-black text-xs font-bold px-3 py-1 border border-black dark:border-white inline-block`}>
      {status.toUpperCase()}
    </span>
  );
}
