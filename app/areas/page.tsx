import Link from 'next/link'
import type { Metadata } from 'next'
import { biz } from '@/lib/content'
import { Icon } from '@/lib/icons'
import { CtaBand, JsonLd, PageHeader } from '@/components/sections'
import { breadcrumbLd } from '@/lib/seo'

export const metadata: Metadata = { title: 'Service areas', description: `${biz.name} serves ${biz.areas.map((a) => a.name).join(', ')}.`, alternates: { canonical: '/areas' } }

export default function Areas() {
  return (
    <>
      <PageHeader title="Where we work" sub={`Based in ${biz.address.city}, serving the towns around it.`} crumbs={[{ name: 'Home', href: '/' }, { name: 'Service areas' }]} />
      <section className="bg-tint py-14 sm:py-20"><ul className="container-x grid gap-6 md:grid-cols-2">{biz.areas.map((a) => <li key={a.slug} className="card p-7"><h2 className="flex items-center gap-3 text-2xl font-extrabold"><Icon name="pin" className="h-6 w-6 text-brand" />{a.name}</h2><p className="mt-3 leading-relaxed text-slate-700">{a.blurb}</p><Link href={`/areas/${a.slug}`} className="btn btn-outline mt-5">{biz.industry} in {a.name.split(',')[0]}</Link></li>)}</ul></section>
      <CtaBand source="/areas" />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Service areas', path: '/areas' }])} />
    </>
  )
}
