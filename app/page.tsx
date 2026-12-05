import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { biz, telHref } from '@/lib/content'
import { Icon } from '@/lib/icons'
import { CtaBand, Faqs, Form, JsonLd, SectionHead, ServiceCard, Testimonials } from '@/components/sections'
import { faqLd } from '@/lib/seo'

export const metadata: Metadata = { title: { absolute: biz.seo.titleSuffix }, description: biz.seo.description, alternates: { canonical: '/' } }

export default function Home() {
  const faqs = biz.faqs.slice(0, 5)
  return (
    <>
      <section aria-labelledby="hero-h" className="on-dark relative isolate overflow-hidden bg-brand-dark text-white">
        <div className="relative h-64 sm:h-80 lg:absolute lg:inset-0 lg:-z-20 lg:h-auto">
          <Image src={biz.hero.image} alt={biz.hero.imageAlt} fill priority fetchPriority="high" sizes="100vw" quality={60} className="object-cover object-[35%_center]" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--brand-dark)] to-transparent lg:hidden" />
          <div aria-hidden="true" className="absolute inset-0 hidden lg:block" style={{ background: 'linear-gradient(100deg, color-mix(in srgb, var(--brand-dark) 94%, transparent) 0%, color-mix(in srgb, var(--brand-dark) 78%, transparent) 40%, color-mix(in srgb, var(--brand-dark) 12%, transparent) 100%)' }} />
        </div>
        <div className="container-x grid items-center gap-10 pb-14 pt-8 sm:pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold ring-1 ring-white/40"><span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />{biz.hero.eyebrow}</p>
            <h1 id="hero-h" className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-6xl">{biz.hero.headline}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white sm:text-xl">{biz.hero.sub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={telHref(biz.phone)} className="btn btn-accent justify-center text-lg"><Icon name="phone" className="h-5 w-5" />Call {biz.phone}</a>
              <Link href="/services" className="btn btn-ghost justify-center">Explore services</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5">
              {biz.hero.badges.map((b) => <li key={b} className="flex items-center gap-2 font-semibold"><span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-accent-ink"><Icon name="check" className="h-4 w-4" /></span>{b}</li>)}
            </ul>
          </div>
          <div className="text-ink">
            <div className="rounded-2xl bg-white p-1.5 shadow-2xl">
              <div className="px-5 pb-1 pt-5 sm:px-7"><h2 className="text-2xl font-extrabold">{biz.cta.label}</h2><p className="mt-1 text-sm text-slate-700">Takes under a minute. We reply fast.</p></div>
              <Form source="/" tone="light" />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Results at a glance" className="border-b border-slate-200 bg-white">
        <dl className="container-x grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4">
          {biz.stats.map((s) => <div key={s.label} className="px-2 text-center"><dt className="sr-only">{s.label}</dt><dd><span className="block text-3xl font-extrabold text-brand sm:text-4xl" style={{ fontFamily: 'var(--font-heading)' }}>{s.value}</span><span className="mt-1 block text-sm text-slate-700">{s.label}</span></dd></div>)}
        </dl>
      </section>

      <section aria-labelledby="services-h" className="bg-tint py-16 sm:py-24">
        <div className="container-x">
          <SectionHead id="services-h" eyebrow="What we do" title={`${biz.industry === 'Law firm' ? 'Where we can help' : 'Services built around you'}`} sub="Pick a service to see what is included, how it works and what it costs." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{biz.services.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>

      <section aria-labelledby="why-h" className="py-16 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl"><Image src={biz.about.image} alt={biz.about.imageAlt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" /></div>
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-3xl bg-accent/40" />
          </div>
          <div>
            <SectionHead id="why-h" eyebrow={`Why ${biz.logoText}`} title={biz.about.headline} />
            <ul className="mt-8 space-y-5">{biz.about.values.map((v) => <li key={v.title} className="flex gap-4"><span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-white"><Icon name="check" className="h-5 w-5" /></span><div><h3 className="text-lg font-bold">{v.title}</h3><p className="mt-1 leading-relaxed text-slate-700">{v.text}</p></div></li>)}</ul>
            <Link href="/about" className="btn btn-outline mt-8">About us</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="proof-h" className="bg-tint py-16 sm:py-24">
        <div className="container-x"><SectionHead id="proof-h" center eyebrow="Reviews" title="Neighbors say it best" /><Testimonials /></div>
      </section>

      <section aria-labelledby="areas-h" className="py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <SectionHead id="areas-h" eyebrow="Where we work" title={`Serving ${biz.address.city} and nearby`} sub="Local teams, short response times. Choose your town for local details." />
          <ul className="grid gap-3 sm:grid-cols-2">{biz.areas.map((a) => <li key={a.slug}><Link href={`/areas/${a.slug}`} className="card flex min-h-16 items-center justify-between gap-3 px-5 py-4 font-bold hover:bg-tint"><span className="flex items-center gap-3"><Icon name="pin" className="h-5 w-5 text-brand" />{a.name}</span><Icon name="arrow" className="h-4 w-4 text-brand" /></Link></li>)}</ul>
        </div>
      </section>

      <section aria-labelledby="faq-h" className="bg-tint py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div><SectionHead id="faq-h" eyebrow="FAQ" title="Questions people ask before they call" /><Link href="/faq" className="btn btn-outline mt-8">All questions</Link></div>
          <Faqs items={faqs} />
        </div>
      </section>

      <CtaBand source="/" />
      <JsonLd data={faqLd(faqs)} />
    </>
  )
}
