export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },

  // product-catalog: public/images/urunler/ altındaki ürün klasörlerini tarar
  // ve data/urun-katalogu.generated.json dosyasını üretir.
  // Ürün ekleme yöntemi: public/images/urunler/NASIL-URUN-EKLENIR.md
  modules: ['@nuxtjs/i18n', '~/modules/product-catalog'],

  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],

  runtimeConfig: {
    // ── SMTP: iletişim formu mail gönderimi ──────────────────────
    // Değerler .env dosyasından gelir (bkz. .env.example). Boş bırakılırsa
    // form 503 döner ve mesaj sunucu log'una yazılır — sessizce kaybolmaz.
    smtpHost: '',
    smtpPort: '587',
    smtpUser: '',
    smtpPass: '',
    mailTo: '',
    mailFrom: '',

    public: {
      // true  → Unsplash placeholder fotoğrafları gösterilir
      // false → public/images/ altındaki kendi fotoğraflarımız gösterilir
      // .env dosyasına NUXT_PUBLIC_USE_PLACEHOLDER_IMAGES=false yazarak da kapatabilirsin
      usePlaceholderImages: true,
    },
  },

  i18n: {
    // canonical ve og:url adreslerinin tam (https://…) yazılması için
    baseUrl: 'https://www.mekmer.com',
    // Site tek dilli: İngilizce. tr.json dosyası arşiv olarak duruyor,
    // yeniden iki dile dönmek istenirse buraya locales listesine eklenir.
    strategy: 'no_prefix',
    defaultLocale: 'en',
    langDir: 'locales',
    locales: [{ code: 'en', language: 'en-US', name: 'EN', file: 'en.json' }],
    detectBrowserLanguage: false,
    bundle: { optimizeTranslationDirective: false },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#070707' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800&family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@500&display=swap',
        },
      ],
      script: [
        {
          src: 'https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js',
          defer: true,
        },
      ],
    },
  },

  vue: {
    compilerOptions: {
      // <iconify-icon> bir custom element — Vue onu kendi component'i sanmasın
      isCustomElement: (tag) => tag === 'iconify-icon',
    },
  },
})
