import { ImageResponse } from 'next/og'
import { getPostBySlug, getAllSlugs } from '@/lib/blog'

// Note: Not using edge runtime due to blog.ts requiring Node.js APIs (fs, path)
export const alt = 'Blog Post'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

// Generate images for all posts at build time
export function generateImageParams() {
  const slugs = getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

/**
 * Generate dynamic Open Graph image for each blog post
 * Uses Next.js ImageResponse API with Vercel OG
 */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return new ImageResponse(
      (
        <div
          style={{
            display: 'flex',
            width: '100%',
            height: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#09090b',
            color: '#ffffff',
            fontSize: 48,
          }}
        >
          Post not found
        </div>
      ),
      {
        ...size,
      }
    )
  }

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          backgroundColor: '#09090b',
          padding: '60px',
        }}
      >
        {/* Main content area */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            justifyContent: 'center',
          }}
        >
          {/* Post title */}
          <div
            style={{
              fontSize: 64,
              fontWeight: 'bold',
              color: '#ffffff',
              marginBottom: 20,
              lineHeight: 1.2,
              display: 'flex',
            }}
          >
            {post.title}
          </div>

          {/* Tags - show up to 3 */}
          <div
            style={{
              display: 'flex',
              gap: 12,
              marginTop: 20,
            }}
          >
            {post.tags.slice(0, 3).map((tag) => (
              <div
                key={tag}
                style={{
                  backgroundColor: '#3b82f6',
                  color: '#ffffff',
                  padding: '8px 16px',
                  borderRadius: 9999,
                  fontSize: 24,
                  display: 'flex',
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Footer with author and date */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: '#71717a',
            fontSize: 24,
          }}
        >
          <div style={{ display: 'flex' }}>{post.author}</div>
          <div style={{ display: 'flex' }}>{post.date}</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
