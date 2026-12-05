import Image from 'next/image'
import type { Metadata } from 'next'
import { biz } from '@/lib/content'
import { Icon } from '@/lib/icons'
import { CtaBand, JsonLd, PageHeader } from '@/components/sections'
import { breadcrumbLd } from '@/lib/seo'

export const metadata: Metadata = { title: 'About us', description: `${biz.about.story[0]} Meet the ${biz.name} team.`, alternates: { canonical: '/about' } }

export default function About() {
  return (
    <>
      <PageHeader title={biz.about.headline} crumbs={[{ name: 'Home', href: '/' }, { name: 'About' }]} />
      <section className="container-x grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
        <div className="prose-kit text-lg">{biz.about.story.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl"><Image src={biz.about.image} alt={biz.about.imageAlt} fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" /></div>
      </section>
      <section aria-labelledby="values-h" className="bg-tint py-14 sm:py-20"><div className="container-x"><h2 id="values-h" className="text-3xl font-extrabold">What we stand for</h2><ul className="mt-8 grid gap-6 md:grid-cols-3">{biz.about.values.map((v) => <li key={v.title} className="card p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-white"><Icon name="check" /></span><h3 className="mt-4 text-xl font-bold">{v.title}</h3><p className="mt-2 leading-relaxed text-slate-700">{v.text}</p></li>)}</ul></div></section>
      <section aria-labelledby="team-h" className="py-14 sm:py-20"><div className="container-x"><h2 id="team-h" className="text-3xl font-extrabold">Meet the team</h2><ul className="mt-8 grid gap-6 md:grid-cols-3">{biz.team.map((m) => <li key={m.name} className="card p-6"><span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-full bg-accent text-xl font-extrabold text-accent-ink">{m.name.replace(/^Dr\. /, '').split(' ').map((w) => w[0]).join('')}</span><h3 className="mt-4 text-xl font-bold">{m.name}</h3><p className="text-sm font-semibold text-brand">{m.role}</p><p className="mt-3 leading-relaxed text-slate-700">{m.bio}</p></li>)}</ul></div></section>
      <CtaBand source="/about" />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />
    </>
  )
}
