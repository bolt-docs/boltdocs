/**
 * Facts about Boltdocs that the marketing pages show.
 *
 * Every value here is verifiable from the repository: the package count from the
 * workspace manifests, the plugin list from `packages/boltdocs-plugin-*`, the
 * page count from a production build of this site. Keep it in one place so the
 * pages cannot drift from each other, and update it when the number changes.
 */

/** Directories under `packages/` that are real, publishable workspace packages. */
export const PACKAGE_COUNT = 30

/** Official `@bdocs/plugin-*` integrations. */
export const PLUGIN_NAMES = [
  'ask-ai',
  'git-meta',
  'image-optimizer',
  'lightningcss',
  'llms-text',
  'math',
  'mermaid',
  'rss',
  'sass',
  'search',
  'search-algolia',
  'search-pagefind',
  'seo',
  'tailwindcss',
  'unocss',
] as const

export const PLUGIN_COUNT = PLUGIN_NAMES.length

/** The two Zig engines: the markdown parser and the critical-CSS extractor. */
export const ZIG_ENGINE_COUNT = 2

/** Languages the documentation site ships. */
export const LOCALES = ['en', 'es'] as const

/** HTML pages a production build of this documentation site generates. */
export const DOCS_PAGE_COUNT = 236

export const VITE_MAJOR = '8.3'
export const REACT_MAJOR = '19'

/**
 * The package layers, in dependency order. `id` is the published package name,
 * `folder` is where it lives, and `roleKey` indexes `architectureRoles` in the
 * translations.
 */
export const ARCHITECTURE_LAYERS = [
  {
    id: '@bdocs/contracts',
    folder: 'boltdocs-contracts',
    roleKey: 'contracts',
  },
  {
    id: '@bdocs/primitives',
    folder: 'boltdocs-primitives',
    roleKey: 'primitives',
  },
  {
    id: '@bdocs/runtime',
    folder: 'boltdocs-runtime',
    roleKey: 'runtime',
  },
  {
    id: '@bdocs/theme-neutral',
    folder: 'boltdocs-theme-neutral',
    roleKey: 'theme',
  },
  {
    id: 'boltdocs',
    folder: 'boltdocs',
    roleKey: 'engine',
  },
  {
    id: '@bdocs/ssg',
    folder: 'boltdocs-ssg',
    roleKey: 'ssg',
  },
] as const
