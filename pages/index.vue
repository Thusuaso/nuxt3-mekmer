<script setup lang="ts">
import { showProjects } from '~/data/site'

const { t } = useI18n()

// title app.vue'daki titleTemplate ile "<tagline> — MEKMER" olur,
// o yüzden burada marka adını tekrar yazmıyoruz
useSeoMeta({
  title: () => t('brand.tagline'),
  description: () => t('meta.description'),
  ogTitle: () => t('meta.title'),
  ogDescription: () => t('meta.description'),
  ogType: 'website',
})
</script>

<template>
  <div>
    <HomeHero />
    <HomeMarquee />
    <HomeCapability />
    <HomeProducts />
    <HomeProcess />
    <HomeShowcase />
    <HomeStats />
    <HomeProjects v-if="showProjects" />
    <HomeClosing />
  </div>
</template>
