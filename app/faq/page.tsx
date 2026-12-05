import type { Metadata } from 'next'
import { biz } from '@/lib/content'
import { CtaBand, Faqs, JsonLd, PageHeader } from '@/components/sections'
import { breadcrumbLd, faqLd } from '@/lib/seo'

export const metadata: Metadata = { title: 'Frequently asked questions', description: `Answers to common questions about ${biz.name}: pricing, scheduling, service areas and what to expect.`, alternates: { canonical: '/faq' } }

export default function Faq() {
  return (
    <>
      <PageHeader title="Frequently asked questions" sub="Short, direct answers. Cannot find yours? Call us." crumbs={[{ name: 'Home', href: '/' }, { name: 'FAQ' }]} />
      <section className="bg-tint py-14 sm:py-20"><div className="container-x max-w-3xl"><Faqs items={biz.faqs} /></div></section>
      <CtaBand source="/faq" />
      <JsonLd data={[faqLd(biz.faqs), breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }])]} />
    </>
  )
}
