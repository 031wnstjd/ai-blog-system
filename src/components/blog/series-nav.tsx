import Link from "next/link";
import { BlogPostMeta } from "@/lib/types";

interface SeriesNavProps {
  currentPost: BlogPostMeta;
  allSeriesPosts: BlogPostMeta[];
}

/**
 * Series navigation component
 * Shows previous/next links within a series and progress indicator
 */
export function SeriesNav({ currentPost, allSeriesPosts }: SeriesNavProps) {
  if (!currentPost.series || !currentPost.seriesOrder) {
    return null;
  }

  const currentIndex = allSeriesPosts.findIndex(
    (post) => post.slug === currentPost.slug
  );
  const prevPost = currentIndex > 0 ? allSeriesPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < allSeriesPosts.length - 1
      ? allSeriesPosts[currentIndex + 1]
      : null;

  return (
    <div className="my-12 overflow-hidden rounded-xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 dark:border-indigo-800 dark:from-indigo-950 dark:to-purple-950">
      {/* Series header */}
      <div className="border-b border-indigo-200 bg-indigo-100 px-6 py-4 dark:border-indigo-800 dark:bg-indigo-900">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Part of Series
            </p>
            <Link
              href={`/blog/series/${encodeURIComponent(currentPost.series)}`}
              className="mt-1 inline-block text-lg font-bold text-indigo-900 transition-colors hover:text-indigo-700 dark:text-indigo-100 dark:hover:text-indigo-300"
            >
              {currentPost.series}
            </Link>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              Part {currentPost.seriesOrder} of {allSeriesPosts.length}
            </p>
            <div className="mt-2 flex gap-1">
              {allSeriesPosts.map((post, idx) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className={`h-1.5 w-8 rounded-full transition-all ${
                    idx === currentIndex
                      ? "bg-indigo-600 dark:bg-indigo-400"
                      : "bg-indigo-300 hover:bg-indigo-400 dark:bg-indigo-700 dark:hover:bg-indigo-600"
                  }`}
                  title={`Part ${idx + 1}: ${post.title}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation links */}
      <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2">
        {prevPost ? (
          <Link
            href={`/blog/${prevPost.slug}`}
            className="group rounded-lg border border-indigo-200 bg-white p-4 transition-all hover:border-indigo-400 hover:shadow-lg dark:border-indigo-800 dark:bg-indigo-950 dark:hover:border-indigo-600"
          >
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              ← Previous
            </p>
            <p className="font-semibold text-indigo-900 transition-colors group-hover:text-indigo-700 dark:text-indigo-100 dark:group-hover:text-indigo-300">
              {prevPost.title}
            </p>
          </Link>
        ) : (
          <div className="rounded-lg border border-dashed border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-800 dark:bg-indigo-950/50">
            <p className="text-xs font-semibold text-indigo-400 dark:text-indigo-600">
              First in series
            </p>
          </div>
        )}

        {nextPost ? (
          <Link
            href={`/blog/${nextPost.slug}`}
            className="group rounded-lg border border-indigo-200 bg-white p-4 text-right transition-all hover:border-indigo-400 hover:shadow-lg dark:border-indigo-800 dark:bg-indigo-950 dark:hover:border-indigo-600"
          >
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Next →
            </p>
            <p className="font-semibold text-indigo-900 transition-colors group-hover:text-indigo-700 dark:text-indigo-100 dark:group-hover:text-indigo-300">
              {nextPost.title}
            </p>
          </Link>
        ) : (
          <div className="rounded-lg border border-dashed border-indigo-200 bg-indigo-50/50 p-4 text-right dark:border-indigo-800 dark:bg-indigo-950/50">
            <p className="text-xs font-semibold text-indigo-400 dark:text-indigo-600">
              Last in series
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
