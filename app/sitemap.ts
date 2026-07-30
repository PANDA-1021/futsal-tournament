import type { MetadataRoute } from 'next'

const BASE_URL = 'https://ryse-futsal.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/matches', '/table', '/teams', '/boot'].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: path === '' ? 1 : 0.8,
  }))
}
