<script setup lang="ts">
import { productFamilies } from '~/data/site'

const { t } = useI18n()
const localePath = useLocalePath()
const { src } = useImage()
</script>

<template>
  <section id="products" class="products">
    <div class="cont">
      <div class="rev">
        <div class="eyebrow">
          <span class="mono">{{ t('products.eyebrow') }}</span>
          <span class="line" />
        </div>
        <h2 class="sec-h2 heading">{{ t('products.title') }}</h2>
      </div>

      <div class="bento" :class="{ single: productFamilies.length === 1 }">
        <!-- .prod → imleç noktası bu kartların üstünde büyür -->
        <NuxtLink
          v-for="family in productFamilies"
          :key="family.id"
          :to="localePath({ path: '/products', query: { type: toQueryValue(family.id) } })"
          class="bento-card rev prod"
          :class="{ wide: family.wide }"
        >
          <img
            :src="src(family.local, family.placeholder)"
            :data-img="family.file"
            :alt="t(`products.items.${family.id}.alt`)"
            loading="lazy"
          >
          <div class="bento-scrim" />
          <div class="bento-body">
            <h3>{{ t(`products.items.${family.id}.title`) }}</h3>
            <span class="mono">{{ t(`products.items.${family.id}.spec`) }}</span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.products {
  background: var(--ink-800);
}

.heading {
  margin-bottom: 3rem;
}

.bento {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.bento-card {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--hairline);
  border-radius: 2px;
  min-height: 300px;
  display: flex;
  align-items: flex-end;
  transition: all 0.35s var(--ease-out);
}

/* ilk kart iki kolon kaplar */
.bento-card.wide {
  grid-column: span 2;
}

/* tek kategori yayındayken kart tüm satırı kaplar */
.bento.single {
  grid-template-columns: 1fr;
}

.bento.single .bento-card {
  grid-column: auto;
  min-height: clamp(300px, 40vw, 520px);
}

.bento-card img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.06);
  filter: grayscale(0.25) contrast(1.05);
  transition:
    transform 0.7s var(--ease-out),
    filter 0.7s var(--ease-out);
  z-index: 0;
}

.bento-card:hover {
  border-color: var(--hairline-strong);
  transform: translateY(-4px);
}

/* ters Ken Burns: hover'da yavaşça küçülüp renge döner */
.bento-card:hover img {
  transform: scale(1);
  filter: grayscale(0);
}

.bento-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    to top,
    rgba(7, 7, 7, 0.92),
    rgba(7, 7, 7, 0.2) 60%,
    transparent
  );
}

.bento-body {
  position: relative;
  z-index: 2;
  padding: 1.75rem;
  width: 100%;
}

.bento-body h3 {
  font-size: 1.5rem;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

@media (max-width: 768px) {
  .bento {
    grid-template-columns: 1fr;
  }

  .bento-card.wide {
    grid-column: span 1;
  }
}
</style>
