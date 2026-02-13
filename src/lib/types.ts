export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  tags: string[];
  excerpt: string;
  coverImage?: string;
  content: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  author: string;
  tags: string[];
  excerpt: string;
  coverImage?: string;
}

export interface PostAnalytics {
  slug: string;
  title: string;
  date: string;
  author: string;
  tags: string[];
  wordCount: number;
  charCount: number;
  status: "published" | "draft";
}

export interface TagStat {
  tag: string;
  count: number;
}

export interface MonthlyPostCount {
  month: string;
  count: number;
}

export interface AnalyticsData {
  publishedCount: number;
  draftCount: number;
  uniqueTagCount: number;
  avgWordsPerPost: number;
  avgCharsPerPost: number;
  tagStats: TagStat[];
  topTags: TagStat[];
  monthlyPosts: MonthlyPostCount[];
  allPosts: PostAnalytics[];
  generatedAt: string;
}
