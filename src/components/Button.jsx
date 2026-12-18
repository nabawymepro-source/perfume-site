import { forwardRef } from 'react'
import { motion } from 'motion/react'
import { SPRING } from '../lib/motion'

const SIZES = {
  sm: `h-9 px-4 text-[11px]`,
  md: `h-11 px-6 text-xs`,
  lg: `h-13 px-8 text-[13px]`,
}
const VARIANTS = {
  glass: `glass border border-white/20 text-mist hover:bg-mist hover:text-ink hover:border-mist`,
  solid: `bg-mist text-ink hover:bg-white`,
  ghost: `text-mist-dim hover:text-mist`,
}

export const Button = forwardRef(function Button(
  { variant = `glass`, size = `md`, className = ``, children, ...rest },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.97 }}
      transition={SPRING.snappy}
      className={[
        `relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-full`,
        `uppercase tracking-[0.22em] transition-colors duration-500 ease-[var(--ease-silk)]`,
        `disabled:pointer-events-none disabled:opacity-40`,
        SIZES[size],
        VARIANTS[variant],
        className,
      ].join(` `)}
      {...rest}
    >
      {children}
    </motion.button>
  )
})
