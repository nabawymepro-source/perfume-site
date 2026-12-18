import { useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { NOTES, WORLDS, notesOf } from '../lib/catalog'
import { useI18n } from '../lib/i18n'
import { EASE, EASE_IN } from '../lib/motion'
import { useBackToClose, useModal } from '../lib/panels'
import { BuyButtons } from './BuyButtons'

// One scent in full: its bottle in its world, story, top/heart/base notes, price and buy buttons.
export function ScentPanel({ product, onClose }) {
  const { t, l, dir, formatPrice } = useI18n()
  const backRef = useRef(null)
  useBackToClose(!!product, onClose)
  useModal(!!product, onClose, backRef)
  const off = dir === `rtl` ? `-100%` : `100%`
  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-ink/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="scent-title"
            className="fixed inset-y-0 end-0 z-50 flex w-full max-w-xl flex-col overflow-y-auto bg-night"
            initial={{ x: off }}
            animate={{ x: 0, transition: { duration: 0.8, ease: EASE } }}
            exit={{ x: off, transition: { duration: 0.5, ease: EASE_IN } }}
          >
            <div className="sticky top-0 z-20 h-0">
              <button
                ref={backRef}
                onClick={onClose}
                className="absolute start-5 top-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-ink/60 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-mist/90 shadow-[0_8px_24px_-8px_rgb(0_0_0/.8)] backdrop-blur-md transition-colors hover:text-white"
              >
                <span aria-hidden className="text-base leading-none">
                  {dir === `rtl` ? `→` : `←`}
                </span>
                {t(`panel.back`)}
              </button>
            </div>
            <div
              className="relative h-[46vh] min-h-[320px] shrink-0 overflow-hidden"
              style={{ background: WORLDS[product.world].base }}
            >
              <div
                className="absolute -inset-10 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${WORLDS[product.world].wall})`,
                  filter: `blur(36px) brightness(.55) saturate(1.2)`,
                }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_55%,transparent,rgb(21_16_12/.9))]" />
              <img
                src={product.bottle.src}
                alt={l(product.name)}
                style={{ aspectRatio: product.bottle.aspect }}
                className="absolute bottom-[10%] left-1/2 h-[72%] w-auto max-w-none -translate-x-1/2 object-contain"
              />
            </div>
            <div className="flex flex-1 flex-col px-7 pt-8 md:px-10">
              <h2 id="scent-title" className="font-display text-3xl uppercase tracking-[0.14em] text-white">
                {l(product.name)}
              </h2>
              <p className="mt-1 font-editorial text-xl italic" style={{ color: product.accent }}>
                {l(product.tagline)}
              </p>
              <p className="mt-5 text-pretty text-[15px] leading-relaxed text-mist/70">{l(product.description)}</p>
              <p className="mt-9 text-[10px] uppercase tracking-[0.3em] text-mist-dim">{t(`collection.notes`)}</p>
              <ul className="mt-4 grid grid-cols-3 gap-4">
                {[`Top`, `Heart`, `Base`].map((tier) => (
                  <li key={tier}>
                    <span className="text-[9px] uppercase tracking-[0.28em] text-gold/80">{t(`note.${tier}`)}</span>
                    <div className="mt-3 flex items-end gap-1">
                      {notesOf(product)
                        .filter((n) => n.tier === tier)
                        .map((n) =>
                          NOTES[n.name] ? (
                            <img
                              key={n.name}
                              src={NOTES[n.name].src}
                              alt={l(NOTES[n.name].label)}
                              title={l(NOTES[n.name].label)}
                              className="feather h-16 w-16 object-contain drop-shadow-[0_8px_14px_rgb(0_0_0/.55)]"
                            />
                          ) : null,
                        )}
                    </div>
                  </li>
                ))}
              </ul>
              <div aria-hidden className="h-8 shrink-0" />
              <div className="sticky bottom-0 -mx-7 mt-auto flex flex-col gap-3 border-t border-gold/15 bg-night/95 px-7 pb-5 pt-5 backdrop-blur-md md:-mx-10 md:px-10">
                <p className="font-display text-2xl text-white">
                  {formatPrice(product.price)}
                  <span className="ms-3 align-middle text-[11px] uppercase tracking-[0.25em] text-mist-dim">
                    {t(`edp`)} · {product.volume}
                  </span>
                </p>
                <BuyButtons product={product} className="w-full" />
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
