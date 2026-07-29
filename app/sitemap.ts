import type { MetadataRoute } from 'next'

const BASE_URL = 'https://voltacup.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/schedule', '/standings', '/teams', '/stats'].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: path === '' ? 1 : 0.8,
  }))
}
