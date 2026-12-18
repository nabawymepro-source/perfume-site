// Clicks through the clone's interactive parts and checks each one does what the live site does.
//   node tools/behaviour.cjs [cloneUrl] [outDir]
const { chromium } = require('playwright')
const path = require('path')
const URL0 = process.argv[2] || 'http://localhost:4173/'
const OUT = process.argv[3] || path.join(__dirname, '..', 'shots')
let failed = 0
// Prices use a no-break space (Intl), and bidi isolates; compare on plain text.
const plain = (t) => (t || '').replace(/\u00a0/g, ' ').replace(/[\u2068\u2069]/g, '')
const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failed++ }

;(async () => {
  const b = await chromium.launch()
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  await ctx.addInitScript(() => { if (!sessionStorage.getItem('seeded')) { localStorage.clear(); localStorage.setItem('hassaan.lang', 'en'); sessionStorage.setItem('seeded', '1') } })
  const p = await ctx.newPage()
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await p.goto(URL0, { waitUntil: 'networkidle' })
  const badge = () => p.textContent('header nav button:last-child span')
  const title = () => p.textContent('#showcase h2')

  // Hero: arrow keys and buttons move between scents, index wraps around.
  await p.focus('#showcase'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900)
  check((await title()).trim() === 'Musk', 'ArrowRight goes to the next scent (Musk)')
  await p.click('#showcase div.lg\\:justify-end > button:first-child'); await p.waitForTimeout(900)
  await p.click('#showcase div.lg\\:justify-end > button:first-child'); await p.waitForTimeout(900)
  check((await title()).trim() === 'Véron', 'Previous from the first scent wraps to the last (Véron)')

  // Scent panel: Add to bag, then Checkout now (no checkout here, so it shows the bag).
  await p.click('#showcase div.lg\\:justify-end > button.group'); await p.waitForTimeout(900)
  check((await p.textContent('#scent-title')).trim() === 'Véron', 'Discover opens the scent panel')
  await p.click('aside >> text=Add to bag'); await p.waitForTimeout(300)
  check((await p.textContent('aside button:has-text("Added to bag")')) !== null, 'Add to bag shows «Added to bag»')
  check((await badge()).trim() === '1', 'Bag count goes to 1')
  await p.goBack(); await p.waitForTimeout(900)
  check((await p.$('#scent-title')) === null, 'Browser back closes the panel')

  // Bag: quantity up to the stock limit (Véron has 8), down, remove.
  await p.click('header nav button:last-child'); await p.waitForTimeout(900)
  for (let i = 0; i < 9; i++) await p.click('button[aria-label^="Increase quantity"]')
  await p.waitForTimeout(400)
  check((await p.textContent('#cart-title')).includes('(8)'), 'Quantity stops at the stock (8 for Véron)')
  check(plain(await p.textContent('aside footer')).includes('EGP 9,600'), 'Subtotal 8 × EGP 1,200 = EGP 9,600')
  await p.screenshot({ path: path.join(OUT, 'bag-items-clone.png') })
  await p.click('button[aria-label^="Remove"]'); await p.waitForTimeout(700)
  check((await p.textContent('aside')).includes('Your bag is empty'), 'Remove empties the bag')
  await p.keyboard.press('Escape'); await p.waitForTimeout(700)
  check((await p.$('#cart-title')) === null, 'Escape closes the bag')

  // Shop filter.
  await p.evaluate(() => document.querySelector('#shop').scrollIntoView()); await p.waitForTimeout(600)
  await p.click('[role=tab]:has-text("For her")'); await p.waitForTimeout(900)
  check((await p.$$('#shop li')).length === 2, '«For her» shows 2 scents')
  await p.click('[role=tab]:has-text("All")'); await p.waitForTimeout(900)
  check((await p.$$('#shop li')).length === 6, '«All» shows 6 again')

  // Gift builder: needs two scents, then adds both.
  await p.evaluate(() => document.querySelector('#house').scrollIntoView()); await p.waitForTimeout(800)
  await p.click('#house figure:nth-child(3) button'); await p.waitForTimeout(900)
  const giftBtn = 'aside button:has-text("Choose at least two scents"), aside button:has-text("Checkout the gift")'
  check(await p.isDisabled(giftBtn), 'Gift checkout is off with nothing picked')
  await p.click('aside button[aria-pressed]:has-text("Musk")'); await p.click('aside button[aria-pressed]:has-text("Elite")')
  await p.fill('aside textarea', 'Happy birthday')
  check(plain(await p.textContent('aside')).includes('2 selected') && plain(await p.textContent('aside')).includes('EGP 2,400'), 'Two picked: «2 selected», EGP 2,400')
  await p.click('aside button:has-text("Checkout the gift")'); await p.waitForTimeout(1200)
  check((await badge()).trim() === '2', 'Gift adds both scents to the bag')
  await p.keyboard.press('Escape'); await p.waitForTimeout(800); await p.keyboard.press('Escape'); await p.waitForTimeout(800)

  // Bag survives a reload (localStorage), like the standalone build of the original.
  await p.reload({ waitUntil: 'networkidle' })
  check((await badge()).trim() === '2', 'Bag is kept after reload')

  // Language: Arabic, right to left, kept after reload.
  await p.click('header nav button[lang="ar"]'); await p.waitForTimeout(600)
  check((await p.evaluate(() => [document.documentElement.lang, document.documentElement.dir].join())) === 'ar,rtl', 'العربية switches to Arabic, RTL')
  await p.reload({ waitUntil: 'networkidle' })
  check((await p.evaluate(() => document.documentElement.lang)) === 'ar', 'Arabic is kept after reload')
  check((await p.textContent('#materials-title')).includes('25'), 'Materials count is 25 (Arabic: «25 خامة نادرة»)')

  // Phone: a swipe moves to the next scent (to the right in Arabic).
  const m = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })
  await m.addInitScript(() => localStorage.setItem('hassaan.lang', 'en'))
  const q = await m.newPage(); await q.goto(URL0, { waitUntil: 'networkidle' })
  const cdp = await m.newCDPSession(q)
  const touch = async (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  await touch('touchStart', 300, 400)
  for (let x = 300; x >= 120; x -= 20) { await touch('touchMove', x, 402); await q.waitForTimeout(16) }
  await touch('touchEnd', 120, 402); await q.waitForTimeout(1000)
  check((await q.textContent('#showcase h2')).trim() === 'Musk', 'Swipe left on a phone goes to the next scent')

  check(errors.length === 0, `No page errors${errors.length ? ': ' + errors.join(' | ') : ''}`)
  await b.close()
  console.log(failed ? `${failed} failed` : 'all passed')
  process.exit(failed ? 1 : 0)
})()
