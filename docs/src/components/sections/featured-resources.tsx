import { Link } from '@bdocs/ui-base/composition'

import { ArrowRight } from 'lucide-react'
import { useTranslations } from '@/i18n/index'
import { Section } from '@/theme/section'
import { Reveal } from '@/components/animations'
import {
  resolvePublicAssetUrl,
  useConfig,
  useRecentPosts,
  formatDate,
} from '@bdocs/runtime'

function PostCard({
  post,
  base,
}: {
  post: {
    path: string
    title: string
    date?: string | Date
    coverImage?: string
    excerpt?: string
    tags?: string[]
  }
  base: string | undefined
}) {
  const t = useTranslations()
  return (
    <Link
      href={`site:${post.path}`}
      className="group flex w-80 shrink-0 flex-col overflow-hidden rounded-2xl border border-subtle/40 bg-surface/60 transition-colors duration-300 hover:border-primary-500/40"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-code-bg">
        {post.coverImage ? (
          /**
           * The configured base is applied here. The cover path in frontmatter
           * is site-root-relative, and a site served under a sub-path needs the
           * base prefixed. Skipping it produces a 404 in the browser while the
           * server-rendered markup looks correct, and the differing `src` is a
           * hydration mismatch.
           */
          <img
            src={resolvePublicAssetUrl(post.coverImage, base)}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-linear-to-br from-primary-500/15 to-accent-500/15" />
        )}
        {post.tags?.[0] && (
          <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
            {post.tags[0]}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {post.date && (
          <time className="mb-2 font-mono text-[10px] text-muted">
            {/* Locale and zone are pinned so the server and the browser render
                the same string. */}
            {formatDate(post.date)}
          </time>
        )}
        <h3 className="mb-2 line-clamp-2 text-base font-bold tracking-tight text-body transition-colors group-hover:text-primary-300">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="line-clamp-2 text-sm leading-relaxed text-paragraph">
            {post.excerpt}
          </p>
        )}
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-primary-400">
          {t.featuredRead}
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

export function FeaturedResources() {
  const recentPosts = useRecentPosts('blog', 4)
  const config = useConfig()
  const t = useTranslations()
  return (
    <Section maxWidth="xl" padding="md">
      <Reveal>
        <div className="mx-auto mb-12 max-md:mb-5 flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-body mb-2">
              {t.featuredTitle}
            </h2>
          </div>
          <Link
            href="site:/blog"
            className="group hover:opacity-80 inline-flex max-md:hidden h-11 shrink-0 items-center justify-center px-6 text-sm font-medium text-body transition-all duration-300"
          >
            {t.featuredAll}
            <ArrowRight className="size-5 ml-2 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Reveal>
      {/* SSR-safe mobile behavior: only the first card shows below md.
          window.matchMedia at render time crashes SSR and would hydrate a
          different post count than the server rendered. */}
      <Reveal selector=".post-card" staggerAmount={0.08}>
        <div className="scrollbar-hide mx-auto flex max-w-7xl snap-x snap-mandatory gap-6 overflow-x-auto [&>*+*]:max-md:hidden">
          {recentPosts.map((post) => (
            <div key={post.filePath} className="post-card snap-start">
              <PostCard post={post} base={config.base} />
            </div>
          ))}
        </div>
      </Reveal>
      <div className="mx-auto mt-5 max-w-7xl flex justify-center md:hidden">
        <Link
          href="site:/blog"
          className="group hidden hover:opacity-80 max-md:inline-flex h-11 shrink-0 items-center justify-center px-6 text-sm font-medium text-body transition-all duration-300"
        >
          {t.featuredAll}
          <ArrowRight className="size-5 ml-2 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </Section>
  )
}
