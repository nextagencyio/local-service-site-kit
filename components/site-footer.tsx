import Link from 'next/link'
import { biz, telHref, addressLine } from '@/lib/content'
import { Logo, nav } from './site-header'
import { Icon } from '@/lib/icons'

export function SiteFooter() {
  return (
    <footer className="on-dark bg-brand-dark text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-white/90">{biz.tagline}</p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white/90">Services</h2>
          <ul className="mt-4 space-y-2.5">{biz.services.map((s) => <li key={s.slug}><Link className="text-white/95 underline-offset-4 hover:underline" href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white/90">Company</h2>
          <ul className="mt-4 space-y-2.5">{nav.map((n) => <li key={n.href}><Link className="text-white/95 underline-offset-4 hover:underline" href={n.href}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white/90">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5"><Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0" /><a className="font-semibold underline-offset-4 hover:underline" href={telHref(biz.phone)}>{biz.phone}</a></li>
            <li className="flex gap-2.5"><Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0" /><a className="underline-offset-4 hover:underline" href={`mailto:${biz.email}`}>{biz.email}</a></li>
            <li className="flex gap-2.5"><Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0" /><span>{addressLine()}</span></li>
            {biz.hours.map((h) => <li key={h.days} className="flex gap-2.5"><Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0" /><span>{h.days}: {h.hours}</span></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/85 sm:flex-row sm:justify-between">
          <p>{biz.licenseLine}</p>
          <p>&copy; {new Date().getFullYear()} {biz.name}. Demo site with invented business details.</p>
        </div>
      </div>
    </footer>
  )
}
