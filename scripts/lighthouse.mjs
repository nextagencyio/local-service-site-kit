// Mobile Lighthouse (default mobile emulation + simulated throttling). usage: node scripts/lighthouse.mjs <path> [...]  -> reports/lighthouse.json
import lighthouse from 'lighthouse'
import { launch } from 'chrome-launcher'
import { mkdirSync, writeFileSync } from 'node:fs'
const paths = process.argv.slice(2).length ? process.argv.slice(2) : ['/']
const chrome = await launch({ chromePath: '/usr/bin/google-chrome', chromeFlags: ['--headless=new', '--no-sandbox'] })
const out = []
const RUNS = Number(process.env.RUNS || 3), med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)]
for (const p of paths) {
  const runs = []
  for (let i = 0; i < RUNS; i++) {
    const r = await lighthouse('http://localhost:3250' + p, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] })
    const a = r.lhr.audits
    runs.push({ ...Object.fromEntries(Object.entries(r.lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)])), lcpMs: a['largest-contentful-paint'].numericValue, cls: a['cumulative-layout-shift'].numericValue, tbtMs: a['total-blocking-time'].numericValue })
  }
  const row = { path: p, runs: RUNS }
  for (const k of ['performance', 'accessibility', 'best-practices', 'seo']) row[k] = med(runs.map((r) => r[k]))
  row.lcp = (med(runs.map((r) => r.lcpMs)) / 1000).toFixed(1) + ' s'; row.tbt = Math.round(med(runs.map((r) => r.tbtMs))) + ' ms'; row.cls = med(runs.map((r) => r.cls)).toFixed(3)
  row.allPerf = runs.map((r) => r.performance)
  console.log(JSON.stringify(row)); out.push(row)
}
mkdirSync('reports', { recursive: true }); writeFileSync('reports/lighthouse.json', JSON.stringify(out, null, 1))
await chrome.kill()
