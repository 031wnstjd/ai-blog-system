import { PostEditor } from '@/components/admin/post-editor';

export const metadata = {
  title: 'New Post - Admin',
};

export default function NewPostPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b-4 border-black dark:border-white pb-6">
        <h1 className="text-5xl font-bold font-mono tracking-tight mb-2">
          NEW POST
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 font-mono text-sm">
          Create a new blog post or draft
        </p>
      </div>

      {/* Editor */}
      <PostEditor mode="create" />
    </div>
  );
}
