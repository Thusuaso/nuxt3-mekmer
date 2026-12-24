<script setup lang="ts">
import type { Selection } from '~/data/selections'

/**
 * Proje galerisindeki seleksiyon kartı.
 *
 * Başlık/açıklama metni yok — kart adını klasör adından alıyor, altındaki
 * mono satır da sadece fotoğraf sayısını veriyor. Kapak görseli listedeki
 * ilk fotoğraf.
 */
const props = defineProps<{ selection: Selection }>()

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <!-- .prod → bronz imleç noktası bu kartların üstünde büyür -->
  <NuxtLink
    :to="localePath(`/projects/${selection.country}/${selection.slug}`)"
    class="s-card rev prod"
    :aria-label="`${selection.label} — ${selection.countryLabel}`"
  >
    <div class="img-wrap">
      <img
        :src="selection.images[0]"
        :alt="`${selection.label}, ${selection.countryLabel}`"
        loading="lazy"
      >
      <div class="scrim" />

      <span v-if="selection.images.length > 1" class="mono shots">
        {{ t('projects.photoCount', { n: selection.images.length }, selection.images.length) }}
      </span>
    </div>

    <h3>{{ selection.label }}</h3>
    <span class="mono meta">{{ selection.countryLabel }}</span>
  </NuxtLink>
</template>

<style scoped>
.s-card {
  display: block;
}

.img-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  margin-bottom: 1rem;
  border: 1px solid var(--hairline);
  border-radius: 2px;
}

.img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.04);
  filter: grayscale(0.25);
  transition:
    transform 0.6s var(--ease-out),
    filter 0.6s var(--ease-out);
}

.s-card:hover .img-wrap img {
  transform: scale(1);
  filter: grayscale(0);
}

.scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(7, 7, 7, 0.55), transparent 55%);
}

.shots {
  position: absolute;
  left: 0.875rem;
  bottom: 0.875rem;
  padding: 0.3rem 0.55rem;
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  color: var(--text-0);
  background: rgba(7, 7, 7, 0.6);
  border: 1px solid var(--hairline);
  border-radius: 2px;
  backdrop-filter: blur(6px);
}

.s-card h3 {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--text-0);
  transition: color 0.3s var(--ease-out);
}

.s-card:hover h3 {
  color: var(--bronze);
}

.meta {
  display: block;
  margin-top: 0.35rem;
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-2);
}
</style>
