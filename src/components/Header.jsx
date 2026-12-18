import { AnimatePresence, motion } from 'motion/react'
import { useCart } from '../lib/cart'
import { HAS_STORE } from '../lib/catalog'
import { useI18n } from '../lib/i18n'
import { Mark } from './Brand'

export function Header() {
  const { count, open } = useCart()
  const { t, lang, setLang } = useI18n()
  return (
    <header className="pointer-events-none fixed inset-x-0 top-5 z-30 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className={`pointer-events-auto flex items-center gap-5 rounded-full border border-white/10 bg-ink/45 py-1.5 ps-5 text-[10px] uppercase tracking-[0.28em] text-mist/75 shadow-[inset_0_1px_0_rgb(255_255_255/.06)] backdrop-blur-xl md:gap-7 md:ps-7 ${HAS_STORE ? `pe-1.5` : `pe-4 md:pe-6`}`}
      >
        <a href="#shop" className="transition-colors hover:text-white">
          {t(`nav.shop`)}
        </a>
        <a href="#house" className="hidden transition-colors hover:text-white sm:block">
          {t(`nav.maison`)}
        </a>
        <button
          onClick={() => setLang(lang === `en` ? `ar` : `en`)}
          aria-label={t(`nav.otherLangLabel`)}
          lang={lang === `en` ? `ar` : `en`}
          className="cursor-pointer transition-colors hover:text-gold-light"
          style={{
            fontFamily: lang === `en` ? `Tajawal, sans-serif` : `Jost, sans-serif`,
            letterSpacing: lang === `en` ? 0 : undefined,
          }}
        >
          {t(`nav.otherLang`)}
        </button>
        <a href="#showcase" aria-label={t(`brand`)} className="px-1">
          <Mark className="h-8 w-auto" />
        </a>
        {HAS_STORE && (
          <button
            onClick={open}
            aria-label={`${t(`nav.bag`)} (${count})`}
            className="group flex cursor-pointer items-center gap-2.5 rounded-full bg-white/[0.06] py-2 ps-4 pe-2 transition-colors hover:bg-white/10 hover:text-white"
          >
            {t(`nav.bag`)}
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-gold-light/90 px-1.5 text-[10px] tabular-nums tracking-normal text-ink">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={count}
                  initial={{ y: -6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 6, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {count}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
        )}
      </nav>
    </header>
  )
}
