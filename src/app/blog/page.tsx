import type { Metadata } from "next";
import { getAllPosts, getAllTags } from "@/lib/blog";
import { generateBlogSchema } from "@/lib/structured-data";
import BlogList from "@/components/blog-list";

export const metadata: Metadata = {
  title: "Blog",
  description: "AI와 기술에 대한 블로그 포스트 목록",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();
  const schema = generateBlogSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-12">
          <h1 className="mb-4 text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            Blog
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            AI, 개발, 그리고 기술에 대한 이야기
          </p>
        </div>

        {tags.length > 0 && (
          <div className="mb-10 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="cursor-pointer rounded-full bg-zinc-100 px-4 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-blue-100 hover:text-blue-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-blue-900 dark:hover:text-blue-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <BlogList posts={posts} />
      </div>
    </>
  );
}
