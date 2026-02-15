"use client";

import { useState } from "react";

interface CodeBlockProps {
  children?: React.ReactNode;
  className?: string;
  node?: unknown;
}

export function CodeBlock({ children, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  // Extract language from className (format: language-xxx)
  const match = /language-(\w+)/.exec(className || "");
  const language = match ? match[1] : "";

  // Determine if this is inline code (no className means inline)
  const isInline = !className;

  // Render inline code with simple styling
  if (isInline) {
    return (
      <code
        className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm font-mono text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
      >
        {children}
      </code>
    );
  }

  // Handle copy to clipboard
  const handleCopy = async () => {
    const code = String(children).replace(/\n$/, "");
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code:", err);
    }
  };

  // Render code block with language badge and copy button
  return (
    <div className="group relative my-6">
      {language && (
        <div className="flex items-center justify-between rounded-t-lg bg-zinc-800 px-4 py-2 text-xs text-zinc-300 dark:bg-zinc-900">
          <span className="font-mono uppercase tracking-wider">{language}</span>
          <button
            onClick={handleCopy}
            className="rounded px-3 py-1 transition-colors hover:bg-zinc-700 dark:hover:bg-zinc-800"
            aria-label="Copy code to clipboard"
          >
            {copied ? "✓ Copied!" : "Copy"}
          </button>
        </div>
      )}
      <pre
        className={`overflow-x-auto ${
          language ? "rounded-b-lg" : "rounded-lg"
        } bg-zinc-50 p-4 dark:bg-zinc-900`}
      >
        <code className={className}>{children}</code>
      </pre>
    </div>
  );
}
