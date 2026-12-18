# Atheer · أثير: the perfume store, rebuilt 1:1 from hassaann.com

A rebuild of <https://hassaann.com/> (checked 18 Dec 2026) with the site's own images, fonts,
copy and motion. Every state compared matches the original pixel for pixel (see *Validation*).
Since then the brand was renamed Atheer «أثير»: the logo (`docs/logo/atheer-logo.webp`), the name
and the slogan («Crafted to Leave an Impression.» / «صُنع ليترك أثرًا.») changed, so those no longer
match the live site. The bottle photos still carry the old Hassaan logo.

> **Images and brand.** All pictures, the logo and the copy belong to the brand (Hassaan Perfumes,
> now Atheer), whose repository this is.

## Run it

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in build/
npm run preview    # serves build/ on http://localhost:4173
```

The site is served from the root of its domain, like the original. Deep links (`/products/bliss`,
`/cart`) need a host that answers every path with `index.html`; `vite preview` does that.

## How the original is built, and how this copy is

The live site is a Shopify store with a custom theme («Hassaan», theme id 189982343416). The theme's
only page is an empty `<div id="root">`: the whole storefront is one React 19 app styled with
Tailwind CSS v4 and animated with Motion (`hassaan.js` + `hassaan-index.css`). This clone uses the
same stack (React 19, Tailwind 4.3, Motion 12, Vite), the same class names, colors, fonts, timings
and springs, and the same layout math, read from the rendered page and its stylesheet.

```
src/
  main.jsx, App.jsx          page order: header, showroom, materials, shop, the house, footer
  index.css                  tokens (ink #0b0907, night #15100c, gold #c79a4c, gold-light #e9cf91,
                             mist #efe6d8, mist-dim #a99d8c), Arabic type, grain, 6 keyframes
  lib/catalog.js             6 scents, 5 «worlds», 38 ingredient images, note layout, stock
  lib/i18n.jsx               every English and Arabic string; language kept in localStorage
  lib/cart.jsx               the bag (localStorage), stock limits, checkout hook
  lib/route.js               /products/<handle> opens a scent, /cart opens the bag
  lib/panels.js              back button closes the top panel; Escape; focus
  components/                Header, Showcase (hero), Materials, Shop, House (+ collection and
                             gift panels), Footer, ScentPanel, CartDrawer, Brand, World, …
tools/
  compare.cjs                screenshots of the original and the clone in the same states
  motion.cjs                 timed frames of the hero animation on both
  diff.py                    mismatch numbers, heat maps and side-by-side pictures
  behaviour.cjs              clicks through the clone's interactions
docs/compare/                side-by-side pictures (original left, clone right)
```

## Pages

Every URL of the store serves the same one-page storefront. What changes:

| URL | What shows | Title |
| --- | --- | --- |
| `/` and every other path (collections, `/pages/contact`, `/pages/links`, `/search`, policies, 404) | The page | `Atheer · أثير` (Shopify gives other paths their own titles) |
| `/products/royal-oud`, `musk`, `bliss`, `elite`, `majestic`, `veron` | The page with that scent's panel open | `Bliss · Atheer`, … |
| `/cart` | The page with the bag open | `Your Shopping Cart · Atheer` |

The privacy policy text exists only in the page's `<noscript>`; visitors with JavaScript see the
storefront, so it is not part of the clone. `/account/login` is Shopify's own sign-in.

Sections, top to bottom: fixed pill header (Shop, The House, العربية / English, logo, Bag) ·
showroom hero (one scent at a time: blurred wall, floor and light line, outlined giant name, glow,
rising smoke, six ingredients flying out of the bottle, reflection; changes every 9 s; drag,
arrow keys, arrows or the bottle index; mouse parallax) · «25 rare materials» marquee · the
collection (filter All / For her / For him / Unisex, six cards) · The House (story, Gold and Silver
collection cards, «Build a gift») · footer. Panels: a scent (notes, price, Checkout now, Add to
bag), a collection (Buy the full set), the gift builder (two or more scents, message), the bag.
Arabic flips the whole page right to left with Amiri and Tajawal.

## Images

All 64 files, 3.7 MB, downloaded from the store on 18 Dec 2026. The two logo files (`mark.png`,
`wordmark.png`) were later replaced with the owner's new Atheer logo; the other 62 are unchanged. The CDN sends AVIF to
browsers that accept it and converts to PNG/JPEG for others; the files here are the AVIF that
browsers receive. Sizes are the files' own pixels; the page scales them with their original aspect
ratios. None of the other 62 was replaced, generated or edited. No asset failed to download.

| File | Pixels | Size | Used for | Original URL |
| --- | --- | --- | --- | --- |
| `public/assets/brand/mark.png` | 447x480 | 20 KB | Header logo, The House badge, footer lockup, favicon (gold foil seen through it). The Atheer «أثير» flame, cut from `docs/logo/atheer-logo.webp` | The owner's new logo (was https://hassaann.com/cdn/shop/t/2/assets/brand--mark.png) |
| `public/assets/brand/og-share.jpg` | 1200x630 | 141 KB | Social share picture (og:image). Not on the page | https://hassaann.com/cdn/shop/t/2/assets/brand--og-share.jpg |
| `public/assets/brand/wordmark.png` | 697x264 | 12 KB | Footer lockup «ATHEER أثير PREMIUM PERFUMES», cut from `docs/logo/atheer-logo.webp` | The owner's new logo (was https://hassaann.com/cdn/shop/t/2/assets/brand--wordmark.png) |
| `public/assets/fx/smoke-1.avif` | 1400x934 | 51 KB | Hero: drifting smoke band behind the bottle | https://hassaann.com/cdn/shop/t/2/assets/fx--smoke-1.avif |
| `public/assets/fx/smoke-2.avif` | 932x1400 | 22 KB | Hero: three rising smoke plumes | https://hassaann.com/cdn/shop/t/2/assets/fx--smoke-2.avif |
| `public/assets/scene/bottle-bliss.avif` | 424x1078 | 37 KB | Bottle: hero, bottle index, shop card, The House cards, panels, bag | https://hassaann.com/cdn/shop/t/2/assets/scene--bottle-bliss.avif |
| `public/assets/scene/bottle-elite.avif` | 410x1000 | 31 KB | Bottle: hero, bottle index, shop card, The House cards, panels, bag | https://hassaann.com/cdn/shop/t/2/assets/scene--bottle-elite.avif |
| `public/assets/scene/bottle-majestic.avif` | 410x1000 | 32 KB | Bottle: hero, bottle index, shop card, The House cards, panels, bag | https://hassaann.com/cdn/shop/t/2/assets/scene--bottle-majestic.avif |
| `public/assets/scene/bottle-musk.avif` | 424x1078 | 38 KB | Bottle: hero, bottle index, shop card, The House cards, panels, bag | https://hassaann.com/cdn/shop/t/2/assets/scene--bottle-musk.avif |
| `public/assets/scene/bottle-royal-oud.avif` | 424x1078 | 39 KB | Bottle: hero, bottle index, shop card, The House cards, panels, bag | https://hassaann.com/cdn/shop/t/2/assets/scene--bottle-royal-oud.avif |
| `public/assets/scene/bottle-veron.avif` | 410x1000 | 31 KB | Bottle: hero, bottle index, shop card, The House cards, panels, bag | https://hassaann.com/cdn/shop/t/2/assets/scene--bottle-veron.avif |
| `public/assets/scene/note-amber.avif` | 222x316 | 16 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-amber.avif |
| `public/assets/scene/note-bergamot.avif` | 641x600 | 22 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-bergamot.avif |
| `public/assets/scene/note-black-pepper.avif` | 1494x708 | 71 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-black-pepper.avif |
| `public/assets/scene/note-blackcurrant.avif` | 1028x572 | 65 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-blackcurrant.avif |
| `public/assets/scene/note-cardamom.avif` | 730x700 | 64 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-cardamom.avif |
| `public/assets/scene/note-cedarwood.avif` | 700x700 | 90 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-cedarwood.avif |
| `public/assets/scene/note-chestnut.avif` | 978x898 | 117 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-chestnut.avif |
| `public/assets/scene/note-cinnamon.avif` | 756x600 | 49 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-cinnamon.avif |
| `public/assets/scene/note-damask-rose.avif` | 814x700 | 31 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-damask-rose.avif |
| `public/assets/scene/note-fig.avif` | 898x698 | 74 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-fig.avif |
| `public/assets/scene/note-green-tea.avif` | 516x700 | 40 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-green-tea.avif |
| `public/assets/scene/note-incense.avif` | 678x900 | 55 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-incense.avif |
| `public/assets/scene/note-juniper.avif` | 364x408 | 26 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-juniper.avif |
| `public/assets/scene/note-lavender.avif` | 522x700 | 29 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-lavender.avif |
| `public/assets/scene/note-lemon.avif` | 576x588 | 46 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-lemon.avif |
| `public/assets/scene/note-lime.avif` | 678x572 | 44 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-lime.avif |
| `public/assets/scene/note-lotus.avif` | 1066x900 | 51 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-lotus.avif |
| `public/assets/scene/note-mandarin.avif` | 1164x700 | 58 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-mandarin.avif |
| `public/assets/scene/note-mint.avif` | 634x700 | 49 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-mint.avif |
| `public/assets/scene/note-night-jasmine.avif` | 630x700 | 34 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-night-jasmine.avif |
| `public/assets/scene/note-oud.avif` | 310x700 | 44 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-oud.avif |
| `public/assets/scene/note-patchouli.avif` | 520x900 | 42 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-patchouli.avif |
| `public/assets/scene/note-pear.avif` | 480x700 | 36 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-pear.avif |
| `public/assets/scene/note-peony.avif` | 970x700 | 35 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-peony.avif |
| `public/assets/scene/note-pink-pepper.avif` | 326x700 | 49 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-pink-pepper.avif |
| `public/assets/scene/note-raspberry.avif` | 470x900 | 66 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-raspberry.avif |
| `public/assets/scene/note-saffron.avif` | 390x700 | 37 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-saffron.avif |
| `public/assets/scene/note-sage.avif` | 674x900 | 64 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-sage.avif |
| `public/assets/scene/note-sandalwood.avif` | 1018x600 | 69 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-sandalwood.avif |
| `public/assets/scene/note-sea-notes.avif` | 642x588 | 80 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-sea-notes.avif |
| `public/assets/scene/note-seaweed.avif` | 678x900 | 95 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-seaweed.avif |
| `public/assets/scene/note-tobacco.avif` | 1356x700 | 61 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-tobacco.avif |
| `public/assets/scene/note-tonka.avif` | 1106x746 | 67 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-tonka.avif |
| `public/assets/scene/note-vanilla.avif` | 192x700 | 23 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-vanilla.avif |
| `public/assets/scene/note-vetiver.avif` | 610x800 | 28 KB | Ingredient in the site's data but in no scent: not shown on the site | https://hassaann.com/cdn/shop/t/2/assets/scene--note-vetiver.avif |
| `public/assets/scene/note-violet.avif` | 1088x900 | 52 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-violet.avif |
| `public/assets/scene/note-white-musk.avif` | 342x900 | 34 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-white-musk.avif |
| `public/assets/scene/note-wild-honey.avif` | 626x700 | 36 KB | Ingredient: hero, shop cards, materials marquee, scent panel notes | https://hassaann.com/cdn/shop/t/2/assets/scene--note-wild-honey.avif |
| `public/assets/store/bliss.jpg` | 1400x1400 | 70 KB | Shopify product photo (checkout, sharing). Not shown on the storefront | https://cdn.shopify.com/s/files/1/0869/2649/1896/files/bliss.jpg |
| `public/assets/store/elite.jpg` | 1400x1400 | 67 KB | Shopify product photo (checkout, sharing). Not shown on the storefront | https://cdn.shopify.com/s/files/1/0869/2649/1896/files/elite.jpg |
| `public/assets/store/majestic.jpg` | 1400x1400 | 68 KB | Shopify product photo (checkout, sharing). Not shown on the storefront | https://cdn.shopify.com/s/files/1/0869/2649/1896/files/majestic.jpg |
| `public/assets/store/musk.jpg` | 1400x1400 | 70 KB | Shopify product photo (checkout, sharing). Not shown on the storefront | https://cdn.shopify.com/s/files/1/0869/2649/1896/files/musk.jpg |
| `public/assets/store/royal-oud.jpg` | 1400x1400 | 70 KB | Shopify product photo (checkout, sharing). Not shown on the storefront | https://cdn.shopify.com/s/files/1/0869/2649/1896/files/royal-oud.jpg |
| `public/assets/store/veron.jpg` | 1400x1400 | 67 KB | Shopify product photo (checkout, sharing). Not shown on the storefront | https://cdn.shopify.com/s/files/1/0869/2649/1896/files/veron.jpg |
| `public/assets/worlds/floor-ember.avif` | 940x1400 | 174 KB | Floor in perspective: shop cards and bag thumbnails (Bliss) | https://hassaann.com/cdn/shop/t/2/assets/worlds--floor-ember.avif |
| `public/assets/worlds/floor-emerald.avif` | 1400x932 | 161 KB | Floor in perspective: shop cards and bag thumbnails (Majestic) | https://hassaann.com/cdn/shop/t/2/assets/worlds--floor-emerald.avif |
| `public/assets/worlds/floor-marble.avif` | 934x1400 | 272 KB | Floor in perspective: shop cards and bag thumbnails (Royal Oud, Véron, Elite (graded per world)) | https://hassaann.com/cdn/shop/t/2/assets/worlds--floor-marble.avif |
| `public/assets/worlds/floor-sand.avif` | 932x1400 | 81 KB | Floor in perspective: shop cards and bag thumbnails (Musk) | https://hassaann.com/cdn/shop/t/2/assets/worlds--floor-sand.avif |
| `public/assets/worlds/wall-ember.avif` | 750x1000 | 52 KB | Wall of the «ember» world: hero backdrop, shop card, scent panel, bag thumbnail (Bliss) | https://hassaann.com/cdn/shop/t/2/assets/worlds--wall-ember.avif |
| `public/assets/worlds/wall-emerald.avif` | 274x308 | 5 KB | Wall of the «emerald» world: hero backdrop, shop card, scent panel, bag thumbnail (Majestic) | https://hassaann.com/cdn/shop/t/2/assets/worlds--wall-emerald.avif |
| `public/assets/worlds/wall-oud.avif` | 671x1000 | 27 KB | Wall of the «oud» world: hero backdrop, shop card, scent panel, bag thumbnail (Royal Oud, Véron) | https://hassaann.com/cdn/shop/t/2/assets/worlds--wall-oud.avif |
| `public/assets/worlds/wall-sand.avif` | 800x1000 | 21 KB | Wall of the «sand» world: hero backdrop, shop card, scent panel, bag thumbnail (Musk) | https://hassaann.com/cdn/shop/t/2/assets/worlds--wall-sand.avif |
| `public/assets/worlds/wall-silver.avif` | 1000x1000 | 75 KB | Wall of the «silver» world: hero backdrop, shop card, scent panel, bag thumbnail (Elite) | https://hassaann.com/cdn/shop/t/2/assets/worlds--wall-silver.avif |

Theme files are at `…/cdn/shop/t/2/assets/<folder>--<name>?v=mx6q4v4o`. The favicon
(`brand--mark.png?v=19717829799117113841795645507`) is the same file as `brand/mark.png`.

## Fonts

Loaded from Google Fonts with the same request as the original: Cinzel 400–600 (display), Cormorant
Garamond 400/500 and italic (editorial), Jost 300–500 (text), and for Arabic Amiri 400/700 and
Tajawal 300–700.

## What is not copied, on purpose

- **Payment.** The original sends «Checkout now», «Proceed to checkout», «Buy the full set» and the
  gift to Shopify's checkout. This clone has no checkout: those buttons add to the bag and open it
  (and log the order to the console). Set `CHECKOUT_URL` in `src/lib/cart.jsx` to send buyers to a
  real checkout.
- **Live stock and prices.** The original reads them from Shopify on every load. The clone keeps
  the values of 18 Dec 2026 in `STORE` (`src/lib/catalog.js`): Royal Oud EGP 1,350, the others EGP
  1,200; stock 9, 10, 10, 10, 9, 8, which caps the quantities in the bag. The bag lives in the
  browser (localStorage), not in a Shopify cart.
- **Shopify scripts**: analytics, Shop Pay, consent, cart sync. Not visible on the page.
- **Search-engine and share tags** (`canonical`, `og:url`, `og:image`) point at the live domain and
  are left out. The share picture is kept in `public/assets/brand/og-share.jpg`.
- **Unused strings.** The app's text has a «house.intro» line and five «gallery» captions that no
  part of the page shows; they are not in the clone either.

## Validation

`npm run preview`, then `node tools/compare.cjs` and `python3 tools/diff.py`. Both sites are shot
in Chromium at the same size with reduced motion (no autoplay, no ambient loops) so each settles on
the same frame; the full-page shots scroll down first so every block has revealed.

| State | Viewport | Pixels off by >10% | Mean difference (0–255) |
| --- | --- | --- | --- |
| Hero: Royal Oud, Bliss (3rd), Majestic (5th) | 1440×900 | 0.00% | 0.00 |
| Whole page, English and Arabic | 1440 wide | 0.00% | 0.00 |
| Whole page | 820 wide (tablet) | 0.00% | 0.00 |
| Whole page, English and Arabic | 390 wide (phone) | 0.00% | 0.00 |
| Hero | 390×844 | 0.00% | 0.01* |
| Scent panel (desktop, phone), bag, Gold collection, gift builder, «For him» filter | | 0.00% | 0.00 |
| Hover: hero bottle, «Discover the scent», shop card, filter tab, The House card | 1440×900 | 0.00% | 0.00 |
| `/products/bliss`, `/products/majestic` (phone), `/cart`, titles included | | 0.00% | 0.00 |

\* 137 pixels of the bottle index differ by up to 10%. The original against itself gives the same
0.01, so this is the browser's own rendering noise.

With motion on, `tools/motion.cjs` takes frames timed from the moment the showroom mounts, then
during a change of scent: 6 s after mount 0.13; 0.5 s, 1.4 s, 2.2 s and 3.5 s into the change
0.60, 0.51, 0.19 and 0.18; and 0.15 s and 0.9 s (ingredients mid-flight) 4.4 and 3.8. These last
two come from screenshots landing a few milliseconds apart during fast movement, not from a
different animation.

`node tools/behaviour.cjs` checks the interactions (all 21 pass): arrow keys and buttons wrap
around the scents, a phone swipe changes scent, the scent panel adds to the bag, the back button
and Escape close panels, quantities stop at the stock, the subtotal adds up, remove empties the
bag, the filter shows 2 / 6 cards, the gift needs two scents and adds both, the bag and language
survive a reload, Arabic switches to RTL, and no errors are logged. These run on the clone only:
adding to the live store's bag would touch its real Shopify cart.
