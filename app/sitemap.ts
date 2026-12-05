import type { MetadataRoute } from 'next'
import { biz, abs } from '@/lib/content'

export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (path: string, priority: number) => ({ url: abs(path), lastModified: now, changeFrequency: 'monthly' as const, priority })
  return [
    page('/', 1), page('/services', 0.9), ...biz.services.map((s) => page(`/services/${s.slug}`, 0.8)),
    page('/areas', 0.7), ...biz.areas.map((a) => page(`/areas/${a.slug}`, 0.7)),
    page('/about', 0.6), page('/faq', 0.6), page('/contact', 0.6),
  ]
}
