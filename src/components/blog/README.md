# Blog Components

Production-ready blog components for the AI Blog System.

## Image Components

### ImageLightbox

Full-screen image viewer with zoom, pan, and navigation.

```tsx
import { ImageLightbox } from "@/components/blog/image-lightbox";

<ImageLightbox
  images={[
    { src: "/image.jpg", alt: "Description", caption: "Photo caption" }
  ]}
  initialIndex={0}
  isOpen={true}
  onClose={() => setLightboxOpen(false)}
/>
```

**Props:**
- `images`: Array of LightboxImage objects
- `initialIndex`: Starting image index (0-based)
- `isOpen`: Boolean to control visibility
- `onClose`: Callback when user closes lightbox

**Controls:**
- ESC: Close
- Arrow Keys: Navigate
- +/- or =/–: Zoom
- Mouse Wheel: Zoom
- Drag: Pan when zoomed

---

### ImageGallery

Responsive grid gallery with lightbox integration.

```tsx
import { ImageGallery } from "@/components/blog/image-gallery";

<ImageGallery
  images={[
    { src: "/photo1.jpg", alt: "Photo 1", caption: "Caption 1" },
    { src: "/photo2.jpg", alt: "Photo 2", caption: "Caption 2" },
  ]}
  columns={3}
  gap="md"
/>
```

**Props:**
- `images`: Array of GalleryImage objects
- `columns`: 1 | 2 | 3 | 4 (default: 3)
- `gap`: "sm" | "md" | "lg" (default: "md")
- `className`: Additional CSS classes

**Responsive Behavior:**
- 1 column: Always single column
- 2 columns: 1 mobile, 2 tablet+
- 3 columns: 1 mobile, 2 tablet, 3 desktop
- 4 columns: 1 mobile, 2 tablet, 4 desktop

---

### MarkdownImage

Wrapper for markdown images with lightbox (used automatically).

```tsx
import { MarkdownImage } from "@/components/blog/markdown-image";

<MarkdownImage
  src="/image.jpg"
  alt="Description"
  title="Optional caption"
/>
```

**Markdown Usage:**
```markdown
![Alt text](/image.jpg "Optional caption")
```

Images in markdown automatically use this component via MarkdownRenderer.

---

## Other Components

### CodeBlock

Syntax-highlighted code blocks with copy button.

### ReadingTimeBadge

Displays estimated reading time for posts.

### TableOfContents

Auto-generated table of contents from headings.

### ReadingProgress

Progress bar showing scroll position in post.

### ShareButtons

Social media share buttons for posts.

### RelatedPosts

Shows related posts based on tags.

---

## TypeScript Interfaces

```typescript
// For lightbox images
interface LightboxImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}

// For gallery images (has optional thumbnail)
interface GalleryImage extends LightboxImage {
  thumbnail?: string;
}
```

---

## Usage Best Practices

1. **Always provide alt text** for accessibility
2. **Use captions** to provide context
3. **Optimize images** before uploading (or use Next/Image)
4. **Lazy load** gallery images for performance
5. **Test on mobile** to ensure touch gestures work
6. **Provide width/height** to prevent layout shift

---

## Examples

### Single Image in Blog Post
```markdown
![Mountain landscape](https://example.com/mountain.jpg "Beautiful sunset over mountains")
```

### Photo Gallery Page
```tsx
const photos = [
  { src: "/gallery/1.jpg", alt: "Photo 1", width: 1200, height: 800 },
  { src: "/gallery/2.jpg", alt: "Photo 2", width: 1200, height: 800 },
  // ... more photos
];

<ImageGallery images={photos} columns={3} gap="lg" />
```

### Custom Lightbox Usage
```tsx
const [open, setOpen] = useState(false);
const [index, setIndex] = useState(0);

<button onClick={() => { setIndex(0); setOpen(true); }}>
  View Photos
</button>

<ImageLightbox
  images={photos}
  initialIndex={index}
  isOpen={open}
  onClose={() => setOpen(false)}
/>
```

---

## Performance Tips

- Use WebP/AVIF formats for better compression
- Provide width/height to prevent CLS
- Use thumbnail images for gallery grids
- Lazy load images below the fold
- Optimize image sizes for responsive breakpoints

---

## Accessibility

All components include:
- ARIA labels for controls
- Keyboard navigation
- Focus management
- Screen reader support
- High contrast controls
- Touch gesture support
