import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'
import { productById, stockOf } from './catalog'
import { OPEN_CART } from './route'

const MAX_QTY = 10
const CART_KEY = `hassaan.cart.v1`

const maxFor = (id) => {
  const s = stockOf(id)
  if (s && !s.available) return 0
  return s && s.inventory !== null ? Math.max(0, Math.min(MAX_QTY, s.inventory)) : MAX_QTY
}

function reducer(state, action) {
  switch (action.type) {
    case `add`: {
      const qty = action.qty ?? 1
      const line = state.lines.find((l) => l.id === action.id)
      const max = maxFor(action.id)
      if (max === 0) return state
      const lines = line
        ? state.lines.map((l) => (l.id === action.id ? { ...l, qty: Math.min(max, l.qty + qty) } : l))
        : [...state.lines, { id: action.id, qty: Math.min(max, qty) }]
      return { ...state, lines }
    }
    case `remove`:
      return { ...state, lines: state.lines.filter((l) => l.id !== action.id) }
    case `setQty`:
      return action.qty <= 0
        ? reducer(state, { type: `remove`, id: action.id })
        : {
            ...state,
            lines: state.lines.map((l) =>
              l.id === action.id ? { ...l, qty: Math.max(1, Math.min(maxFor(l.id), action.qty)) } : l,
            ),
          }
    case `clear`:
      return { ...state, lines: [] }
    case `open`:
      return { ...state, isOpen: true }
    case `close`:
      return { ...state, isOpen: false }
  }
  return state
}

function savedLines() {
  try {
    const raw = localStorage.getItem(CART_KEY)
    return (raw ? JSON.parse(raw) : []).filter((l) => productById(l.id) && l.qty > 0)
  } catch {
    return []
  }
}

const CartContext = createContext(null)

// The bag lives on this device (localStorage). Checkout is not wired to a payment
// provider in this clone: set CHECKOUT_URL to send the buyer to a real checkout.
export const CHECKOUT_URL = null

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({ lines: savedLines(), isOpen: OPEN_CART }))

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.lines))
    } catch {}
  }, [state.lines])

  const checkout = useCallback(
    async (note) => {
      if (!CHECKOUT_URL) {
        // No checkout here: show the bag instead of leaving the page.
        console.info(`checkout`, state.lines, note)
        return dispatch({ type: `open` })
      }
      await new Promise((r) => setTimeout(r, 450))
      window.location.href = CHECKOUT_URL
    },
    [state.lines],
  )

  const value = useMemo(() => {
    const lines = state.lines.flatMap((l) => {
      const product = productById(l.id)
      return product ? [{ ...l, product, lineTotal: product.price * l.qty }] : []
    })
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.lineTotal, 0),
      isOpen: state.isOpen,
      add: (id, qty) => dispatch({ type: `add`, id, qty }),
      remove: (id) => dispatch({ type: `remove`, id }),
      setQty: (id, qty) => dispatch({ type: `setQty`, id, qty }),
      clear: () => dispatch({ type: `clear` }),
      open: () => dispatch({ type: `open` }),
      close: () => dispatch({ type: `close` }),
      checkout,
    }
  }, [state, checkout])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw Error(`useCart must be used inside <CartProvider>`)
  return ctx
}
