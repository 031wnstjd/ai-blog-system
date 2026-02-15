import { describe, test, expect } from 'vitest'
import { extractHeadings } from '../toc'

describe('extractHeadings', () => {
  test('extracts h1 through h6', () => {
    const markdown = `# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6`

    const headings = extractHeadings(markdown)
    expect(headings).toHaveLength(6)
    expect(headings[0]).toEqual({ id: 'heading-1', text: 'Heading 1', level: 1 })
    expect(headings[5]).toEqual({ id: 'heading-6', text: 'Heading 6', level: 6 })
  })

  test('returns empty array for content without headings', () => {
    const markdown = 'Just some text without headings'
    expect(extractHeadings(markdown)).toEqual([])
  })

  test('generates slug IDs from heading text', () => {
    const markdown = '## Hello World Example'
    const headings = extractHeadings(markdown)
    expect(headings[0].id).toBe('hello-world-example')
  })

  test('removes special characters from IDs', () => {
    const markdown = '## What is TypeScript?'
    const headings = extractHeadings(markdown)
    expect(headings[0].id).toBe('what-is-typescript')
  })

  test('handles Korean headings', () => {
    const markdown = '## 한글 제목 테스트'
    const headings = extractHeadings(markdown)
    expect(headings[0]).toEqual({
      id: '한글-제목-테스트',
      text: '한글 제목 테스트',
      level: 2,
    })
  })

  test('handles multiple hyphens by collapsing them', () => {
    const markdown = '## Some -- thing --- here'
    const headings = extractHeadings(markdown)
    expect(headings[0].id).not.toContain('--')
  })

  test('removes leading and trailing hyphens', () => {
    const markdown = '## -Leading and Trailing-'
    const headings = extractHeadings(markdown)
    expect(headings[0].id).not.toMatch(/^-/)
    expect(headings[0].id).not.toMatch(/-$/)
  })

  test('does not match inline # symbols', () => {
    const markdown = 'C# is a language\n## Real Heading'
    const headings = extractHeadings(markdown)
    expect(headings).toHaveLength(1)
    expect(headings[0].text).toBe('Real Heading')
  })

  test('returns empty for empty string', () => {
    expect(extractHeadings('')).toEqual([])
  })
})
