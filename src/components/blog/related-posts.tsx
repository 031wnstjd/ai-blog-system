import Link from "next/link";
import Image from "next/image";
import { getRelatedPosts } from "@/lib/related-posts";
import { ReadingTimeBadge } from "./reading-time-badge";

interface RelatedPostsProps {
  currentSlug: string;
  maxResults?: number;
}

/**
 * Related Posts Component
 *
 * Displays tag-based recommendations using Jaccard similarity algorithm.
 * Shows related posts in an editorial-style grid with elegant typography
 * and visual hierarchy. Falls back to recent posts if no similar content found.
 *
 * Features:
 * - Responsive grid (3 columns desktop, 1 column mobile)
 * - Hover animations and transitions
 * - Dark mode support
 * - Accessible markup with semantic HTML
 */
export function RelatedPosts({ currentSlug, maxResults = 3 }: RelatedPostsProps) {
  const relatedPosts = getRelatedPosts(currentSlug, maxResults);

  // Don't render if no related posts
  if (relatedPosts.length === 0) {
    return null;
  }

  return (
    <section className="mt-20 border-t border-zinc-200 pt-16 dark:border-zinc-800">
      {/* Section Header */}
      <div className="mb-12">
        <h2 className="mb-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          이어서 읽기
        </h2>
        <p className="text-base text-zinc-600 dark:text-zinc-400">
          비슷한 주제의 다른 글들을 확인해보세요
        </p>
      </div>

      {/* Related Posts Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {relatedPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group relative"
          >
            <article className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:shadow-zinc-900/50">
              {/* Cover Image */}
              {post.coverImage && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              )}

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                {/* Metadata */}
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <time className="font-medium">{post.date}</time>
                  {post.readingTime && (
                    <>
                      <span aria-hidden="true">·</span>
                      <ReadingTimeBadge minutes={post.readingTime} />
                    </>
                  )}
                </div>

                {/* Title */}
                <h3 className="mb-3 line-clamp-2 text-lg font-bold leading-tight text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {post.excerpt}
                </p>

                {/* Tags (rendered as spans since parent is already a <Link>) */}
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                      >
                        {tag}
                      </span>
                    ))}
                    {post.tags.length > 3 && (
                      <span className="inline-flex items-center rounded-full bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                        +{post.tags.length - 3}
                      </span>
                    )}
                  </div>
                )}

                {/* Read More Indicator */}
                <div className="mt-4 flex items-center text-sm font-medium text-blue-600 dark:text-blue-400">
                  <span className="transition-transform group-hover:translate-x-1">
                    더 보기
                  </span>
                  <svg
                    className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
