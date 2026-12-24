<script setup lang="ts">
import type { Product } from '~/data/products'

/** Katalog ızgarasında ve detay sayfasındaki "benzer ürünler"de kullanılan kart. */
const props = defineProps<{ product: Product }>()

const { t } = useI18n()
const { productName, categoryName, sizeText } = useProductText()
const localePath = useLocalePath()
const { src } = useImage()

const specLine = computed(() =>
  [
    categoryName(props.product.category),
    t(`stone.finish.${props.product.finish}`),
    sizeText(props.product.maxSize),
  ].join(' · '),
)
</script>

<template>
  <!-- .prod → bronz imleç noktası bu kartların üstünde büyür -->
  <NuxtLink
    :to="localePath(`/products/${product.slug}`)"
    class="p-card rev prod"
    :aria-label="`${productName(product)} — ${t('catalog.detailLink')}`"
  >
    <div class="img-wrap">
      <img
        :src="src(product.local, product.placeholder)"
        :data-img="product.file"
        :alt="`${productName(product)} ${t('catalog.imageAlt')}`"
        loading="lazy"
      >

      <span class="stock" :class="{ 'is-in': product.stock === 'instock' }">
        <span class="dot" aria-hidden="true" />
        {{ t(`stone.stock.${product.stock}`) }}
      </span>
    </div>

    <div class="body">
      <h3>{{ productName(product) }}</h3>
      <span class="mono">{{ specLine }}</span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.p-card {
  display: block;
  background: var(--ink-700);
  border: 1px solid var(--hairline);
  border-radius: 2px;
  transition: all 0.35s var(--ease-out);
}

.p-card:hover {
  border-color: var(--hairline-strong);
  background: var(--ink-600);
  transform: translateY(-4px);
}

.img-wrap {
  aspect-ratio: 4 / 3;
  position: relative;
}

/* .img-wrap img temel davranışı base.css'te (scale 1.06 + grayscale);
   hover'ı kart üzerinden tetikliyoruz */
.p-card:hover :deep(.img-wrap img) {
  transform: scale(1);
  filter: grayscale(0);
}

.stock {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.6rem;
  border-radius: 999px;
  border: 1px solid var(--hairline-strong);
  background: rgba(7, 7, 7, 0.72);
  backdrop-filter: blur(10px);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.6rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-1);
}

.stock .dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--text-2);
}

.stock.is-in {
  color: var(--text-0);
}

.stock.is-in .dot {
  background: var(--success);
}

.body {
  padding: 1.25rem 1.25rem 1.5rem;
}

.body h3 {
  font-size: 1.25rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin-bottom: 0.45rem;
}
</style>
