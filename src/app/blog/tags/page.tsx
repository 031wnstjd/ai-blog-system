import { getTagStats } from "@/lib/blog";
import { TagChip } from "@/components/tag-chip";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Tags",
  description: "Browse all blog tags and topics",
};

/**
 * All tags overview page
 * Displays all tags with post counts in a tag cloud layout
 */
export default function TagsPage() {
  const tagStats = getTagStats();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      {/* Breadcrumb navigation */}
      <nav
        className="mb-6 text-sm text-zinc-600 dark:text-zinc-400"
        aria-label="Breadcrumb"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link
              href="/blog"
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              Blog
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-zinc-900 dark:text-zinc-100">
            Tags
          </li>
        </ol>
      </nav>

      {/* Page header */}
      <header className="mb-12">
        <h1 className="mb-3 text-4xl font-bold text-zinc-900 dark:text-zinc-100">
          All Tags
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Browse {tagStats.length} {tagStats.length === 1 ? "tag" : "tags"}{" "}
          across all posts
        </p>
      </header>

      {/* Tag cloud */}
      {tagStats.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {tagStats.map(({ tag, count }) => (
            <TagChip key={tag} tag={tag} count={count} size="md" />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-lg text-zinc-500 dark:text-zinc-400">
            No tags found. Start by creating posts with tags!
          </p>
          <Link
            href="/blog"
            className="mt-4 inline-block text-blue-600 hover:underline dark:text-blue-400"
          >
            View all posts
          </Link>
        </div>
      )}
    </div>
  );
}
