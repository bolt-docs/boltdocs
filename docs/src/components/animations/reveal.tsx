import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import type { ReactNode } from 'react'
import './animations.css'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds to wait after the element enters the viewport. */
  delay?: number
  /** Vertical offset, in pixels, the content rises from. */
  y?: number
  /**
   * Animate the direct children one after another instead of the wrapper.
   * This is what makes a section read as one scene: the heading arrives,
   * then the cards, in reading order.
   */
  stagger?: boolean
  /** Seconds between children when `stagger` is on. */
  staggerAmount?: number
  /**
   * CSS selector for the elements to animate, resolved inside the wrapper.
   * Use it when the things that should cascade are nested (cards in a grid)
   * rather than direct children.
   */
  selector?: string
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Rises its content into place the first time it scrolls into view.
 *
 * The server renders the content as-is, so a reader without JavaScript sees
 * the page. The hidden initial state is only applied in the browser, and only
 * when the reader has not asked for reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  stagger = false,
  staggerAmount = 0.09,
  selector,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    const targets: gsap.TweenTarget = selector
      ? Array.from(el.querySelectorAll<HTMLElement>(selector))
      : stagger
        ? (Array.from(el.children) as HTMLElement[])
        : el
    if (Array.isArray(targets) && targets.length === 0) return

    gsap.set(targets, { opacity: 0, y })

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          gsap.to(targets, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: stagger || selector ? staggerAmount : 0,
            delay,
          })
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      gsap.killTweensOf(targets)
    }
  }, [delay, y, stagger, staggerAmount, selector])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
