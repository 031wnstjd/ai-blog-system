import { getAllPostsForAdmin } from '@/lib/admin/file-ops';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const posts = await getAllPostsForAdmin();
  const publishedPosts = posts.filter(p => p.status === 'published');
  const draftPosts = posts.filter(p => p.status === 'draft');
  const recentPosts = posts.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b-4 border-black dark:border-white pb-6">
        <h1 className="text-5xl font-bold font-mono tracking-tight mb-2">
          DASHBOARD
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 font-mono text-sm">
          Content management overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          label="PUBLISHED"
          value={publishedPosts.length}
          color="bg-emerald-500"
        />
        <StatCard
          label="DRAFTS"
          value={draftPosts.length}
          color="bg-amber-500"
        />
        <StatCard
          label="TOTAL"
          value={posts.length}
          color="bg-blue-500"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6">
        <h2 className="text-2xl font-bold font-mono mb-4">QUICK ACTIONS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ActionButton href="/admin/posts/new" color="emerald">
            + NEW POST
          </ActionButton>
          <ActionButton href="/admin/posts" color="blue">
            VIEW ALL POSTS
          </ActionButton>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="bg-white dark:bg-zinc-900 border-2 border-black dark:border-white p-6">
        <h2 className="text-2xl font-bold font-mono mb-4">RECENT POSTS</h2>
        {recentPosts.length === 0 ? (
          <p className="text-zinc-500 dark:text-zinc-400 font-mono text-sm">
            No posts yet. Create your first post to get started.
          </p>
        ) : (
          <div className="space-y-3">
            {recentPosts.map((post) => (
              <Link
                key={`${post.status}-${post.slug}`}
                href={`/admin/posts/${post.slug}/edit?status=${post.status}`}
                className="block p-4 border border-zinc-300 dark:border-zinc-700
                  hover:border-black dark:hover:border-white
                  hover:bg-zinc-50 dark:hover:bg-zinc-800
                  transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold font-mono text-lg truncate">
                      {post.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 font-mono mt-1">
                      {post.date} · {post.author}
                    </p>
                  </div>
                  <StatusBadge status={post.status} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className={`${color} border-2 border-black dark:border-white p-6`}>
      <div className="text-black">
        <p className="text-sm font-mono font-medium mb-1">{label}</p>
        <p className="text-5xl font-bold font-mono">{value}</p>
      </div>
    </div>
  );
}

function ActionButton({
  href,
  color,
  children,
}: {
  href: string;
  color: 'emerald' | 'blue';
  children: React.ReactNode;
}) {
  const colorClass = color === 'emerald'
    ? 'bg-emerald-500 hover:bg-emerald-600'
    : 'bg-blue-500 hover:bg-blue-600';

  return (
    <Link
      href={href}
      className={`block ${colorClass} text-black font-mono font-bold text-lg
        border-2 border-black dark:border-white
        px-6 py-4 text-center
        transition-colors`}
    >
      {children}
    </Link>
  );
}

function StatusBadge({ status }: { status: 'published' | 'draft' }) {
  const colorClass = status === 'published'
    ? 'bg-emerald-500'
    : 'bg-amber-500';

  return (
    <span className={`${colorClass} text-black text-xs font-mono font-bold px-3 py-1 border border-black dark:border-white`}>
      {status.toUpperCase()}
    </span>
  );
}
