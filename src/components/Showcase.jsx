import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { WORLDS, arrangeNotes, asset } from '../lib/catalog'
import { useI18n } from '../lib/i18n'
import { EASE, EASE_IN, useCalm } from '../lib/motion'

const NOTE_SPRING = { type: `spring`, stiffness: 80, damping: 15, mass: 0.9 }
const AUTOPLAY_MS = 9000

// Mouse parallax: a layer moves `depth` px per half screen of mouse travel.
function useParallax(mx, my, depth) {
  return {
    x: useTransform(mx, (v) => v * depth),
    y: useTransform(my, (v) => v * depth * 0.6),
  }
}

export function Showcase({ products, carousel, onDiscover }) {
  const { index, direction, next, prev, goTo } = carousel
  const { t, l, dir } = useI18n()
  const calm = useCalm()
  const product = products[index]
  const world = WORLDS[product.world]
  const ref = useRef(null)
  const [box, setBox] = useState({ H: 420, floor: 0.74, w: 1200, h: 800 })

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      const small = w < 1024
      setBox({
        w,
        h,
        floor: small ? 0.6 : 0.76,
        H: Math.round(Math.min(h * (small ? 0.34 : 0.52), w * (small ? 0.5 : 0.32))),
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const H = box.H
  const [touched, setTouched] = useState(false)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    if (touched || hover || calm) return
    const id = setTimeout(next, AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [index, touched, hover, calm, next])

  const byUser = (fn) => () => {
    setTouched(true)
    fn()
  }

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 50, damping: 20 })
  const my = useSpring(rawY, { stiffness: 50, damping: 20 })
  const wallP = useParallax(mx, my, -14)
  const nameP = useParallax(mx, my, 26)
  const sceneP = useParallax(mx, my, -9)
  const smokeP = useParallax(mx, my, 12)

  const onPointerMove = (e) => {
    if (calm || e.pointerType !== `mouse`) return
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - r.left) / r.width - 0.5)
    rawY.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onPanEnd = (_, info) => {
    if (Math.abs(info.offset.x) < 60 && Math.abs(info.velocity.x) < 400) return
    setTouched(true)
    if (info.offset.x < 0 === (dir === `ltr`)) next()
    else prev()
  }
  const onKeyDown = (e) => {
    if (e.key === `ArrowRight`) {
      e.preventDefault()
      byUser(dir === `ltr` ? next : prev)()
    }
    if (e.key === `ArrowLeft`) {
      e.preventDefault()
      byUser(dir === `ltr` ? prev : next)()
    }
  }

  const floorY = box.h * box.floor

  return (
    <motion.section
      ref={ref}
      id="showcase"
      aria-roledescription="carousel"
      aria-label={t(`hero.label`)}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerMove={onPointerMove}
      onPanEnd={onPanEnd}
      className="relative isolate h-[100dvh] min-h-[640px] touch-pan-y overflow-hidden bg-ink outline-none"
    >
      <h1 className="sr-only">{t(`brand`)}</h1>

      {/* The world's wall, blurred, cross-fading between scents. */}
      <motion.div aria-hidden className="absolute -inset-10" style={wallP}>
        <AnimatePresence initial={false}>
          <motion.div
            key={product.world}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: EASE }}
            style={{ background: world.base }}
          >
            <div
              className="absolute inset-0 scale-110 bg-cover bg-center"
              style={{ backgroundImage: `url(${world.wall})`, filter: `blur(44px) brightness(.5) saturate(1.2)` }}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,transparent,rgb(11_9_7/.82))]"
      />

      {/* The scent's name, huge and outlined, behind the bottle. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 hidden md:block"
        style={{ ...nameP, top: floorY - H * 0.98 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={product.id}
            className="whitespace-nowrap text-center font-display uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgb(233_207_145/.28)]"
            style={{ fontSize: Math.min(210, (box.w * 0.92) / (Math.max(6, l(product.name).length) * 0.82)) }}
            initial={{ opacity: 0, letterSpacing: `0.32em`, filter: `blur(10px)` }}
            animate={{
              opacity: 1,
              letterSpacing: `0.08em`,
              filter: `blur(0px)`,
              transition: { duration: 1.6, ease: EASE },
            }}
            exit={{ opacity: 0, filter: `blur(8px)`, transition: { duration: 0.5 } }}
          >
            {l(product.name)}
          </motion.p>
        </AnimatePresence>
      </motion.div>

      {/* Floor: a glossy dark plane under the horizon, with a thin line of light. */}
      <div aria-hidden className="absolute inset-x-0 bottom-0" style={{ top: floorY }}>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(255_255_255/.06),transparent_30%),linear-gradient(to_bottom,rgb(11_9_7/.55),rgb(11_9_7))]" />
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 h-px"
        style={{
          top: floorY,
          background: `linear-gradient(90deg, transparent, color-mix(in srgb, ${world.light} 55%, transparent) 50%, transparent)`,
        }}
      />

      {/* Warm glow behind the bottle; brighter while hovered. */}
      <div
        aria-hidden
        className="ambient absolute left-1/2 -translate-x-1/2 rounded-full blur-3xl transition-[background] duration-1000"
        style={{
          top: floorY - H * 0.95,
          width: H * 1.5,
          height: H * 1.2,
          background: `radial-gradient(closest-side, color-mix(in srgb, ${world.light} ${hover ? 38 : 26}%, transparent), transparent)`,
          animation: `hassaan-glow 7s cubic-bezier(.45,0,.55,1) infinite`,
        }}
      />

      {/* Smoke rising from the bottle. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2"
        style={{ ...smokeP, top: floorY - H * 1.75, width: H * 1.1, height: H * 1.5, marginLeft: -H * 0.55 }}
      >
        {[0, 1, 2].map((i) => (
          <img
            key={i}
            src={asset(`assets/fx/smoke-2.avif`)}
            alt=""
            className="ambient absolute inset-0 h-full w-full object-contain mix-blend-screen [mask-image:radial-gradient(closest-side,#000_45%,transparent)]"
            style={{
              filter: `grayscale(1) sepia(.45) contrast(1.7) brightness(.85)`,
              animation: `${i % 2 ? `hassaan-rise-alt` : `hassaan-rise`} ${11 + i * 2}s cubic-bezier(.4,0,.2,1) ${-i * 4}s infinite`,
              opacity: 0,
            }}
          />
        ))}
      </motion.div>
      <img
        aria-hidden
        src={asset(`assets/fx/smoke-1.avif`)}
        alt=""
        className="ambient pointer-events-none absolute inset-x-0 mx-auto w-[110%] max-w-none object-cover mix-blend-screen [mask-image:radial-gradient(closest-side,#000_35%,transparent)]"
        style={{
          top: floorY - H * 0.9,
          height: H * 0.9,
          filter: `grayscale(1) sepia(.35) contrast(1.6) brightness(.6)`,
          animation: `hassaan-drift 18s cubic-bezier(.45,0,.55,1) infinite`,
        }}
      />

      {/* The scent's ingredients: they fly out of the bottle into place, and back in when it changes. */}
      <motion.div className="pointer-events-none absolute inset-0" style={sceneP}>
        <AnimatePresence initial={false}>
          {arrangeNotes(product.bundle, product.bottle.aspect, H).map(({ slot, note, h, w, x }, i) => {
            if (!note) return null
            const flip = dir === `rtl` ? -1 : 1
            const nx = x * flip
            const rot = slot.r * slot.side * flip
            const s = Math.min(1, (product.bottle.aspect * H * 0.7) / w, (H * 0.6) / h)
            const tucked = { x: -nx, y: -(H * 0.45 - (h * s) / 2), scale: s, rotate: 0 }
            const delay = calm ? 0 : 0.75 + i * 0.07
            return (
              <motion.div
                key={`${product.id}:${note.src}`}
                className="absolute origin-bottom"
                style={{ left: `calc(50% + ${nx - w / 2}px)`, bottom: box.h - floorY, height: h, width: w }}
                initial={{ ...tucked, opacity: 0 }}
                animate={{
                  x: 0,
                  y: 0,
                  scale: 1,
                  rotate: rot,
                  opacity: 1,
                  transition: { ...NOTE_SPRING, delay, opacity: { duration: 0.15, delay } },
                }}
                exit={{
                  ...tucked,
                  opacity: 0,
                  transition: {
                    duration: 0.45,
                    ease: EASE_IN,
                    delay: (5 - i) * 0.03,
                    opacity: { duration: 0.1, delay: 0.42 + (5 - i) * 0.03 },
                  },
                }}
              >
                <div
                  className="relative h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(.32,.72,0,1)]"
                  style={{ transform: hover ? `translate3d(${nx * 0.06}px, 0, 0)` : `translate3d(0,0,0)` }}
                >
                  <span
                    aria-hidden
                    className="absolute left-[8%] right-[8%] rounded-[50%] bg-black/70 blur-[6px]"
                    style={{ bottom: -H * 0.015, height: H * 0.035 }}
                  />
                  <img
                    src={note.src}
                    alt=""
                    draggable={false}
                    className={`ambient relative h-full w-full origin-bottom select-none object-contain object-bottom ${slot.row === `back` ? `feather` : ``}`}
                    style={
                      slot.row === `back`
                        ? { animation: `hassaan-lean ${8 + i}s cubic-bezier(.45,0,.55,1) ${-i * 1.7}s infinite` }
                        : undefined
                    }
                  />
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {/* The bottle, with its reflection on the floor. Click opens the scent. */}
      <motion.div
        className="absolute left-1/2"
        style={{
          ...sceneP,
          top: floorY - H,
          height: H,
          width: H * product.bottle.aspect,
          marginLeft: (-H * product.bottle.aspect) / 2,
        }}
      >
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.button
            key={product.id}
            type="button"
            onClick={() => onDiscover(index)}
            onPointerEnter={(e) => e.pointerType === `mouse` && setHover(true)}
            onPointerLeave={() => setHover(false)}
            aria-label={`${t(`hero.discover`)} — ${l(product.name)}`}
            className="absolute inset-0 cursor-pointer outline-none"
            initial={{ y: H * 0.08, opacity: 0, scale: 0.96 }}
            animate={{
              y: 0,
              opacity: 1,
              scale: hover ? 1.02 : 1,
              transition: {
                duration: 1.1,
                delay: calm ? 0 : 0.3,
                ease: EASE,
                opacity: { duration: 0.45, delay: calm ? 0 : 0.3 },
              },
            }}
            exit={{ y: -H * 0.04, opacity: 0, transition: { duration: 0.4, delay: 0.5, ease: EASE_IN } }}
          >
            <span
              aria-hidden
              className="absolute -bottom-[2%] left-[2%] right-[2%] h-[5%] rounded-[50%] bg-black/70 blur-md"
            />
            <img
              src={product.bottle.src}
              alt={l(product.name)}
              draggable={false}
              className="relative block h-full w-full select-none object-contain object-bottom"
            />
            <img
              src={product.bottle.src}
              alt=""
              aria-hidden
              draggable={false}
              className="absolute left-0 top-full block h-full w-full -scale-y-100 select-none object-contain object-bottom opacity-30 [mask-image:linear-gradient(to_top,#000,transparent_38%)]"
            />
          </motion.button>
        </AnimatePresence>
      </motion.div>

      {/* Bottom bar: name and story, the bottle index, and the arrows with «Discover the scent». */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-6 md:px-12 md:pb-10">
        <div className="mx-auto grid max-w-7xl items-end gap-4 lg:grid-cols-[1fr_auto_1fr] md:gap-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={product.id}
              className="pointer-events-auto text-center lg:text-start"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.9, delay: calm ? 0 : 0.6, ease: EASE } }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.3 } }}
            >
              <p className="hidden font-display text-[11px] tabular-nums tracking-[0.3em] text-gold/80 md:block">
                {String(index + 1).padStart(2, `0`)}{' '}
                <span className="text-mist/30">— {String(products.length).padStart(2, `0`)}</span>
              </p>
              <h2 className="text-balance font-display text-xl uppercase tracking-[0.14em] text-white md:mt-3 md:text-3xl md:tracking-[0.16em]">
                {l(product.name)}
              </h2>
              <p className="mt-1 font-editorial text-lg italic text-gold-light/90 md:text-xl">{l(product.tagline)}</p>
              <p className="mx-auto mt-3 hidden max-w-[40ch] text-pretty text-sm leading-relaxed text-mist/60 md:block lg:mx-0">
                {l(product.description)}
              </p>
            </motion.div>
          </AnimatePresence>

          <nav
            aria-label={t(`hero.index`)}
            className="pointer-events-auto order-last flex items-end justify-center gap-3 md:gap-5 lg:order-none"
          >
            {products.map((p, i) => {
              const on = i === index
              return (
                <button
                  key={p.id}
                  onClick={byUser(() => goTo(i))}
                  aria-label={l(p.name)}
                  aria-current={on}
                  className="group relative flex h-12 w-9 cursor-pointer items-end justify-center md:h-20 md:w-12"
                >
                  <img
                    src={p.bottle.src}
                    alt=""
                    className={`max-h-full w-auto object-contain transition-all duration-700 ease-[cubic-bezier(.32,.72,0,1)] ${on ? `h-full opacity-100` : `h-[78%] opacity-40 grayscale group-hover:h-[88%] group-hover:opacity-80 group-hover:grayscale-0`}`}
                  />
                  <span
                    className={`absolute -bottom-2.5 left-1/2 h-px -translate-x-1/2 bg-gold-light transition-all duration-700 ease-[cubic-bezier(.32,.72,0,1)] ${on ? `w-6 opacity-100` : `w-0 opacity-0`}`}
                  />
                </button>
              )
            })}
          </nav>

          <div className="pointer-events-auto flex items-center justify-center gap-3 lg:justify-end">
            <Arrow label={t(`hero.prev`)} onClick={byUser(prev)} flip={dir === `ltr`} />
            <button
              onClick={() => onDiscover(index)}
              className="group flex cursor-pointer items-center gap-3 rounded-full border border-gold/30 bg-ink/40 py-1 ps-5 pe-1 text-[10px] uppercase tracking-[0.22em] text-mist backdrop-blur-md md:py-1.5 md:ps-6 md:pe-1.5 md:text-[11px] md:tracking-[0.25em] transition-all duration-500 ease-[cubic-bezier(.32,.72,0,1)] hover:border-gold-light/70 hover:text-white active:scale-[0.98]"
            >
              {t(`hero.discover`)}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-light/90 text-ink md:h-9 md:w-9 transition-transform duration-500 ease-[cubic-bezier(.32,.72,0,1)] group-hover:scale-105 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                <span className={dir === `rtl` ? `rotate-180` : ``}>→</span>
              </span>
            </button>
            <Arrow label={t(`hero.next`)} onClick={byUser(next)} flip={dir === `rtl`} />
          </div>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {`${l(product.name)}, ${index + 1} ${t(`hero.of`)} ${products.length}`}
      </p>
    </motion.section>
  )
}

function Arrow({ label, onClick, flip }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/10 text-sm text-mist/70 transition-all duration-500 ease-[cubic-bezier(.32,.72,0,1)] hover:border-gold-light/60 hover:text-gold-light active:scale-95 md:flex"
    >
      <span className={flip ? `rotate-180` : ``}>→</span>
    </button>
  )
}
