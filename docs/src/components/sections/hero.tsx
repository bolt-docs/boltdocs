import { Link } from '@bdocs/ui-base/composition'
import { Button } from '@/theme/button'
import { ArrowRight, ChevronDown, Copy, Check } from 'lucide-react'
import { getVersion } from '@/data/version'
import { useTranslations } from '@/i18n/index'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { LightRays } from '@/components/effects/light-rays'
import { Counter } from '@/components/animations'
import {
  LOCALES,
  PACKAGE_COUNT,
  PLUGIN_COUNT,
  ZIG_ENGINE_COUNT,
} from '@/data/site-facts'

const INSTALLERS = [
  { id: 'pnpm', command: 'pnpm create boltdocs@latest' },
  { id: 'npm', command: 'npm create boltdocs@latest' },
  { id: 'yarn', command: 'yarn create boltdocs' },
] as const

const LOCALE_LABEL = LOCALES.map((locale) => locale.toUpperCase()).join(' · ')

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const Hero = () => {
  const t = useTranslations()
  const [copied, setCopied] = useState(false)
  const [installer, setInstaller] =
    useState<(typeof INSTALLERS)[number]['id']>('pnpm')
  const contentRef = useRef<HTMLDivElement>(null)

  const command =
    INSTALLERS.find((item) => item.id === installer)?.command ??
    INSTALLERS[0].command

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // The hero recedes as the reader starts to scroll, so the next scene comes
  // forward instead of the page just sliding. One rAF-throttled listener,
  // removed as soon as the hero is out of view.
  useEffect(() => {
    const el = contentRef.current
    if (!el || prefersReducedMotion()) return

    let frame = 0
    const update = () => {
      frame = 0
      const progress = Math.min(window.scrollY / 420, 1)
      el.style.opacity = String(1 - progress * 0.75)
      el.style.transform = `translateY(${progress * -28}px)`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
      el.style.opacity = ''
      el.style.transform = ''
    }
  }, [])

  const stats = [
    { value: PACKAGE_COUNT, label: t.heroStatLabels[0] },
    { value: PLUGIN_COUNT, label: t.heroStatLabels[1] },
    { value: ZIG_ENGINE_COUNT, label: t.heroStatLabels[2] },
    { text: LOCALE_LABEL, label: t.heroStatLabels[3] },
  ]

  return (
    <section className="relative flex min-h-[70vh] w-full items-center overflow-hidden px-4 sm:px-6 md:px-12">
      <LightRays
        raysOrigin="top-center"
        raysColor="#fff"
        raysSpeed={0.6}
        lightSpread={1.2}
        rayLength={1.4}
        fadeDistance={1.0}
        followMouse={true}
        mouseInfluence={0.2}
        noiseAmount={0.06}
        distortion={0.03}
        className="light-rays-fade-bottom absolute inset-0 h-full"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <div
          ref={contentRef}
          className="py-14 sm:py-16 md:py-20 will-change-transform"
        >
          <Link
            href="site:/docs/releases"
            className="rise-in group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-5 py-2 font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/20"
          >
            <span className="flex items-center gap-2.5 text-sm">
              {t.heroAvailable}
              <span className="flex flex-row items-center gap-1 font-mono text-primary-300">
                v{getVersion()}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </span>
          </Link>

          <h1
            className="rise-in mt-8 text-balance text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-body sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ '--rise-delay': '80ms' } as CSSProperties}
          >
            {t.heroTitle}{' '}
            <span className="bg-linear-to-r from-primary-300 via-primary-400 to-primary-500 bg-clip-text text-transparent">
              {t.heroTitleHighlight}
            </span>
          </h1>

          <p
            className="rise-in mx-auto mt-6 max-w-4xl text-balance text-base leading-relaxed text-paragraph/80 sm:text-lg md:text-xl"
            style={{ '--rise-delay': '160ms' } as CSSProperties}
          >
            {t.heroDescription}
          </p>

          <div
            className="rise-in mx-auto mt-8 w-full max-w-md"
            style={{ '--rise-delay': '240ms' } as CSSProperties}
          >
            <div className="overflow-hidden rounded-xl border border-subtle/50 bg-code-bg/80">
              <div
                role="tablist"
                aria-label={t.heroInstallLabel}
                className="flex items-center gap-1 border-b border-subtle/40 px-2 pt-2"
              >
                {INSTALLERS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={installer === item.id}
                    onClick={() => setInstaller(item.id)}
                    className={`cursor-pointer rounded-t-lg border-0 px-3 py-1.5 font-mono text-xs transition-colors ${
                      installer === item.id
                        ? 'bg-subtle/50 text-body'
                        : 'text-muted hover:bg-subtle/30 hover:text-body'
                    }`}
                  >
                    {item.id}
                  </button>
                ))}
              </div>
              <div className="flex flex-row items-center justify-between gap-2.5 px-3 py-2.5 font-mono text-sm text-body">
                <div className="inline-flex min-w-0 gap-2">
                  <span
                    className="select-none text-primary-400"
                    aria-hidden="true"
                  >
                    $
                  </span>
                  <code className="truncate">{command}</code>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onPress={handleCopy}
                  className="shrink-0 rounded-lg hover:bg-subtle/50"
                  aria-label={copied ? 'Command copied' : 'Copy command'}
                >
                  {copied ? (
                    <Check className="size-5 text-success-500" />
                  ) : (
                    <Copy className="size-5 text-muted" />
                  )}
                </Button>
              </div>
            </div>
          </div>

          <div
            className="rise-in mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4"
            style={{ '--rise-delay': '320ms' } as CSSProperties}
          >
            <Link
              href="/docs/guides"
              className="group flex items-center justify-center gap-2 rounded-xl border border-primary-400/30 bg-primary-600 px-6 py-3.5 font-medium text-white transition-all duration-300 hover:brightness-110 sm:hover:scale-[1.03]"
            >
              {t.heroGetStarted}
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/docs/api"
              className="flex items-center justify-center rounded-xl border border-subtle bg-muted/60 px-6 py-3.5 font-medium text-body backdrop-blur-md transition-all duration-300 hover:border-strong hover:bg-surface sm:hover:scale-[1.03]"
            >
              {t.heroReadApi}
            </Link>
          </div>

          <div
            className="rise-in mb-5 mt-10 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-4 sm:gap-4"
            style={{ '--rise-delay': '400ms' } as CSSProperties}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-subtle/50 bg-surface/40 px-4 py-5 text-center transition-colors duration-300 hover:border-primary-500/40 sm:px-6 sm:py-6"
              >
                <div className="text-xl font-black tabular-nums tracking-tight text-body sm:text-2xl">
                  {'value' in s && typeof s.value === 'number' ? (
                    <Counter value={s.value} />
                  ) : (
                    s.text
                  )}
                </div>
                <div className="mt-1 text-xs font-medium tracking-wide text-muted">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <a
          href="#features"
          className="scroll-hint relative z-10 mb-8"
          aria-label={t.heroScrollHint}
        >
          {t.heroScrollHint}
          <ChevronDown className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
