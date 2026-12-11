import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Terminal,
} from 'lucide-react'
import { Link } from '@bdocs/ui-base/composition'

import { useState, useEffect, useCallback } from 'react'
import { Github } from '@/theme/icons'
import { useTranslations } from '@/i18n/index'
import { Section } from '@/theme/section'
import { Reveal } from '@/components/animations'
import { resolvePublicAssetUrl, useConfig } from '@bdocs/runtime'

type ShowcaseCategory = 'library' | 'template' | 'site'

interface ShowcaseItem {
  name: string
  description: string
  href: string
  repo: string
  category: ShowcaseCategory
  images: string[]
}

function ShowcaseItems(): ShowcaseItem[] {
  return [
    {
      name: 'DUI — Terminal UI',
      description:
        'The zero-dependency terminal UI library that powers every Boltdocs CLI. ANSI true-color, boxes, tables, spinners, progress bars, and interactive prompts.',
      href: 'https://dui-terms.vercel.app',
      repo: 'https://github.com/bolt-docs/dui',
      category: 'library',
      images: ['/showscase-image/dui-1.webp', '/showscase-image/dui-2.webp'],
    },
    {
      name: 'Boltdocs Documentation',
      description:
        'This site. Guides, API reference, plugin docs and a blog in two languages, built with the engine it documents.',
      href: 'https://boltdocs.vercel.app',
      repo: 'https://github.com/bolt-docs/boltdocs',
      category: 'site',
      images: [],
    },
    {
      name: 'Blog Template',
      description:
        'A collection-powered blog out of the box: a [blog] directory, list and post components, dates, tags and authors.',
      href: 'https://github.com/bolt-docs/boltdocs/tree/main/packages/boltdocs-create/templates/blog',
      repo: 'https://github.com/bolt-docs/boltdocs',
      category: 'template',
      images: [],
    },
    {
      name: 'i18n Template',
      description:
        'Two locales wired end to end: localized routes, a language selector and translated navigation from the first page.',
      href: 'https://github.com/bolt-docs/boltdocs/tree/main/packages/boltdocs-create/templates/i18n',
      repo: 'https://github.com/bolt-docs/boltdocs',
      category: 'template',
      images: [],
    },
  ]
}

function ImageCarousel({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length)
  }, [images.length])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  useEffect(() => {
    if (images.length < 2 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [next, paused, images.length])

  if (images.length === 0) {
    return (
      <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-3xl border border-subtle/50 bg-linear-to-br from-primary-500/15 via-surface to-accent-500/10">
        <div className="flex flex-col items-center gap-3 text-muted">
          <Terminal className="size-10 text-primary-400/70" />
          <span className="font-mono text-xs uppercase tracking-[0.2em]">
            {name}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div
      className="group relative w-full overflow-hidden rounded-3xl bg-surface"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') next()
        if (event.key === 'ArrowLeft') prev()
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label={name}
    >
      <div className="relative aspect-video overflow-hidden">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${name} screenshot ${i + 1}`}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-in-out ${
              i === current
                ? 'scale-100 opacity-100 blur-none'
                : 'scale-105 opacity-0 blur-sm'
            }`}
          />
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            className="absolute left-3 top-1/2 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 hover:bg-black/70 group-hover:opacity-100"
            aria-label="Previous image"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 hover:bg-black/70 group-hover:opacity-100"
            aria-label="Next image"
          >
            <ChevronRight className="size-5" />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
            {images.map((image, i) => (
              <button
                type="button"
                key={image}
                onClick={() => setCurrent(i)}
                className={`h-2 cursor-pointer rounded-full border-0 transition-all duration-300 ${
                  i === current
                    ? 'w-6 bg-white shadow-sm'
                    : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === current}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function ShowcasePage() {
  const t = useTranslations()
  const config = useConfig()
  const [filter, setFilter] = useState<'all' | ShowcaseCategory>('all')

  const items = ShowcaseItems().map((item) => ({
    ...item,
    images: item.images.map((image) =>
      resolvePublicAssetUrl(image, config.base),
    ),
  }))

  const filters: { id: 'all' | ShowcaseCategory; label: string }[] = [
    { id: 'all', label: t.showcaseFilterAll },
    { id: 'library', label: t.showcaseFilterLibrary },
    { id: 'template', label: t.showcaseFilterTemplate },
    { id: 'site', label: t.showcaseFilterSite },
  ]

  const visible =
    filter === 'all' ? items : items.filter((item) => item.category === filter)

  return (
    <Section
      maxWidth="lg"
      className="font-sans antialiased min-h-screen text-body flex flex-col justify-start relative"
    >
      <Reveal>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-3xl font-semibold tracking-tighter text-body md:text-5xl">
            {t.showcaseTitle}
          </h1>
          <p className="mx-auto max-w-2xl text-paragraph">
            {t.showcaseSubtitle}
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={filter === item.id}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                filter === item.id
                  ? 'border-primary-500/50 bg-primary-500/15 text-body'
                  : 'border-subtle/60 bg-surface/40 text-muted hover:border-strong hover:text-body'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </Reveal>

      <section className="px-6 pb-20 pt-14">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-16">
            {visible.map((item) => (
              <Reveal key={item.name}>
                <div>
                  <div className="mb-8">
                    <div className="mb-3 flex items-center gap-3">
                      <Terminal className="size-6 text-primary-400" />
                      <h2 className="text-xl font-bold tracking-tight text-body md:text-2xl">
                        {item.name}
                      </h2>
                      <span className="rounded-full border border-subtle/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                        {item.category}
                      </span>
                    </div>
                    <p className="max-w-3xl leading-relaxed text-body/70">
                      {item.description}
                    </p>
                  </div>

                  <div className="mb-8">
                    <ImageCarousel images={item.images} name={item.name} />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-3 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                    >
                      <ExternalLink className="size-5" />
                      {t.showcaseVisitDocs}
                    </Link>
                    <Link
                      href={item.repo}
                      className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                    >
                      <Github className="size-5" />
                      {t.showcaseViewGithub}
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Reveal>
        <section className="px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-body md:text-3xl">
              {t.showcaseCtaTitle}
            </h2>
            <p className="mx-auto mb-8 max-w-xl leading-relaxed text-body/70">
              {t.showcaseCtaDescription}
            </p>
            <Link
              href="https://github.com/bolt-docs/boltdocs/issues/new"
              className="inline-flex items-center gap-2 rounded-full bg-subtle px-5 py-2 font-bold text-body transition-all duration-300 hover:scale-105"
            >
              {t.showcaseOpenIssue} <ArrowRight className="size-5" />
            </Link>
          </div>
        </section>
      </Reveal>
    </Section>
  )
}
