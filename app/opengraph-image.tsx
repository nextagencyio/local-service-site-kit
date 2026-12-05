import { biz } from '@/lib/content'
import { ogImage, ogSize } from '@/lib/og'
export const size = ogSize
export const contentType = 'image/png'
export const alt = biz.name
export default function Image() { return ogImage(biz.hero.headline, biz.tagline) }
