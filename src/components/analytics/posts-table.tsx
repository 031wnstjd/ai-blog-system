import type { PostAnalytics } from "@/lib/types";
import { TAG_COLORS } from "@/lib/constants/colors";

interface PostsTableProps {
  posts: PostAnalytics[];
}

export default function PostsTable({ posts }: PostsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-200 text-left text-zinc-500 dark:border-zinc-700">
            <th className="pb-2 pr-4">Title</th>
            <th className="pb-2 pr-4">Date</th>
            <th className="pb-2 pr-4">Author</th>
            <th className="pb-2 pr-4">Tags</th>
            <th className="pb-2 pr-4 text-right">Words</th>
            <th className="pb-2 pr-4 text-right">Chars</th>
            <th className="pb-2 text-right">Status</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr
              key={`${post.slug}-${post.status}`}
              className="border-b border-zinc-100 dark:border-zinc-800"
            >
              <td className="py-3 pr-4 font-medium">{post.title}</td>
              <td className="py-3 pr-4 text-zinc-500">{post.date}</td>
              <td className="py-3 pr-4 text-zinc-500">{post.author}</td>
              <td className="py-3 pr-4">
                {post.tags.map((tag, i) => {
                  const color = TAG_COLORS[i % TAG_COLORS.length];
                  return (
                    <span
                      key={tag}
                      className={`mr-1 inline-block rounded-full px-2 py-0.5 text-xs ${color.bg} ${color.text}`}
                    >
                      {tag}
                    </span>
                  );
                })}
              </td>
              <td className="py-3 pr-4 text-right">
                {post.wordCount.toLocaleString()}
              </td>
              <td className="py-3 pr-4 text-right">
                {post.charCount.toLocaleString()}
              </td>
              <td className="py-3 text-right">
                {post.status === "published" ? (
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-400">
                    Published
                  </span>
                ) : (
                  <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-xs text-amber-400">
                    Draft
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
