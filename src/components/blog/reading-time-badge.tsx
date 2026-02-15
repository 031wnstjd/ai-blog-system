/**
 * Reading time badge component
 * Displays estimated reading time with a clock icon
 */

interface ReadingTimeBadgeProps {
  minutes: number;
}

export function ReadingTimeBadge({ minutes }: ReadingTimeBadgeProps) {
  return (
    <span className="flex items-center gap-1 text-sm text-zinc-600 dark:text-zinc-400">
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>{minutes}분 읽기</span>
    </span>
  );
}
