import { useEffect, useRef } from 'react'
import './animations.css'

/**
 * A two-pixel reading progress bar, pinned to the top of the page.
 *
 * The marketing pages scroll the document (unlike the docs layout, which
 * scrolls an inner `main`), so this listens to the window. The bar is drawn
 * with a scale transform, which the compositor can animate without a reflow.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = ref.current
    if (!bar) return

    let frame = 0
    const update = () => {
      frame = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      bar.style.transform = `scaleX(${progress})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="scroll-progress"
      aria-hidden="true"
      role="presentation"
    />
  )
}
