import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { biz, getArea } from '@/lib/content'
import { Icon } from '@/lib/icons'
import { CtaBand, Faqs, Form, JsonLd, PageHeader, ServiceCard } from '@/components/sections'
import { areaLd, breadcrumbLd, faqLd } from '@/lib/seo'

type P = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => biz.areas.map((a) => ({ slug: a.slug }))

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const a = getArea((await params).slug)
  if (!a) return {}
  const city = a.name.split(',')[0]
  return { title: `${biz.industry} in ${a.name}`, description: `${a.blurb} ${biz.name}: ${biz.phone}.`, alternates: { canonical: `/areas/${a.slug}` }, openGraph: { title: `${biz.industry} in ${city} | ${biz.name}` } }
}

export default async function AreaPage({ params }: P) {
  const a = getArea((await params).slug)
  if (!a) notFound()
  const city = a.name.split(',')[0]
  const faqs = [
    { q: `Do you serve ${city}?`, a: `Yes. ${a.blurb} Call ${biz.phone} or send a request and we will confirm a time.` },
    { q: `What are your hours for ${city} customers?`, a: biz.hours.map((h) => `${h.days}: ${h.hours}`).join('. ') + '.' },
  ]
  return (
    <>
      <PageHeader title={`${biz.industry} in ${a.name}`} sub={a.blurb} crumbs={[{ name: 'Home', href: '/' }, { name: 'Service areas', href: '/areas' }, { name: a.name }]} />
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.5fr_1fr] lg:py-20">
        <div>
          <h2 className="text-2xl font-extrabold">Local service in {city}</h2>
          <div className="prose-kit mt-4 text-lg"><p>{a.detail}</p><p>{biz.tagline}</p></div>
          <p className="mt-6 flex flex-wrap gap-2 text-sm"><span className="font-bold">ZIP codes:</span>{a.zips.map((z) => <span key={z} className="rounded-full bg-tint px-3 py-1 font-semibold">{z}</span>)}</p>
          <h2 className="mt-12 text-2xl font-extrabold">Services available in {city}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">{biz.services.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
          <h2 className="mt-12 text-2xl font-extrabold">{city} questions</h2>
          <Faqs items={faqs} className="mt-5" />
          <p className="mt-8 flex items-center gap-2 font-semibold"><Icon name="arrow" className="h-4 w-4 text-brand" /><Link href="/areas" className="text-brand underline underline-offset-4">All areas we serve</Link></p>
        </div>
        <aside aria-label="Request service" className="lg:sticky lg:top-32 lg:self-start"><div className="rounded-2xl bg-tint p-2"><div className="px-4 pb-2 pt-4"><h2 className="text-xl font-extrabold">{biz.cta.label}</h2><p className="mt-1 text-sm text-slate-700">In {a.name}? Tell us what you need.</p></div><Form source={`/areas/${a.slug}`} /></div></aside>
      </div>
      <CtaBand source={`/areas/${a.slug}`} />
      <JsonLd data={[areaLd(a), faqLd(faqs), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Service areas', path: '/areas' }, { name: a.name, path: `/areas/${a.slug}` }])]} />
    </>
  )
}
