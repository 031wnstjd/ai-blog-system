# Reading Progress - Test Cases

This document describes the test cases for the reading progress calculation logic.

## Core Calculation Formula

```typescript
progress = (scrollTop / (scrollHeight - clientHeight)) * 100
```

Where:
- `scrollTop`: Current scroll position from top
- `scrollHeight`: Total scrollable height of document
- `clientHeight`: Viewport height

## Test Cases

### Basic Calculations

1. **At top of page**
   - Input: `scrollTop = 0, scrollHeight = 1000, clientHeight = 500`
   - Expected: `0%`
   - Reason: User hasn't scrolled at all

2. **At bottom of page**
   - Input: `scrollTop = 500, scrollHeight = 1000, clientHeight = 500`
   - Expected: `100%`
   - Reason: User has scrolled to the end

3. **At middle of page**
   - Input: `scrollTop = 250, scrollHeight = 1000, clientHeight = 500`
   - Expected: `50%`
   - Reason: User is halfway through scrollable content

### Edge Cases

4. **Content shorter than viewport**
   - Input: `scrollTop = 0, scrollHeight = 500, clientHeight = 1000`
   - Expected: `0%`
   - Reason: No scrollable content exists

5. **Content equals viewport height**
   - Input: `scrollTop = 0, scrollHeight = 1000, clientHeight = 1000`
   - Expected: `0%`
   - Reason: Content fits exactly, no scrolling needed

6. **Negative scroll (edge case)**
   - Input: `scrollTop = -100, scrollHeight = 1000, clientHeight = 500`
   - Expected: `0%` (clamped)
   - Reason: Defensive programming for negative values

7. **Over-scroll (mobile bounce)**
   - Input: `scrollTop = 600, scrollHeight = 1000, clientHeight = 500`
   - Expected: `100%` (clamped)
   - Reason: Handle mobile bounce/over-scroll effects

### Real-world Scenarios

8. **Typical blog post**
   - Input: `scrollTop = 2100, scrollHeight = 5000, clientHeight = 800`
   - Expected: `50%`
   - Reason: Long blog post, user is halfway through

9. **Short post**
   - Input: `scrollTop = 200, scrollHeight = 1200, clientHeight = 800`
   - Expected: `50%`
   - Reason: Short post with minimal scrolling

10. **Mobile viewport**
    - Input: `scrollTop = 3700, scrollHeight = 8000, clientHeight = 600`
    - Expected: `50%`
    - Reason: Mobile device with taller content

## Manual Testing Checklist

To verify the implementation works correctly:

1. [ ] Open a blog post in the browser
2. [ ] Verify progress bar appears below the header (top of page)
3. [ ] Scroll down slowly - progress bar should smoothly fill from left to right
4. [ ] At the bottom of the page, progress bar should be 100% filled
5. [ ] Verify smooth animation during scroll (no jank)
6. [ ] Check glow effect appears while actively scrolling
7. [ ] Test on mobile device or mobile viewport
8. [ ] Verify dark mode styling works correctly
9. [ ] Check that progress bar doesn't appear on blog listing pages
10. [ ] Verify accessibility: screen reader announces progress

## Performance Verification

1. [ ] Open Chrome DevTools > Performance
2. [ ] Record while scrolling
3. [ ] Verify 60fps maintained during scroll
4. [ ] Check that no layout shifts occur
5. [ ] Verify scroll events are passive (check console warnings)

## Browser Compatibility

Test in:
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)
