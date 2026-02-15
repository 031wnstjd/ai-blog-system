/**
 * Server-side markdown processing with syntax highlighting
 * This module handles markdown-to-HTML conversion with rehype-pretty-code
 */

import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";

interface RehypeNode {
  children: { type: string; value: string }[];
  properties: { className?: string[] };
}

/**
 * Convert markdown content to HTML with syntax highlighting
 * This function runs on the server side and supports async rehype plugins
 */
export async function processMarkdown(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse) // Parse markdown
    .use(remarkGfm) // Support GitHub Flavored Markdown
    .use(remarkRehype) // Convert to HTML AST
    .use(rehypeSlug) // Add IDs to headings for TOC
    // @ts-expect-error - rehype-pretty-code types are incompatible with unified
    .use(rehypePrettyCode, {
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
    }) // Apply syntax highlighting
    .use(rehypeStringify) // Convert to HTML string
    .process(markdown);

  return String(file);
}
