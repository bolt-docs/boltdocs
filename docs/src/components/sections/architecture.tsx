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
    <Section maxWidth="xl">
      <Reveal>
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-body">
            {t.architectureTitle}
          </h2>
          <p className="max-w-3xl mx-auto text-lg leading-relaxed text-paragraph mt-3">
            {t.architectureDescription}
          </p>
        </div>
      </Reveal>

      <div className="relative mx-auto max-w-4xl">
        {/* The spine every layer hangs from. */}
        <div
          aria-hidden="true"
          className="absolute left-5 top-4 bottom-4 w-px bg-linear-to-b from-primary-500/60 via-subtle to-transparent sm:left-1/2"
        />

        <ol className="flex flex-col gap-3">
          {ARCHITECTURE_LAYERS.map((layer, index) => (
            <li key={layer.id}>
              <Reveal delay={index * 0.06}>
                <div className="glow-ring group relative flex items-start gap-4 rounded-2xl border border-subtle/60 bg-surface/40 p-4 sm:p-5 transition-all duration-300 hover:border-primary-500/40 hover:bg-surface/70 sm:ml-0">
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-subtle/60 bg-main font-mono text-xs font-bold text-primary-400 transition-colors duration-300 group-hover:border-primary-500/50 group-hover:text-primary-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <code className="text-sm sm:text-base font-bold tracking-tight text-body">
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
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
