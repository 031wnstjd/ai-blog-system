import Link from 'next/link';
import type { SearchResult } from '@/lib/search';

interface Props {
  result: SearchResult;
  onSelect: () => void;
}

/**
 * Individual search result item with title, excerpt, date, and tags.
 * Displays as a clickable link with hover effects.
 */
export function SearchResultItem({ result, onSelect }: Props) {
  return (
    <Link
      href={`/blog/${result.slug}`}
      onClick={onSelect}
      className="block rounded-lg p-4 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
    >
      <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
        {result.title}
      </h3>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 mb-2">
        {result.excerpt}
      </p>
      <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-500">
        <time>{result.date}</time>
        {result.tags.length > 0 && (
          <div className="flex gap-1">
            {result.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
