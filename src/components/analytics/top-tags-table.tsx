import type { TagStat } from "@/lib/types";

interface TopTagsTableProps {
  topTags: TagStat[];
}

export default function TopTagsTable({ topTags }: TopTagsTableProps) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-zinc-200 text-left text-zinc-500 dark:border-zinc-700">
          <th className="pb-2 pr-4">#</th>
          <th className="pb-2 pr-4">Tag</th>
          <th className="pb-2 text-right">Count</th>
        </tr>
      </thead>
      <tbody>
        {topTags.map((tag, i) => (
          <tr
            key={tag.tag}
            className="border-b border-zinc-100 dark:border-zinc-800"
          >
            <td className="py-3 pr-4 text-zinc-500">{i + 1}</td>
            <td className="py-3 pr-4 font-medium">{tag.tag}</td>
            <td className="py-3 text-right">{tag.count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
