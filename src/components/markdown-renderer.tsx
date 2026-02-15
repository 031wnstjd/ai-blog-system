"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import type { Components } from "react-markdown";
import { CodeBlock } from "./blog/code-block";
import { MarkdownImage } from "./blog/markdown-image";

interface MarkdownRendererProps {
  content: string;
}

interface RehypeNode {
  children: { type: string; value: string }[];
  properties: { className?: string[] };
}

// Configure rehype-pretty-code with theme-aware syntax highlighting
const rehypePrettyCodeOptions = {
  theme: {
    dark: "github-dark",
    light: "github-light",
  },
  keepBackground: false, // Use our custom backgrounds
  onVisitLine(node: RehypeNode) {
    // Prevent lines from collapsing in height
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }
  },
  onVisitHighlightedLine(node: RehypeNode) {
    node.properties.className = ["line--highlighted"];
  },
  onVisitHighlightedWord(node: RehypeNode) {
    node.properties.className = ["word--highlighted"];
  },
};

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const components: Components = {
    code: CodeBlock as Components["code"],
    img: ({ src, alt, title }) => {
      if (!src || typeof src !== 'string') return null;
      return <MarkdownImage src={src} alt={alt || ""} title={title} />;
    },
  };

  return (
    <article className="prose prose-zinc max-w-none dark:prose-invert prose-headings:font-bold prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-img:my-0">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypePrettyCode, rehypePrettyCodeOptions]]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
