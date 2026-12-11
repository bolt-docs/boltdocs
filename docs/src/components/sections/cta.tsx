import { ArrowRight, BookOpen, Code2 } from 'lucide-react'
import { Link } from '@bdocs/ui-base/composition'
import { useTranslations } from '@/i18n/index'
import { Section } from '@/theme'
import { Reveal } from '@/components/animations'

export const Cta = () => {
  const t = useTranslations()

  return (
    <Section maxWidth="xl">
      <Reveal>
        <div className="shine relative overflow-hidden rounded-3xl border border-subtle/60 bg-surface/50 px-6 py-14 text-center sm:px-12">
          {/* A soft light behind the copy, the same blue the site already uses. */}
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
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-primary-400/30 bg-primary-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:brightness-110 sm:hover:scale-[1.03]"
            >
              <BookOpen className="size-4" />
              {t.ctaPrimary}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/docs/api"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-subtle bg-muted/60 px-6 py-3 font-medium text-body backdrop-blur-md transition-all duration-300 hover:border-strong hover:bg-surface sm:hover:scale-[1.03]"
            >
              <Code2 className="size-4" />
              {t.ctaSecondary}
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
