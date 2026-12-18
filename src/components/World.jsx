import { WORLDS } from '../lib/catalog'
import { useI18n } from '../lib/i18n'

// A product's set: blurred wall above the horizon, a marble/stone floor in perspective below it.
export function World({ world, horizon = 60, blur = 22 }) {
  const w = WORLDS[world]
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden" style={{ background: w.base }}>
      <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ bottom: `${100 - horizon}%` }}>
        <div
          className="absolute -inset-8 bg-cover bg-center"
          style={{ backgroundImage: `url(${w.wall})`, filter: `blur(${blur}px) brightness(.6) saturate(1.15)` }}
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to bottom, transparent 35%, ${w.base}cc)` }}
        />
      </div>
      <div
        className="absolute inset-x-0 bottom-0 overflow-hidden [perspective:340px] [perspective-origin:50%_0%]"
        style={{ top: `${horizon}%` }}
      >
        <div
          className="absolute bottom-0 left-[-250%] h-[900%] w-[600%] origin-bottom [transform:rotateX(76deg)]"
          style={{ backgroundImage: `url(${w.floor})`, backgroundSize: `380px auto`, filter: w.floorGrade }}
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to bottom, ${w.base}66, transparent 35%, ${w.base}aa)` }}
        />
      </div>
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(45% 2% at 50% ${horizon}%, rgb(255 255 255 / .5), transparent), radial-gradient(70% 12% at 50% ${horizon}%, color-mix(in srgb, ${w.light} 35%, transparent), transparent)`,
        }}
      />
    </div>
  )
}

// Small thumbnail: the bottle standing in its world (bag lines).
export function BottleInWorld({ product, className = `` }) {
  const { l } = useI18n()
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <World world={product.world} />
      <img
        src={product.bottle.src}
        alt={l(product.name)}
        style={{ aspectRatio: product.bottle.aspect }}
        className="absolute left-1/2 top-[76%] h-[64%] w-auto max-w-none -translate-x-1/2 -translate-y-full object-contain"
      />
    </div>
  )
}
