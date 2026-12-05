import type { Metadata } from 'next'
import { biz } from '@/lib/content'
import { CtaBand, JsonLd, PageHeader, ServiceCard } from '@/components/sections'
import { breadcrumbLd } from '@/lib/seo'

export const metadata: Metadata = { title: 'Services', description: `All ${biz.industry.toLowerCase()} services from ${biz.name}: ${biz.services.map((s) => s.title).join(', ')}.`, alternates: { canonical: '/services' } }

export default function Services() {
  return (
    <>
      <PageHeader title="Our services" sub="Clear scope, clear pricing and a real person who answers the phone." crumbs={[{ name: 'Home', href: '/' }, { name: 'Services' }]} />
      <section className="bg-tint py-14 sm:py-20"><div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{biz.services.map((s) => <ServiceCard key={s.slug} s={s} h={2} />)}</div></section>
      <CtaBand source="/services" />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
    </>
  )
}
