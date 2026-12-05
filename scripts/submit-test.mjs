// Submits the contact form once in a real browser. usage: node scripts/submit-test.mjs [email]
import { chromium } from 'playwright'
const email = process.argv[2] || `sitekit-test-${Date.now()}@example.com`
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }); const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage()
await p.goto('http://localhost:3250/contact', { waitUntil: 'networkidle' })
const f = p.locator('form').first()
await f.getByLabel('Full name').fill('Test Lead'); await f.getByLabel('Phone', { exact: true }).fill('5555550123'); await f.getByLabel('Email', { exact: true }).fill(email)
await f.locator('select').selectOption({ index: 1 }); await f.getByLabel(/Message/).fill('Automated check of the lead form.')
await f.getByRole('checkbox').check(); await p.waitForTimeout(2800)
await f.getByRole('button', { name: /request|review/i }).click(); await p.waitForURL('**/thank-you', { timeout: 20000 })
console.log('thank-you reached for', email); await b.close()
