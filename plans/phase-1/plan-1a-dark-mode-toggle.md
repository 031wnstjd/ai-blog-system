# Plan 1-A: Dark Mode Toggle

**Phase**: 1 (Core Experience Enhancement)
**Priority**: HIGH
**Estimated Effort**: 0.5 day
**Assigned Agent**: `coding-agent`

---

## Objective

Implement manual dark/light/system theme toggle with localStorage persistence and FOUC prevention.

---

## Prerequisites

- None (foundational feature)

---

## Files to Create

1. **`src/components/theme-provider.tsx`**
   - Context provider for theme state
   - localStorage sync
   - Three modes: light, dark, system

2. **`src/components/theme-toggle.tsx`**
   - Toggle button with sun/moon/system icons
   - Dropdown or cycle button
   - Accessible with keyboard navigation

---

## Files to Modify

1. **`src/app/layout.tsx`**
   - Wrap children with `<ThemeProvider>`
   - Add inline `<script>` in `<head>` to prevent FOUC
   - Add `suppressHydrationWarning` to `<html>`

2. **`tailwind.config.ts`**
   - Ensure `darkMode: 'class'` strategy is set

3. **`src/components/header.tsx`**
   - Add `<ThemeToggle>` button to navigation

4. **`src/app/globals.css`** (if needed)
   - Remove `@media (prefers-color-scheme: dark)` if using class strategy
   - Add smooth transition for theme changes

---

## Implementation Steps

### Step 1: Install next-themes
```bash
npm install next-themes
```

### Step 2: Create ThemeProvider Component
```typescript
// src/components/theme-provider.tsx
'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { type ThemeProviderProps } from 'next-themes/dist/types'

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
```

### Step 3: Create ThemeToggle Component
```typescript
// src/components/theme-toggle.tsx
'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null // Prevent hydration mismatch
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}
```

### Step 4: Update Layout
```typescript
// src/app/layout.tsx
import { ThemeProvider } from '@/components/theme-provider'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### Step 5: Add Toggle to Header
```typescript
// src/components/header.tsx
import { ThemeToggle } from './theme-toggle'

// Add to navigation:
<ThemeToggle />
```

### Step 6: Update Tailwind Config
```typescript
// tailwind.config.ts
export default {
  darkMode: 'class', // Ensure this is set
  // ... rest of config
}
```

### Step 7: Test Across Pages
- Test on home page, blog list, post detail, analytics
- Verify persistence across page reloads
- Check for FOUC (Flash of Unstyled Content)

---

## Type Changes

None required (next-themes provides types)

---

## Testing Checklist

- [ ] Theme toggle cycles: light → dark → light
- [ ] Theme persists after page reload
- [ ] No FOUC on initial page load
- [ ] System theme detection works
- [ ] Dark mode styles render correctly on all pages
- [ ] Toggle button has proper hover states
- [ ] Keyboard accessible (Tab + Enter/Space)
- [ ] No hydration mismatch warnings
- [ ] Works on mobile (touch events)

---

## Rollback

To disable:
1. Remove `<ThemeProvider>` wrapper from `layout.tsx`
2. Remove `<ThemeToggle>` from `header.tsx`
3. Revert Tailwind config to `darkMode: 'media'` if desired
4. `npm uninstall next-themes`

---

## Performance Impact

- Bundle size: +2KB (next-themes)
- Runtime: Negligible (single localStorage read)
- No impact on LCP/FCP

---

## Dependencies

```json
{
  "next-themes": "^0.2.1"
}
```

---

## Success Criteria

✅ Users can manually toggle between light and dark modes
✅ Theme preference persists across sessions
✅ No visual flash on page load
✅ Accessible via keyboard and screen readers
