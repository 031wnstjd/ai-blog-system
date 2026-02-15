import { NextResponse } from "next/server";
import { getAllPosts } from "@/lib/blog";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://yourdomain.com";

/**
 * Escape XML special characters to prevent invalid XML
 */
function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Format date to ISO 8601 format required by Atom 1.0
 * Example: "2026-02-08T00:00:00Z"
 */
function formatISO8601Date(dateString: string): string {
  const date = new Date(dateString);
  return date.toISOString();
}

/**
 * Generate Atom 1.0 feed for all published blog posts
 * Spec: https://validator.w3.org/feed/docs/atom.html
 */
export async function GET() {
  const posts = getAllPosts();
  const updatedDate = posts.length > 0 ? formatISO8601Date(posts[0].date) : new Date().toISOString();

  const atomEntries = posts
    .map((post) => {
      const postUrl = `${BASE_URL}/blog/${post.slug}`;
      const published = formatISO8601Date(post.date);

      return `
  <entry>
    <title>${escapeXml(post.title)}</title>
    <link href="${escapeXml(postUrl)}" />
    <id>${escapeXml(postUrl)}</id>
    <published>${published}</published>
    <updated>${published}</updated>
    <author>
      <name>${escapeXml(post.author)}</name>
    </author>
    <summary type="text">${escapeXml(post.excerpt)}</summary>
    ${post.tags.map((tag) => `<category term="${escapeXml(tag)}" />`).join("\n    ")}
    ${post.coverImage ? `<link rel="enclosure" href="${escapeXml(BASE_URL + post.coverImage)}" type="image/jpeg" />` : ""}
  </entry>`;
    })
    .join("\n");

  const atomFeed = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>AI Blog</title>
  <link href="${BASE_URL}" />
  <link href="${BASE_URL}/atom.xml" rel="self" type="application/atom+xml" />
  <id>${BASE_URL}</id>
  <updated>${updatedDate}</updated>
  <subtitle>AI와 기술에 대한 인사이트를 공유하는 블로그 플랫폼</subtitle>
  <rights>Copyright © ${new Date().getFullYear()} AI Blog</rights>
  ${atomEntries}
</feed>`;

  return new NextResponse(atomFeed, {
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
