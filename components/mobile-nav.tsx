'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Icon } from '@/lib/icons'

export function MobileNav({ links, phone, tel }: { links: { href: string; label: string }[]; phone: string; tel: string }) {
  const [open, setOpen] = useState(false)
  const path = usePathname()
  const btn = useRef<HTMLButtonElement>(null)
  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus() } }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <div className="lg:hidden">
      <button ref={btn} type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="grid h-12 w-12 place-items-center rounded-xl bg-tint text-ink">
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span><Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
      </button>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="absolute inset-x-0 top-full border-b border-slate-200 bg-white px-5 pb-6 pt-3 shadow-xl">
          <ul className="divide-y divide-slate-100">
            {links.map((l) => <li key={l.href}><Link href={l.href} className="block py-4 text-lg font-semibold text-ink">{l.label}</Link></li>)}
          </ul>
          <a href={tel} className="btn btn-accent mt-4 w-full justify-center"><Icon name="phone" className="h-5 w-5" />Call {phone}</a>
        </nav>
      )}
    </div>
  )
}
