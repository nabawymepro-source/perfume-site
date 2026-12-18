// Screenshot the reference site and the clone in the same states, side by side.
//   node tools/compare.cjs [cloneUrl] [outDir] [only]
// Needs Playwright (preinstalled in the cloud session) and a running clone (npm run preview).
// Reduced motion is emulated on both, so there is no autoplay and no ambient animation:
// both pages settle into the same, repeatable frame. `MOTION=1` keeps motion on instead.
const { chromium } = require('playwright')
const fs = require('fs')
const path = require('path')

const REF = 'https://hassaann.com/'
const CLONE = process.argv[2] || 'http://localhost:4173/'
const OUT = process.argv[3] || path.join(__dirname, '..', 'shots')
const ONLY = process.argv[4] ? process.argv[4].split(',') : null
const MOTION = process.env.MOTION === '1'

const DESK = { width: 1440, height: 900 }
const MOB = { width: 390, height: 844 }

// Each case: viewport, language, and what to do before the shot.
const CASES = [
  { name: 'desk-hero', vp: DESK },
  { name: 'desk-hero-3', vp: DESK, act: (p) => clickIndex(p, 2) },
  { name: 'desk-hero-5', vp: DESK, act: (p) => clickIndex(p, 4) },
  { name: 'desk-full', vp: DESK, full: true },
  { name: 'desk-shop-men', vp: DESK, act: async (p) => { await scrollTo(p, '#shop'); await p.click('[role=tab]:nth-child(3)'); await p.waitForTimeout(1200) } },
  { name: 'desk-scent', vp: DESK, act: async (p) => { await p.click('#showcase div.lg\\:justify-end > button.group'); await p.waitForTimeout(1500) } },
  { name: 'desk-bag', vp: DESK, act: async (p) => { await p.click('header nav button:last-child'); await p.waitForTimeout(1200) } },
  { name: 'desk-gold', vp: DESK, act: async (p) => { await scrollTo(p, '#house'); await p.click('#house figure:nth-child(1) button'); await p.waitForTimeout(1500) } },
  { name: 'desk-gift', vp: DESK, act: async (p) => { await scrollTo(p, '#house'); await p.click('#house figure:nth-child(3) button'); await p.waitForTimeout(1500) } },
  { name: 'desk-ar-hero', vp: DESK, lang: 'ar' },
  { name: 'desk-ar-full', vp: DESK, lang: 'ar', full: true },
  { name: 'mob-hero', vp: MOB, mobile: true },
  { name: 'mob-full', vp: MOB, mobile: true, full: true },
  { name: 'mob-scent', vp: MOB, mobile: true, act: async (p) => { await p.click('#showcase div.lg\\:justify-end > button.group'); await p.waitForTimeout(1500) } },
  { name: 'mob-ar-full', vp: MOB, mobile: true, lang: 'ar', full: true },
  { name: 'tab-full', vp: { width: 820, height: 1180 }, full: true },
  // Hover states (mouse): the hero bottle glows and grows, cards spread their notes, buttons light up.
  { name: 'hov-bottle', vp: DESK, act: async (p) => { await p.hover('#showcase button.absolute.inset-0'); await p.waitForTimeout(1500) } },
  { name: 'hov-discover', vp: DESK, act: async (p) => { await p.hover('#showcase div.lg\\:justify-end > button.group'); await p.waitForTimeout(1200) } },
  { name: 'hov-card', vp: DESK, act: async (p) => { await scrollTo(p, '#shop'); await p.hover('#shop li:nth-child(2) button'); await p.waitForTimeout(1500) } },
  { name: 'hov-tab', vp: DESK, act: async (p) => { await scrollTo(p, '#shop'); await p.hover('[role=tab]:nth-child(2)'); await p.waitForTimeout(1200) } },
  // Deep links: a product URL opens its panel, /cart opens the bag.
  { name: 'link-bliss', vp: DESK, path: 'products/bliss', act: (p) => p.waitForTimeout(1200) },
  { name: 'link-majestic-mob', vp: MOB, mobile: true, path: 'products/majestic', act: (p) => p.waitForTimeout(1200) },
  { name: 'link-cart', vp: DESK, path: 'cart', act: (p) => p.waitForTimeout(1200) },
  { name: 'hov-house', vp: DESK, act: async (p) => { await scrollTo(p, '#house'); await p.hover('#house figure:nth-child(2) button'); await p.waitForTimeout(1500) } },
]

async function clickIndex(p, i) {
  await p.click(`#showcase nav button:nth-child(${i + 1})`)
  await p.waitForTimeout(2500)
}

async function scrollTo(p, sel) {
  await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'start', behavior: 'instant' }), sel)
  await p.waitForTimeout(1500)
}

// Walk down the page so every "reveal on scroll" block has played, then go back up.
async function revealAll(p) {
  const h = await p.evaluate(() => document.documentElement.scrollHeight)
  const vh = await p.evaluate(() => innerHeight)
  for (let y = 0; y < h; y += Math.round(vh / 2)) {
    await p.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y)
    await p.waitForTimeout(250)
  }
  await p.waitForTimeout(1500)
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await p.waitForTimeout(800)
}

async function shoot(browser, url, c, file) {
  const ctx = await browser.newContext({
    viewport: c.vp,
    deviceScaleFactor: 1,
    isMobile: !!c.mobile,
    hasTouch: !!c.mobile,
    reducedMotion: MOTION ? 'no-preference' : 'reduce',
    locale: 'en-US',
  })
  await ctx.addInitScript((lang) => {
    try {
      localStorage.setItem('hassaan.lang', lang)
      localStorage.removeItem('hassaan.cart.v1')
    } catch {}
    // Freeze the footer year and Math.random-free; nothing else to pin.
  }, c.lang || 'en')
  const p = await ctx.newPage()
  await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {})
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(MOTION ? 4000 : 2500)
  if (c.full) await revealAll(p)
  if (c.act) await c.act(p)
  await p.screenshot({ path: file, fullPage: !!c.full })
  const h = await p.evaluate(() => document.documentElement.scrollHeight + ' "' + document.title + '"')
  await ctx.close()
  return h
}

;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const browser = await chromium.launch()
  for (const c of CASES) {
    if (ONLY && !ONLY.includes(c.name)) continue
    const a = await shoot(browser, REF + (c.path || ''), c, path.join(OUT, `${c.name}-ref.png`))
    const b = await shoot(browser, CLONE + (c.path || ''), c, path.join(OUT, `${c.name}-clone.png`))
    console.log(`${c.name}: page height ref ${a} / clone ${b}`)
  }
  await browser.close()
})()
