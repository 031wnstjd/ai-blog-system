import Link from "next/link";
import Image from "next/image";
import { BlogPostMeta } from "@/lib/types";
import { TagChip } from "./tag-chip";
import { ReadingTimeBadge } from "./blog/reading-time-badge";
import { CategoryBadge } from "./blog/category-badge";

interface BlogCardProps {
  post: BlogPostMeta;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      {post.coverImage && (
        <Link href={`/blog/${post.slug}`} className="block">
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>
      )}
      <div className="p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
          {post.category && <CategoryBadge category={post.category} />}
          {post.series && (
            <span className="rounded bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300">
              Series: {post.series} {post.seriesOrder && `(Part ${post.seriesOrder})`}
            </span>
          )}
        </div>
        <div className="mb-3 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          <time>{post.date}</time>
          <span>·</span>
          <span>{post.author}</span>
          {post.readingTime && (
            <>
              <span>·</span>
              <ReadingTimeBadge minutes={post.readingTime} />
            </>
          )}
        </div>
        <Link href={`/blog/${post.slug}`}>
          <h2 className="mb-2 text-xl font-bold text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
            {post.title}
          </h2>
        </Link>
        <p className="mb-4 line-clamp-2 text-zinc-600 dark:text-zinc-400">
          {post.excerpt}
        </p>
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <TagChip key={tag} tag={tag} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
