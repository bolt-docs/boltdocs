import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface CounterProps {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

/**
 * A number that counts up once, after hydration.
 *
 * The server renders the final value, so the markup is identical on both sides
 * and a reader without JavaScript (or with reduced motion) just sees the
 * number. The count-up is a progressive enhancement on top.
 */
export function Counter({
  value,
  prefix = '',
  suffix = '',
  duration = 1.6,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const state = { n: 0 }
    const tween = gsap.to(state, {
      n: value,
      duration,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(state.n)}${suffix}`
      },
      onComplete: () => {
        el.textContent = `${prefix}${value}${suffix}`
      },
    })

    return () => {
      tween.kill()
      el.textContent = `${prefix}${value}${suffix}`
    }
  }, [value, prefix, suffix, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  )
}
