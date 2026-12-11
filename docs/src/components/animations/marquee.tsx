import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@bdocs/theme-neutral'
import './animations.css'

interface MarqueeProps {
  children: ReactNode
  className?: string
  /** Seconds for one full loop. Slower is calmer. */
  duration?: number
  /** Scrolls right-to-left by default; `reverse` goes the other way. */
  reverse?: boolean
  gap?: string
}

/**
 * An endless, pausable strip. Pure CSS: the track holds two identical copies
 * and translates by half its width, so there is no JavaScript to hydrate and
 * reduced-motion users get a static row.
 */
export function Marquee({
  children,
  className,
  duration = 40,
  reverse = false,
  gap = '2.5rem',
}: MarqueeProps) {
  const style = {
    '--marquee-duration': `${duration}s`,
    '--marquee-gap': gap,
  } as CSSProperties

  return (
    <div
      className={cn('marquee', className)}
      style={style}
      data-direction={reverse ? 'reverse' : undefined}
    >
      <div className="marquee__track">
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
