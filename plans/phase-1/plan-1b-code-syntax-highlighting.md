# Plan 1-B: Code Syntax Highlighting

**Phase**: 1 (Core Experience Enhancement)
**Priority**: HIGH
**Estimated Effort**: 0.5 day
**Assigned Agent**: `coding-agent`

---

## Objective

Add professional syntax highlighting to code blocks with copy-to-clipboard functionality and theme-aware colors.

---

## Prerequisites

- **Plan 1-A** (Dark Mode Toggle) — for theme-aware syntax highlighting

---

## Files to Create

1. **`src/components/blog/code-block.tsx`**
   - Custom code block component
   - Copy-to-clipboard button
   - Line numbers support
   - Language badge

---

## Files to Modify

1. **`src/components/markdown-renderer.tsx`**
   - Add `rehype-pretty-code` plugin configuration
   - Integrate custom CodeBlock component

2. **`src/app/globals.css`**
   - Add syntax highlighting CSS variables
   - Styles for line numbers and highlights

3. **`package.json`**
   - Add new dependencies

---

## Implementation Steps

### Step 1: Install Dependencies
```bash
npm install rehype-pretty-code shiki
```

### Step 2: Configure rehype-pretty-code
```typescript
// src/components/markdown-renderer.tsx
'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypePrettyCode from 'rehype-pretty-code'
import { CodeBlock } from './blog/code-block'

interface Props {
  content: string
}

const rehypePrettyCodeOptions = {
  theme: {
    dark: 'github-dark',
    light: 'github-light',
  },
  keepBackground: false,
  onVisitLine(node: any) {
    if (node.children.length === 0) {
      node.children = [{ type: 'text', value: ' ' }]
    }
  },
  onVisitHighlightedLine(node: any) {
    node.properties.className = ['line--highlighted']
  },
  onVisitHighlightedWord(node: any) {
    node.properties.className = ['word--highlighted']
  },
}

export default function MarkdownRenderer({ content }: Props) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[[rehypePrettyCode, rehypePrettyCodeOptions]]}
      components={{
        code: CodeBlock,
      }}
      className="prose dark:prose-invert max-w-none"
    >
      {content}
    </ReactMarkdown>
  )
}
```

### Step 3: Create CodeBlock Component
```typescript
// src/components/blog/code-block.tsx
'use client'

import { useState } from 'react'

interface Props {
  children?: React.ReactNode
  className?: string
  [key: string]: any
}

export function CodeBlock({ children, className, ...props }: Props) {
  const [copied, setCopied] = useState(false)

  const match = /language-(\w+)/.exec(className || '')
  const language = match ? match[1] : ''

  const isInline = !className

  if (isInline) {
    return (
      <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm dark:bg-zinc-800" {...props}>
        {children}
      </code>
    )
  }

  const handleCopy = async () => {
    const code = String(children).replace(/\n$/, '')
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="group relative my-6">
      {language && (
        <div className="flex items-center justify-between rounded-t-lg bg-zinc-800 px-4 py-2 text-xs text-zinc-300 dark:bg-zinc-900">
          <span className="font-mono">{language}</span>
          <button
            onClick={handleCopy}
            className="rounded px-2 py-1 hover:bg-zinc-700 dark:hover:bg-zinc-800"
            aria-label="Copy code"
          >
            {copied ? '✓ Copied!' : 'Copy'}
          </button>
        </div>
      )}
      <pre className="overflow-x-auto rounded-b-lg bg-zinc-50 p-4 dark:bg-zinc-900" {...props}>
        <code className={className}>{children}</code>
      </pre>
    </div>
  )
}
```

### Step 4: Add Syntax Highlighting Styles
```css
/* src/app/globals.css */

/* Code block styles */
pre {
  @apply rounded-lg border border-zinc-200 dark:border-zinc-800;
}

code {
  @apply text-sm;
}

/* Line highlighting */
.line--highlighted {
  @apply bg-zinc-200 dark:bg-zinc-800;
  @apply border-l-2 border-blue-500;
  @apply pl-3;
}

/* Word highlighting */
.word--highlighted {
  @apply rounded bg-blue-100 px-1 dark:bg-blue-900;
}
```

### Step 5: Update Package.json
```json
{
  "dependencies": {
    "rehype-pretty-code": "^0.13.0",
    "shiki": "^1.0.0"
  }
}
```

### Step 6: Test with Various Languages
Create test content in a post:

````markdown
```typescript
function greet(name: string): string {
  return `Hello, ${name}!`
}
```

```python
def fibonacci(n: int) -> int:
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
```

```bash
npm install
npm run dev
```
````

---

## Type Changes

None required (types provided by libraries)

---

## Testing Checklist

- [ ] Syntax highlighting works for common languages (JS, TS, Python, Bash, etc.)
- [ ] Code blocks render in both light and dark modes
- [ ] Copy button works and shows confirmation
- [ ] Inline code renders differently from code blocks
- [ ] Line numbers display correctly (if enabled)
- [ ] Long code blocks are horizontally scrollable
- [ ] Code blocks work on mobile (touch events for scrolling)
- [ ] No layout shift when code blocks render
- [ ] Language badge displays correctly
- [ ] No TypeScript errors

---

## Rollback

To disable:
1. Remove `rehype-pretty-code` from `markdown-renderer.tsx`
2. Remove CodeBlock component import and usage
3. `npm uninstall rehype-pretty-code shiki`
4. Remove syntax highlighting CSS from `globals.css`

---

## Performance Impact

- **Build time**: +10-15 seconds (Shiki loads language grammars)
- **Bundle size**: +0KB client (server-side only), ~15KB for CodeBlock component
- **Runtime**: No impact (highlighting happens at build time)

**Optimization**: Shiki runs server-side only, so no client bundle impact.

---

## Dependencies

```json
{
  "rehype-pretty-code": "^0.13.0",
  "shiki": "^1.0.0"
}
```

---

## Success Criteria

✅ Code blocks have professional syntax highlighting
✅ Copy button allows one-click code copying
✅ Highlighting adapts to light/dark theme
✅ Supports major programming languages
✅ Zero client-side performance impact
