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
import { Marquee } from '@/components/animations'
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
    <Section maxWidth="xl">
      <div className="mb-8">
        <h2 className="text-center text-4xl font-extrabold tracking-tighter text-body">
          {t.integrationsTitle}
        </h2>
      </div>

      <Marquee duration={38} gap="3.5rem" className="mt-10">
        {INTEGRATIONS.map((item) => (
          <div
            key={item.name}
            title={item.name}
            className="flex items-center gap-2.5 opacity-70 transition-all duration-300 hover:opacity-100 hover:scale-110"
          >
            <span>{item.icon}</span>
          </div>
        ))}
      </Marquee>

      <p className="mt-12 mb-4 text-center text-xs font-mono uppercase tracking-[0.2em] text-muted">
        {t.integrationsPluginsTitle}
      </p>
      <Marquee duration={55} gap="0.75rem" reverse>
        {PLUGIN_NAMES.map((name) => (
          <span
            key={name}
            className="whitespace-nowrap rounded-full border border-subtle/60 bg-surface/50 px-3 py-1.5 font-mono text-xs text-paragraph transition-colors duration-300 hover:border-primary-500/40 hover:text-body"
          >
            @bdocs/plugin-{name}
          </span>
        ))}
      </Marquee>
    </Section>
  )
}
