import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllSlugs,
  getPostBySlug,
  getPostMarkdown,
  getPostsBySeries,
} from "@/lib/blog";
import { generateBlogPostingSchema } from "@/lib/structured-data";
import { extractHeadings } from "@/lib/toc";
import HtmlRenderer from "@/components/html-renderer";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { ReadingTimeBadge } from "@/components/blog/reading-time-badge";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ShareButtons } from "@/components/blog/share-buttons";
import { RelatedPosts } from "@/components/blog/related-posts";
import { SeriesNav } from "@/components/blog/series-nav";
import { CategoryBadge } from "@/components/blog/category-badge";
import { Comments } from "@/components/blog/comments";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "포스트를 찾을 수 없습니다" };
  }

  const BASE_URL = "https://yourdomain.com"; // Update with actual domain in production

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: `${BASE_URL}/blog/${post.slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [`${BASE_URL}/blog/${post.slug}/opengraph-image`],
    },
    alternates: {
      canonical: `${BASE_URL}/blog/${post.slug}`,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Get raw markdown to extract headings for TOC
  const markdown = getPostMarkdown(slug);
  const headings = markdown ? extractHeadings(markdown) : [];

  // Get all posts in series if this post is part of a series
  const seriesPosts = post.series ? getPostsBySeries(post.series) : [];

  const schema = generateBlogPostingSchema(post);

  // Construct full URL for sharing
  const BASE_URL =
    process.env.NEXT_PUBLIC_BASE_URL || "https://yourdomain.com";
  const postUrl = `${BASE_URL}/blog/${slug}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Reading progress indicator - only on post pages */}
      <ReadingProgress />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          &larr; 목록으로 돌아가기
        </Link>

        <div className="lg:grid lg:grid-cols-[1fr_280px] lg:gap-12">
          {/* Main content */}
          <article>
            <header className="mb-10">
              {post.category && (
                <div className="mb-3">
                  <CategoryBadge category={post.category} size="md" />
                </div>
              )}
              <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
                {post.title}
              </h1>
              <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
                <time>{post.date}</time>
                <span>·</span>
                <span>{post.author}</span>
                {post.readingTime && (
                  <>
                    <span>·</span>
                    <ReadingTimeBadge minutes={post.readingTime} />
                  </>
                )}
              </div>
              {post.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </header>

            <hr className="mb-10 border-zinc-200 dark:border-zinc-800" />

            {/* Series Navigation */}
            {post.series && seriesPosts.length > 0 && (
              <SeriesNav currentPost={post} allSeriesPosts={seriesPosts} />
            )}

            <HtmlRenderer html={post.content} />

            {/* Series Navigation (bottom) */}
            {post.series && seriesPosts.length > 0 && (
              <SeriesNav currentPost={post} allSeriesPosts={seriesPosts} />
            )}

            {/* Social Share Buttons */}
            <ShareButtons title={post.title} url={postUrl} />
          </article>

          {/* TOC Sidebar */}
          <TableOfContents headings={headings} />
        </div>

        {/* Related Posts Section */}
        <RelatedPosts currentSlug={slug} maxResults={3} />

        {/* Comments Section */}
        <Comments identifier={slug} />
      </div>
    </>
  );
}
