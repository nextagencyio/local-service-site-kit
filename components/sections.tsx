import Image from 'next/image'
import Link from 'next/link'
import { biz, type Service } from '@/lib/content'
import { Icon } from '@/lib/icons'
import { LeadForm } from './lead-form'

export const serviceNames = () => biz.services.map((s) => s.title)

export function Form({ source, defaultService, tone }: { source: string; defaultService?: string; tone?: 'card' | 'light' }) {
  return <LeadForm services={serviceNames()} defaultService={defaultService} source={source} labels={biz.form} tone={tone} />
}

export function SectionHead({ eyebrow, title, sub, center = false, id }: { eyebrow?: string; title: string; sub?: string; center?: boolean; id?: string }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-lg leading-relaxed text-slate-700">{sub}</p>}
    </div>
  )
}

export function ServiceCard({ s, h = 3 }: { s: Service; h?: 2 | 3 }) {
  const H = `h${h}` as 'h2' | 'h3'
  return (
    <article className="card group relative flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-tint">
        <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 grid h-11 w-11 place-items-center rounded-xl bg-white text-brand shadow-md"><Icon name={s.icon} className="h-5 w-5" /></span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <H className="text-xl font-bold"><Link href={`/services/${s.slug}`} className="after:absolute after:inset-0 after:content-['']">{s.title}</Link></H>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-slate-700">{s.short}</p>
        <p className="mt-4 inline-flex items-center gap-1.5 font-bold text-brand">Learn more <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></p>
      </div>
    </article>
  )
}

export function Faqs({ items, className = '' }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <div className={`divide-y divide-slate-200 rounded-2xl bg-white ring-1 ring-slate-200 ${className}`}>
      {items.map((f) => (
        <details key={f.q} className="group px-5 py-1 sm:px-6">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3 text-left text-[1.05rem] font-bold">
            {f.q}<Icon name="down" className="chev h-5 w-5 shrink-0 text-brand transition-transform" />
          </summary>
          <p className="pb-5 pr-8 leading-relaxed text-slate-700">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <ul className="mt-12 grid gap-6 md:grid-cols-3">
      {biz.testimonials.map((t) => (
        <li key={t.name} className="card flex flex-col p-6">
          <p className="flex gap-0.5 text-amber-600" role="img" aria-label={`${t.rating} out of 5 stars`}>{Array.from({ length: t.rating }).map((_, i) => <Icon key={i} name="star" className="h-5 w-5 fill-current" />)}</p>
          <blockquote className="mt-4 flex-1 text-[1.05rem] leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
          <p className="mt-5 text-sm"><span className="font-bold">{t.name}</span><span className="text-slate-700">, {t.detail}</span></p>
        </li>
      ))}
    </ul>
  )
}

export function CtaBand({ source }: { source: string }) {
  return (
    <section aria-labelledby="cta-h" className="on-dark relative overflow-hidden bg-brand py-16 text-white sm:py-20">
      <div aria-hidden="true" className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10" />
      <div aria-hidden="true" className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-black/10" />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 id="cta-h" className="text-3xl font-extrabold leading-tight sm:text-4xl">{biz.cta.headline}</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/95">{biz.cta.sub}</p>
          <ul className="mt-6 space-y-2.5">{biz.hero.badges.map((b) => <li key={b} className="flex items-center gap-2.5 font-semibold"><span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-accent-ink"><Icon name="check" className="h-4 w-4" /></span>{b}</li>)}</ul>
        </div>
        <div className="text-ink"><Form source={source} /></div>
      </div>
    </section>
  )
}

export function PageHeader({ title, sub, crumbs }: { title: string; sub?: string; crumbs: { name: string; href?: string }[] }) {
  return (
    <section className="on-dark bg-brand-dark text-white">
      <div className="container-x py-12 sm:py-16">
        <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-2 text-sm text-white/90">
          {crumbs.map((c, i) => <li key={c.name} className="flex items-center gap-2">{c.href ? <Link href={c.href} className="underline-offset-4 hover:underline">{c.name}</Link> : <span aria-current="page" className="font-semibold">{c.name}</span>}{i < crumbs.length - 1 && <span aria-hidden="true">/</span>}</li>)}
        </ol></nav>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/95">{sub}</p>}
      </div>
    </section>
  )
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
