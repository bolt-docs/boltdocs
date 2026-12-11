import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import type { ReactNode } from 'react'
import './animations.css'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds to wait after the element enters the viewport. */
  delay?: number
  /** Vertical offset, in pixels, the element rises from. */
  y?: number
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Fades and lifts its children in the first time they scroll into view.
 *
 * The server renders the content as-is, so a reader without JavaScript sees
 * the page. The hidden initial state is only applied in the browser, and only
 * when the reader has not asked for reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    gsap.set(el, { opacity: 0, y })

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay,
          })
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      gsap.killTweensOf(el)
    }
  }, [delay, y])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
