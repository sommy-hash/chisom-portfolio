export default defineNuxtConfig({
  modules: ['@nuxt/ui', 'nuxt-auth-utils', '@nuxtjs/sitemap', '@nuxt/image'],
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-05-12',
  devtools: { enabled: process.env.NUXT_DEVTOOLS === '1' },

  // Auto-reload when a stale chunk fails to load post-deploy
  // (https://nuxt.com/docs/getting-started/error-handling#chunk-errors)
  experimental: {
    emitRouteChunkError: 'automatic',
  },

  // Force light mode everywhere. `preference: 'light'` makes Nuxt UI / Tailwind
  // ignore the OS setting, and the pre-paint script below (see app.head) hard-
  // locks <html> to light so a stale `color-mode: dark` in localStorage can
  // never re-introduce the `.dark` class.
  colorMode: {
    preference: 'light',
    fallback: 'light',
    storageKey: 'color-mode',
  },

  site: {
    url: 'https://chisomce.com',
    name: 'Chisom Chukwuemeka-Eke',
  },

  sitemap: {
    exclude: ['/admin/**'],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      // Tell the browser to render a light canvas from the first paint, even
      // when the visitor's OS is in dark mode (keeps the page from flashing the
      // dark default canvas before CSS loads).
      meta: [{ name: 'color-scheme', content: 'light' }],
      script: [
        {
          // Hard-lock light mode before the first paint: strip any `.dark` class
          // and normalise the stored color-mode to 'light' so a stale value can
          // never flash a dark theme. Runs synchronously in <head>.
          innerHTML:
            "try{var d=document.documentElement;d.classList.remove('dark');d.classList.add('light');localStorage.setItem('color-mode','light')}catch(e){}",
          tagPosition: 'head',
        },
        {
          // Pre-paint gate for the site loader. Runs synchronously in <head>
          // before the body renders, so on the first visit of a session it
          // flags <html> as loader-active and the SSR'd curtain
          // (components/site-loader.vue) is painted on the very first frame —
          // no flash of the real page first. On repeat visits the flag is
          // absent, so the curtain stays display:none and never flashes.
          // Stamped with the CSP nonce automatically by server/plugins/02.csp-nonce.ts.
          innerHTML:
            "try{if(sessionStorage.getItem('site-loader-shown')!=='1')document.documentElement.classList.add('loader-active')}catch(e){}",
          tagPosition: 'head',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      ],
    },
  },

  runtimeConfig: {
    mongodbUri: process.env.MONGODB_URI,
    cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME,
    cloudinaryApiKey: process.env.CLOUDINARY_API_KEY,
    cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET,
    adminEmail: process.env.ADMIN_EMAIL,
    adminPassword: process.env.ADMIN_PASSWORD,
    adminName: process.env.ADMIN_NAME,
    oauth: {
      google: {
        clientId: process.env.NUXT_OAUTH_GOOGLE_CLIENT_ID,
        clientSecret: process.env.NUXT_OAUTH_GOOGLE_CLIENT_SECRET,
      },
    },
    session: {
      maxAge: 60 * 60 * 8, // 8 hours
      // 'lax' (not 'strict') so the session cookie survives the cross-site
      // top-level redirect back from Google's OAuth consent screen; 'strict'
      // would be withheld on that navigation and bounce the user to /login.
      cookie: { sameSite: 'lax', secure: true, httpOnly: true },
    },
  },

  nitro: {
    routeRules: {
      // CSP, HSTS, COOP, CORP and Permissions-Policy are set per-request in
      // server/middleware/01.security-headers.ts so script-src can carry a
      // per-request nonce instead of 'unsafe-inline'. Static headers stay here.
      '/**': {
        headers: {
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'DENY',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
          'X-Powered-By': '',
        },
      },
    },
  },
})
