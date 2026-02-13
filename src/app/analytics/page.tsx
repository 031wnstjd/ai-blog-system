import type { Metadata } from "next";
import { computeAnalytics } from "@/lib/analytics";
import SummaryCards from "@/components/analytics/summary-cards";
import TopTagsTable from "@/components/analytics/top-tags-table";
import PostsTable from "@/components/analytics/posts-table";
import TagDistributionChart from "@/components/charts/tag-distribution-chart";
import MonthlyPostsChart from "@/components/charts/monthly-posts-chart";
import TopTagsChart from "@/components/charts/top-tags-chart";

export const metadata: Metadata = {
  title: "Analytics",
};

export default function AnalyticsPage() {
  const data = computeAnalytics();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-12">
        <h1 className="text-3xl font-bold">Blog Analytics</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Generated: {data.generatedAt}
        </p>
      </header>

      <SummaryCards
        publishedCount={data.publishedCount}
        draftCount={data.draftCount}
        uniqueTagCount={data.uniqueTagCount}
        avgWordsPerPost={data.avgWordsPerPost}
        avgCharsPerPost={data.avgCharsPerPost}
      />

      {/* Charts: Tag Distribution + Monthly Posts */}
      <div className="mb-12 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
          <h2 className="mb-4 text-lg font-semibold">Tag Distribution</h2>
          <TagDistributionChart
            labels={data.tagStats.map((t) => t.tag)}
            data={data.tagStats.map((t) => t.count)}
          />
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
          <h2 className="mb-4 text-lg font-semibold">Monthly Posts</h2>
          <MonthlyPostsChart
            labels={data.monthlyPosts.map((m) => m.month)}
            data={data.monthlyPosts.map((m) => m.count)}
          />
        </div>
      </div>

      {/* Top Tags: Horizontal Bar Chart + Table */}
      <div className="mb-12 rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
        <h2 className="mb-4 text-lg font-semibold">Top 5 Tags</h2>
        <div className="mb-6">
          <TopTagsChart
            labels={data.topTags.map((t) => t.tag)}
            data={data.topTags.map((t) => t.count)}
          />
        </div>
        <TopTagsTable topTags={data.topTags} />
      </div>

      {/* All Posts Table */}
      <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
        <h2 className="mb-4 text-lg font-semibold">All Posts</h2>
        <PostsTable posts={data.allPosts} />
      </div>

      <footer className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-600">
        AI Blog System Analytics &mdash; Powered by Chart.js
      </footer>
    </div>
  );
}
