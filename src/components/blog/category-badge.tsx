'use client';

import Link from "next/link";

interface CategoryBadgeProps {
  category: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Category badge component with distinctive styling
 * Links to category-filtered pages
 */
export function CategoryBadge({ category, size = "sm" }: CategoryBadgeProps) {
  const sizeClasses = {
    sm: "px-2.5 py-0.5 text-[10px] font-bold tracking-wider",
    md: "px-3 py-1 text-xs font-bold tracking-wider",
    lg: "px-4 py-1.5 text-sm font-bold tracking-wider",
  };

  return (
    <Link
      href={`/blog/category/${encodeURIComponent(category)}`}
      className={`inline-flex items-center uppercase rounded border-2 border-amber-600 bg-amber-50 text-amber-900 transition-all duration-200 hover:bg-amber-600 hover:text-white hover:shadow-md dark:border-amber-500 dark:bg-amber-950 dark:text-amber-100 dark:hover:bg-amber-600 ${sizeClasses[size]}`}
      onClick={(e) => {
        // Prevent parent Link from being triggered when clicking in BlogCard
        e.stopPropagation();
      }}
    >
      {category}
    </Link>
  );
}
