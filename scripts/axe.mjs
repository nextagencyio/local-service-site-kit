// axe-core (WCAG 2.0/2.1/2.2 A+AA rules) on every route, desktop + mobile, plus the form error state and the open mobile menu.
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'
import { readFileSync } from 'node:fs'
const biz = JSON.parse(readFileSync('content/business.json', 'utf8')), B = 'http://localhost:3250'
const routes = ['/', '/services', ...biz.services.map((s) => `/services/${s.slug}`), '/areas', ...biz.areas.map((a) => `/areas/${a.slug}`), '/about', '/faq', '/contact', '/thank-you']
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' })
let total = 0, checks = 0
const run = async (page, label) => {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
  checks++; total += r.violations.length
  for (const v of r.violations) console.log(`  VIOLATION ${label}: ${v.id} (${v.impact}) ${v.nodes.length} node(s): ${v.nodes[0].html.slice(0, 140)}`)
}
for (const [name, opts] of [['desktop', { viewport: { width: 1440, height: 900 } }], ['mobile', { viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2 }]]) {
  const ctx = await b.newContext(opts), page = await ctx.newPage()
  for (const r of routes) { await page.goto(B + r, { waitUntil: 'networkidle' }); await run(page, `${name} ${r}`) }
  await page.goto(B + '/contact', { waitUntil: 'networkidle' }); await page.waitForTimeout(2800)
  await page.locator('form').first().getByRole('button', { name: /request|review/i }).click(); await page.waitForSelector('[role=alert]'); await run(page, `${name} /contact (errors shown)`)
  if (name === 'mobile') { await page.goto(B + '/'); await page.getByRole('button', { name: 'Open menu' }).click(); await run(page, 'mobile menu open') }
  await ctx.close()
}
await b.close()
console.log(`axe: ${checks} page states checked, ${total} violations`)
