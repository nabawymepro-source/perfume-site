// Records a phone-size walkthrough of the running clone as a video.
//   node tools/record.cjs [url] [outDir]
const { chromium } = require('playwright')
const URL0 = process.argv[2] || 'http://localhost:4173/'
const OUT = process.argv[3] || 'video'
const W = 390, H = 844

;(async () => {
  const b = await chromium.launch()
  const ctx = await b.newContext({
    viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    recordVideo: { dir: OUT, size: { width: W * 2, height: H * 2 } },
  })
  await ctx.addInitScript(() => { if (!sessionStorage.getItem('s')) { localStorage.clear(); localStorage.setItem('hassaan.lang', 'en'); sessionStorage.setItem('s', '1') } })
  const p = await ctx.newPage()
  const cdp = await ctx.newCDPSession(p)
  const wait = (ms) => p.waitForTimeout(ms)
  const swipe = async (x0, x1, y) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y }] })
    for (let i = 1; i <= 12; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + ((x1 - x0) * i) / 12, y: y + i }] }); await wait(16) }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  }
  const glide = async (sel, dy, steps = 40) => {
    for (let i = 0; i < steps; i++) { await p.evaluate(([s, d]) => (s ? document.querySelector(s) : document.scrollingElement).scrollBy(0, d), [sel, dy / steps]); await wait(25) }
  }
  const glideTo = async (sel, steps = 50) => {
    const dy = await p.evaluate((s) => document.querySelector(s).getBoundingClientRect().top - 70, sel)
    await glide(null, dy, steps)
  }

  await p.goto(URL0, { waitUntil: 'networkidle' })
  await wait(10500)                                        // Royal Oud, then autoplay to Musk
  await swipe(320, 80, 420); await wait(4000)              // swipe: next scent
  await p.tap('#showcase nav button:nth-child(5)'); await wait(4000) // tap a bottle in the index
  await p.tap('#showcase div.lg\\:justify-end > button.group'); await wait(2200) // Discover the scent
  await glide('aside[aria-labelledby=scent-title]', 520, 60); await wait(1500)
  await p.tap('aside[aria-labelledby=scent-title] button:has-text("Add to bag")'); await wait(1800)
  await p.tap('aside[aria-labelledby=scent-title] button:has-text("Back")'); await wait(1500)
  await p.tap('header nav button:last-child'); await wait(2500) // the bag
  await p.tap('aside[aria-labelledby=cart-title] button:has-text("Close")'); await wait(1200)

  await glideTo('#materials'); await wait(3500)            // ingredients strip
  await glideTo('#shop'); await wait(1500)
  await p.evaluate(() => document.querySelector('#shop ul').scrollBy({ left: 290, behavior: 'smooth' })); await wait(1300)
  await p.evaluate(() => document.querySelector('#shop ul').scrollBy({ left: 290, behavior: 'smooth' })); await wait(1300)
  await p.tap('[role=tab]:has-text("For him")'); await wait(2000)
  await p.tap('[role=tab]:has-text("All")'); await wait(1500)
  await glideTo('#house'); await wait(1500)
  await glide(null, 520, 50); await wait(1200)
  await p.evaluate(() => document.querySelector('#house .snap-x').scrollBy({ left: 290, behavior: 'smooth' })); await wait(1300)
  await p.evaluate(() => document.querySelector('#house .snap-x').scrollBy({ left: -290, behavior: 'smooth' })); await wait(1300)
  await p.tap('#house figure:nth-child(1) button'); await wait(2500) // the Gold collection
  await p.tap('aside[role=dialog] button:has-text("Close")'); await wait(1200)
  await glide(null, 1400, 50); await wait(2500)            // footer
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' })); await wait(2000)
  await p.tap('header nav button[lang="ar"]'); await wait(6000) // Arabic, right to left
  const video = p.video()
  await ctx.close()
  console.log(await video.path())
  await b.close()
})()
