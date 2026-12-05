import lighthouse from 'lighthouse'; import { launch } from 'chrome-launcher'
const c = await launch({ chromePath: '/usr/bin/google-chrome', chromeFlags: ['--headless=new', '--no-sandbox'] })
const r = await lighthouse('http://localhost:3250' + (process.argv[2] || '/'), { port: c.port, output: 'json', logLevel: 'error', onlyCategories: ['performance'] })
const a = r.lhr.audits
console.log(Object.keys(a).filter(k=>/lcp/.test(k)));console.log(JSON.stringify(a['lcp-breakdown-insight']?.details?.items?.map(i=>i.items??i)).slice(0,900))
console.log('FCP', a['first-contentful-paint'].displayValue, 'SI', a['speed-index'].displayValue)
console.log(a['network-requests'].details.items.filter(i=>i.transferSize>20000).map(i=>[i.url.split('/').pop().slice(0,40),i.transferSize,Math.round(i.networkRequestTime),Math.round(i.networkEndTime)]))
await c.kill()
