import { describe, test, expect, vi, beforeEach } from 'vitest'

vi.mock('../blog', () => ({
  getAllPosts: vi.fn(),
  getPostMarkdown: vi.fn(),
}))

describe('computeAnalytics', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.resetAllMocks()
  })

  test('computes correct published and draft counts', async () => {
    const { getAllPosts, getPostMarkdown } = await import('../blog')
    const fs = await import('fs')
    vi.spyOn(fs.default, 'existsSync').mockReturnValue(false)

    vi.mocked(getAllPosts).mockReturnValue([
      {
        slug: 'post-1',
        title: 'Post 1',
        date: '2026-01-01',
        author: 'Author',
        tags: ['AI'],
        excerpt: 'Excerpt',
      },
      {
        slug: 'post-2',
        title: 'Post 2',
        date: '2026-02-01',
        author: 'Author',
        tags: ['Tech'],
        excerpt: 'Excerpt',
      },
    ])
    vi.mocked(getPostMarkdown).mockReturnValue('Some content words here for testing')

    const { computeAnalytics } = await import('../analytics')
    const analytics = computeAnalytics()

    expect(analytics.publishedCount).toBe(2)
    expect(analytics.draftCount).toBe(0)
  })

  test('computes tag stats correctly', async () => {
    const { getAllPosts, getPostMarkdown } = await import('../blog')
    const fs = await import('fs')
    vi.spyOn(fs.default, 'existsSync').mockReturnValue(false)

    vi.mocked(getAllPosts).mockReturnValue([
      {
        slug: 'post-1',
        title: 'Post 1',
        date: '2026-01-01',
        author: 'Author',
        tags: ['AI', 'ML'],
        excerpt: 'Excerpt',
      },
      {
        slug: 'post-2',
        title: 'Post 2',
        date: '2026-02-01',
        author: 'Author',
        tags: ['AI', 'Web'],
        excerpt: 'Excerpt',
      },
    ])
    vi.mocked(getPostMarkdown).mockReturnValue('Some content')

    const { computeAnalytics } = await import('../analytics')
    const analytics = computeAnalytics()

    expect(analytics.uniqueTagCount).toBe(3)
    const aiTag = analytics.tagStats.find((t) => t.tag === 'AI')
    expect(aiTag?.count).toBe(2)
  })

  test('computes monthly post counts', async () => {
    const { getAllPosts, getPostMarkdown } = await import('../blog')
    const fs = await import('fs')
    vi.spyOn(fs.default, 'existsSync').mockReturnValue(false)

    vi.mocked(getAllPosts).mockReturnValue([
      {
        slug: 'post-1',
        title: 'Post 1',
        date: '2026-01-15',
        author: 'Author',
        tags: [],
        excerpt: 'Excerpt',
      },
      {
        slug: 'post-2',
        title: 'Post 2',
        date: '2026-01-20',
        author: 'Author',
        tags: [],
        excerpt: 'Excerpt',
      },
      {
        slug: 'post-3',
        title: 'Post 3',
        date: '2026-02-01',
        author: 'Author',
        tags: [],
        excerpt: 'Excerpt',
      },
    ])
    vi.mocked(getPostMarkdown).mockReturnValue('Test content')

    const { computeAnalytics } = await import('../analytics')
    const analytics = computeAnalytics()

    const jan = analytics.monthlyPosts.find((m) => m.month === '2026-01')
    const feb = analytics.monthlyPosts.find((m) => m.month === '2026-02')
    expect(jan?.count).toBe(2)
    expect(feb?.count).toBe(1)
  })

  test('computes word count averages', async () => {
    const { getAllPosts, getPostMarkdown } = await import('../blog')
    const fs = await import('fs')
    vi.spyOn(fs.default, 'existsSync').mockReturnValue(false)

    vi.mocked(getAllPosts).mockReturnValue([
      {
        slug: 'post-1',
        title: 'Post 1',
        date: '2026-01-01',
        author: 'Author',
        tags: [],
        excerpt: 'Excerpt',
      },
    ])
    vi.mocked(getPostMarkdown).mockReturnValue('one two three four five')

    const { computeAnalytics } = await import('../analytics')
    const analytics = computeAnalytics()

    expect(analytics.avgWordsPerPost).toBe(5)
  })

  test('handles empty posts', async () => {
    const { getAllPosts } = await import('../blog')
    const fs = await import('fs')
    vi.spyOn(fs.default, 'existsSync').mockReturnValue(false)

    vi.mocked(getAllPosts).mockReturnValue([])

    const { computeAnalytics } = await import('../analytics')
    const analytics = computeAnalytics()

    expect(analytics.publishedCount).toBe(0)
    expect(analytics.avgWordsPerPost).toBe(0)
    expect(analytics.tagStats).toEqual([])
  })

  test('includes generatedAt date', async () => {
    const { getAllPosts } = await import('../blog')
    const fs = await import('fs')
    vi.spyOn(fs.default, 'existsSync').mockReturnValue(false)

    vi.mocked(getAllPosts).mockReturnValue([])

    const { computeAnalytics } = await import('../analytics')
    const analytics = computeAnalytics()

    expect(analytics.generatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})
