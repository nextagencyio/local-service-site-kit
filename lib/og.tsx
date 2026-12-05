import { ImageResponse } from 'next/og'
import { biz } from './content'

export const ogSize = { width: 1200, height: 630 }
export function ogImage(title: string, sub: string) {
  const t = biz.theme
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 64, background: `linear-gradient(135deg, ${t.brandDark}, ${t.brand})`, color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: t.accent, color: t.accentInk, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, fontWeight: 800 }}>{biz.logoText.charAt(0)}</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}><div style={{ fontSize: 34, fontWeight: 800 }}>{biz.logoText}</div><div style={{ fontSize: 20, letterSpacing: 4, textTransform: 'uppercase', opacity: 0.85 }}>{biz.logoSub}</div></div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 }}>{title}</div>
          <div style={{ fontSize: 30, marginTop: 22, opacity: 0.92, maxWidth: 940 }}>{sub}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, fontWeight: 700 }}><div>{biz.phone}</div><div>{`${biz.address.city}, ${biz.address.region}`}</div></div>
      </div>
    ),
    ogSize,
  )
}
