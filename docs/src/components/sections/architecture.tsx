import { useTranslations } from '@/i18n/index'
import { Section } from '@/theme'

const LAYERS = [
  { id: '@bdocs/contracts', folder: 'boltdocs-contracts' },
  { id: '@bdocs/primitives', folder: 'boltdocs-primitives' },
  { id: '@bdocs/runtime', folder: 'boltdocs-runtime' },
  { id: '@bdocs/theme-neutral', folder: 'boltdocs-theme-neutral' },
  { id: 'boltdocs', folder: 'boltdocs' },
  { id: '@bdocs/ssg', folder: 'boltdocs-ssg' },
] as const

/**
 * The package graph, in dependency order. Purely additive content: no new
 * visual language, just the site's own surface cards.
 */
export const Architecture = () => {
  const t = useTranslations()

  return (
    <Section maxWidth="xl">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-black tracking-tighter text-body md:text-5xl">
          {t.architectureTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-3xl text-lg leading-relaxed text-paragraph">
          {t.architectureDescription}
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LAYERS.map((layer, index) => (
          <div
            key={layer.id}
            className="rounded-2xl bg-surface p-6 transition-colors duration-300 hover:bg-soft"
          >
            <div className="flex items-baseline justify-between gap-3">
              <code className="font-mono text-sm font-bold tracking-tight text-body">
                {layer.id}
              </code>
              <span className="font-mono text-xs text-primary-400">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-muted">
              packages/{layer.folder}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paragraph">
              {t.architectureRoles[index]}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}
