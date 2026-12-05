import Link from 'next/link'
import type { Metadata } from 'next'
import { biz, telHref } from '@/lib/content'
import { Icon } from '@/lib/icons'

export const metadata: Metadata = { title: 'Thank you', robots: { index: false, follow: false } }

export default function ThankYou() {
  return (
    <section className="bg-tint py-20 sm:py-28">
      <div className="container-x max-w-2xl text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-white"><Icon name="check" className="h-8 w-8" /></span>
        <h1 className="mt-6 text-4xl font-extrabold">{biz.form.thankYouHeading}</h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-700">{biz.form.thankYouText}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><a href={telHref(biz.phone)} className="btn btn-accent justify-center"><Icon name="phone" className="h-5 w-5" />Call {biz.phone}</a><Link href="/" className="btn btn-outline justify-center">Back to home</Link></div>
      </div>
    </section>
  )
}
