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
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
