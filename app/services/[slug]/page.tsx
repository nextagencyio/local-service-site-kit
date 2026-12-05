import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { biz, getService } from '@/lib/content'
import { Icon } from '@/lib/icons'
import { CtaBand, Faqs, Form, JsonLd, PageHeader } from '@/components/sections'
import { breadcrumbLd, faqLd, serviceLd } from '@/lib/seo'

type P = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => biz.services.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = getService((await params).slug)
  if (!s) return {}
  return { title: s.title, description: `${s.short} ${biz.name}, ${biz.address.city}, ${biz.address.region}.`, alternates: { canonical: `/services/${s.slug}` } }
}

export default async function ServicePage({ params }: P) {
  const s = getService((await params).slug)
  if (!s) notFound()
  const others = biz.services.filter((o) => o.slug !== s.slug)
  return (
    <>
      <PageHeader title={s.title} sub={s.short} crumbs={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: s.title }]} />
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.5fr_1fr] lg:py-20">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-lg"><Image src={s.image} alt={s.imageAlt} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" /></div>
          <div className="prose-kit mt-8 text-lg">{s.description.map((p) => <p key={p}>{p}</p>)}</div>
          <h2 className="mt-12 text-2xl font-extrabold">What is included</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">{s.benefits.map((b) => <li key={b} className="flex items-start gap-3 rounded-xl bg-tint p-4 font-semibold"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white"><Icon name="check" className="h-4 w-4" /></span>{b}</li>)}</ul>
          <h2 className="mt-12 text-2xl font-extrabold">How it works</h2>
          <ol className="mt-6 space-y-5">{s.process.map((p, i) => <li key={p.title} className="flex gap-4"><span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent font-extrabold text-accent-ink">{i + 1}</span><div><h3 className="text-lg font-bold">{p.title}</h3><p className="mt-1 leading-relaxed text-slate-700">{p.text}</p></div></li>)}</ol>
          <p className="mt-10 rounded-2xl bg-brand p-6 text-lg font-bold text-white">{s.priceNote}</p>
          <h2 className="mt-12 text-2xl font-extrabold">Common questions about {s.title.toLowerCase()}</h2>
          <Faqs items={s.faqs} className="mt-5" />
        </div>
        <aside aria-label="Request service" className="lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-2xl bg-tint p-2"><div className="px-4 pb-2 pt-4"><h2 className="text-xl font-extrabold">{biz.cta.label}</h2><p className="mt-1 text-sm text-slate-700">About {s.title.toLowerCase()}? Tell us a bit and we will call you.</p></div><Form source={`/services/${s.slug}`} defaultService={s.title} /></div>
          <nav aria-label="Other services" className="mt-6"><h2 className="text-sm font-bold uppercase tracking-widest text-slate-700">Other services</h2><ul className="mt-3 space-y-1">{others.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`} className="flex min-h-12 items-center gap-3 rounded-lg px-2 font-semibold hover:bg-tint"><Icon name={o.icon} className="h-5 w-5 text-brand" />{o.title}</Link></li>)}</ul></nav>
        </aside>
      </div>
      <CtaBand source={`/services/${s.slug}`} />
      <JsonLd data={[serviceLd(s), faqLd(s.faqs), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.title, path: `/services/${s.slug}` }])]} />
    </>
  )
}
