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
 * Format date to RFC 822 format required by RSS 2.0
 * Example: "Mon, 08 Feb 2026 00:00:00 GMT"
 */
function formatRFC822Date(dateString: string): string {
  const date = new Date(dateString);
  return date.toUTCString();
}

/**
 * Generate RSS 2.0 feed for all published blog posts
 * Spec: https://www.rssboard.org/rss-specification
 */
export async function GET() {
  const posts = getAllPosts();
  const buildDate = new Date().toUTCString();

  const rssItems = posts
    .map((post) => {
      const postUrl = `${BASE_URL}/blog/${post.slug}`;
      const pubDate = formatRFC822Date(post.date);

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(postUrl)}</link>
      <guid isPermaLink="true">${escapeXml(postUrl)}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>${escapeXml(post.author)}</author>
      <description>${escapeXml(post.excerpt)}</description>
      ${post.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join("\n      ")}
      ${post.coverImage ? `<enclosure url="${escapeXml(BASE_URL + post.coverImage)}" type="image/jpeg" />` : ""}
    </item>`;
    })
    .join("\n");

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AI Blog</title>
    <link>${BASE_URL}</link>
    <description>AI와 기술에 대한 인사이트를 공유하는 블로그 플랫폼</description>
    <language>ko-KR</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    ${rssItems}
  </channel>
</rss>`;

  return new NextResponse(rssFeed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
