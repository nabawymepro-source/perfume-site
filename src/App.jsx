import { useCallback, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { CartProvider } from './lib/cart'
import { HAS_STORE, PRODUCTS } from './lib/catalog'
import { I18nProvider } from './lib/i18n'
import { FORCE_MOTION } from './lib/motion'
import { OPEN_PRODUCT } from './lib/route'
import { CartDrawer } from './components/CartDrawer'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { House } from './components/House'
import { Materials } from './components/Materials'
import { ScentPanel } from './components/ScentPanel'
import { Shop } from './components/Shop'
import { Showcase } from './components/Showcase'

// Showroom position: one step at a time, wrapping around; direction is the shorter way.
function useCarousel(count, start = 0) {
  const [state, setState] = useState({ index: start, direction: 1 })
  const step = useCallback(
    (d) => setState((s) => ({ index: (s.index + d + count) % count, direction: d >= 0 ? 1 : -1 })),
    [count],
  )
  const goTo = useCallback(
    (i) =>
      setState((s) =>
        i === s.index ? s : { index: i, direction: (i - s.index + count) % count <= count / 2 ? 1 : -1 },
      ),
    [count],
  )
  return {
    index: state.index,
    direction: state.direction,
    next: useCallback(() => step(1), [step]),
    prev: useCallback(() => step(-1), [step]),
    goTo,
  }
}

export default function App() {
  const carousel = useCarousel(PRODUCTS.length)
  const [open, setOpen] = useState(() => (OPEN_PRODUCT < 0 ? null : OPEN_PRODUCT))
  const close = useCallback(() => setOpen(null), [])
  return (
    <MotionConfig reducedMotion={FORCE_MOTION ? `never` : `user`}>
      <I18nProvider>
        <CartProvider>
          <div className="grain relative isolate min-h-screen bg-ink">
            <Header />
            <main>
              <Showcase products={PRODUCTS} carousel={carousel} onDiscover={setOpen} />
              <Materials products={PRODUCTS} />
              <Shop products={PRODUCTS} onOpen={setOpen} />
              <House onOpenProduct={setOpen} />
            </main>
            <Footer />
            <ScentPanel product={open === null ? null : PRODUCTS[open]} onClose={close} />
            {HAS_STORE && <CartDrawer />}
          </div>
        </CartProvider>
      </I18nProvider>
    </MotionConfig>
  )
}
