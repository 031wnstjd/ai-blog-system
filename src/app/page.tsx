import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import BlogCard from "@/components/blog-card";

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0djJoLTJ2LTJoMnptMCAyMHYyaC0ydi0yaDJ6bS0yMC0yMHYyaC0ydi0yaDJ6bTAgMjB2MmgtMnYtMmgyem0xMC0xMHYyaC0ydi0yaDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-white md:text-6xl">
            AI Blog
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-blue-100 md:text-xl">
            AI와 기술에 대한 최신 인사이트를 탐색하세요.
            개발, 디자인, 그리고 미래 기술에 대한 이야기를 나눕니다.
          </p>
          <Link
            href="/blog"
            className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-blue-700 transition-all hover:bg-blue-50 hover:shadow-lg"
          >
            블로그 둘러보기
          </Link>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            최신 포스트
          </h2>
          <Link
            href="/blog"
            className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            전체 보기 &rarr;
          </Link>
        </div>
        {recentPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 py-20 text-center dark:border-zinc-700">
            <p className="text-zinc-500 dark:text-zinc-400">
              아직 게시된 포스트가 없습니다.
            </p>
            <p className="mt-2 text-sm text-zinc-400 dark:text-zinc-500">
              content/posts/ 디렉토리에 Markdown 파일을 추가해보세요.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
