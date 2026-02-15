import { describe, test, expect } from 'vitest'
import {
  generateWebSiteSchema,
  generateBlogSchema,
  generateBlogPostingSchema,
} from '../structured-data'
import type { BlogPost } from '../types'

describe('generateWebSiteSchema', () => {
  test('returns valid WebSite schema', () => {
    const schema = generateWebSiteSchema()
    expect(schema['@context']).toBe('https://schema.org')
    expect(schema['@type']).toBe('WebSite')
    expect(schema.name).toBe('AI Blog')
    expect(schema.url).toBeDefined()
  })

  test('includes SearchAction', () => {
    const schema = generateWebSiteSchema()
    expect(schema.potentialAction['@type']).toBe('SearchAction')
    expect(schema.potentialAction.target.urlTemplate).toContain('{search_term_string}')
  })
})

describe('generateBlogSchema', () => {
  test('returns valid Blog schema', () => {
    const schema = generateBlogSchema()
    expect(schema['@context']).toBe('https://schema.org')
    expect(schema['@type']).toBe('Blog')
    expect(schema.url).toContain('/blog')
  })
})

describe('generateBlogPostingSchema', () => {
  const mockPost: BlogPost = {
    slug: 'test-post',
    title: 'Test Post Title',
    date: '2026-01-15',
    author: 'Test Author',
    tags: ['tag1', 'tag2'],
    excerpt: 'A test excerpt',
    content: '<p>Content</p>',
    coverImage: '/images/blog/cover.jpg',
  }

  test('returns valid BlogPosting schema', () => {
    const schema = generateBlogPostingSchema(mockPost)
    expect(schema['@context']).toBe('https://schema.org')
    expect(schema['@type']).toBe('BlogPosting')
    expect(schema.headline).toBe('Test Post Title')
    expect(schema.description).toBe('A test excerpt')
  })

  test('includes author information', () => {
    const schema = generateBlogPostingSchema(mockPost)
    expect(schema.author['@type']).toBe('Person')
    expect(schema.author.name).toBe('Test Author')
  })

  test('includes publisher information', () => {
    const schema = generateBlogPostingSchema(mockPost)
    expect(schema.publisher['@type']).toBe('Organization')
    expect(schema.publisher.name).toBe('AI Blog')
  })

  test('includes dates', () => {
    const schema = generateBlogPostingSchema(mockPost)
    expect(schema.datePublished).toBe('2026-01-15')
    expect(schema.dateModified).toBe('2026-01-15')
  })

  test('includes keywords from tags', () => {
    const schema = generateBlogPostingSchema(mockPost)
    expect(schema.keywords).toBe('tag1, tag2')
  })

  test('includes cover image URL', () => {
    const schema = generateBlogPostingSchema(mockPost)
    expect(schema.image).toContain('/images/blog/cover.jpg')
  })

  test('omits image when no cover image', () => {
    const postWithoutCover = { ...mockPost, coverImage: undefined }
    const schema = generateBlogPostingSchema(postWithoutCover)
    expect(schema.image).toBeUndefined()
  })

  test('generates correct post URL', () => {
    const schema = generateBlogPostingSchema(mockPost)
    expect(schema.url).toContain('/blog/test-post')
  })
})
