import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { arrangeNotes } from '../lib/catalog'
import { useI18n } from '../lib/i18n'
import { EASE } from '../lib/motion'
import { World } from './World'

const FAMILIES = [`all`, `women`, `men`, `unisex`]

export function Shop({ products, onOpen }) {
  const { t } = useI18n()
  const [family, setFamily] = useState(`all`)
  const shown = products.map((p, i) => ({ p, i })).filter(({ p }) => family === `all` || p.family === family)
  return (
    <section id="shop" aria-labelledby="shop-title" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-12">
        <motion.header
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: `-15%` }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div>
            <span className="inline-block rounded-full border border-gold/25 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-gold-light/90">
              {t(`shop.eyebrow`)}
            </span>
            <h2
              id="shop-title"
              className="mt-5 font-display text-4xl uppercase leading-none tracking-[0.08em] text-white md:text-6xl"
            >
              {t(`shop.title`)}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-mist/60">{t(`shop.intro`)}</p>
          </div>
          <LayoutGroup>
            <div
              role="tablist"
              aria-label={t(`shop.eyebrow`)}
              className="-mx-5 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0"
            >
              {FAMILIES.map((f) => {
                const on = family === f
                return (
                  <button
                    key={f}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFamily(f)}
                    className={`relative shrink-0 cursor-pointer rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors duration-500 ${on ? `text-ink` : `text-mist/60 hover:text-white`}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="family-pill"
                        className="absolute inset-0 rounded-full bg-gold-light"
                        transition={{ type: `spring`, stiffness: 260, damping: 28 }}
                      />
                    )}
                    <span className="relative">{t(`family.${f}`)}</span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
        </motion.header>
        <motion.ul
          layout
          className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map(({ p, i }) => (
              <motion.li
                key={p.id}
                layout
                className="w-[72%] shrink-0 snap-center sm:w-[46%] md:w-auto"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <ProductCard product={p} onOpen={() => onOpen(i)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}

// The card's picture: the bottle on its floor with its six ingredients, sized to the card.
function CardScene({ product }) {
  const { l, dir } = useI18n()
  const ref = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const flip = dir === `rtl` ? -1 : 1
  const reach = Math.max(...arrangeNotes(product.bundle, product.bottle.aspect, 1).map((n) => Math.abs(n.x) + n.w / 2))
  const H = Math.min(size.h * 0.46, (size.w * 0.47) / reach)
  const floor = size.h * 0.26
  const notes = size.w ? arrangeNotes(product.bundle, product.bottle.aspect, H) : []
  return (
    <div ref={ref} className="absolute inset-0">
      {notes.map(({ slot, note, h, w, x }) => {
        if (!note) return null
        const nx = x * flip
        return (
          <div
            key={note.src}
            className="absolute origin-bottom"
            style={{
              left: `calc(50% + ${nx - w / 2}px)`,
              bottom: floor,
              width: w,
              height: h,
              transform: `rotate(${slot.r * slot.side * flip}deg)`,
            }}
          >
            <div
              className="relative h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(.32,.72,0,1)] group-hover:translate-x-[var(--dx)]"
              style={{ '--dx': `${nx * 0.08}px` }}
            >
              <span
                aria-hidden
                className="absolute left-[8%] right-[8%] rounded-[50%] bg-black/70 blur-[4px]"
                style={{ bottom: -H * 0.015, height: H * 0.035 }}
              />
              <img
                src={note.src}
                alt=""
                draggable={false}
                className={`relative h-full w-full select-none object-contain object-bottom ${slot.row === `back` ? `feather` : ``}`}
              />
            </div>
          </div>
        )
      })}
      <span
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2 rounded-[50%] bg-black/70 blur-[5px]"
        style={{ bottom: floor - H * 0.02, width: H * product.bottle.aspect, height: H * 0.05 }}
      />
      <img
        src={product.bottle.src}
        alt={l(product.name)}
        style={{ aspectRatio: product.bottle.aspect, height: H, bottom: floor }}
        className="absolute left-1/2 w-auto max-w-none -translate-x-1/2 object-contain"
      />
      <img
        src={product.bottle.src}
        alt=""
        aria-hidden
        style={{ aspectRatio: product.bottle.aspect, height: H, top: size.h - floor }}
        className="absolute left-1/2 w-auto max-w-none -translate-x-1/2 -scale-y-100 object-contain opacity-25 [mask-image:linear-gradient(to_top,#000,transparent_35%)]"
      />
    </div>
  )
}

function ProductCard({ product, onOpen }) {
  const { t, l } = useI18n()
  return (
    <article className="group flex h-full flex-col">
      <div className="rounded-[1.6rem] border border-white/8 bg-white/[0.03] p-1.5">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`${t(`shop.view`)} — ${l(product.name)}`}
          className="relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[calc(1.6rem-0.375rem)] shadow-[inset_0_1px_1px_rgb(255_255_255/.08)]"
        >
          <World world={product.world} horizon={74} blur={18} />
          <CardScene product={product} />
        </button>
      </div>
      <div className="flex flex-1 flex-col px-1 pt-4">
        <p className="text-[9px] uppercase tracking-[0.28em] text-gold/80">
          {t(`line.${product.line}`)} · {t(`family.${product.family}`)}
        </p>
        <h3 className="mt-1.5 font-display text-lg uppercase leading-tight tracking-[0.1em] text-white">
          {l(product.name)}
        </h3>
        <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-mist-dim">
          {t(`edp`)} · {product.volume}
        </p>
      </div>
    </article>
  )
}
