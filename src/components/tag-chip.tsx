import Link from "next/link";

interface TagChipProps {
  tag: string;
  count?: number;
  size?: "sm" | "md";
}

/**
 * Clickable tag chip component that links to tag-filtered pages
 * Supports optional post count badge and size variants
 */
export function TagChip({ tag, count, size = "sm" }: TagChipProps) {
  const sizeClasses = {
    sm: "px-3 py-1 text-xs",
    md: "px-4 py-2 text-sm",
  };

  return (
    <Link
      href={`/blog/tag/${encodeURIComponent(tag)}`}
      className={`inline-flex items-center gap-1.5 rounded-full bg-blue-50 font-medium text-blue-700 transition-all duration-200 hover:bg-blue-100 hover:shadow-md dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900 ${sizeClasses[size]}`}
    >
      <span>{tag}</span>
      {count !== undefined && (
        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-600 dark:bg-blue-900 dark:text-blue-400">
          {count}
        </span>
      )}
    </Link>
  );
}
