import { getPostsByCategory, getAllCategories } from "@/lib/blog";
import BlogList from "@/components/blog-list";
import Link from "next/link";
import type { Metadata } from "next";

interface CategoryPageProps {
  params: Promise<{ name: string }>;
}

/**
 * Generate static params for all categories at build time
 */
export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    name: encodeURIComponent(category),
  }));
}

/**
 * Generate metadata for category pages
 */
export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { name: encodedName } = await params;
  const category = decodeURIComponent(encodedName);

  return {
    title: `${category} - Category`,
    description: `Browse all blog posts in the ${category} category`,
  };
}

/**
 * Category-filtered blog post page
 * Shows all posts in a specific category
 */
export default async function CategoryPage({ params }: CategoryPageProps) {
  const { name: encodedName } = await params;
  const category = decodeURIComponent(encodedName);
  const posts = getPostsByCategory(category);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      {/* Breadcrumb navigation */}
      <nav
        className="mb-6 text-sm text-zinc-600 dark:text-zinc-400"
        aria-label="Breadcrumb"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link
              href="/blog"
              className="transition-colors hover:text-amber-600 dark:hover:text-amber-400"
            >
              Blog
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-zinc-900 dark:text-zinc-100">
            {category}
          </li>
        </ol>
      </nav>

      {/* Page header */}
      <header className="mb-12 rounded-xl border-2 border-amber-600 bg-gradient-to-br from-amber-50 to-orange-50 p-8 dark:border-amber-500 dark:from-amber-950 dark:to-orange-950">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded border-2 border-amber-700 bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 dark:border-amber-400 dark:bg-amber-950 dark:text-amber-100">
            Category
          </span>
        </div>
        <h1 className="mb-3 text-4xl font-bold text-amber-900 dark:text-amber-100">
          {category}
        </h1>
        <p className="text-lg text-amber-700 dark:text-amber-300">
          {posts.length} {posts.length === 1 ? "post" : "posts"}
        </p>
      </header>

      {/* Posts list or empty state */}
      {posts.length > 0 ? (
        <BlogList posts={posts} />
      ) : (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-lg text-zinc-500 dark:text-zinc-400">
            No posts found in this category.
          </p>
          <Link
            href="/blog"
            className="mt-4 inline-block text-amber-600 hover:underline dark:text-amber-400"
          >
            Browse all posts
          </Link>
        </div>
      )}
    </div>
  );
}
