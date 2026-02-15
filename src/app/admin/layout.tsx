import { redirect } from 'next/navigation';
import { getAuthStatus } from '@/lib/admin/auth';
import Link from 'next/link';

export const metadata = {
  title: 'Admin Dashboard',
  description: 'Content Management System',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { authorized, warning } = getAuthStatus();

  if (!authorized) {
    redirect('/');
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Security Warning Banner */}
      {warning && (
        <div className="bg-amber-500 text-black px-6 py-3 text-sm font-mono border-b-2 border-black dark:border-white">
          <div className="max-w-7xl mx-auto flex items-center gap-3">
            <span className="font-bold">⚠ WARNING:</span>
            <span>{warning}</span>
          </div>
        </div>
      )}

      <div className="flex min-h-screen">
        {/* Sidebar Navigation */}
        <aside className="w-64 bg-white dark:bg-zinc-900 border-r-2 border-black dark:border-white flex-shrink-0">
          <div className="sticky top-0">
            {/* Admin Header */}
            <div className="p-6 border-b-2 border-black dark:border-white">
              <h1 className="text-2xl font-bold font-mono tracking-tight">
                CMS
              </h1>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 font-mono">
                CONTENT MANAGEMENT
              </p>
            </div>

            {/* Navigation Links */}
            <nav className="p-4 space-y-1">
              <NavLink href="/admin">
                Dashboard
              </NavLink>
              <NavLink href="/admin/posts">
                All Posts
              </NavLink>
              <NavLink href="/admin/posts/new">
                New Post
              </NavLink>
              <div className="pt-4 mt-4 border-t border-zinc-200 dark:border-zinc-800">
                <NavLink href="/blog">
                  ← View Blog
                </NavLink>
                <NavLink href="/analytics">
                  Analytics
                </NavLink>
              </div>
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="block px-4 py-2.5 text-sm font-mono font-medium
        bg-zinc-100 dark:bg-zinc-800
        hover:bg-black hover:text-white
        dark:hover:bg-white dark:hover:text-black
        border border-black dark:border-white
        transition-colors duration-150
        mb-2"
    >
      {children}
    </Link>
  );
}
