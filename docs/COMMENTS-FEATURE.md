# Comments System Feature Documentation

## Visual Design

### Comments Section Header

The comments section features a distinctive, elegant design:

```
━━━━━━━━━━━━━━━━━ ● ━━━━━━━━━━━━━━━━━
                  댓글
        GitHub 계정으로 로그인하여 댓글을 남겨보세요
```

**Design Elements:**
- Gradient divider lines (zinc-300 → transparent)
- Circular gradient badge (blue-500 → purple-600 with shadow)
- Bold, large heading (2xl, extrabold)
- Subtle description text (small, zinc-600)

### Unconfigured State

When Giscus is not set up, shows a helpful configuration prompt:

```
┌─────────────────────────────────────────┐
│                                         │
│              💬 (icon)                  │
│                                         │
│      댓글 기능을 설정해주세요            │
│                                         │
│  GitHub Discussions 기반 댓글 시스템     │
│  (Giscus)을 설정하면 독자들과 대화를      │
│  나눌 수 있습니다.                       │
│                                         │
│     [Giscus 설정하기 →]                 │
│                                         │
└─────────────────────────────────────────┘
```

**Styling:**
- Dashed border (2px, zinc-200)
- Gradient background (zinc-50 → white)
- Circular icon container (bg-zinc-100)
- Primary CTA button (zinc-900 bg, white text)
- External link icon

### Configured State - Loading

Shows animated skeleton while Giscus loads:

```
┌─────────────────────────────────────┐
│  [Pulsing gray box - input area]    │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  ○  [Pulsing gray bars - comment]   │
│      ▬▬▬▬                           │
│      ▬▬▬▬▬▬▬▬▬▬▬                   │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  ○  [Pulsing gray bars - comment]   │
│      ▬▬▬▬                           │
│      ▬▬▬▬▬▬▬▬▬▬▬                   │
└─────────────────────────────────────┘
```

**Animation:**
- Pulse animation on all elements
- Rounded corners (xl, lg)
- Proper spacing between skeleton items

### Configured State - Loaded

Displays full Giscus widget with:
- Comment input box
- Existing comments
- Reaction buttons
- Reply functionality
- GitHub authentication

## Component Props

```typescript
interface CommentsProps {
  /**
   * Unique identifier for the discussion
   * Typically the post slug or URL path
   */
  identifier?: string;
}
```

## Usage Example

```tsx
import { Comments } from '@/components/blog/comments'

// In a blog post page
<Comments identifier={post.slug} />
```

## Configuration States

### State 1: Not Configured
- **Condition**: Missing environment variables
- **Display**: Configuration prompt card
- **User Action**: Click link to set up Giscus
- **Build**: Succeeds without errors

### State 2: Loading
- **Condition**: Configured but not yet visible
- **Display**: Loading skeleton
- **User Action**: Scrolling into view
- **Build**: Succeeds

### State 3: Lazy Loading
- **Condition**: User scrolls within 200px of section
- **Display**: Giscus widget loads
- **User Action**: Automatic
- **Build**: Succeeds

### State 4: Loaded
- **Condition**: Giscus script loaded and rendered
- **Display**: Full commenting interface
- **User Action**: Can read/write comments
- **Build**: Succeeds

## Theme Integration

### Light Mode
```
Background: white
Text: zinc-900
Borders: zinc-200
Giscus Theme: 'light'
```

### Dark Mode
```
Background: zinc-950
Text: zinc-100
Borders: zinc-800
Giscus Theme: 'dark'
```

### System Theme
Automatically detects and applies system preference.

## Performance Characteristics

### Initial Page Load
- **JavaScript**: 0 bytes (not loaded)
- **CSS**: Inline styles only
- **Impact**: Minimal

### When Visible (200px threshold)
- **JavaScript**: ~30KB (Giscus script)
- **Time**: 500-1000ms to load
- **Impact**: Low (lazy loaded)

### After Load
- **Memory**: ~2-5MB
- **Network**: Minimal (GitHub API calls)
- **Impact**: Low

## Accessibility

- ✅ Semantic HTML structure
- ✅ ARIA labels where needed
- ✅ Keyboard navigation (via Giscus)
- ✅ Screen reader friendly
- ✅ Focus management
- ✅ Color contrast compliance

## Browser Compatibility

- ✅ Chrome/Edge 88+
- ✅ Firefox 78+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

Requires:
- JavaScript enabled
- Intersection Observer API (>95% browser support)
- CSS custom properties

## Mobile Responsive Design

### Small Screens (< 640px)
- Full width layout
- Touch-friendly tap targets
- Optimized font sizes
- Proper spacing

### Medium Screens (640px - 1024px)
- Comfortable reading width
- Balanced layout

### Large Screens (> 1024px)
- Maximum width constraint
- Centered content
- Ample whitespace

## Error Handling

### Network Errors
- Giscus handles connection failures
- User sees retry option
- No page crash

### Configuration Errors
- Graceful fallback to prompt
- Clear error messaging
- Links to documentation

### Script Loading Errors
- Timeout handling
- Retry mechanism (via Giscus)
- User feedback

## Security Considerations

- ✅ All config via environment variables
- ✅ No sensitive data in client code
- ✅ GitHub OAuth for authentication
- ✅ CORS properly configured
- ✅ XSS protection (via React)
- ✅ Content Security Policy compatible

## Analytics Integration

Can track:
- Comment section views
- Giscus widget loads
- User interactions (via GitHub)
- Engagement metrics

## SEO Impact

- Comments not indexed initially (JavaScript-loaded)
- Can enable Giscus SEO mode for indexing
- User-generated content adds value
- Social proof for engagement

## Maintenance

### Regular Tasks
- Monitor Giscus updates
- Check GitHub API status
- Review comment quality
- Update configuration as needed

### Troubleshooting
1. Check environment variables
2. Verify GitHub Discussions enabled
3. Confirm Giscus app installed
4. Test with different themes
5. Check browser console for errors

## Support Resources

- [Giscus Documentation](https://giscus.app/)
- [GitHub Discussions Guide](https://docs.github.com/en/discussions)
- [Intersection Observer MDN](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [next-themes Documentation](https://github.com/pacocoursey/next-themes)
