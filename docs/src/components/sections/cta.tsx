import { ArrowRight, BookOpen, Code2 } from 'lucide-react'
import { Link } from '@bdocs/ui-base/composition'
import { useTranslations } from '@/i18n/index'
import { Section } from '@/theme'

export const Cta = () => {
  const t = useTranslations()

  return (
    <Section maxWidth="xl">
      <div className="relative overflow-hidden rounded-3xl bg-surface px-6 py-14 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary-500/20 blur-3xl"
        />
        <h2 className="mx-auto max-w-2xl text-3xl font-black tracking-tighter text-body md:text-4xl">
          {t.ctaTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-paragraph">
          {t.ctaDescription}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/docs/guides"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:brightness-110 sm:hover:scale-[1.03]"
          >
            <BookOpen className="size-4" />
            {t.ctaPrimary}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/docs/api"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-soft px-6 py-3 font-medium text-body transition-all duration-300 hover:bg-subtle sm:hover:scale-[1.03]"
          >
            <Code2 className="size-4" />
            {t.ctaSecondary}
          </Link>
        </div>
      </div>
    </Section>
  )
}
