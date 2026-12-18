import { useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useCart } from '../lib/cart'
import { SHOW_PRICES } from '../lib/catalog'
import { useI18n } from '../lib/i18n'
import { useBackToClose, useModal } from '../lib/panels'
import { Button } from './Button'
import { BottleInWorld } from './World'

export function CartDrawer() {
  const { isOpen, close, lines, subtotal, count, setQty, remove, checkout } = useCart()
  const { t, l, dir, formatPrice } = useI18n()
  const closeRef = useRef(null)
  const slide = {
    closed: { x: dir === `rtl` ? `-100%` : `100%`, transition: { type: `spring`, stiffness: 300, damping: 36 } },
    open: { x: 0, transition: { type: `spring`, stiffness: 220, damping: 30 } },
  }
  useBackToClose(isOpen, close)
  useModal(isOpen, close, closeRef)
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="fixed inset-y-0 end-0 z-50 flex w-full max-w-md flex-col border-s border-gold/15 bg-night"
            variants={slide}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <header className="flex items-center justify-between px-7 py-6">
              <h2 id="cart-title" className="font-display text-3xl font-light">
                {t(`cart.title`)} <span className="text-base text-mist-dim">({count})</span>
              </h2>
              <button
                ref={closeRef}
                onClick={close}
                className="cursor-pointer text-[11px] uppercase tracking-[0.3em] text-mist-dim transition-colors hover:text-white"
              >
                {t(`cart.close`)}
              </button>
            </header>
            <span className="mx-7 block h-px bg-white/10" />
            <div className="flex-1 overflow-y-auto px-7 py-6">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-mist-dim">
                  <p className="font-display text-2xl text-mist">{t(`cart.empty`)}</p>
                  <p className="mt-2 text-sm">{t(`cart.emptyHint`)}</p>
                  <Button size="sm" className="mt-7" onClick={close}>
                    {t(`cart.continue`)}
                  </Button>
                </div>
              ) : (
                <ul className="space-y-5">
                  <AnimatePresence initial={false}>
                    {lines.map((line) => (
                      <motion.li
                        key={line.id}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30, height: 0, marginTop: 0 }}
                        className="flex gap-4 border-b border-white/10 pb-5"
                      >
                        <div className="aspect-[4/5] w-20 shrink-0 overflow-hidden bg-night">
                          <BottleInWorld product={line.product} />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display text-xl leading-tight">{l(line.product.name)}</p>
                              <p className="text-[11px] uppercase tracking-[0.2em] text-mist-dim">{line.product.volume}</p>
                            </div>
                            {SHOW_PRICES && <p className="font-display text-lg text-mist">{formatPrice(line.lineTotal)}</p>}
                          </div>
                          <div className="mt-auto flex items-center gap-2 pt-3">
                            <div className="flex items-center rounded-full border border-white/10">
                              <QtyButton
                                label={`${t(`cart.decrease`)} — ${l(line.product.name)}`}
                                onClick={() => setQty(line.id, line.qty - 1)}
                              >
                                −
                              </QtyButton>
                              <span className="w-7 text-center text-sm tabular-nums" aria-live="polite">
                                {line.qty}
                              </span>
                              <QtyButton
                                label={`${t(`cart.increase`)} — ${l(line.product.name)}`}
                                onClick={() => setQty(line.id, line.qty + 1)}
                              >
                                +
                              </QtyButton>
                            </div>
                            <button
                              onClick={() => remove(line.id)}
                              aria-label={`${t(`cart.remove`)} — ${l(line.product.name)}`}
                              title={t(`cart.remove`)}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 text-mist-dim transition-colors duration-300 hover:border-gold/40 hover:text-gold-light"
                            >
                              <svg
                                aria-hidden
                                viewBox="0 0 24 24"
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M4 7h16M9.5 7V4.8c0-.4.3-.8.8-.8h3.4c.5 0 .8.4.8.8V7M6.5 7l.8 12.2c.1.9.8 1.8 1.8 1.8h5.8c1 0 1.7-.9 1.8-1.8L17.5 7M10 11v6M14 11v6" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>
            {lines.length > 0 && (
              <footer className="border-t border-gold/15 px-7 py-6">
                {SHOW_PRICES && (
                  <>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] uppercase tracking-[0.3em] text-mist-dim">{t(`cart.subtotal`)}</span>
                      <span className="font-display text-3xl text-white">{formatPrice(subtotal)}</span>
                    </div>
                    <p className="mt-1 text-xs text-mist-dim">{t(`cart.shipping`)}</p>
                  </>
                )}
                <Button variant="solid" size="lg" className={`${SHOW_PRICES ? `mt-5 ` : ``}w-full`} onClick={() => checkout()}>
                  {t(`cart.checkout`)}
                </Button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

function QtyButton({ label, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-mist-dim transition-colors hover:text-mist"
    >
      {children}
    </button>
  )
}
