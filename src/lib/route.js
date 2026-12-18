import { PRODUCTS } from './catalog'

// The live store serves the same page on every URL; only two change what shows on load:
// /products/<handle> opens that scent's panel, /cart opens the bag. Titles as on the live site.
const path = typeof window !== `undefined` ? window.location.pathname : `/`
const product = path.match(/\/products\/([^/?#]+)/)?.[1] ?? null

export const OPEN_PRODUCT = PRODUCTS.findIndex((p) => p.id === product)
export const OPEN_CART = /\/cart\/?$/.test(path)

const TITLES = { cart: `Your Shopping Cart · Hassaan Perfumes` }
if (typeof document !== `undefined`) {
  if (OPEN_PRODUCT >= 0) document.title = `${PRODUCTS[OPEN_PRODUCT].name.en} · Hassaan Perfumes`
  else if (OPEN_CART) document.title = TITLES.cart
}
