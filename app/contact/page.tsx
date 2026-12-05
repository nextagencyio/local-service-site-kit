import type { Metadata } from 'next'
import { biz, telHref, addressLine } from '@/lib/content'
import { Icon } from '@/lib/icons'
import { Form, JsonLd, PageHeader } from '@/components/sections'
import { breadcrumbLd } from '@/lib/seo'

export const metadata: Metadata = { title: 'Contact', description: `Contact ${biz.name} at ${biz.phone}. ${addressLine()}.`, alternates: { canonical: '/contact' } }

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact us" sub={biz.cta.sub} crumbs={[{ name: 'Home', href: '/' }, { name: 'Contact' }]} />
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1fr_1.1fr] lg:py-20">
        <div>
          <h2 className="text-2xl font-extrabold">Reach us directly</h2>
          <ul className="mt-6 space-y-5">
            <li className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white"><Icon name="phone" /></span><div><p className="font-bold">Phone</p><a className="text-lg font-semibold text-brand underline underline-offset-4" href={telHref(biz.phone)}>{biz.phone}</a></div></li>
            <li className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white"><Icon name="mail" /></span><div><p className="font-bold">Email</p><a className="text-brand underline underline-offset-4" href={`mailto:${biz.email}`}>{biz.email}</a></div></li>
            <li className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white"><Icon name="pin" /></span><div><p className="font-bold">Office</p><address className="not-italic text-slate-700">{addressLine()}</address></div></li>
            <li className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white"><Icon name="clock" /></span><div><p className="font-bold">Hours</p><ul className="text-slate-700">{biz.hours.map((h) => <li key={h.days}>{h.days}: {h.hours}</li>)}</ul></div></li>
          </ul>
        </div>
        <div className="rounded-2xl bg-tint p-2"><div className="px-4 pb-2 pt-4"><h2 className="text-xl font-extrabold">{biz.cta.label}</h2></div><Form source="/contact" /></div>
      </div>
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
    </>
  )
}
