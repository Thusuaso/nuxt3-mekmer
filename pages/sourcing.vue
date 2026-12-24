<script setup lang="ts">
import {
  getSupplyRegions,
  products,
  sourcingAdvantages,
  sourcingCriteria,
  sourcingSteps,
  supplyBlockImage,
  supplyHeaderImage,
} from '~/data/products'

const { t } = useI18n()
const { productName, categoryName } = useProductText()
const localePath = useLocalePath()
const { src } = useImage()

/* Bölgeler ürün verisinden türetiliyor — yeni ürün eklenince
   bu sayfa kendiliğinden güncellenir, ayrı liste bakımı yok. */
const regions = getSupplyRegions()

useSeoMeta({
  title: () => t('seo.supply'),
  description: () => t('seo.supplyDesc'),
  ogTitle: () => `${t('seo.supply')} — ${t('brand.name')}`,
  ogDescription: () => t('seo.supplyDesc'),
})
</script>

<template>
  <div>
    <SitePageHeader
      :eyebrow="t('supply.eyebrow')"
      :title="t('supply.title')"
      :lede="t('supply.lede')"
      :meta="t('supply.meta', { count: regions.length, products: products.length })"
      :image="supplyHeaderImage"
      :image-alt="t('supply.imageAlt')"
    />

    <!-- ── 01 ocak seçim kriterleri ───────────────────────────── -->
    <section class="criteria-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('supply.criteriaEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2">{{ t('supply.criteriaTitle') }}</h2>
          <p class="body-lg intro">{{ t('supply.criteriaBody') }}</p>
        </div>

        <div class="criteria-grid">
          <article v-for="item in sourcingCriteria" :key="item.id" class="c-card card rev">
            <iconify-icon :icon="item.icon" class="c-icon" />
            <h3>{{ t(`supply.criteria.${item.id}.title`) }}</h3>
            <p>{{ t(`supply.criteria.${item.id}.body`) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- ── 02 tedarik bölgeleri ───────────────────────────────── -->
    <section class="regions-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('supply.regionsEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2">{{ t('supply.regionsTitle') }}</h2>
          <p class="body-lg intro">{{ t('supply.regionsBody') }}</p>
        </div>

        <div class="regions">
          <article
            v-for="group in regions"
            :key="group.region"
            class="r-row rev"
            :class="{ 'is-imported': group.region === 'İthal' }"
          >
            <div class="r-head">
              <h3>{{ group.region === 'İthal' ? t('supply.imported') : group.region }}</h3>
              <span class="mono r-count">
                {{ t('supply.regionCount', { n: group.items.length }) }}
              </span>
            </div>

            <!-- yöredeki taşlar, doğrudan ürün sayfasına link -->
            <div class="r-stones">
              <NuxtLink
                v-for="item in group.items"
                :key="item.slug"
                :to="localePath(`/products/${item.slug}`)"
                class="stone-chip"
              >
                <span class="s-thumb">
                  <img
                    :src="src(item.local, item.placeholder)"
                    :data-img="item.file"
                    alt=""
                    loading="lazy"
                  >
                </span>
                <span class="s-name">{{ productName(item) }}</span>
                <span class="mono s-type">{{ categoryName(item.category) }}</span>
              </NuxtLink>
            </div>
          </article>
        </div>

        <p class="mono imported-note rev">{{ t('supply.importedNote') }}</p>
      </div>
    </section>

    <!-- ── 03 tedarik süreci ──────────────────────────────────── -->
    <section class="process-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('supply.processEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2 proc-h2">{{ t('supply.processTitle') }}</h2>
        </div>

        <ol class="steps">
          <li v-for="(step, i) in sourcingSteps" :key="step" class="step rev">
            <div class="s-num mono">{{ String(i + 1).padStart(2, '0') }}</div>
            <h3>{{ t(`supply.steps.${step}.title`) }}</h3>
            <p>{{ t(`supply.steps.${step}.body`) }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ── 04 bu modelin getirdiği ────────────────────────────── -->
    <section class="why-section">
      <div class="cont why-split">
        <div class="why-text rev">
          <div class="eyebrow">
            <span class="mono">{{ t('supply.whyEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2">{{ t('supply.whyTitle') }}</h2>

          <div class="why-list">
            <div v-for="adv in sourcingAdvantages" :key="adv" class="why-item">
              <h3>{{ t(`supply.why.${adv}.title`) }}</h3>
              <p>{{ t(`supply.why.${adv}.body`) }}</p>
            </div>
          </div>
        </div>

        <div class="why-img img-wrap rev">
          <img
            :src="src(supplyBlockImage.local, supplyBlockImage.placeholder)"
            :data-img="supplyBlockImage.file"
            :alt="t('supply.whyImageAlt')"
            loading="lazy"
          >
        </div>
      </div>
    </section>

    <!-- ── kapanış ────────────────────────────────────────────── -->
    <section class="search-cta">
      <div class="cont rev">
        <p class="mono s-eyebrow">{{ t('supply.ctaEyebrow') }}</p>
        <h2>{{ t('supply.ctaTitle') }}</h2>
        <p class="s-body">{{ t('supply.ctaBody') }}</p>

        <div class="s-btns">
          <NuxtLink :to="localePath('/contact')" class="btn btn-pri">
            {{ t('supply.ctaPrimary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink :to="localePath('/products')" class="btn btn-sec">
            {{ t('supply.ctaSecondary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro {
  margin-top: 1.5rem;
  margin-bottom: 3rem;
}

/* ── 01 kriterler ───────────────────────────────────────────── */

.criteria-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.c-card {
  padding: 2rem;
}

.c-icon {
  font-size: 1.6rem;
  color: var(--bronze-400);
  display: block;
  margin-bottom: 1.25rem;
}

.c-card h3 {
  font-size: 1.25rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin-bottom: 0.6rem;
}

.c-card p {
  line-height: 1.7;
  font-size: 0.95rem;
}

/* ── 02 bölgeler ────────────────────────────────────────────── */

.regions-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.regions {
  border-top: 1px solid var(--hairline);
}

.r-row {
  display: grid;
  grid-template-columns: 16rem 1fr;
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: start;
  padding: clamp(1.75rem, 4vw, 2.25rem) 0;
  border-bottom: 1px solid var(--hairline);
}

.r-head {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.r-head h3 {
  font-size: 1.375rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
}

/* ithal satırı yöre adı değil, ayırt edilsin */
.is-imported .r-head h3 {
  color: var(--text-1);
  font-style: italic;
}

.r-stones {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.stone-chip {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.5rem 1rem 0.5rem 0.5rem;
  border: 1px solid var(--hairline);
  border-radius: 999px;
  background: var(--ink-700);
  transition: all 0.3s var(--ease-out);
}

.stone-chip:hover {
  border-color: var(--bronze-400);
  background: var(--ink-600);
}

.s-thumb {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  overflow: hidden;
  flex-shrink: 0;
}

.s-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.3) contrast(1.05);
  transition: filter 0.4s var(--ease-out);
}

.stone-chip:hover .s-thumb img {
  filter: grayscale(0);
}

.s-name {
  font-size: 0.9375rem;
  color: var(--text-0);
}

.s-type {
  color: var(--text-2);
}

.imported-note {
  margin-top: 1.75rem;
  line-height: 1.7;
  max-width: 70ch;
  letter-spacing: 0.1em;
}

/* ── 03 süreç ───────────────────────────────────────────────── */

.proc-h2 {
  margin-bottom: 3rem;
}

.steps {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.step {
  padding-top: 1.5rem;
  border-top: 1px solid var(--hairline-strong);
}

.s-num {
  color: var(--bronze-400);
  margin-bottom: 1rem;
}

.step h3 {
  font-size: 1.125rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin-bottom: 0.6rem;
}

.step p {
  font-size: 0.9rem;
  line-height: 1.65;
}

/* ── 04 neden ───────────────────────────────────────────────── */

.why-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.why-split {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;
}

.why-list {
  margin-top: 2.5rem;
  border-top: 1px solid var(--hairline);
}

.why-item {
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--hairline);
}

.why-item h3 {
  font-size: 1.25rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin-bottom: 0.5rem;
}

.why-item p {
  line-height: 1.7;
  max-width: 58ch;
}

.why-img {
  aspect-ratio: 3 / 4;
  border: 1px solid var(--hairline);
  border-radius: 2px;
  position: sticky;
  top: 120px;
}

.why-img:hover :deep(img) {
  transform: scale(1);
  filter: grayscale(0);
}

/* ── kapanış ────────────────────────────────────────────────── */

.search-cta {
  background: var(--marble-50);
  color: var(--ink-900);
  text-align: center;
}

.s-eyebrow {
  color: var(--bronze-600);
  display: flex;
  justify-content: center;
}

.search-cta h2 {
  color: var(--ink-900);
  font-size: clamp(2.25rem, 5vw, 4.5rem);
  margin-top: 1.5rem;
}

.s-body {
  color: #454340;
  max-width: 52ch;
  margin: 1.5rem auto 2.5rem;
  font-size: 1.0625rem;
  line-height: 1.7;
}

.s-btns {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.search-cta :deep(.btn-pri) {
  color: var(--ink-900);
}

.search-cta :deep(.btn-sec) {
  border-color: rgba(7, 7, 7, 0.25);
  color: var(--ink-900);
}

.search-cta :deep(.btn-sec:hover) {
  border-color: var(--bronze-600);
  color: var(--bronze-600);
}

/* ── duyarlı ────────────────────────────────────────────────── */

@media (max-width: 1024px) {
  .criteria-grid {
    grid-template-columns: 1fr;
  }

  .r-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .steps {
    grid-template-columns: repeat(2, 1fr);
  }

  .why-split {
    grid-template-columns: 1fr;
  }

  .why-img {
    position: static;
    aspect-ratio: 16 / 10;
    order: -1;
  }
}

@media (max-width: 560px) {
  .steps {
    grid-template-columns: 1fr;
  }

  .s-btns .btn {
    flex: 1;
    justify-content: center;
  }
}
</style>
