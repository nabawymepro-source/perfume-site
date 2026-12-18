import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CHECKOUT_URL, useCart } from '../lib/cart'
import { HAS_STORE, stockOf } from '../lib/catalog'
import { useI18n } from '../lib/i18n'
import { Button } from './Button'

// «Coming soon» without a store, «Sold out» when out of stock, else Checkout now + Add to bag.
export function BuyButtons(props) {
  if (!HAS_STORE) return <Badge size={props.size} className={props.className} />
  if (stockOf(props.product.id)?.available === false)
    return <Badge label="soldOut" size={props.size} className={props.className} />
  return <Buy {...props} />
}

function Badge({ size = `md`, className = ``, label = `soon` }) {
  const { t } = useI18n()
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-gold/30 uppercase text-gold-light/90 ${size === `sm` ? `px-3.5 py-1.5 text-[9px] tracking-[0.22em]` : `px-5 py-2.5 text-[11px] tracking-[0.25em]`} ${className}`}
    >
      <span aria-hidden className="h-1 w-1 rounded-full bg-gold-light/80" />
      {t(label)}
    </span>
  )
}

function Buy({ product, size = `md`, className = `` }) {
  const { add, checkout } = useCart()
  const { t, l } = useI18n()
  const [added, setAdded] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!added) return
    const id = setTimeout(() => setAdded(false), 1600)
    return () => clearTimeout(id)
  }, [added])

  return (
    <div className={`flex flex-col items-stretch gap-2 ${className}`}>
      <Button
        size={size}
        variant="solid"
        className="w-full"
        disabled={leaving}
        onClick={() => {
          if (CHECKOUT_URL) setLeaving(true)
          add(product.id)
          checkout()
        }}
        aria-label={`${t(`cart.checkoutNow`)} — ${l(product.name)}`}
      >
        {t(`cart.checkoutNow`)}
      </Button>
      <button
        type="button"
        onClick={() => {
          add(product.id)
          setAdded(true)
        }}
        className="cursor-pointer self-center py-1 text-[10px] uppercase tracking-[0.28em] text-mist-dim underline-offset-4 transition-colors hover:text-mist hover:underline"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={added ? `added` : `idle`}
            className="inline-block"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
          >
            {t(added ? `cart.added` : `cart.add`)}
          </motion.span>
        </AnimatePresence>
      </button>
      <span role="status" className="sr-only">
        {added ? `${l(product.name)} — ${t(`cart.added`)}` : ``}
      </span>
    </div>
  )
}
