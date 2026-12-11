import { useTranslations } from '@/i18n/index'
import { Section } from '@/theme'
import { Reveal } from '@/components/animations'
import { ARCHITECTURE_LAYERS } from '@/data/site-facts'

/**
 * The package graph as a stack. Order comes from ARCHITECTURE_LAYERS, which is
 * dependency order: a layer only ever imports from the ones above it.
 */
export const Architecture = () => {
  const t = useTranslations()

  return (
    <Section id="architecture" maxWidth="xl">
      <Reveal>
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-black tracking-tighter text-body md:text-5xl">
            {t.architectureTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg leading-relaxed text-paragraph">
            {t.architectureDescription}
          </p>
        </div>
      </Reveal>

      <Reveal
        selector="ol > li"
        staggerAmount={0.07}
        className="mx-auto max-w-4xl"
      >
        <div className="relative">
          {/* The spine every layer hangs from. */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-5 top-4 w-px bg-linear-to-b from-primary-500/60 via-subtle to-transparent"
          />

          <ol className="flex flex-col gap-3">
            {ARCHITECTURE_LAYERS.map((layer, index) => (
              <li key={layer.id}>
                <div className="group relative flex items-start gap-4 rounded-2xl border border-subtle/60 bg-surface/40 p-4 transition-all duration-300 hover:border-primary-500/40 hover:bg-surface/70 sm:p-5">
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-subtle/60 bg-main font-mono text-xs font-bold text-primary-400 transition-colors duration-300 group-hover:border-primary-500/50 group-hover:text-primary-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <code className="text-sm font-bold tracking-tight text-body sm:text-base">
                        {layer.id}
                      </code>
                      <span className="font-mono text-[11px] text-muted">
                        packages/{layer.folder}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-paragraph">
                      {t.architectureRoles[layer.roleKey]}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  )
}
