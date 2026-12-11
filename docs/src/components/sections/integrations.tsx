import { Sigma } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslations } from '@/i18n/index'
import {
  Algolia,
  Mermaid,
  PostHog,
  RSS,
  Disqus,
  TailwindCSS,
  SASS,
  UnoCSS,
  GoogleAnalytics,
  GoogleTabManager,
  MDX,
  Vercel,
} from '@/components/sections/icons-integrations'
import { Section } from '@/theme'
import { Marquee, Reveal } from '@/components/animations'
import { PLUGIN_NAMES } from '@/data/site-facts'

type Integration = { name: string; icon: ReactNode }

const INTEGRATIONS: Integration[] = [
  { name: 'MDX', icon: <MDX className="size-[1.9rem]" /> },
  { name: 'Mermaid', icon: <Mermaid className="size-[1.9rem]" /> },
  { name: 'KaTeX Math', icon: <Sigma className="size-[1.9rem]" /> },
  { name: 'Disqus', icon: <Disqus className="size-[1.9rem]" /> },
  { name: 'Tailwindcss', icon: <TailwindCSS className="size-[1.9rem]" /> },
  { name: 'Sass', icon: <SASS className="size-[1.9rem]" /> },
  { name: 'UnoCSS', icon: <UnoCSS className="size-[1.9rem]" /> },
  {
    name: 'GoogleAnalytics',
    icon: <GoogleAnalytics className="size-[1.9rem]" />,
  },
  {
    name: 'GoogleTabManager',
    icon: <GoogleTabManager className="size-[1.9rem]" />,
  },
  { name: 'Vercel', icon: <Vercel className="size-[1.9rem] text-white" /> },
  { name: 'Algolia', icon: <Algolia className="size-[1.9rem]" /> },
  { name: 'PostHog', icon: <PostHog className="size-[1.9rem]" /> },
  { name: 'RSS', icon: <RSS className="size-[1.9rem]" /> },
]

export const Integrations = () => {
  const t = useTranslations()

  return (
    <Section maxWidth="xl" padding="sm">
      <Reveal stagger>
        <div>
          <h2 className="text-center text-3xl font-extrabold tracking-tighter text-body md:text-4xl">
            {t.integrationsTitle}
          </h2>
        </div>
      </Reveal>

      <Marquee duration={42} gap="3.5rem" className="mt-10">
        {INTEGRATIONS.map((item) => (
          <div
            key={item.name}
            title={item.name}
            className="flex items-center gap-2.5 opacity-60 transition-all duration-300 hover:scale-110 hover:opacity-100"
          >
            <span>{item.icon}</span>
          </div>
        ))}
      </Marquee>

      <Reveal>
        <p className="mb-5 mt-12 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {t.integrationsPluginsTitle}
        </p>
      </Reveal>
      <Reveal>
        <ul className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2">
          {PLUGIN_NAMES.map((name) => (
            <li
              key={name}
              className="whitespace-nowrap rounded-full border border-subtle/60 bg-surface/50 px-3 py-1.5 font-mono text-xs text-paragraph transition-colors duration-300 hover:border-primary-500/40 hover:text-body"
            >
              @bdocs/plugin-{name}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
