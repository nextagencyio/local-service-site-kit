// usage: node scripts/shot.mjs <outdir> <path> [mobile] ...   (screenshots full page)
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
const [out, ...paths] = process.argv.slice(2); mkdirSync(out, { recursive: true })
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
for (const mobile of [false, true]) {
  const ctx = await b.newContext(mobile ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true } : { viewport: { width: 1440, height: 900 } })
  const p = await ctx.newPage()
  for (const path of paths) { await p.goto('http://localhost:3250' + path, { waitUntil: 'networkidle' }); await p.waitForTimeout(500); await p.screenshot({ path: `${out}/${path.replace(/\W+/g, '_') || 'home'}-${mobile ? 'm' : 'd'}.png`, fullPage: true }) }
  await ctx.close()
}
await b.close()
