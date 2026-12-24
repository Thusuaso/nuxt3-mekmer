<script setup lang="ts">
/** Navbar'daki dil seçici — aynı sayfanın diğer dildeki adresine gider. */
const { t, locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()

const LABELS: Record<string, string> = { en: 'English', tr: 'Türkçe' }

const root = ref<HTMLElement | null>(null)
const open = ref(false)

const onOutside = (event: Event) => {
  if (!root.value?.contains(event.target as Node)) open.value = false
}

onMounted(() => document.addEventListener('pointerdown', onOutside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutside))
watch(() => route.fullPath, () => (open.value = false))
</script>

<template>
  <div ref="root" class="lang" @keydown.esc="open = false">
    <button
      type="button"
      class="lang-btn mono"
      :aria-label="`${t('nav.langLabel')}: ${LABELS[locale]}`"
      :aria-expanded="open"
      aria-controls="lang-menu"
      @click="open = !open"
    >
      <iconify-icon icon="lucide:globe" aria-hidden="true" />
      {{ locale }}
      <iconify-icon icon="lucide:chevron-down" class="chev" :class="{ up: open }" aria-hidden="true" />
    </button>

    <ul id="lang-menu" class="lang-menu" :class="{ open }">
      <li v-for="item in locales" :key="item.code">
        <NuxtLink
          :to="switchLocalePath(item.code)"
          :hreflang="item.code"
          :lang="item.code"
          :aria-current="item.code === locale ? 'true' : undefined"
          :class="{ on: item.code === locale }"
          @click="open = false"
        >
          {{ LABELS[item.code] }}
          <iconify-icon v-if="item.code === locale" icon="lucide:check" aria-hidden="true" />
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.lang {
  position: relative;
}

.lang-btn {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 0.25rem;
  background: none;
  border: none;
  color: var(--text-0);
  text-transform: uppercase;
  cursor: pointer;
}

.chev {
  transition: transform 0.25s var(--ease-out);
}

.chev.up {
  transform: rotate(180deg);
}

.lang-menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  min-width: 9.5rem;
  margin: 0;
  padding: 0.35rem;
  list-style: none;
  background: var(--ink-800);
  border: 1px solid var(--hairline-strong);
  border-radius: 2px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-4px);
  transition: all 0.2s var(--ease-out);
  /* açık ürün menüsünün üstünde kalsın */
  z-index: 110;
}

.lang-menu.open {
  opacity: 1;
  visibility: visible;
  transform: none;
}

.lang-menu a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 0.75rem;
  color: var(--text-1);
  font-size: 0.875rem;
}

.lang-menu a:hover,
.lang-menu a.on {
  color: var(--text-0);
  background: var(--ink-700);
}
</style>
