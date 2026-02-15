import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { format, parseISO } from "date-fns";
import { getAllPosts, getPostMarkdown } from "./blog";
import {
  AnalyticsData,
  TagStat,
  MonthlyPostCount,
} from "./types";

const DRAFTS_DIR = path.join(process.cwd(), "content/drafts");

function getAllDraftSlugs(): string[] {
  if (!fs.existsSync(DRAFTS_DIR)) {
    return [];
  }
  return fs
    .readdirSync(DRAFTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

function getDraftBySlug(slug: string) {
  const filePath = path.join(DRAFTS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);

  // Ensure date is always a string (gray-matter can parse YAML dates as Date objects)
  const dateValue = data.date instanceof Date
    ? data.date.toISOString().split('T')[0]
    : ((data.date as string) ?? "");

  return {
    slug,
    title: (data.title as string) ?? "",
    date: dateValue,
    author: (data.author as string) ?? "",
    tags: (data.tags as string[]) ?? [],
    content,
  };
}

function countWords(content: string): number {
  const trimmed = content.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function countChars(content: string): number {
  return content.replace(/\s/g, "").length;
}

export function computeAnalytics(): AnalyticsData {
  // Gather published posts metadata
  const publishedPostsMeta = getAllPosts();
  const publishedPosts = publishedPostsMeta
    .map((post) => {
      const content = getPostMarkdown(post.slug);
      if (!content) return null;
      return {
        slug: post.slug,
        title: post.title,
        date: post.date,
        author: post.author,
        tags: post.tags,
        wordCount: countWords(content),
        charCount: countChars(content),
        status: "published" as const,
      };
    })
    .filter((p) => p !== null);

  // Gather drafts
  const draftSlugs = getAllDraftSlugs();
  const draftPosts = draftSlugs
    .map((slug) => {
      const draft = getDraftBySlug(slug);
      if (!draft) return null;
      return {
        slug: draft.slug,
        title: draft.title,
        date: draft.date,
        author: draft.author,
        tags: draft.tags,
        wordCount: countWords(draft.content),
        charCount: countChars(draft.content),
        status: "draft" as const,
      };
    })
    .filter((p) => p !== null);

  const allPosts = [...publishedPosts, ...draftPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Tag stats (all posts including drafts)
  const tagMap = new Map<string, number>();
  for (const post of allPosts) {
    for (const tag of post.tags) {
      tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
    }
  }
  const tagStats: TagStat[] = Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
  const topTags = tagStats.slice(0, 5);

  // Monthly post counts (published only)
  const monthMap = new Map<string, number>();
  for (const post of publishedPosts) {
    if (!post.date) continue;
    try {
      const month = format(parseISO(post.date), "yyyy-MM");
      monthMap.set(month, (monthMap.get(month) ?? 0) + 1);
    } catch {
      // skip posts with invalid dates
    }
  }
  const monthlyPosts: MonthlyPostCount[] = Array.from(monthMap.entries())
    .map(([month, count]) => ({ month, count }))
    .sort((a, b) => a.month.localeCompare(b.month));

  // Averages (published only)
  const totalWords = publishedPosts.reduce((s, p) => s + p.wordCount, 0);
  const totalChars = publishedPosts.reduce((s, p) => s + p.charCount, 0);
  const pubCount = publishedPosts.length;

  return {
    publishedCount: pubCount,
    draftCount: draftPosts.length,
    uniqueTagCount: tagMap.size,
    avgWordsPerPost: pubCount > 0 ? Math.round(totalWords / pubCount) : 0,
    avgCharsPerPost: pubCount > 0 ? Math.round(totalChars / pubCount) : 0,
    tagStats,
    topTags,
    monthlyPosts,
    allPosts,
    generatedAt: format(new Date(), "yyyy-MM-dd"),
  };
}
