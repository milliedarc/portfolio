// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@nuxt/content', '@nuxt/image', '@vueuse/nuxt'],

  devtools: {
    enabled: true
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  // Follow the visitor's OS light/dark setting; fall back to dark (most screenshots are dark)
  // when the browser doesn't report one. The header toggle still overrides it.
  colorMode: {
    preference: 'system',
    fallback: 'dark'
  },

  icon: {
    clientBundle: {
      // Project icons come from content front matter, so the code scan can't see them;
      // bundle them so the prerendered site never fetches icons at runtime
      icons: [
        'lucide:disc-3',
        'lucide:whole-word',
        'lucide:clipboard-list',
        'lucide:message-square-text',
        'lucide:gift'
      ]
    }
  },

  content: {
    // Node 22.5+ ships SQLite, so no native better-sqlite3 build is needed
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: {
        // PHP isn't in the default set, and the "Under the hood" snippets are Laravel code
        highlight: { langs: ['php', 'ts', 'js', 'vue', 'json', 'bash'] }
      }
    }
  },

  compatibilityDate: '2026-06-30',

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/']
    }
  },

  eslint: {
    config: {
      // Prettier handles formatting
      stylistic: false
    }
  },

  image: {
    quality: 80,
    format: ['avif', 'webp']
  }
})
