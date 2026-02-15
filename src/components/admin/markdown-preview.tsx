'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownPreviewProps {
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  tags: string[];
}

export function MarkdownPreview({
  title,
  excerpt,
  content,
  author,
  date,
  tags,
}: MarkdownPreviewProps) {
  return (
    <div className="space-y-6">
      {/* Post Meta */}
      <div className="space-y-3">
        {title && (
          <h1 className="text-3xl font-bold font-mono leading-tight">
            {title}
          </h1>
        )}

        {excerpt && (
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            {excerpt}
          </p>
        )}

        <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
          {author && <span>{author}</span>}
          {date && <span>{date}</span>}
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-zinc-200 dark:bg-zinc-700 px-2 py-1 border border-zinc-300 dark:border-zinc-600 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      {content && (
        <div className="prose prose-sm dark:prose-invert max-w-none
          prose-headings:font-bold prose-headings:font-mono
          prose-a:text-blue-600 dark:prose-a:text-blue-400
          prose-code:font-mono prose-code:bg-zinc-100 dark:prose-code:bg-zinc-800
          prose-pre:bg-zinc-100 dark:prose-pre:bg-zinc-800
          prose-pre:border prose-pre:border-zinc-300 dark:prose-pre:border-zinc-700">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content}
          </ReactMarkdown>
        </div>
      )}

      {!content && (
        <p className="text-zinc-400 dark:text-zinc-600 font-mono text-sm italic">
          Content preview will appear here...
        </p>
      )}
    </div>
  );
}
