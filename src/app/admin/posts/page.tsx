import { getAllPostsForAdmin } from '@/lib/admin/file-ops';
import { PostsTable } from '@/components/admin/posts-table';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'All Posts - Admin',
};

export default async function AdminPostsPage() {
  const posts = await getAllPostsForAdmin();

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b-4 border-black dark:border-white pb-6">
        <h1 className="text-5xl font-bold font-mono tracking-tight mb-2">
          ALL POSTS
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 font-mono text-sm">
          Manage all published posts and drafts
        </p>
      </div>

      {/* Posts Table */}
      <PostsTable posts={posts} />
    </div>
  );
}
