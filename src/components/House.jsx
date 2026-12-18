import { useCallback, useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { CHECKOUT_URL, useCart } from '../lib/cart'
import { HAS_STORE, PRODUCTS, SHOW_PRICES, isAvailable, productById } from '../lib/catalog'
import { useI18n } from '../lib/i18n'
import { EASE } from '../lib/motion'
import { Mark } from './Brand'
import { Button } from './Button'
import { SidePanel } from './SidePanel'

const GOLD_BG = `radial-gradient(70% 70% at 50% 60%, #5a4022, #120c07)`
const BLACK_BG = `radial-gradient(70% 70% at 50% 60%, #3a3f48, #0b0c0f)`

const CARDS = [
  {
    key: `gold`,
    title: `coll.gold`,
    sub: `coll.goldSub`,
    bg: `radial-gradient(75% 65% at 50% 62%, #6b4a22 0%, #2a1b0d 55%, #0e0906 100%)`,
    ids: [`musk`, `royal-oud`, `bliss`],
    place: ``,
  },
  {
    key: `black`,
    title: `coll.silver`,
    sub: `coll.silverSub`,
    bg: `radial-gradient(75% 65% at 50% 62%, #4a505b 0%, #1a1d22 55%, #08090b 100%)`,
    ids: [`elite`, `veron`, `majestic`],
    place: ``,
  },
  {
    key: `gift`,
    title: `gift.card`,
    sub: `gift.cardSub`,
    bg: `linear-gradient(90deg, #2a1b0d 0%, #120d09 50%, #15181c 100%)`,
    ids: [`royal-oud`, `veron`],
    place: `md:col-span-2`,
  },
]

export function House({ onOpenProduct }) {
  const { t } = useI18n()
  const [panel, setPanel] = useState(null)
  const close = useCallback(() => setPanel(null), [])
  return (
    <section id="house" aria-labelledby="house-title" className="relative overflow-hidden py-24 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:gap-20 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 32, filter: `blur(8px)` }}
          whileInView={{ opacity: 1, y: 0, filter: `blur(0px)` }}
          viewport={{ once: true, margin: `-15%` }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div className="flex items-center gap-4">
            <Mark className="h-10" />
            <span className="rounded-full border border-gold/25 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-gold-light/90">
              {t(`house.eyebrow`)}
            </span>
          </div>
          <h2 id="house-title" className="mt-8 font-editorial text-5xl leading-[1.02] text-white md:text-7xl">
            {t(`tagline`)}
          </h2>
          <p className="mt-8 max-w-[46ch] text-pretty text-[15px] leading-relaxed text-mist/70">{t(`story.p1`)}</p>
          <p className="mt-4 max-w-[46ch] text-pretty text-[15px] leading-relaxed text-mist/70">{t(`story.p2`)}</p>
        </motion.div>
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0">
          {CARDS.map((card, n) => (
            <motion.figure
              key={card.key}
              className={`w-[72%] shrink-0 snap-center md:w-auto ${card.place}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: `-10%` }}
              transition={{ duration: 1.1, delay: 0.12 * n, ease: EASE }}
            >
              <button
                type="button"
                onClick={() => setPanel(card.key)}
                className="group block w-full cursor-pointer rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-1.5 text-start shadow-[0_40px_80px_-30px_rgb(0_0_0/.9)] transition-colors hover:border-gold/40"
                aria-label={t(card.title)}
              >
                <span
                  className={`relative block aspect-[4/5] overflow-hidden rounded-[calc(1.4rem-0.375rem)] ${card.key === `gift` ? `md:aspect-[2/1]` : ``}`}
                  style={{ background: card.bg }}
                >
                  <span className="absolute inset-x-0 bottom-[12%] top-[14%] flex items-end justify-center">
                    {card.ids.map((id, i) => {
                      const p = productById(id)
                      if (!p) return null
                      const middle = card.ids.length === 3 && i === 1
                      return (
                        <img
                          key={id}
                          src={p.bottle.src}
                          alt=""
                          style={{ aspectRatio: p.bottle.aspect }}
                          className={`w-auto object-contain drop-shadow-[0_18px_22px_rgb(0_0_0/.6)] transition-transform duration-700 ease-[var(--ease-silk)] group-hover:-translate-y-1 ${middle ? `relative z-10 -mx-[5%] h-full` : card.ids.length === 3 ? `h-[78%]` : `mx-[2%] h-[92%]`}`}
                          loading="lazy"
                        />
                      )
                    })}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-3 end-3 rounded-full border border-white/20 bg-ink/50 px-3 py-1 text-[9px] uppercase tracking-[0.25em] text-mist/90 backdrop-blur-md transition-colors group-hover:border-gold-light/60 group-hover:text-gold-light">
                    {card.key === `gift` ? t(`gift.card`) : t(`coll.open`)}
                  </span>
                </span>
              </button>
              <figcaption className="mt-3 px-1">
                <span className="block font-display text-xs uppercase tracking-[0.22em] text-gold-light/85">
                  {t(card.title)}
                </span>
                <span className="mt-1 block text-[11px] text-mist/55">{t(card.sub)}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
      <CollectionPanel line={panel === `gold` || panel === `black` ? panel : null} onClose={close} onOpenProduct={onOpenProduct} />
      <GiftPanel open={panel === `gift`} onClose={close} />
    </section>
  )
}

function CollectionPanel({ line, onClose, onOpenProduct }) {
  const { t, l, formatPrice } = useI18n()
  const { add, checkout } = useCart()
  const [busy, setBusy] = useState(false)
  const all = line ? PRODUCTS.filter((p) => p.line === line) : []
  const buyable = all.filter(isAvailable)
  const total = buyable.reduce((n, p) => n + p.price, 0)
  useEffect(() => setBusy(false), [line])
  return (
    <SidePanel
      open={!!line}
      title={t(line === `black` ? `coll.silver` : `coll.gold`)}
      onClose={onClose}
      footer={
        HAS_STORE && buyable.length > 0 ? (
          <div className="flex flex-col gap-3">
            {SHOW_PRICES && (
              <p className="flex items-baseline justify-between text-mist/80">
                <span className="text-[11px] uppercase tracking-[0.25em]">{t(`gift.total`)}</span>
                <span className="font-display text-2xl text-white">{formatPrice(total)}</span>
              </p>
            )}
            <Button
              variant="solid"
              className="w-full"
              disabled={busy}
              onClick={() => {
                if (CHECKOUT_URL) setBusy(true)
                buyable.forEach((p) => add(p.id))
                checkout()
              }}
            >
              {t(`coll.buySet`)}
            </Button>
          </div>
        ) : null
      }
    >
      <p className="text-[13px] leading-relaxed text-mist/60">{t(line === `black` ? `coll.silverSub` : `coll.goldSub`)}</p>
      <ul className="mt-6 flex flex-col gap-4">
        {all.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => onOpenProduct(PRODUCTS.indexOf(p))}
              className="group flex w-full cursor-pointer items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-start transition-colors hover:border-gold/40 hover:bg-white/[0.06]"
            >
              <span
                className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl"
                style={{ background: line === `black` ? BLACK_BG : GOLD_BG }}
              >
                <img
                  src={p.bottle.src}
                  alt=""
                  style={{ aspectRatio: p.bottle.aspect }}
                  className="absolute bottom-2 left-1/2 h-[84%] w-auto max-w-none -translate-x-1/2 object-contain transition-transform duration-700 group-hover:scale-105"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg uppercase tracking-[0.14em] text-white">{l(p.name)}</span>
                <span className="mt-1 block font-editorial text-[15px] italic" style={{ color: p.accent }}>
                  {l(p.tagline)}
                </span>
                {SHOW_PRICES && <span className="mt-2 block text-[13px] text-mist/70">{formatPrice(p.price)}</span>}
              </span>
              <span className="shrink-0 text-[10px] uppercase tracking-[0.25em] text-gold-light/80 transition-colors group-hover:text-gold-light">
                {t(`coll.discover`)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </SidePanel>
  )
}

function GiftPanel({ open, onClose }) {
  const { t, l, formatPrice } = useI18n()
  const { add, checkout } = useCart()
  const [picked, setPicked] = useState([])
  const [message, setMessage] = useState(``)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    if (open) setBusy(false)
  }, [open])
  const chosen = PRODUCTS.filter((p) => picked.includes(p.id))
  const total = chosen.reduce((n, p) => n + p.price, 0)
  const toggle = (id) => setPicked((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  const enough = chosen.length >= 2
  return (
    <SidePanel
      open={open}
      title={t(`gift.title`)}
      onClose={onClose}
      footer={
        HAS_STORE ? (
          <div className="flex flex-col gap-3">
            <p className="flex items-baseline justify-between text-mist/80">
              <span className="text-[11px] uppercase tracking-[0.25em]">
                {chosen.length} {t(`gift.selected`)}
              </span>
              {SHOW_PRICES && <span className="font-display text-2xl text-white">{formatPrice(total)}</span>}
            </p>
            <Button
              variant="solid"
              className="w-full"
              disabled={!enough || busy}
              onClick={() => {
                if (CHECKOUT_URL) setBusy(true)
                chosen.forEach((p) => add(p.id))
                const names = chosen.map((p) => l(p.name)).join(` + `)
                checkout(`GIFT: ${names}${message.trim() ? `\nMessage: ${message.trim()}` : ``}`)
              }}
            >
              {t(enough ? `gift.checkout` : `gift.min`)}
            </Button>
          </div>
        ) : null
      }
    >
      <p className="text-[13px] leading-relaxed text-mist/60">{t(`gift.intro`)}</p>
      {[`gold`, `black`].map((line) => (
        <div key={line} className="mt-7">
          <p className="text-[10px] uppercase tracking-[0.3em] text-mist-dim">
            {t(line === `black` ? `coll.silver` : `coll.gold`)}
          </p>
          <ul className="mt-3 grid grid-cols-3 gap-3">
            {PRODUCTS.filter((p) => p.line === line).map((p) => {
              const on = picked.includes(p.id)
              const ok = isAvailable(p)
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    disabled={!ok}
                    aria-pressed={on}
                    onClick={() => toggle(p.id)}
                    className={`relative flex w-full cursor-pointer flex-col items-center rounded-2xl border p-2 pb-3 transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${on ? `border-gold-light/80 bg-gold/10` : `border-white/10 bg-white/[0.03] hover:border-gold/40`}`}
                  >
                    <span
                      className="relative block h-28 w-full overflow-hidden rounded-xl"
                      style={{ background: line === `black` ? BLACK_BG : GOLD_BG }}
                    >
                      <img
                        src={p.bottle.src}
                        alt=""
                        style={{ aspectRatio: p.bottle.aspect }}
                        className="absolute bottom-1.5 left-1/2 h-[86%] w-auto max-w-none -translate-x-1/2 object-contain"
                      />
                    </span>
                    <span className="mt-2 font-display text-[12px] uppercase tracking-[0.14em] text-white">{l(p.name)}</span>
                    {SHOW_PRICES && <span className="mt-0.5 text-[11px] text-mist/60">{formatPrice(p.price)}</span>}
                    <span
                      aria-hidden
                      className={`absolute end-2 top-2 grid h-6 w-6 place-items-center rounded-full border text-[12px] transition-colors ${on ? `border-gold-light bg-gold-light text-ink` : `border-white/30 bg-ink/50 text-transparent`}`}
                    >
                      ✓
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
      <label className="mt-8 block">
        <span className="text-[10px] uppercase tracking-[0.3em] text-mist-dim">{t(`gift.note`)}</span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value.slice(0, 300))}
          rows={3}
          placeholder={t(`gift.notePh`)}
          className="mt-3 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[14px] text-mist placeholder:text-mist/30 focus:border-gold/50 focus:outline-none"
        />
      </label>
    </SidePanel>
  )
}
