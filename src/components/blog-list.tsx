import { BlogPostMeta } from "@/lib/types";
import BlogCard from "./blog-card";

interface BlogListProps {
  posts: BlogPostMeta[];
}

export default function BlogList({ posts }: BlogListProps) {
  if (posts.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-zinc-500 dark:text-zinc-400">
          아직 게시된 포스트가 없습니다.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <BlogCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
