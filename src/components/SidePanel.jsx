import { useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useI18n } from '../lib/i18n'
import { EASE, EASE_IN } from '../lib/motion'
import { useBackToClose, useModal } from '../lib/panels'

// A sheet that slides in from the end edge, over a dimmed page (collections, gift builder).
export function SidePanel({ open, title, onClose, children, footer }) {
  const { t, dir } = useI18n()
  const closeRef = useRef(null)
  useBackToClose(open, onClose)
  useModal(open, onClose, closeRef, false)
  const off = dir === `rtl` ? `-100%` : `100%`
  return (
    <AnimatePresence>
      {open && (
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
            aria-label={title}
            className="fixed inset-y-0 end-0 z-50 flex w-full max-w-xl flex-col bg-night"
            initial={{ x: off }}
            animate={{ x: 0, transition: { duration: 0.8, ease: EASE } }}
            exit={{ x: off, transition: { duration: 0.5, ease: EASE_IN } }}
          >
            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-gold/15 px-7 py-5 md:px-10">
              <h2 className="font-display text-xl uppercase tracking-[0.16em] text-white md:text-2xl">{title}</h2>
              <button
                ref={closeRef}
                onClick={onClose}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-ink/60 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-mist/90 transition-colors hover:text-white"
              >
                <span aria-hidden className="text-sm leading-none">
                  ✕
                </span>
                {t(`cart.close`)}
              </button>
            </header>
            <div className="flex-1 overflow-y-auto px-7 py-6 md:px-10">{children}</div>
            {footer && (
              <div className="shrink-0 border-t border-gold/15 bg-night/95 px-7 pb-6 pt-5 md:px-10">{footer}</div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
