# Comments System Architecture

## Component Hierarchy

```
PostPage (Server Component)
└── <Comments identifier={slug} />
    (Client Component)
    │
    ├── useTheme() - Dark mode detection
    ├── useState() - Component state
    ├── useRef() - DOM reference
    └── useEffect() - Side effects
        │
        ├── Hydration handling
        └── Intersection Observer
            │
            └── Lazy load trigger
                │
                └── <Giscus /> Widget
```

## Data Flow

```
1. Page Load
   └── Server renders PostPage with Comments component

2. Hydration
   └── Comments component mounts on client
       └── Sets mounted state
       └── Checks configuration

3. Configuration Check
   ├── Not Configured
   │   └── Show setup prompt
   └── Configured
       └── Setup Intersection Observer

4. User Scrolls
   └── Enters 200px margin
       └── Observer triggers
           └── setIsVisible(true)
               └── Load Giscus script

5. Giscus Loads
   └── Render widget
       └── Connect to GitHub Discussions
           └── User can comment
```

## State Management

```typescript
// Component State
const [mounted, setMounted] = useState(false)
// Purpose: Prevent hydration mismatch
// Lifecycle: Set on mount, never changes

const [isVisible, setIsVisible] = useState(false)
// Purpose: Control Giscus loading
// Lifecycle: Set when IntersectionObserver triggers

// External State (from next-themes)
const { theme, systemTheme } = useTheme()
// Purpose: Sync Giscus theme with site theme
// Lifecycle: Reactive to theme changes
```

## Environment Configuration

```
.env.local (Development)
├── NEXT_PUBLIC_GISCUS_REPO
├── NEXT_PUBLIC_GISCUS_REPO_ID
├── NEXT_PUBLIC_GISCUS_CATEGORY
└── NEXT_PUBLIC_GISCUS_CATEGORY_ID

Deployment Platform (Production)
├── Same variables
└── Set via platform UI (Vercel, Netlify, etc.)

Runtime Access
└── process.env.NEXT_PUBLIC_*
    └── Available in browser
```

## Performance Strategy

```
Initial Page Load
├── HTML: Minimal (wrapper div)
├── CSS: Inline (~500 bytes)
└── JS: None (lazy loaded)

Scroll Near Section (200px)
├── Trigger: IntersectionObserver
├── Action: Load Giscus script
└── Time: 500-1000ms

After Load
├── Memory: ~2-5MB
├── Network: Minimal API calls
└── Updates: Reactive to theme changes
```

## Error Boundaries

```
Component Level
├── Missing Config
│   └── Graceful: Show setup prompt
├── Hydration Mismatch
│   └── Handled: mounted state check
└── Theme Not Ready
    └── Handled: Default to light theme

Giscus Level
├── Network Error
│   └── Handled: Giscus shows retry
├── Auth Error
│   └── Handled: Giscus shows login
└── API Error
    └── Handled: Giscus shows error message
```

## Integration Points

### 1. Theme System
```
next-themes Provider (layout.tsx)
└── useTheme() in Comments
    └── Giscus theme prop
        └── Updates on theme change
```

### 2. Post System
```
Blog Post Page
└── Post slug
    └── Comments identifier
        └── Giscus discussion mapping
            └── Unique thread per post
```

### 3. Build System
```
Next.js Build
├── Static Generation
│   └── Comments HTML wrapper
│       └── Hydrates on client
└── Environment Variables
    └── Injected at build time
        └── Available in browser
```

## File Structure

```
/src/components/blog/
└── comments.tsx (Main component)

/src/app/blog/[slug]/
└── page.tsx (Integration point)

/.env.local.example
└── Configuration template

/docs/
├── COMMENTS-FEATURE.md (Feature docs)
└── COMMENTS-ARCHITECTURE.md (This file)
```

## Security Model

```
Client-Side
├── Environment Variables (Public)
│   └── Safe: Only public repo info
├── Giscus Widget
│   └── Trusted: Official @giscus/react
└── User Input
    └── Protected: GitHub handles sanitization

Server-Side
└── None (Pure client component)

GitHub
├── OAuth Authentication
├── Discussion Permissions
└── Content Moderation
```

## Deployment Checklist

- [ ] Install dependencies (`pnpm install`)
- [ ] Add environment variables to platform
- [ ] Enable GitHub Discussions
- [ ] Install Giscus GitHub App
- [ ] Get configuration from giscus.app
- [ ] Test in production preview
- [ ] Verify dark mode switching
- [ ] Check mobile responsive layout
- [ ] Confirm lazy loading works
- [ ] Test comment posting

## Monitoring Points

### Performance
- Time to lazy load
- Giscus script load time
- Memory usage
- Network requests

### Functionality
- Comment submission success rate
- Theme sync accuracy
- Error rates
- User engagement

### User Experience
- Loading time perception
- Configuration clarity
- Mobile usability
- Accessibility compliance

## Troubleshooting Guide

### Issue: Comments not showing
1. Check environment variables set
2. Verify GitHub Discussions enabled
3. Confirm Giscus app installed
4. Check browser console for errors

### Issue: Wrong theme
1. Verify next-themes setup
2. Check theme provider wrapping
3. Test theme toggle functionality
4. Clear browser cache

### Issue: Lazy loading not working
1. Check Intersection Observer support
2. Verify scroll behavior
3. Test rootMargin setting
4. Check console for errors

### Issue: Build failing
1. Verify @giscus/react installed
2. Check TypeScript errors
3. Review ESLint output
4. Test without env variables
