import { Link } from '@bdocs/ui-base/composition'
import { Button } from '@/theme/button'
import { ArrowRight, Copy, Check } from 'lucide-react'
import { getVersion } from '@/data/version'
import { useTranslations } from '@/i18n/index'
import { useState } from 'react'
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

export const Hero = () => {
  const t = useTranslations()
  const [copied, setCopied] = useState(false)
  const [installer, setInstaller] =
    useState<(typeof INSTALLERS)[number]['id']>('pnpm')

  const command =
    INSTALLERS.find((item) => item.id === installer)?.command ??
    INSTALLERS[0].command

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const stats = [
    { value: PACKAGE_COUNT, label: t.heroStatLabels[0] },
    { value: PLUGIN_COUNT, label: t.heroStatLabels[1] },
    { value: ZIG_ENGINE_COUNT, label: t.heroStatLabels[2] },
    { text: LOCALE_LABEL, label: t.heroStatLabels[3] },
  ]

  return (
    <section className="relative w-full min-h-[70vh] overflow-hidden px-4 sm:px-6 md:px-12 flex items-center">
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
        className="absolute h-full inset-0 light-rays-fade-bottom"
      />

      <div className="max-w-5xl mx-auto text-center relative z-10 w-full py-14 sm:py-16 md:py-20">
        <Link
          href="site:/docs/releases"
          className="rise-in group inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium cursor-pointer transition-all duration-300 hover:bg-white/20 hover:border-white/30"
        >
          <span className="text-sm flex items-center gap-2.5">
            {t.heroAvailable}
            <span className="font-mono text-primary-300 flex flex-row gap-1 items-center">
              v{getVersion()}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </span>
        </Link>

        <h1
          className="rise-in mt-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-body tracking-[-0.03em] leading-[1.08] text-balance"
          style={{ '--rise-delay': '80ms' } as CSSProperties}
        >
          {t.heroTitle}{' '}
          <span className="bg-linear-to-r from-primary-300 via-primary-400 to-primary-500 bg-clip-text text-transparent">
            {t.heroTitleHighlight}
          </span>
        </h1>

        <p
          className="rise-in max-w-4xl mx-auto mt-6 text-base sm:text-lg md:text-xl text-paragraph/80 leading-relaxed text-balance"
          style={{ '--rise-delay': '160ms' } as CSSProperties}
        >
          {t.heroDescription}
        </p>

        <div
          className="rise-in mt-8 mx-auto w-full max-w-md"
          style={{ '--rise-delay': '240ms' } as CSSProperties}
        >
          <div className="rounded-xl bg-code-bg/80 border border-subtle/50 overflow-hidden">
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
                  className={`rounded-t-lg px-3 py-1.5 text-xs font-mono transition-colors cursor-pointer border-0 ${
                    installer === item.id
                      ? 'bg-subtle/50 text-body'
                      : 'text-muted hover:text-body hover:bg-subtle/30'
                  }`}
                >
                  {item.id}
                </button>
              ))}
            </div>
            <div className="flex flex-row justify-between items-center gap-2.5 px-3 py-2.5 text-sm font-mono text-body">
              <div className="inline-flex gap-2 min-w-0">
                <span
                  className="text-primary-400 select-none"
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
                className="rounded-lg hover:bg-subtle/50 shrink-0"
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
          className="rise-in flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mt-6"
          style={{ '--rise-delay': '320ms' } as CSSProperties}
        >
          <Link
            href="/docs/guides"
            className="group px-6 py-3.5 bg-primary-600 text-white font-medium rounded-xl flex items-center justify-center gap-2 border border-primary-400/30 hover:brightness-110 transition-all duration-300 sm:hover:scale-[1.03]"
          >
            {t.heroGetStarted}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/docs/api"
            className="px-6 py-3.5 bg-muted/60 backdrop-blur-md text-body font-medium rounded-xl border border-subtle hover:border-strong hover:bg-surface flex items-center justify-center transition-all duration-300 sm:hover:scale-[1.03]"
          >
            {t.heroReadApi}
          </Link>
        </div>

        <div
          className="rise-in grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10 md:mt-12 mb-5"
          style={{ '--rise-delay': '400ms' } as CSSProperties}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="shine px-4 sm:px-6 py-5 sm:py-6 rounded-xl border border-subtle/50 bg-surface/40 text-center transition-colors duration-300 hover:border-primary-500/40"
            >
              <div className="text-xl sm:text-2xl font-black text-body tracking-tight tabular-nums">
                {'value' in s && typeof s.value === 'number' ? (
                  <Counter value={s.value} />
                ) : (
                  s.text
                )}
              </div>
              <div className="mt-1 text-xs font-medium text-muted tracking-wide">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
