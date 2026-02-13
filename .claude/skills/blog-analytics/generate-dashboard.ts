/**
 * 블로그 분석 대시보드 생성기
 *
 * 실행: npx tsx .claude/skills/blog-analytics/generate-dashboard.ts
 * 결과: public/analytics.html
 */

import fs from "fs";
import path from "path";
import matter from "gray-matter";

interface PostStats {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  wordCount: number;
  charCount: number;
}

interface Analytics {
  totalPosts: number;
  totalWords: number;
  totalChars: number;
  avgWords: number;
  avgChars: number;
  tagCounts: Record<string, number>;
  monthlyCounts: Record<string, number>;
  topTags: [string, number][];
  posts: PostStats[];
}

const POSTS_DIR = path.join(process.cwd(), "content/posts");
const OUTPUT_PATH = path.join(process.cwd(), "public/analytics.html");

function collectStats(): Analytics {
  if (!fs.existsSync(POSTS_DIR)) {
    return {
      totalPosts: 0,
      totalWords: 0,
      totalChars: 0,
      avgWords: 0,
      avgChars: 0,
      tagCounts: {},
      monthlyCounts: {},
      topTags: [],
      posts: [],
    };
  }

  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));
  const tagCounts: Record<string, number> = {};
  const monthlyCounts: Record<string, number> = {};
  const posts: PostStats[] = [];

  for (const filename of files) {
    const filePath = path.join(POSTS_DIR, filename);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);

    const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
    const charCount = content.replace(/\s/g, "").length;

    const tags: string[] = data.tags ?? [];
    for (const tag of tags) {
      tagCounts[tag] = (tagCounts[tag] ?? 0) + 1;
    }

    const dateStr: string = data.date ?? "";
    if (dateStr) {
      const month = dateStr.slice(0, 7); // YYYY-MM
      monthlyCounts[month] = (monthlyCounts[month] ?? 0) + 1;
    }

    posts.push({
      slug: filename.replace(/\.md$/, ""),
      title: data.title ?? filename,
      date: dateStr,
      tags,
      wordCount,
      charCount,
    });
  }

  const totalWords = posts.reduce((s, p) => s + p.wordCount, 0);
  const totalChars = posts.reduce((s, p) => s + p.charCount, 0);
  const totalPosts = posts.length;

  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return {
    totalPosts,
    totalWords,
    totalChars,
    avgWords: totalPosts ? Math.round(totalWords / totalPosts) : 0,
    avgChars: totalPosts ? Math.round(totalChars / totalPosts) : 0,
    tagCounts,
    monthlyCounts,
    topTags,
    posts,
  };
}

function generateHTML(analytics: Analytics): string {
  const tagLabels = JSON.stringify(Object.keys(analytics.tagCounts));
  const tagValues = JSON.stringify(Object.values(analytics.tagCounts));

  const sortedMonths = Object.keys(analytics.monthlyCounts).sort();
  const monthLabels = JSON.stringify(sortedMonths);
  const monthValues = JSON.stringify(
    sortedMonths.map((m) => analytics.monthlyCounts[m])
  );

  const topTagRows = analytics.topTags
    .map(
      ([tag, count], i) =>
        `<tr class="border-b border-zinc-100 dark:border-zinc-800">
          <td class="py-3 pr-4 text-zinc-500">${i + 1}</td>
          <td class="py-3 pr-4 font-medium">${tag}</td>
          <td class="py-3 text-right">${count}</td>
        </tr>`
    )
    .join("\n");

  const postRows = analytics.posts
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(
      (p) =>
        `<tr class="border-b border-zinc-100 dark:border-zinc-800">
          <td class="py-3 pr-4 font-medium">${p.title}</td>
          <td class="py-3 pr-4 text-zinc-500">${p.date}</td>
          <td class="py-3 pr-4 text-right">${p.wordCount.toLocaleString()}</td>
          <td class="py-3 text-right">${p.charCount.toLocaleString()}</td>
        </tr>`
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="ko" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Blog Analytics Dashboard</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: { extend: {} }
    };
  </script>
</head>
<body class="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
  <div class="mx-auto max-w-6xl px-6 py-12">
    <header class="mb-12">
      <h1 class="text-3xl font-bold">Blog Analytics</h1>
      <p class="mt-2 text-zinc-500 dark:text-zinc-400">
        Generated: ${new Date().toISOString().slice(0, 10)}
      </p>
    </header>

    <!-- Summary Cards -->
    <div class="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
      <div class="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
        <p class="text-sm text-zinc-500 dark:text-zinc-400">Total Posts</p>
        <p class="mt-1 text-3xl font-bold">${analytics.totalPosts}</p>
      </div>
      <div class="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
        <p class="text-sm text-zinc-500 dark:text-zinc-400">Total Words</p>
        <p class="mt-1 text-3xl font-bold">${analytics.totalWords.toLocaleString()}</p>
      </div>
      <div class="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
        <p class="text-sm text-zinc-500 dark:text-zinc-400">Avg Words/Post</p>
        <p class="mt-1 text-3xl font-bold">${analytics.avgWords.toLocaleString()}</p>
      </div>
      <div class="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
        <p class="text-sm text-zinc-500 dark:text-zinc-400">Avg Chars/Post</p>
        <p class="mt-1 text-3xl font-bold">${analytics.avgChars.toLocaleString()}</p>
      </div>
    </div>

    <!-- Charts -->
    <div class="mb-12 grid gap-8 md:grid-cols-2">
      <div class="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
        <h2 class="mb-4 text-lg font-semibold">Tag Distribution</h2>
        <canvas id="tagChart"></canvas>
      </div>
      <div class="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
        <h2 class="mb-4 text-lg font-semibold">Monthly Posts</h2>
        <canvas id="monthChart"></canvas>
      </div>
    </div>

    <!-- Top Tags -->
    <div class="mb-12 rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
      <h2 class="mb-4 text-lg font-semibold">Top 5 Tags</h2>
      ${
        analytics.topTags.length > 0
          ? `<table class="w-full text-sm">
              <thead>
                <tr class="border-b border-zinc-200 text-left text-zinc-500 dark:border-zinc-700">
                  <th class="pb-2 pr-4">#</th>
                  <th class="pb-2 pr-4">Tag</th>
                  <th class="pb-2 text-right">Count</th>
                </tr>
              </thead>
              <tbody>${topTagRows}</tbody>
            </table>`
          : `<p class="text-zinc-500">No tags found.</p>`
      }
    </div>

    <!-- Post List -->
    <div class="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900">
      <h2 class="mb-4 text-lg font-semibold">All Posts</h2>
      ${
        analytics.posts.length > 0
          ? `<div class="overflow-x-auto">
              <table class="w-full text-sm">
                <thead>
                  <tr class="border-b border-zinc-200 text-left text-zinc-500 dark:border-zinc-700">
                    <th class="pb-2 pr-4">Title</th>
                    <th class="pb-2 pr-4">Date</th>
                    <th class="pb-2 pr-4 text-right">Words</th>
                    <th class="pb-2 text-right">Chars</th>
                  </tr>
                </thead>
                <tbody>${postRows}</tbody>
              </table>
            </div>`
          : `<p class="text-zinc-500">No posts found. Add .md files to content/posts/</p>`
      }
    </div>
  </div>

  <script>
    const colors = [
      '#3b82f6','#8b5cf6','#ec4899','#f59e0b','#10b981',
      '#06b6d4','#f97316','#6366f1','#14b8a6','#e11d48'
    ];

    new Chart(document.getElementById('tagChart'), {
      type: 'doughnut',
      data: {
        labels: ${tagLabels},
        datasets: [{
          data: ${tagValues},
          backgroundColor: colors.slice(0, ${Object.keys(analytics.tagCounts).length}),
          borderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom', labels: { color: '#a1a1aa' } }
        }
      }
    });

    new Chart(document.getElementById('monthChart'), {
      type: 'bar',
      data: {
        labels: ${monthLabels},
        datasets: [{
          label: 'Posts',
          data: ${monthValues},
          backgroundColor: '#3b82f6',
          borderRadius: 6,
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1, color: '#a1a1aa' },
            grid: { color: '#27272a' }
          },
          x: {
            ticks: { color: '#a1a1aa' },
            grid: { display: false }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  </script>
</body>
</html>`;
}

// --- Main ---
const analytics = collectStats();
const html = generateHTML(analytics);

fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
fs.writeFileSync(OUTPUT_PATH, html, "utf-8");

console.log(`Dashboard generated: ${OUTPUT_PATH}`);
console.log(`\nSummary:`);
console.log(`  Posts:      ${analytics.totalPosts}`);
console.log(`  Words:      ${analytics.totalWords.toLocaleString()}`);
console.log(`  Avg Words:  ${analytics.avgWords.toLocaleString()}`);
console.log(`  Tags:       ${Object.keys(analytics.tagCounts).length}`);
console.log(`  Top Tags:   ${analytics.topTags.map(([t]) => t).join(", ") || "(none)"}`);
console.log(`\nOpen in browser: http://localhost:3000/analytics.html`);
