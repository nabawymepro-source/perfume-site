import { motion } from 'motion/react'
import { NOTES } from '../lib/catalog'
import { useI18n } from '../lib/i18n'
import { EASE } from '../lib/motion'

// «N rare materials»: every ingredient of the six scents, gliding past on a gold line.
export function Materials({ products }) {
  const { t } = useI18n()
  const names = [...new Set(products.flatMap((p) => [...p.notes.top, ...p.notes.heart, ...p.notes.base]))].filter(
    (n) => NOTES[n],
  )
  const loop = [...names, ...names]
  return (
    <section id="materials" aria-labelledby="materials-title" className="relative overflow-hidden pb-6 pt-20 md:pb-10 md:pt-28">
      <motion.div
        className="mx-auto flex max-w-4xl items-center gap-4 px-5 md:gap-6"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: `-15%` }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/45 rtl:bg-gradient-to-l" />
        <h2
          id="materials-title"
          className="shrink-0 text-center font-display text-[13px] uppercase tracking-[0.34em] text-gold-light md:text-base"
        >
          <bdi>{t(`materials.title`).replace(`{n}`, String(names.length))}</bdi>
        </h2>
        <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/45 rtl:bg-gradient-to-r" />
      </motion.div>
      <motion.div
        aria-hidden
        dir="ltr"
        className="relative mt-10 md:mt-14"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: `-10%` }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        <div className="pb-8 [mask-image:linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent)] md:pb-12">
          <div
            className="ambient flex w-max items-end ps-[calc(var(--u)*0.3)] [--u:2.9rem] sm:[--u:3.5rem] md:[--u:4.2rem] lg:[--u:4.8rem]"
            style={{ animation: `hassaan-marquee ${names.length * 3}s linear infinite` }}
          >
            {loop.map((name, i) => {
              const n = NOTES[name]
              const r = Math.sqrt(n.aspect)
              return (
                <span
                  key={`${name}-${i}`}
                  className="relative -ms-[calc(var(--u)*0.3)] block shrink-0"
                  style={{
                    width: `calc(var(--u) * ${Math.min(1.6, r).toFixed(3)})`,
                    height: `calc(var(--u) / ${Math.max(0.62, r).toFixed(3)})`,
                    zIndex: i % 2 ? 1 : 2,
                  }}
                >
                  <img
                    src={n.src}
                    alt=""
                    draggable={false}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full select-none object-contain object-bottom"
                  />
                  <img
                    src={n.src}
                    alt=""
                    draggable={false}
                    loading="lazy"
                    className="absolute left-0 top-full h-full w-full -scale-y-100 select-none object-contain object-bottom opacity-20 [mask-image:linear-gradient(to_top,#000,transparent_45%)]"
                  />
                </span>
              )
            })}
          </div>
        </div>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-8 h-px md:bottom-12 bg-[linear-gradient(90deg,transparent,rgb(199_154_76/.55)_20%,rgb(233_207_145/.8)_50%,rgb(199_154_76/.55)_80%,transparent)]"
        />
      </motion.div>
    </section>
  )
}
