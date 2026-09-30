import { MetadataRoute } from 'next'

const baseUrl = 'https://www.ctekksolutions.net'

// lastModified values reflect each page's actual last content commit
// (not request time) so Google can trust the recrawl signal.
export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: '2026-03-19T15:02:21.000Z', changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/services`, lastModified: '2026-09-30T15:22:57.000Z', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/platforms`, lastModified: '2026-03-19T00:19:22.000Z', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/education`, lastModified: '2026-03-19T00:19:22.000Z', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/jobs`, lastModified: '2026-03-19T00:19:22.000Z', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/insights`, lastModified: '2026-03-18T14:46:20.000Z', changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: '2026-09-30T15:22:57.000Z', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: '2026-03-19T00:19:22.000Z', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/apply`, lastModified: '2026-03-18T13:10:45.000Z', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/investors`, lastModified: '2026-03-19T00:19:22.000Z', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/privacy`, lastModified: '2026-03-18T18:48:53.000Z', changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: '2026-03-18T18:48:53.000Z', changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/cookies`, lastModified: '2026-03-18T18:48:53.000Z', changeFrequency: 'yearly', priority: 0.2 },
    { url: `${baseUrl}/accessibility`, lastModified: '2026-03-18T18:48:53.000Z', changeFrequency: 'yearly', priority: 0.2 },
  ]

  const articles: MetadataRoute.Sitemap = [
    { slug: 'ai-workforce-trends-2026', lastModified: '2026-05-09T12:47:36.000Z' },
    { slug: 'building-scalable-cloud-infrastructure', lastModified: '2026-05-09T12:47:36.000Z' },
    { slug: 'future-of-remote-stem-hiring', lastModified: '2026-05-09T12:47:36.000Z' },
    { slug: 'enterprise-ai-implementation-guide', lastModified: '2026-05-09T12:47:36.000Z' },
    { slug: 'from-training-to-transformation', lastModified: '2026-05-09T12:47:36.000Z' },
    { slug: 'offshore-development-best-practices', lastModified: '2026-05-09T12:47:36.000Z' },
  ].map(({ slug, lastModified }) => ({
    url: `${baseUrl}/insights/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...corePages, ...articles]
}
