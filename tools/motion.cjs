// Frames of the hero's animation, timed from the moment the showroom mounts, on both sites.
//   node tools/motion.cjs [cloneUrl] [outDir]
const { chromium } = require('playwright')
const path = require('path')
const fs = require('fs')
const REF = 'https://hassaann.com/'
const CLONE = process.argv[2] || 'http://localhost:4173/'
const OUT = process.argv[3] || path.join(__dirname, '..', 'shots-motion')
// ms after mount, then a click on «next» and frames during the change of scent.
const FRAMES = [6000]
const AFTER_NEXT = [150, 500, 900, 1400, 2200, 3500]

async function run(browser, url, tag) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
  await ctx.addInitScript(() => { try { localStorage.setItem('hassaan.lang', 'en') } catch {} })
  const p = await ctx.newPage()
  // Load everything once so images are cached, then time from a fresh mount.
  await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {})
  await p.reload({ waitUntil: 'commit' })
  await p.waitForSelector('#showcase')
  const t0 = Date.now()
  for (const ms of FRAMES) {
    await p.waitForTimeout(Math.max(0, ms - (Date.now() - t0)))
    await p.screenshot({ path: path.join(OUT, `t${ms}-${tag}.png`) })
  }
  await p.click('#showcase div.lg\\:justify-end > button:last-child')
  const t1 = Date.now()
  for (const ms of AFTER_NEXT) {
    await p.waitForTimeout(Math.max(0, ms - (Date.now() - t1)))
    await p.screenshot({ path: path.join(OUT, `next${ms}-${tag}.png`) })
  }
  await ctx.close()
}

;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const b = await chromium.launch()
  await run(b, REF, 'ref')
  await run(b, CLONE, 'clone')
  await b.close()
})()
