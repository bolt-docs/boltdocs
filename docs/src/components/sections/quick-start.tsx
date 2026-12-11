import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useTranslations } from '@/i18n/index'
import { Section } from '@/theme'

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
    <Section maxWidth="xl">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-black tracking-tighter text-body md:text-5xl">
          {t.quickStartTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-paragraph">
          {t.quickStartDescription}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {t.quickStartSteps.map((step, index) => (
          <div
            key={step.title}
            className="flex h-full flex-col rounded-2xl bg-surface p-6 transition-colors duration-300 hover:bg-soft"
          >
            <span className="font-mono text-xs font-bold text-primary-400">
              {String(index + 1).padStart(2, '0')}
            </span>

            <h3 className="mt-3 text-lg font-bold tracking-tight text-body">
              {step.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-paragraph">
              {step.description}
            </p>

            <div className="mt-5 flex items-center justify-between gap-2 rounded-lg bg-code-bg px-3 py-2 font-mono text-xs text-body">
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
                className="shrink-0 cursor-pointer rounded-md border-0 bg-transparent p-1 text-muted transition-colors hover:bg-soft hover:text-body"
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
    </Section>
  )
}
