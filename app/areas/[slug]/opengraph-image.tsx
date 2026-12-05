import { biz, getArea } from '@/lib/content'
import { ogImage, ogSize } from '@/lib/og'
export const size = ogSize
export const contentType = 'image/png'
export const alt = biz.name
export const generateStaticParams = () => biz.areas.map((a) => ({ slug: a.slug }))
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArea((await params).slug)!
  return ogImage(`${biz.industry} in ${a.name}`, a.blurb)
}
