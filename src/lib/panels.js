import { useEffect, useRef } from 'react'

// Open panels push a history entry, so the phone's back button closes the top one.
const stack = []
let skipPops = 0
let pending = 0

if (typeof window !== `undefined`) {
  window.addEventListener(`popstate`, () => {
    if (skipPops > 0) {
      skipPops--
      return
    }
    stack.pop()?.close()
  })
}

export function useBackToClose(open, onClose) {
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    if (!open) return
    const entry = { close: () => closeRef.current() }
    stack.push(entry)
    if (pending > 0) pending--
    else history.pushState({ hassaanPanel: true }, ``)
    return () => {
      const i = stack.indexOf(entry)
      if (i < 0) return
      stack.splice(i, 1)
      pending++
      setTimeout(() => {
        if (pending > 0) {
          skipPops++
          history.go(-pending)
          pending = 0
        }
      }, 0)
    }
  }, [open])
}

// Escape closes, the page behind stops scrolling, focus moves in and comes back after.
export function useModal(open, onClose, focusRef, restoreFocus = true) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === `Escape` && onClose()
    const overflow = document.body.style.overflow
    const before = document.activeElement
    document.body.style.overflow = `hidden`
    window.addEventListener(`keydown`, onKey)
    focusRef.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener(`keydown`, onKey)
      if (restoreFocus) before?.focus()
    }
  }, [open, onClose])
}
