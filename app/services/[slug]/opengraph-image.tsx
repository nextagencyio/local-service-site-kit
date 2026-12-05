import { biz, getService } from '@/lib/content'
import { ogImage, ogSize } from '@/lib/og'
export const size = ogSize
export const contentType = 'image/png'
export const alt = biz.name
export const generateStaticParams = () => biz.services.map((s) => ({ slug: s.slug }))
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug)!
  return ogImage(s.title, s.short)
}
