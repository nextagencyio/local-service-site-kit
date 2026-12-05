import Link from 'next/link'
import { biz, telHref } from '@/lib/content'
import { Icon } from '@/lib/icons'
import { MobileNav } from './mobile-nav'

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/areas', label: 'Service areas' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
]

export function Logo({ light = false }: { light?: boolean }) {
  const initial = biz.logoText.charAt(0)
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-xl font-extrabold text-white shadow-sm" style={{ fontFamily: 'var(--font-heading)' }}>{initial}</span>
      <span className="leading-none">
        <span className={`block text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`} style={{ fontFamily: 'var(--font-heading)' }}>{biz.logoText}</span>
        <span className={`mt-1 block text-xs font-semibold uppercase tracking-[0.14em] ${light ? 'text-white/85' : 'text-slate-700'}`}>{biz.logoSub}</span>
      </span>
    </span>
  )
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="hidden bg-brand-dark text-white sm:block">
        <div className="container-x flex items-center justify-between py-1.5 text-sm">
          <p>{biz.hours[0].days}: {biz.hours[0].hours}<span aria-hidden="true" className="mx-2 opacity-60">|</span>{biz.hours[2].days}: {biz.hours[2].hours}</p>
          <p>{biz.address.city}, {biz.address.region}</p>
        </div>
      </div>
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" className="rounded-lg"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => <Link key={n.href} href={n.href} className="rounded-lg px-3.5 py-2.5 text-[0.95rem] font-semibold text-ink hover:bg-tint">{n.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={telHref(biz.phone)} className="btn btn-accent hidden !min-h-11 !py-2 md:inline-flex"><Icon name="phone" className="h-4 w-4" />{biz.phone}</a>
          <MobileNav links={nav} phone={biz.phone} tel={telHref(biz.phone)} />
        </div>
      </div>
    </header>
  )
}
