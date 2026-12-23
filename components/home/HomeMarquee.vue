<script setup lang="ts">
import { marqueeItems } from '~/data/site'

const { t } = useI18n()

/**
 * Kesintisiz döngü için liste iki kez basılır, animasyon -%50'ye kayar.
 * Az öğe varken yarısı geniş ekranı doldursun diye önce en az 12 öğeye çoğaltılır.
 */
const repeat = Math.max(1, Math.ceil(12 / marqueeItems.length))
const half = Array.from({ length: repeat }, () => marqueeItems).flat()
const loop = [...half, ...half]
</script>

<template>
  <div class="marquee-band">
    <div class="marquee">
      <span v-for="(item, i) in loop" :key="`${item.id}-${i}`" class="m-item">
        <iconify-icon v-if="item.icon" :icon="item.icon" class="icon" />
        {{ t(`marquee.${item.id}`) }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.marquee-band {
  border-block: 1px solid var(--hairline);
  padding: 1.5rem 0;
  overflow: hidden;
}

.marquee {
  display: flex;
  gap: 4rem;
  width: max-content;
  animation: scroll 45s linear infinite;
}

.marquee-band:hover .marquee {
  animation-play-state: paused;
}

.m-item {
  font-family: 'Archivo', sans-serif;
  font-weight: 700;
  color: var(--text-2);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 1.1rem;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.icon {
  color: var(--bronze-400);
}

@keyframes scroll {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee {
    animation: none;
  }
}
</style>
