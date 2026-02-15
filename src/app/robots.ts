import { MetadataRoute } from 'next'

const BASE_URL = 'https://yourdomain.com' // Update with actual domain in production

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'], // Block admin routes if added in future
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
