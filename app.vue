<script setup lang="ts">
const { t } = useI18n()
const head = useLocaleHead({ addSeoAttributes: true })

useHead(() => ({
  htmlAttrs: head.value.htmlAttrs,
  link: head.value.link,
  meta: head.value.meta,
  titleTemplate: (title?: string) =>
    title ? `${title} — ${t('brand.name')}` : t('meta.title'),
}))

// Paylaşım kartı (WhatsApp, LinkedIn…) — ürün sayfaları kendi fotoğrafını kullanır
useSeoMeta({
  ogSiteName: 'MEKMER',
  ogType: 'website',
  ogImage: `${siteUrl}/og-mekmer.jpg`,
  twitterCard: 'summary_large_image',
})

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'MEKMER',
        url: `${siteUrl}/`,
        email: 'info@mekmer.com',
        telephone: t('footer.phoneHref'),
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Akhan, Cafer Sadık Abalıoğlu Blv. No: 119',
          postalCode: '20180',
          addressLocality: 'Pamukkale',
          addressRegion: 'Denizli',
          addressCountry: 'TR',
        },
      }),
    },
  ],
}))
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
