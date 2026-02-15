"use client";

import { useEffect, useRef } from "react";

interface HtmlRendererProps {
  html: string;
}

/**
 * Renders pre-processed HTML content with syntax highlighting
 * Adds copy-to-clipboard functionality to code blocks
 */
export default function HtmlRenderer({ html }: HtmlRendererProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    // Add copy buttons to all code blocks
    const codeBlocks = contentRef.current.querySelectorAll("pre");

    codeBlocks.forEach((pre) => {
      // Skip if already has a copy button
      if (pre.querySelector(".copy-button")) return;

      const code = pre.querySelector("code");
      if (!code) return;

      // Extract language from class name
      const className = code.className || "";
      const languageMatch = className.match(/language-(\w+)/);
      const language = languageMatch ? languageMatch[1] : "";

      // Create wrapper div
      const wrapper = document.createElement("div");
      wrapper.className = "code-block-wrapper group relative my-6";

      // Create header with language badge and copy button
      if (language) {
        const header = document.createElement("div");
        header.className =
          "flex items-center justify-between rounded-t-lg bg-zinc-800 px-4 py-2 text-xs text-zinc-300 dark:bg-zinc-900";

        const badge = document.createElement("span");
        badge.className = "font-mono uppercase tracking-wider";
        badge.textContent = language;

        const button = document.createElement("button");
        button.className =
          "copy-button rounded px-3 py-1 transition-colors hover:bg-zinc-700 dark:hover:bg-zinc-800";
        button.textContent = "Copy";
        button.setAttribute("aria-label", "Copy code to clipboard");

        button.addEventListener("click", async () => {
          const codeText = code.textContent || "";
          try {
            await navigator.clipboard.writeText(codeText);
            button.textContent = "✓ Copied!";
            setTimeout(() => {
              button.textContent = "Copy";
            }, 2000);
          } catch (err) {
            console.error("Failed to copy code:", err);
          }
        });

        header.appendChild(badge);
        header.appendChild(button);
        wrapper.appendChild(header);

        // Update pre styling for language badge
        pre.className = `${pre.className} rounded-b-lg`;
      } else {
        pre.className = `${pre.className} rounded-lg`;
      }

      // Wrap the pre element
      pre.parentNode?.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);
    });
  }, [html]);

  return (
    <article
      ref={contentRef}
      className="prose prose-zinc max-w-none dark:prose-invert prose-headings:font-bold prose-a:text-blue-600 dark:prose-a:text-blue-400"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
