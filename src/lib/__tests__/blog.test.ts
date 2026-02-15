import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'fs'

// Mock the markdown processor (async, heavyweight)
vi.mock('../markdown', () => ({
  processMarkdown: vi.fn(async (content: string) => `<p>${content}</p>`),
}))

// Sample frontmatter post files
const mockPostFile = (overrides: Record<string, unknown> = {}) => {
  const data = {
    title: 'Test Post',
    date: '2026-01-15',
    author: 'Test Author',
    tags: ['tag1', 'tag2'],
    excerpt: 'A test excerpt',
    ...overrides,
  }
  const frontmatter = Object.entries(data)
    .map(([key, value]) => {
      if (Array.isArray(value)) return `${key}: [${value.map(v => `"${v}"`).join(', ')}]`
      return `${key}: "${value}"`
    })
    .join('\n')
  return `---\n${frontmatter}\n---\n\nPost body content here.`
}

describe('blog utilities', () => {
  let existsSyncSpy: ReturnType<typeof vi.spyOn>
  let readdirSyncSpy: ReturnType<typeof vi.spyOn>
  let readFileSyncSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    vi.resetModules()
    existsSyncSpy = vi.spyOn(fs, 'existsSync')
    readdirSyncSpy = vi.spyOn(fs, 'readdirSync')
    readFileSyncSpy = vi.spyOn(fs, 'readFileSync')
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('getAllSlugs', () => {
    test('returns slugs from markdown files', async () => {
      existsSyncSpy.mockReturnValue(true)
      readdirSyncSpy.mockReturnValue(
        ['post-one.md', 'post-two.md'] as unknown as fs.Dirent[]
      )

      const { getAllSlugs } = await import('../blog')
      const slugs = getAllSlugs()
      expect(slugs).toEqual(['post-one', 'post-two'])
    })

    test('returns empty array when posts directory does not exist', async () => {
      existsSyncSpy.mockReturnValue(false)

      const { getAllSlugs } = await import('../blog')
      const slugs = getAllSlugs()
      expect(slugs).toEqual([])
    })

    test('filters out non-md files', async () => {
      existsSyncSpy.mockReturnValue(true)
      readdirSyncSpy.mockReturnValue(
        ['post.md', 'image.png', 'notes.txt'] as unknown as fs.Dirent[]
      )

      const { getAllSlugs } = await import('../blog')
      const slugs = getAllSlugs()
      expect(slugs).toEqual(['post'])
    })
  })

  describe('getAllPosts', () => {
    test('returns posts sorted by date descending', async () => {
      existsSyncSpy.mockReturnValue(true)
      readdirSyncSpy.mockReturnValue(
        ['old-post.md', 'new-post.md'] as unknown as fs.Dirent[]
      )
      readFileSyncSpy.mockImplementation((filePath) => {
        const file = String(filePath)
        if (file.includes('old-post')) {
          return mockPostFile({ title: 'Old Post', date: '2025-01-01' })
        }
        return mockPostFile({ title: 'New Post', date: '2026-02-01' })
      })

      const { getAllPosts } = await import('../blog')
      const posts = getAllPosts()
      expect(posts[0].title).toBe('New Post')
      expect(posts[1].title).toBe('Old Post')
    })

    test('returns empty array when directory does not exist', async () => {
      existsSyncSpy.mockReturnValue(false)

      const { getAllPosts } = await import('../blog')
      const posts = getAllPosts()
      expect(posts).toEqual([])
    })

    test('includes all metadata fields', async () => {
      existsSyncSpy.mockReturnValue(true)
      readdirSyncSpy.mockReturnValue(
        ['test-post.md'] as unknown as fs.Dirent[]
      )
      readFileSyncSpy.mockReturnValue(
        mockPostFile({
          title: 'Full Post',
          date: '2026-01-15',
          author: 'Author',
          tags: ['AI', 'Tech'],
          excerpt: 'An excerpt',
        })
      )

      const { getAllPosts } = await import('../blog')
      const posts = getAllPosts()
      expect(posts[0]).toMatchObject({
        slug: 'test-post',
        title: 'Full Post',
        date: '2026-01-15',
        author: 'Author',
        tags: ['AI', 'Tech'],
        excerpt: 'An excerpt',
      })
      expect(posts[0].readingTime).toBeGreaterThanOrEqual(1)
    })
  })

  describe('getPostMarkdown', () => {
    test('returns markdown content for existing post', async () => {
      existsSyncSpy.mockReturnValue(true)
      readFileSyncSpy.mockReturnValue(mockPostFile())

      const { getPostMarkdown } = await import('../blog')
      const content = getPostMarkdown('test-post')
      expect(content).toContain('Post body content here.')
    })

    test('returns null for non-existent post', async () => {
      existsSyncSpy.mockReturnValue(false)

      const { getPostMarkdown } = await import('../blog')
      const content = getPostMarkdown('nonexistent')
      expect(content).toBeNull()
    })
  })

  describe('getPostBySlug', () => {
    test('returns null for non-existent slug', async () => {
      existsSyncSpy.mockReturnValue(false)

      const { getPostBySlug } = await import('../blog')
      const post = await getPostBySlug('nonexistent')
      expect(post).toBeNull()
    })

    test('returns full post with processed HTML content', async () => {
      existsSyncSpy.mockReturnValue(true)
      readFileSyncSpy.mockReturnValue(mockPostFile({ title: 'HTML Test' }))

      const { getPostBySlug } = await import('../blog')
      const post = await getPostBySlug('html-test')
      expect(post).not.toBeNull()
      expect(post!.title).toBe('HTML Test')
      expect(post!.content).toContain('<p>')
    })
  })

  describe('getAllTags', () => {
    test('returns unique sorted tags from all posts', async () => {
      existsSyncSpy.mockReturnValue(true)
      readdirSyncSpy.mockReturnValue(
        ['a.md', 'b.md'] as unknown as fs.Dirent[]
      )
      readFileSyncSpy.mockImplementation((filePath) => {
        const file = String(filePath)
        if (file.includes('a.md')) {
          return mockPostFile({ tags: ['React', 'AI'] })
        }
        return mockPostFile({ tags: ['AI', 'Python'] })
      })

      const { getAllTags } = await import('../blog')
      const tags = getAllTags()
      expect(tags).toEqual(['AI', 'Python', 'React'])
    })
  })
})
