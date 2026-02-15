import { getAllSeries, getPostsBySeries } from "@/lib/blog";
import BlogList from "@/components/blog-list";
import Link from "next/link";
import type { Metadata } from "next";

interface SeriesPageProps {
  params: Promise<{ name: string }>;
}

/**
 * Generate static params for all series at build time
 */
export async function generateStaticParams() {
  const allSeries = getAllSeries();
  return allSeries.map((series) => ({
    name: encodeURIComponent(series.name),
  }));
}

/**
 * Generate metadata for series pages
 */
export async function generateMetadata({
  params,
}: SeriesPageProps): Promise<Metadata> {
  const { name: encodedName } = await params;
  const seriesName = decodeURIComponent(encodedName);

  return {
    title: `${seriesName} - Series`,
    description: `Browse all posts in the ${seriesName} series`,
  };
}

/**
 * Series page showing all posts in a specific series
 * Posts are ordered by seriesOrder
 */
export default async function SeriesPage({ params }: SeriesPageProps) {
  const { name: encodedName } = await params;
  const seriesName = decodeURIComponent(encodedName);
  const posts = getPostsBySeries(seriesName);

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
              className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              Blog
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-zinc-900 dark:text-zinc-100">
            Series: {seriesName}
          </li>
        </ol>
      </nav>

      {/* Page header */}
      <header className="mb-12 rounded-xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-8 dark:border-indigo-800 dark:from-indigo-950 dark:to-purple-950">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded bg-indigo-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white dark:bg-indigo-500">
            Series
          </span>
        </div>
        <h1 className="mb-3 text-4xl font-bold text-indigo-900 dark:text-indigo-100">
          {seriesName}
        </h1>
        <p className="text-lg text-indigo-700 dark:text-indigo-300">
          {posts.length} {posts.length === 1 ? "post" : "posts"} in this series
        </p>
      </header>

      {/* Series posts with part numbers */}
      {posts.length > 0 ? (
        <div className="space-y-6">
          {posts.map((post, index) => (
            <div key={post.slug} className="relative">
              {/* Part indicator */}
              <div className="absolute -left-16 top-6 hidden lg:block">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-indigo-600 bg-indigo-100 font-bold text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950 dark:text-indigo-100">
                  {post.seriesOrder ?? index + 1}
                </div>
              </div>

              {/* Part indicator mobile */}
              <div className="mb-2 lg:hidden">
                <span className="inline-flex items-center rounded-full border-2 border-indigo-600 bg-indigo-100 px-3 py-1 text-sm font-bold text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950 dark:text-indigo-100">
                  Part {post.seriesOrder ?? index + 1}
                </span>
              </div>

              {/* Connector line */}
              {index < posts.length - 1 && (
                <div className="absolute -left-10 top-20 hidden h-full w-0.5 bg-indigo-200 dark:bg-indigo-800 lg:block" />
              )}

              <BlogList posts={[post]} />
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-lg text-zinc-500 dark:text-zinc-400">
            No posts found in this series.
          </p>
          <Link
            href="/blog"
            className="mt-4 inline-block text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Browse all posts
          </Link>
        </div>
      )}
    </div>
  );
}
