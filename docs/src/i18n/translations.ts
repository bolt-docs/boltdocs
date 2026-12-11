export const translations = {
  en: {
    // Hero
    heroAvailable: 'Available now!',
    heroTitle: 'The modern',
    heroTitleHighlight: 'documentation engine',
    heroDescription:
      'Building documentation for your project has never been easier. Create beautiful, highly customizable, and extremely fast sites out of the box.',
    heroGetStarted: 'Get Started',
    heroReadApi: 'Read the API',
    heroInstallLabel: 'Install',
    heroScrollHint: 'Scroll to explore',
    heroStatLabels: [
      'Published packages',
      'Official plugins',
      'Zig engines',
      'Documented locales',
    ],
    integrationsTitle: 'Engineered to Integrate with Industry Standards',
    integrationsPluginsTitle: 'Fifteen official plugins, one package each',

    // Features
    featuresTitle: 'Powerful Features',
    featuresDescription:
      'Everything you need to ship world-class technical documentation.',
    features: [
      {
        label: 'Optimization',
        title: 'Image Optimization',
        description:
          'Every image is compressed at build time with Sharp and SVGO — AVIF, WebP, PNG and JPEG, opt-in through @bdocs/plugin-image-optimizer.',
      },
      {
        label: 'Localization',
        title: 'i18n & Versioning',
        description:
          'Ship docs in multiple locales with automatic fallbacks, version-based routing and localized navigation.',
      },
      {
        label: 'Framework',
        title: 'CSS Agnostic',
        description:
          'Bring your own styling: Tailwind, UnoCSS, Sass, Lightning CSS or plain CSS. The engine stays out of your design system.',
      },
      {
        label: 'Ranking',
        title: 'SEO Ready',
        description:
          'Sitemaps, robots.txt, structured data and per-route metadata through @bdocs/plugin-seo. Every page is ready from line one.',
      },
      {
        label: 'Content',
        title: 'Collections',
        description:
          'Group posts into rich collections with dates, tags, authors and typed frontmatter-driven metadata.',
      },
      {
        label: 'Health',
        title: 'Doctor & Audit',
        description:
          'Deep diagnostics, dependency auditing and hardened build checks surface problems before every deploy.',
      },
      {
        label: 'Architecture',
        title: 'Layered Packages',
        description:
          'Contracts, primitives, runtime, theme and engine are separate installable packages. Take only the layers you need.',
      },
      {
        label: 'Upgrades',
        title: 'Migrate',
        description:
          'boltdocs migrate upgrades 3.x sites and imports Docusaurus or Starlight projects, rewriting imports and the manifest.',
      },
      {
        label: 'Discovery',
        title: 'Search Plugins',
        description:
          'The local index ships in the engine; Algolia and Pagefind are one plugin away, each with its own build step.',
      },
    ],

    // Architecture
    architectureTitle: 'One engine, six layers',
    architectureDescription:
      'The engine never imports the UI. Each layer is a package with a published name and its own boundary tests, so a theme, a plugin or a custom layout can be swapped without forking the framework.',
    architectureRoles: {
      contracts: 'Types every layer shares',
      primitives: 'Structure and behavior, no visuals',
      runtime: 'Browser half: contexts and router',
      theme: 'Components, CSS and the surface',
      engine: 'Node engine: CLI, routes, plugins',
      ssg: 'Static rendering and page cache',
    },

    // Quick start
    quickStartTitle: 'From zero to a site',
    quickStartDescription:
      'One command scaffolds a project. The dev server and the production build are the same pipeline.',
    quickStartSteps: [
      {
        title: 'Create the project',
        description:
          'Pick a template: base, blog or i18n. No configuration file is required to start.',
      },
      {
        title: 'Write and preview',
        description:
          'Drop MDX files in docs/. The dev server prewarms routes and hot-reloads only the page you edited.',
      },
      {
        title: 'Build and ship',
        description:
          'The production build renders static HTML, inlines critical CSS and emits a content-addressed page cache.',
      },
    ],

    // Final CTA
    ctaTitle: 'Ready to ship your docs?',
    ctaDescription:
      'Start with one command, keep the stack you already use and deploy static HTML anywhere.',
    ctaPrimary: 'Read the guides',
    ctaSecondary: 'Browse the API',

    // Featured Resources
    featuredTitle: 'Featured resources & updates',
    featuredAll: 'All Resources',
    featuredRead: 'Read',

    // About
    aboutTitle: 'About Boltdocs',
    aboutSubtitle:
      'A documentation engine built by people who write documentation, for teams that want to ship it fast.',
    aboutMissionTitle: 'Our Mission',
    aboutMissionDescription:
      'Writing documentation is often treated as an afterthought because the tools to build it are either too complex, too slow, or visually unappealing by default. We created Boltdocs to provide a zero-configuration, edge-ready, and highly customizable engine that teams actually enjoy using.',
    aboutOpenSourceTitle: 'Open Source',
    aboutOpenSourceDescription:
      'Boltdocs is proudly open source under the MIT License. We believe the best tools are built collaboratively, and we welcome contributions from developers all around the world.',
    aboutDeveloperTitle: 'The Developer',
    aboutDeveloperDescription: 'Boltdocs is built and maintained by',
    aboutDeveloperName: 'Jesus Alcala',
    aboutDeveloperSuffix:
      '. Passionate about enhancing developer productivity, Jesus created Boltdocs to solve common documentation pain points and deliver a superior writing experience.',
    aboutFollowGithub: 'Follow @jesusalcaladev on GitHub',
    aboutAvatarAlt: 'Jesus Alcala',
    aboutStatsTitle: 'Boltdocs in numbers',
    aboutPrinciplesTitle: 'What we optimize for',
    aboutPrinciples: [
      {
        title: 'Zero configuration',
        description:
          'A new site works with no config file. Every option has a sensible default.',
      },
      {
        title: 'Small and fast',
        description:
          'Two Zig engines do the hot paths: markdown parsing and critical CSS. Builds stay incremental.',
      },
      {
        title: 'The right boundaries',
        description:
          'The engine never imports the UI. Themes, plugins and layouts are packages, not forks.',
      },
      {
        title: 'Honest tooling',
        description:
          'Doctor, audit and benchmark gates report what is actually measured, not what would look good.',
      },
    ],

    // Showcase
    showcaseTitle: 'Showcase',
    showcaseSubtitle: 'Sites, libraries and templates built with Boltdocs.',
    showcaseFilterAll: 'All',
    showcaseFilterLibrary: 'Libraries',
    showcaseFilterTemplate: 'Templates',
    showcaseFilterSite: 'Sites',
    showcaseVisitDocs: 'Visit Documentation',
    showcaseViewGithub: 'View on GitHub',
    showcaseCtaTitle: 'Want to contribute?',
    showcaseCtaDescription:
      'Have a suggestion for a new Showcase entry? Open an issue in the Boltdocs GitHub repository describing the package.',
    showcaseOpenIssue: 'Open an Issue',

    // Roadmap
    roadmapTitle: "What's coming next",
    roadmapSubtitle:
      'Boltdocs 4.0 is available on the next channel: an ESM-only core on Vite 8.3, the UI in @bdocs/theme-neutral, @bdocs/runtime and @bdocs/primitives, and a boltdocs migrate command for 3.x sites. Below is what has shipped and what is still planned.',
    roadmapTabAll: 'All',
    roadmapTabShipped: 'Shipped',
    roadmapTabInProgress: 'In progress',
    roadmapTabPlanning: 'Planned',
    roadmapShippedLabel: 'shipped',
    roadmapInProgressLabel: 'in progress',
    roadmapPlanningLabel: 'planned',
    roadmapFiltersLabel: 'Roadmap filters',
    roadmapTimelineTitle: 'Release line',
    roadmapTimeline: [
      { version: '3.4', label: 'Stable line', state: 'stable' },
      { version: '4.0', label: 'Published on next', state: 'next' },
      { version: 'Next', label: 'In planning', state: 'planned' },
    ],

    // Footer
    footerDocumentation: 'Documentation',
    footerContributing: 'Contributing',
    footerIssues: 'Issues',
    footerBlog: 'Blog',
    footerChangelog: 'Changelog',
    footerGitHub: 'GitHub',
    footerApiReference: 'API Reference',
    footerAbout: 'About Boltdocs',

    // Banner
    bannerNewVersion:
      'Boltdocs 4.0 is out — a leaner ESM-only core, the UI in @bdocs/theme-neutral, @bdocs/runtime and @bdocs/primitives, search and SEO as plugins, boltdocs migrate for 3.x sites, and much smaller Zig binaries',
    bannerReadPost: 'Read post',
  },
  es: {
    // Hero
    heroAvailable: '¡Disponible ahora!',
    heroTitle: 'El moderno',
    heroTitleHighlight: 'motor de documentación',
    heroDescription:
      'Crear documentación para tu proyecto nunca ha sido tan fácil. Genera sitios hermosos, altamente personalizables y extremadamente rápidos desde el primer momento.',
    heroGetStarted: 'Comenzar',
    heroReadApi: 'Leer la API',
    heroInstallLabel: 'Instalar',
    heroScrollHint: 'Desliza para explorar',
    heroStatLabels: [
      'Paquetes publicados',
      'Plugins oficiales',
      'Motores Zig',
      'Idiomas documentados',
    ],
    integrationsTitle:
      'Diseñado para Integrarse con Estándares de la Industria',
    integrationsPluginsTitle: 'Quince plugins oficiales, un paquete cada uno',

    // Features
    featuresTitle: 'Funcionalidades Potentes',
    featuresDescription:
      'Todo lo que necesitas para crear documentación técnica de clase mundial.',
    features: [
      {
        label: 'Optimización',
        title: 'Optimización de Imágenes',
        description:
          'Cada imagen se comprime en build con Sharp y SVGO: AVIF, WebP, PNG y JPEG, opcional vía @bdocs/plugin-image-optimizer.',
      },
      {
        label: 'Localización',
        title: 'i18n y Versiones',
        description:
          'Publica documentación en varios idiomas con fallbacks automáticos, rutas por versión y navegación localizada.',
      },
      {
        label: 'Framework',
        title: 'Agnóstico al CSS',
        description:
          'Usa tu propio estilo: Tailwind, UnoCSS, Sass, Lightning CSS o CSS plano. El motor no se mete en tu sistema de diseño.',
      },
      {
        label: 'Posicionamiento',
        title: 'Listo para SEO',
        description:
          'Sitemaps, robots.txt, datos estructurados y metadatos por ruta con @bdocs/plugin-seo. Cada página lista desde la primera línea.',
      },
      {
        label: 'Contenido',
        title: 'Colecciones',
        description:
          'Agrupa publicaciones en colecciones ricas con fechas, tags, autores y metadatos tipados desde el frontmatter.',
      },
      {
        label: 'Salud',
        title: 'Doctor y Auditoría',
        description:
          'Diagnósticos profundos, auditoría de dependencias y checks de build endurecidos que encuentran problemas antes de desplegar.',
      },
      {
        label: 'Arquitectura',
        title: 'Paquetes por capas',
        description:
          'Contracts, primitives, runtime, tema y motor son paquetes instalables por separado. Usa solo las capas que necesitas.',
      },
      {
        label: 'Actualizaciones',
        title: 'Migración',
        description:
          'boltdocs migrate actualiza sitios 3.x e importa proyectos de Docusaurus o Starlight reescribiendo imports y el manifiesto.',
      },
      {
        label: 'Descubrimiento',
        title: 'Plugins de Búsqueda',
        description:
          'El índice local viene en el motor; Algolia y Pagefind están a un plugin de distancia, cada uno con su propio build.',
      },
    ],

    // Architecture
    architectureTitle: 'Un motor, seis capas',
    architectureDescription:
      'El motor nunca importa la UI. Cada capa es un paquete con nombre publicado y sus propios tests de frontera, así que puedes cambiar el tema, un plugin o el layout sin bifurcar el framework.',
    architectureRoles: {
      contracts: 'Tipos que comparten todas las capas',
      primitives: 'Estructura y comportamiento, sin visuales',
      runtime: 'Mitad del navegador: contextos y router',
      theme: 'Componentes, CSS y la superficie',
      engine: 'Motor Node: CLI, rutas, plugins',
      ssg: 'Render estático y caché de páginas',
    },

    // Quick start
    quickStartTitle: 'De cero a un sitio',
    quickStartDescription:
      'Un comando monta el proyecto. El servidor de desarrollo y el build de producción son el mismo pipeline.',
    quickStartSteps: [
      {
        title: 'Crea el proyecto',
        description:
          'Elige plantilla: base, blog o i18n. No hace falta archivo de configuración para empezar.',
      },
      {
        title: 'Escribe y previsualiza',
        description:
          'Suelta archivos MDX en docs/. El dev server precalienta rutas y recarga solo la página que editaste.',
      },
      {
        title: 'Compila y despliega',
        description:
          'El build de producción renderiza HTML estático, inlinea el CSS crítico y emite una caché de páginas direccionable por contenido.',
      },
    ],

    // Final CTA
    ctaTitle: '¿Listo para publicar tu documentación?',
    ctaDescription:
      'Empieza con un comando, mantén el stack que ya usas y despliega HTML estático donde quieras.',
    ctaPrimary: 'Leer las guías',
    ctaSecondary: 'Explorar la API',

    // Featured Resources
    featuredTitle: 'Recursos y actualizaciones destacados',
    featuredAll: 'Todos los Recursos',
    featuredRead: 'Leer',

    // About
    aboutTitle: 'Sobre Boltdocs',
    aboutSubtitle:
      'Un motor de documentación creado por gente que escribe documentación, para equipos que quieren publicarla rápido.',
    aboutMissionTitle: 'Nuestra Misión',
    aboutMissionDescription:
      'Escribir documentación a menudo se trata como una ocurrencia tardía porque las herramientas para construirla son demasiado complejas, demasiado lentas o visualmente poco atractivas por defecto. Creamos Boltdocs para proporcionar un motor sin configuración, listo para edge y altamente personalizable que los equipos realmente disfrutan usando.',
    aboutOpenSourceTitle: 'Código Abierto',
    aboutOpenSourceDescription:
      'Boltdocs es orgullosamente código abierto bajo la Licencia MIT. Creemos que las mejores herramientas se construyen de forma colaborativa, y damos la bienvenida a contribuciones de desarrolladores de todo el mundo.',
    aboutDeveloperTitle: 'El Desarrollador',
    aboutDeveloperDescription: 'Boltdocs es construido y mantenido por',
    aboutDeveloperName: 'Jesus Alcala',
    aboutDeveloperSuffix:
      '. Apasionado por mejorar la productividad de los desarrolladores, Jesus creó Boltdocs para resolver puntos problemáticos comunes en documentación y ofrecer una experiencia de escritura superior.',
    aboutFollowGithub: 'Sigue a @jesusalcaladev en GitHub',
    aboutAvatarAlt: 'Jesus Alcala',
    aboutStatsTitle: 'Boltdocs en números',
    aboutPrinciplesTitle: 'Qué optimizamos',
    aboutPrinciples: [
      {
        title: 'Cero configuración',
        description:
          'Un sitio nuevo funciona sin archivo de configuración. Cada opción tiene un valor por defecto sensato.',
      },
      {
        title: 'Pequeño y rápido',
        description:
          'Dos motores Zig hacen las rutas calientes: parseo de markdown y CSS crítico. Los builds siguen siendo incrementales.',
      },
      {
        title: 'Las fronteras correctas',
        description:
          'El motor nunca importa la UI. Temas, plugins y layouts son paquetes, no bifurcaciones.',
      },
      {
        title: 'Herramientas honestas',
        description:
          'Doctor, auditoría y gates de benchmark reportan lo que realmente se mide, no lo que quedaría bien.',
      },
    ],

    // Showcase
    showcaseTitle: 'Showcase',
    showcaseSubtitle: 'Sitios, librerías y plantillas hechas con Boltdocs.',
    showcaseFilterAll: 'Todo',
    showcaseFilterLibrary: 'Librerías',
    showcaseFilterTemplate: 'Plantillas',
    showcaseFilterSite: 'Sitios',
    showcaseVisitDocs: 'Visitar Documentación',
    showcaseViewGithub: 'Ver en GitHub',
    showcaseCtaTitle: '¿Quieres contribuir?',
    showcaseCtaDescription:
      '¿Tienes una sugerencia para una nueva entrada en el Showcase? Abre un issue en el repositorio de GitHub de Boltdocs describiendo el paquete.',
    showcaseOpenIssue: 'Abrir un Issue',

    // Roadmap
    roadmapTitle: 'Lo que viene',
    roadmapSubtitle:
      'Boltdocs 4.0 está disponible en el canal next: un núcleo ESM sobre Vite 8.3, la UI en @bdocs/theme-neutral, @bdocs/runtime y @bdocs/primitives, y un comando boltdocs migrate para sitios 3.x. Abajo está lo publicado y lo que sigue planificado.',
    roadmapTabAll: 'Todo',
    roadmapTabShipped: 'Publicado',
    roadmapTabInProgress: 'En curso',
    roadmapTabPlanning: 'Planificado',
    roadmapShippedLabel: 'publicados',
    roadmapInProgressLabel: 'en curso',
    roadmapPlanningLabel: 'planificados',
    roadmapFiltersLabel: 'Filtros del roadmap',
    roadmapTimelineTitle: 'Línea de releases',
    roadmapTimeline: [
      { version: '3.4', label: 'Línea estable', state: 'stable' },
      { version: '4.0', label: 'Publicada en next', state: 'next' },
      { version: 'Next', label: 'En planificación', state: 'planned' },
    ],

    // Footer
    footerDocumentation: 'Documentación',
    footerContributing: 'Contribuir',
    footerIssues: 'Issues',
    footerBlog: 'Blog',
    footerChangelog: 'Changelog',
    footerGitHub: 'GitHub',
    footerApiReference: 'Referencia API',
    footerAbout: 'Sobre Boltdocs',

    // Banner
    bannerNewVersion:
      '¡Boltdocs 4.0 ya está aquí — un núcleo ESM más ligero, la UI en @bdocs/theme-neutral, @bdocs/runtime y @bdocs/primitives, búsqueda y SEO como plugins, boltdocs migrate para sitios 3.x y binarios Zig mucho más pequeños!',
    bannerReadPost: 'Leer publicación',
  },
} as const

export type TranslationKey = keyof typeof translations.en
