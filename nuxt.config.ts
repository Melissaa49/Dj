import { site } from './app/data/site'

export default defineNuxtConfig({
  compatibilityDate: '2026-05-26',

  devtools: {
    enabled: false
  },

  features: { inlineStyles: true },

  // Bundle Lucide with the SSR output to avoid CommonJS requiring Vue ESM.
  vite: { ssr: { noExternal: ['lucide-vue-next'] } },
  nitro: { externals: { inline: ['lucide-vue-next'] } },

  css: ['~/assets/css/main.css'],

  // @nuxtjs/seo regroupe : sitemap, robots, schema-org, og-image et seo-utils.
  // -> canonical + og:url générés automatiquement sur chaque page (site.url + route),
  //    robots.txt généré à partir de public/_robots.txt avec la ligne Sitemap.
  modules: ['@nuxtjs/i18n', '@nuxt/image', '@nuxtjs/seo'],

  // Traduction FR (par défaut, sans préfixe) / EN (/en/...) / IT (/it/...).
  // Textes d'interface : i18n/locales/*.json — contenus (prestations, FAQ…) : app/data/content/*.ts
  i18n: {
    baseUrl: site.url,
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' },
      { code: 'en', language: 'en-GB', name: 'English', file: 'en.json' },
      { code: 'it', language: 'it-IT', name: 'Italiano', file: 'it.json' }
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'nino_lang',
      redirectOn: 'root',
      alwaysRedirect: false,
      fallbackLocale: 'fr'
    }
  },

  site: {
    url: site.url,
    name: site.name,
    description: site.description
  },

  sitemap: {
    autoLastmod: true
  },

  // On utilise notre propre image OG statique (public/og-image.jpg).
  ogImage: {
    enabled: false
  },

  image: {
    quality: 82,
    format: ['webp']
  },

  // Variables d'environnement (voir .env.example) :
  // NUXT_RESEND_API_KEY, NUXT_CONTACT_TO, NUXT_CONTACT_FROM
  runtimeConfig: {
    resendApiKey: '',
    contactTo: '',
    contactFrom: ''
  },

  routeRules: {
    '/images/**': { headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' } },
    '/audio/**': { headers: { 'cache-control': 'public, max-age=604800' } }
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      titleTemplate: `%s | ${site.name}`,
      meta: [
        { name: 'theme-color', content: '#0d0b09' },
        { property: 'og:image', content: `${site.url}/og-image.jpg` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Arimo:wght@400;500;600;700&family=Montserrat:wght@400;500;600&family=Red+Hat+Display:wght@400;500;600;700&display=swap'
        },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ]
    }
  }
})
