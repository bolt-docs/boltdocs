import { Link } from '@bdocs/ui-base/composition'
import { Github } from '@/theme/icons'
import {
  ArrowRight,
  ClipboardCheck,
  Gauge,
  HeartHandshake,
  Layers,
  Target,
  Wand2,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { useTranslations } from '@/i18n/index'
import { Section } from '@/theme'
import { Reveal, Counter } from '@/components/animations'
import {
  LOCALES,
  PACKAGE_COUNT,
  PLUGIN_COUNT,
  ZIG_ENGINE_COUNT,
} from '@/data/site-facts'
import { useConfig } from '@bdocs/runtime'
import { resolvePublicAssetUrl } from '@bdocs/runtime'

const PRINCIPLE_ICONS: ComponentType<{ className?: string }>[] = [
  Wand2,
  Gauge,
  Layers,
  ClipboardCheck,
]

export default function AboutPage() {
  const t = useTranslations()
  const config = useConfig()

  const stats = [
    { value: PACKAGE_COUNT, label: t.heroStatLabels[0] },
    { value: PLUGIN_COUNT, label: t.heroStatLabels[1] },
    { value: ZIG_ENGINE_COUNT, label: t.heroStatLabels[2] },
    {
      text: LOCALES.map((l) => l.toUpperCase()).join(' · '),
      label: t.heroStatLabels[3],
    },
  ]

  return (
    <div className="font-sans antialiased min-h-screen text-body relative overflow-hidden">
      <Section maxWidth="md">
        <Reveal>
          <div className="mx-auto max-w-3xl py-10 text-center md:py-16">
            <h1 className="text-4xl font-black tracking-tighter text-body md:text-6xl">
              {t.aboutTitle}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-paragraph">
              {t.aboutSubtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="glow-ring shine h-full rounded-3xl border border-subtle/50 bg-surface/40 p-8 transition-colors duration-300 hover:border-primary-500/30">
              <Target className="mb-4 size-7 text-primary-400" />
              <h2 className="mb-3 text-2xl font-bold tracking-tight text-body">
                {t.aboutMissionTitle}
              </h2>
              <p className="leading-relaxed text-paragraph">
                {t.aboutMissionDescription}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glow-ring shine h-full rounded-3xl border border-subtle/50 bg-surface/40 p-8 transition-colors duration-300 hover:border-primary-500/30">
              <HeartHandshake className="mb-4 size-7 text-primary-400" />
              <h2 className="mb-3 text-2xl font-bold tracking-tight text-body">
                {t.aboutOpenSourceTitle}
              </h2>
              <p className="leading-relaxed text-paragraph">
                {t.aboutOpenSourceDescription}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Real numbers, from site-facts. */}
        <Reveal>
          <div className="mt-16">
            <h2 className="mb-6 text-center text-sm font-mono uppercase tracking-[0.2em] text-muted">
              {t.aboutStatsTitle}
            </h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-subtle/50 bg-surface/40 px-4 py-6 text-center"
                >
                  <div className="text-2xl font-black tracking-tight text-body tabular-nums">
                    {'value' in stat && typeof stat.value === 'number' ? (
                      <Counter value={stat.value} />
                    ) : (
                      stat.text
                    )}
                  </div>
                  <div className="mt-1 text-xs font-medium text-muted">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-bold tracking-tight text-body md:text-3xl">
              {t.aboutPrinciplesTitle}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {t.aboutPrinciples.map((principle, index) => {
                const Icon = PRINCIPLE_ICONS[index]
                return (
                  <li
                    key={principle.title}
                    className="group flex gap-4 rounded-2xl border border-subtle/50 bg-surface/30 p-5 transition-colors duration-300 hover:border-primary-500/40 hover:bg-surface/60"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-500/10 text-primary-400 transition-transform duration-300 group-hover:scale-110">
                      {Icon && <Icon className="size-5" />}
                    </span>
                    <div>
                      <h3 className="font-bold tracking-tight text-body">
                        {principle.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-paragraph">
                        {principle.description}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-16 rounded-3xl border border-subtle/50 bg-surface p-8 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
              <img
                src={resolvePublicAssetUrl('/avatar.jpeg', config.base)}
                alt={t.aboutAvatarAlt}
                width={80}
                height={80}
                loading="lazy"
                className="size-20 shrink-0 rounded-full border border-subtle/60 object-cover"
              />
              <div className="flex-1">
                <h2 className="mb-3 text-2xl font-bold tracking-tight text-body">
                  {t.aboutDeveloperTitle}
                </h2>
                <p className="leading-relaxed text-paragraph">
                  {t.aboutDeveloperDescription}{' '}
                  <strong className="font-bold text-body">
                    {t.aboutDeveloperName}
                  </strong>
                  {t.aboutDeveloperSuffix}
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="https://github.com/jesusalcaladev"
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-6 py-3 text-sm font-semibold text-body transition-all duration-300 hover:border-primary-500/50 hover:bg-primary-500/20"
                >
                  <Github className="size-5 text-primary-400" />
                  {t.aboutFollowGithub}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </div>
  )
}
