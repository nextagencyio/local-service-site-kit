import { biz, abs, addressLine } from '@/lib/content'

export const dynamic = 'force-static'
export function GET() {
  const L: string[] = []
  L.push(`# ${biz.name}`, '', `> ${biz.seo.description}`, '')
  L.push('## Business facts', `- Type: ${biz.industry}`, `- Phone: ${biz.phone}`, `- Email: ${biz.email}`, `- Address: ${addressLine()}`)
  for (const h of biz.hours) L.push(`- Hours, ${h.days}: ${h.hours}`)
  L.push('', '## Services')
  for (const s of biz.services) L.push(`- [${s.title}](${abs(`/services/${s.slug}`)}): ${s.short} ${s.priceNote}`)
  L.push('', '## Service areas')
  for (const a of biz.areas) L.push(`- [${a.name}](${abs(`/areas/${a.slug}`)}): ${a.blurb}`)
  L.push('', '## Key pages', `- [About](${abs('/about')})`, `- [FAQ](${abs('/faq')})`, `- [Contact and request form](${abs('/contact')})`)
  L.push('', '## Frequently asked questions')
  for (const f of biz.faqs) L.push(`### ${f.q}`, f.a, '')
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
