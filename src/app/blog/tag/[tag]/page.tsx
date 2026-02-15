import { getPostsByTag, getAllTags } from "@/lib/blog";
import BlogList from "@/components/blog-list";
import Link from "next/link";
import type { Metadata } from "next";

interface TagPageProps {
  params: Promise<{ tag: string }>;
}

/**
 * Generate static params for all tags at build time
 */
export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({
    tag: encodeURIComponent(tag),
  }));
}

/**
 * Generate metadata for tag pages
 */
export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const { tag: encodedTag } = await params;
  const tag = decodeURIComponent(encodedTag);

  return {
    title: `Posts tagged with "${tag}"`,
    description: `Browse all blog posts tagged with ${tag}`,
  };
}

/**
 * Tag-filtered blog post page
 * Shows all posts that have a specific tag
 */
export default async function TagPage({ params }: TagPageProps) {
  const { tag: encodedTag } = await params;
  const tag = decodeURIComponent(encodedTag);
  const posts = getPostsByTag(tag);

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
          <li>
            <Link
              href="/blog/tags"
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              Tags
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-zinc-900 dark:text-zinc-100">
            {tag}
          </li>
        </ol>
      </nav>

      {/* Page header */}
      <header className="mb-12">
        <h1 className="mb-3 text-4xl font-bold text-zinc-900 dark:text-zinc-100">
          <span className="mr-2 text-blue-600 dark:text-blue-400">#</span>
          {tag}
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          {posts.length} {posts.length === 1 ? "post" : "posts"}
        </p>
      </header>

      {/* Posts list or empty state */}
      {posts.length > 0 ? (
        <BlogList posts={posts} />
      ) : (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-lg text-zinc-500 dark:text-zinc-400">
            No posts found with this tag.
          </p>
          <Link
            href="/blog/tags"
            className="mt-4 inline-block text-blue-600 hover:underline dark:text-blue-400"
          >
            Browse all tags
          </Link>
        </div>
      )}
    </div>
  );
}
