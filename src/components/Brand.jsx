import { asset } from '../lib/catalog'

// The logo files are white silhouettes; the gold (or silver) foil is a gradient seen through them.
const FINISH = {
  gold: `linear-gradient(135deg, #8a6528 0%, #e9cf91 28%, #c79a4c 46%, #f6e2ad 62%, #a77a35 82%, #e3c582 100%)`,
  silver: `linear-gradient(135deg, #8d9299 0%, #f4f6f8 30%, #b9bec5 50%, #ffffff 65%, #9aa0a8 100%)`,
  ink: `#120d09`,
  ivory: `#efe6d8`,
}
const ASPECT = { mark: 807 / 1144, wordmark: 1493 / 327 }

function Foil({ src, aspect, finish, className, style, label }) {
  return (
    <span
      role={label ? `img` : undefined}
      aria-label={label}
      aria-hidden={!label || undefined}
      className={`inline-block ${className}`}
      style={{
        aspectRatio: aspect,
        background: FINISH[finish],
        WebkitMask: `url(${src}) center / contain no-repeat`,
        mask: `url(${src}) center / contain no-repeat`,
        ...style,
      }}
    />
  )
}

export function Mark({ finish = `gold`, className = `h-8`, label }) {
  return <Foil src={asset(`assets/brand/mark.png`)} aspect={ASPECT.mark} finish={finish} className={className} label={label} />
}

export function Wordmark({ finish = `gold`, className = `h-10` }) {
  return (
    <Foil
      src={asset(`assets/brand/wordmark.png`)}
      aspect={ASPECT.wordmark}
      finish={finish}
      className={className}
      label={`Hassaan Perfumes — حسان للعطور`}
    />
  )
}

export function Lockup({ finish = `gold`, className = `` }) {
  return (
    <span className={`inline-flex flex-col items-center gap-4 ${className}`}>
      <Mark finish={finish} className="h-24" />
      <Wordmark finish={finish} className="h-12" />
    </span>
  )
}

export function GoldRule({ className = `` }) {
  return (
    <span
      aria-hidden
      className={`block h-px w-16 bg-gradient-to-r from-transparent via-gold/70 to-transparent ${className}`}
    />
  )
}
