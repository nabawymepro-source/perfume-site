// Product data, scene "worlds" and ingredient images, as on the reference site.

// Stock as the live store reported it (prices in piasters). The live site reads
// this from Shopify on every page load; this clone keeps a fixed copy, so the
// store-only parts (bag, prices, buy buttons) show the same way.
export const STORE = {
  products: {
    bliss: { price: 120000, available: true, inventory: 9 },
    elite: { price: 120000, available: true, inventory: 10 },
    majestic: { price: 120000, available: true, inventory: 10 },
    musk: { price: 120000, available: true, inventory: 10 },
    'royal-oud': { price: 135000, available: true, inventory: 9 },
    veron: { price: 120000, available: true, inventory: 8 },
  },
}

// The site shows the bag, prices and buy buttons only when it has a store behind it.
export const HAS_STORE = true
export const SHOW_PRICES = HAS_STORE

// Images live in public/assets and are served from the site root (deep links like /products/bliss need that).
export const asset = (path) => `/` + path.replace(/^\//, ``)

export const WORLDS = {
  oud: {
    wall: asset(`assets/worlds/wall-oud.avif`),
    floor: asset(`assets/worlds/floor-marble.avif`),
    floorGrade: `sepia(.55) saturate(1.6) brightness(.85)`,
    light: `#f1c77a`,
    base: `#0d0a07`,
  },
  silver: {
    wall: asset(`assets/worlds/wall-silver.avif`),
    floor: asset(`assets/worlds/floor-marble.avif`),
    floorGrade: `grayscale(1) brightness(.9) contrast(1.1)`,
    light: `#e6ecf2`,
    base: `#0b0c0e`,
  },
  ember: {
    wall: asset(`assets/worlds/wall-ember.avif`),
    floor: asset(`assets/worlds/floor-ember.avif`),
    floorGrade: `sepia(.35) brightness(.8) contrast(1.15)`,
    light: `#ffb25c`,
    base: `#0c0806`,
  },
  sand: {
    wall: asset(`assets/worlds/wall-sand.avif`),
    floor: asset(`assets/worlds/floor-sand.avif`),
    floorGrade: `brightness(.8) saturate(1.1)`,
    light: `#ffd9b5`,
    base: `#2a1d15`,
  },
  emerald: {
    wall: asset(`assets/worlds/wall-emerald.avif`),
    floor: asset(`assets/worlds/floor-emerald.avif`),
    floorGrade: `brightness(.85) saturate(1.25)`,
    light: `#e3cf92`,
    base: `#06120d`,
  },
}

const bottle = (id, height, aspect) => ({
  src: asset(`assets/scene/bottle-${id}.avif`),
  height,
  aspect,
})

export const PRODUCTS = [
  {
    id: `royal-oud`,
    family: `unisex`,
    line: `gold`,
    name: { en: `Royal Oud`, ar: `رويال عود` },
    tagline: { en: `Oud, the way it is given in palaces`, ar: `العود كما يُقدَّم في القصور` },
    description: {
      en: `Cardamom and pepper open onto dark oud and creamy sandalwood, settling into warm amber and vanilla — rich, resinous, made to be shared.`,
      ar: `الهيل والفلفل يفتحان على عودٍ داكن وخشب صندلٍ ناعم، ليستقرّا في كهرمانٍ دافئ وفانيليا — غنيّ، راتنجي، يُتقاسم.`,
    },
    notes: { top: [`Cardamom`, `Black Pepper`], heart: [`Oud`, `Sandalwood`], base: [`Amber`, `Vanilla`] },
    price: 1350,
    volume: `100 ml`,
    bottle: bottle(`royal-oud`, 2.9, 0.391),
    bundle: [`Oud`, `Vanilla`, `Sandalwood`, `Cardamom`, `Amber`, `Black Pepper`],
    world: `oud`,
    accent: `#e7c27d`,
  },
  {
    id: `musk`,
    family: `women`,
    line: `gold`,
    name: { en: `Musk`, ar: `مسك` },
    tagline: { en: `Clean as fresh linen, soft as skin`, ar: `نقيّ كالكتّان، ناعم كالبشرة` },
    description: {
      en: `White lotus and violet over a heart of white musk and jasmine, warmed with honey and vanilla — pure, tender, close to the skin.`,
      ar: `اللوتس الأبيض والبنفسج فوق قلبٍ من المسك الأبيض والياسمين، يدفّئه العسل والفانيليا — نقيّ، رقيق، قريب من البشرة.`,
    },
    notes: { top: [`White Lotus`, `Violet`], heart: [`White Musk`, `Night Jasmine`], base: [`Wild Honey`, `Vanilla`] },
    price: 1200,
    volume: `100 ml`,
    bottle: bottle(`musk`, 2.9, 0.391),
    bundle: [`White Musk`, `Vanilla`, `White Lotus`, `Violet`, `Wild Honey`, `Night Jasmine`],
    world: `sand`,
    accent: `#f1c9b8`,
  },
  {
    id: `bliss`,
    family: `women`,
    line: `gold`,
    name: { en: `Bliss`, ar: `بليس` },
    tagline: { en: `A bouquet of red berries`, ar: `باقةٌ من التوت الأحمر` },
    description: {
      en: `Raspberry and blackcurrant, jasmine and violet, over soft musk and amber — bright, playful, effortlessly feminine.`,
      ar: `التوت الأحمر والكشمش الأسود، الياسمين والبنفسج، فوق مسكٍ ناعم وكهرمان — مشرق، مرِح، أنثويّ بلا تكلّف.`,
    },
    notes: { top: [`Raspberry`, `Blackcurrant`], heart: [`Night Jasmine`, `Violet`], base: [`White Musk`, `Amber`] },
    price: 1200,
    volume: `100 ml`,
    bottle: bottle(`bliss`, 2.9, 0.391),
    bundle: [`Night Jasmine`, `White Musk`, `Raspberry`, `Violet`, `Blackcurrant`, `Amber`],
    world: `ember`,
    accent: `#f3b6b0`,
  },
  {
    id: `elite`,
    family: `men`,
    line: `black`,
    name: { en: `Elite`, ar: `إيليت` },
    tagline: { en: `Warm spice, worn with ease`, ar: `توابل دافئة تُرتدى بسهولة` },
    description: {
      en: `Cardamom and pink pepper, lavender and sage, over vanilla and roasted chestnut — warm, magnetic, quietly confident.`,
      ar: `الهيل والفلفل الوردي، الخزامى والمريمية، فوق الفانيليا والكستناء المحمّصة — دافئ، جذّاب، واثقٌ بهدوء.`,
    },
    notes: { top: [`Cardamom`, `Pink Pepper`], heart: [`Lavender`, `Sage`], base: [`Vanilla`, `Chestnut`] },
    price: 1200,
    volume: `100 ml`,
    bottle: bottle(`elite`, 2.8, 0.41),
    bundle: [`Lavender`, `Vanilla`, `Sage`, `Pink Pepper`, `Chestnut`, `Cardamom`],
    world: `silver`,
    accent: `#dfe5ec`,
  },
  {
    id: `majestic`,
    family: `men`,
    line: `black`,
    name: { en: `Majestic`, ar: `ماجستيك` },
    tagline: { en: `The open sea, in a bottle`, ar: `البحر المفتوح في قارورة` },
    description: {
      en: `Bergamot and lemon over seaweed and a salt-sea breeze, drying down to musk and cedar — fresh, mineral, wide open.`,
      ar: `البرغموت والليمون فوق الطحالب البحرية ونسمة البحر المالحة، لتنتهي بالمسك والأرز — منعش، معدني، رحب.`,
    },
    notes: { top: [`Bergamot`, `Lemon`], heart: [`Seaweed`, `Sea Notes`], base: [`White Musk`, `Cedarwood`] },
    price: 1200,
    volume: `100 ml`,
    bottle: bottle(`majestic`, 2.8, 0.41),
    bundle: [`Seaweed`, `White Musk`, `Sea Notes`, `Cedarwood`, `Lemon`, `Bergamot`],
    world: `emerald`,
    accent: `#cfe3df`,
  },
  {
    id: `veron`,
    family: `men`,
    line: `black`,
    name: { en: `Véron`, ar: `فيرون` },
    tagline: { en: `Incense, after dark`, ar: `بخورٌ بعد الغروب` },
    description: {
      en: `Lavender and cardamom, a heart of incense and patchouli, sweetened with vanilla and tonka — smoky, intense, unforgettable.`,
      ar: `الخزامى والهيل، وقلبٌ من البخور والباتشولي، تحلّيه الفانيليا والتونكا — مدخَّن، كثيف، لا يُنسى.`,
    },
    notes: { top: [`Lavender`, `Cardamom`], heart: [`Incense`, `Patchouli`], base: [`Vanilla`, `Tonka`] },
    price: 1200,
    volume: `100 ml`,
    bottle: bottle(`veron`, 2.8, 0.41),
    bundle: [`Lavender`, `Vanilla`, `Incense`, `Patchouli`, `Tonka`, `Cardamom`],
    world: `oud`,
    accent: `#e7c27d`,
  },
]

for (const p of PRODUCTS) {
  const s = STORE.products[p.id]
  if (s) p.price = Math.round(s.price / 100)
}

export const productById = (id) => PRODUCTS.find((p) => p.id === id)
export const stockOf = (id) => STORE.products[id] ?? null
export const isAvailable = (p) => stockOf(p.id)?.available !== false

export const notesOf = (p) =>
  [`top`, `heart`, `base`].flatMap((tier) =>
    p.notes[tier].map((name) => ({
      tier: tier === `top` ? `Top` : tier === `heart` ? `Heart` : `Base`,
      name,
    })),
  )

const note = (file, height, aspect, en, ar) => ({
  src: asset(`assets/scene/note-${file}.avif`),
  height,
  aspect,
  label: { en, ar },
})

// Ingredient cut-outs: file, relative height, aspect (w/h), label.
export const NOTES = {
  Saffron: note(`saffron`, 0.95, 0.56, `Saffron`, `الزعفران`),
  Cardamom: note(`cardamom`, 0.7, 1.04, `Cardamom`, `الهيل`),
  'Pink Pepper': note(`pink-pepper`, 1.25, 0.47, `Pink Pepper`, `الفلفل الوردي`),
  Cinnamon: note(`cinnamon`, 0.6, 1.26, `Cinnamon`, `القرفة`),
  Vanilla: note(`vanilla`, 1.9, 0.27, `Vanilla`, `الفانيليا`),
  Oud: note(`oud`, 1.35, 0.44, `Oud`, `العود`),
  Sandalwood: note(`sandalwood`, 0.8, 1.7, `Sandalwood`, `خشب الصندل`),
  Cedarwood: note(`cedarwood`, 0.95, 1, `Cedarwood`, `خشب الأرز`),
  Amber: note(`amber`, 0.75, 0.7, `Amber`, `الكهرمان`),
  Tobacco: note(`tobacco`, 0.6, 1.94, `Tobacco Leaf`, `ورق التبغ`),
  Vetiver: note(`vetiver`, 2.3, 0.76, `Vetiver`, `نجيل الهند`),
  'Damask Rose': note(`damask-rose`, 0.95, 1.16, `Damask Rose`, `الورد الدمشقي`),
  'Night Jasmine': note(`night-jasmine`, 1.3, 0.9, `Jasmine`, `الياسمين`),
  Peony: note(`peony`, 1, 1.39, `Peony`, `الفاوانيا`),
  Lavender: note(`lavender`, 1.9, 0.75, `Lavender`, `الخزامى`),
  Juniper: note(`juniper`, 1, 0.89, `Juniper`, `العرعر`),
  'Green Tea': note(`green-tea`, 1.45, 0.74, `Green Tea`, `الشاي الأخضر`),
  Mint: note(`mint`, 1.2, 0.91, `Mint`, `النعناع`),
  Bergamot: note(`bergamot`, 0.95, 1.07, `Bergamot`, `البرغموت`),
  Mandarin: note(`mandarin`, 0.9, 1.66, `Mandarin`, `اليوسفي`),
  Pear: note(`pear`, 1, 0.69, `Pear`, `الكمثرى`),
  Fig: note(`fig`, 0.8, 1.29, `Fig`, `التين`),
  Lime: note(`lime`, 0.7, 1.19, `Lime`, `الليم`),
  'Wild Honey': note(`wild-honey`, 1.4, 0.89, `Wild Honey`, `العسل البري`),
  'White Lotus': note(`lotus`, 0.9, 1.18, `White Lotus`, `اللوتس الأبيض`),
  Violet: note(`violet`, 1, 1.21, `Violet`, `البنفسج`),
  'White Musk': note(`white-musk`, 1.8, 0.38, `White Musk`, `المسك الأبيض`),
  Raspberry: note(`raspberry`, 0.5, 0.52, `Raspberry`, `التوت الأحمر`),
  Blackcurrant: note(`blackcurrant`, 0.6, 1.8, `Blackcurrant`, `الكشمش الأسود`),
  Sage: note(`sage`, 1.3, 0.75, `Sage`, `المريمية`),
  Chestnut: note(`chestnut`, 0.6, 1.09, `Chestnut`, `الكستناء`),
  Lemon: note(`lemon`, 0.7, 0.98, `Lemon`, `الليمون`),
  Seaweed: note(`seaweed`, 1.2, 0.75, `Seaweed`, `الطحالب البحرية`),
  'Sea Notes': note(`sea-notes`, 0.7, 1.09, `Sea Notes`, `نسمات البحر`),
  Incense: note(`incense`, 0.8, 0.75, `Incense`, `البخور`),
  Patchouli: note(`patchouli`, 0.9, 0.58, `Patchouli`, `الباتشولي`),
  Tonka: note(`tonka`, 0.5, 1.48, `Tonka Bean`, `حبوب التونكا`),
  'Black Pepper': note(`black-pepper`, 0.5, 2.11, `Black Pepper`, `الفلفل الأسود`),
}

// Six places around the bottle: two tall ones behind it, two in the middle, two small in front.
const SLOTS = [
  { row: `back`, side: -1, h: 1.3, maxW: 0.64, r: 8 },
  { row: `back`, side: 1, h: 1.12, maxW: 0.6, r: 7 },
  { row: `mid`, side: -1, h: 0.6, maxW: 0.6, r: 3 },
  { row: `mid`, side: 1, h: 0.52, maxW: 0.58, r: 2 },
  { row: `front`, side: -1, h: 0.32, maxW: 0.44, r: 0 },
  { row: `front`, side: 1, h: 0.29, maxW: 0.44, r: 0 },
]

// Sizes and x offsets (from the bottle's center, in px) of a bundle's notes for a bottle `H` px tall.
export function arrangeNotes(bundle, bottleAspect, H) {
  const half = (bottleAspect * H) / 2
  const items = SLOTS.map((slot, i) => {
    const n = NOTES[bundle[i]]
    const aspect = n?.aspect ?? 1
    const h = Math.min(slot.h, slot.maxW / aspect) * H
    return { slot, note: n, h, w: h * aspect, inner: 0 }
  })
  for (const side of [-1, 1]) {
    const [back, mid, front] = [`back`, `mid`, `front`].map((row) =>
      items.find((it) => it.slot.side === side && it.slot.row === row),
    )
    back.inner = half * 0.3
    mid.inner = half * 0.55
    front.inner = mid.inner + mid.w * 0.5
  }
  return items.map((it) => ({ ...it, x: it.slot.side * (it.inner + it.w / 2) }))
}
