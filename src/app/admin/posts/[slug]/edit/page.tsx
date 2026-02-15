import { notFound } from 'next/navigation';
import { getPostForEditing } from '@/lib/admin/file-ops';
import { PostEditor } from '@/components/admin/post-editor';

export const dynamic = 'force-dynamic';

interface EditPostPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ status?: string }>;
}

export default async function EditPostPage({ params, searchParams }: EditPostPageProps) {
  const { slug } = await params;
  const { status } = await searchParams;

  const postStatus = (status === 'draft' ? 'draft' : 'published') as 'published' | 'draft';
  const post = await getPostForEditing(slug, postStatus);

  if (!post) {
    notFound();
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b-4 border-black dark:border-white pb-6">
        <h1 className="text-5xl font-bold font-mono tracking-tight mb-2">
          EDIT POST
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 font-mono text-sm">
          Editing: <span className="font-bold">{post.title}</span>
        </p>
      </div>

      {/* Editor */}
      <PostEditor mode="edit" initialData={post} initialStatus={postStatus} />
    </div>
  );
}
