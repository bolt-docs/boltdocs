import { useState } from 'react'
import { ArrowRight, Check, Copy } from 'lucide-react'
import { useTranslations } from '@/i18n/index'
import { Section } from '@/theme'
import { Reveal } from '@/components/animations'

const STEP_COMMANDS = [
  'pnpm create boltdocs@latest',
  'pnpm dev',
  'pnpm build',
] as const

export const QuickStart = () => {
  const t = useTranslations()
  const [copied, setCopied] = useState<number | null>(null)

  const copy = async (index: number) => {
    await navigator.clipboard.writeText(STEP_COMMANDS[index])
    setCopied(index)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <Section id="quick-start" maxWidth="xl">
      <Reveal>
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-black tracking-tighter text-body md:text-5xl">
            {t.quickStartTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-paragraph">
            {t.quickStartDescription}
          </p>
        </div>
      </Reveal>

      <Reveal selector=".qs-card" staggerAmount={0.1}>
        <div className="grid gap-4 md:grid-cols-3">
          {t.quickStartSteps.map((step, index) => (
            <div
              key={step.title}
              className="qs-card group flex h-full flex-col rounded-2xl border border-subtle/60 bg-surface/40 p-6 transition-colors duration-300 hover:border-primary-500/40 hover:bg-surface/70"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-primary-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {index < t.quickStartSteps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden size-4 text-subtle md:block"
                  />
                )}
              </div>

              <h3 className="mt-4 text-lg font-bold tracking-tight text-body">
                {step.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-paragraph">
                {step.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-2 rounded-lg border border-subtle/50 bg-code-bg/80 px-3 py-2 font-mono text-xs text-body">
                <code className="truncate">
                  <span
                    className="mr-1.5 select-none text-primary-400"
                    aria-hidden="true"
                  >
                    $
                  </span>
                  {STEP_COMMANDS[index]}
                </code>
                <button
                  type="button"
                  onClick={() => copy(index)}
                  aria-label={
                    copied === index ? 'Command copied' : 'Copy command'
                  }
                  className="shrink-0 cursor-pointer rounded-md border-0 bg-transparent p-1 text-muted transition-colors hover:bg-subtle/50 hover:text-body"
                >
                  {copied === index ? (
                    <Check className="size-4 text-success-500" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
