import { HAS_STORE } from '../lib/catalog'
import { useI18n } from '../lib/i18n'
import { GoldRule, Lockup } from './Brand'

export function Footer() {
  const { t } = useI18n()
  return (
    <footer className="relative mt-10 pb-12 pt-16 text-center">
      <GoldRule className="mx-auto w-full max-w-7xl via-gold/30" />
      <Lockup className="mt-14" />
      <p className="mt-6 font-editorial text-2xl italic text-mist/70">{t(`tagline`)}</p>
      <p className="mt-4 text-[11px] uppercase tracking-[0.35em] text-gold-light/80">{t(`location`)}</p>
      <p className="mt-10 text-[11px] uppercase tracking-[0.3em] text-mist-dim/60">
        © {new Date().getFullYear()} {t(`brand`)} · {t(`footer.rights`)}
      </p>
      {!HAS_STORE && <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-gold/50">{t(`preview`)}</p>}
    </footer>
  )
}
