import type { Metadata, Viewport } from 'next'
import type { CSSProperties } from 'react'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import './globals.css'
import { biz, siteUrl, telHref } from '@/lib/content'
import { headingFont } from '@/lib/heading-font'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { JsonLd } from '@/components/sections'
import { localBusinessLd } from '@/lib/seo'
import { Icon } from '@/lib/icons'

const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: biz.seo.titleSuffix, template: `%s | ${biz.name}` },
  description: biz.seo.description,
  applicationName: biz.name,
  openGraph: { type: 'website', siteName: biz.name, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
}
export const viewport: Viewport = { themeColor: biz.theme.brand, width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const t = biz.theme
  const vars = { '--brand': t.brand, '--brand-dark': t.brandDark, '--accent': t.accent, '--accent-ink': t.accentInk, '--ink': t.ink, '--tint': t.tint } as CSSProperties
  return (
    <html lang="en" style={vars} className={`${body.variable} ${headingFont.variable}`}>
      <body className="min-h-screen antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-ink focus:shadow-xl">Skip to main content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <div className="h-16 lg:hidden" aria-hidden="true" />
        <nav aria-label="Call us" className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 p-2 backdrop-blur md:hidden">
          <a href={telHref(biz.phone)} className="btn btn-accent w-full justify-center"><Icon name="phone" className="h-5 w-5" />Call {biz.phone}</a>
        </nav>
        <JsonLd data={localBusinessLd()} />
      </body>
    </html>
  )
}
