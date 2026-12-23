<script setup lang="ts">
import {
  facilityStats,
  processSteps,
  productionHeaderImage,
  productionLines,
  qualitySteps,
  stepOwner,
} from '~/data/site'
import { edgeOptions, finishOptions } from '~/data/products'

const { t } = useI18n()
const localePath = useLocalePath()
const { src } = useImage()

useSeoMeta({
  title: () => t('seo.production'),
  description: () => t('seo.productionDesc'),
  ogTitle: () => `${t('seo.production')} — ${t('brand.name')}`,
  ogDescription: () => t('seo.productionDesc'),
})
</script>

<template>
  <div>
    <SitePageHeader
      :eyebrow="t('production.eyebrow')"
      :title="t('production.title')"
      :lede="t('production.lede')"
      :meta="t('production.meta')"
      :image="productionHeaderImage"
      :image-alt="t('production.imageAlt')"
    />

    <!-- ── 01 üretim akışı ──────────────────────────────────────
         Hangi adım tesiste, hangisi fason — etiketle açıkça
         gösteriliyor; iş modelini gizlemek yerine anlatıyoruz. -->
    <section class="flow-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('production.flowEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2">{{ t('production.flowTitle') }}</h2>
          <p class="body-lg flow-body">{{ t('production.flowBody') }}</p>
        </div>

        <ol class="flow">
          <li
            v-for="(step, i) in processSteps"
            :key="step"
            class="flow-step rev"
            :class="`own-${stepOwner[step]}`"
          >
            <div class="f-num mono">{{ String(i + 1).padStart(2, '0') }}</div>

            <div class="f-body">
              <div class="f-head">
                <h3>{{ t(`process.steps.${step}.title`) }}</h3>
                <span class="badge mono">{{ t(`production.owner.${stepOwner[step]}`) }}</span>
              </div>
              <p>{{ t(`process.steps.${step}.body`) }}</p>
              <span class="mono f-note">{{ t(`production.ownerNote.${stepOwner[step]}`) }}</span>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- ── 02 hatlarımız ───────────────────────────────────────── -->
    <section class="lines-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('production.linesEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2 lines-h2">{{ t('production.linesTitle') }}</h2>
        </div>

        <!-- tek tek satır: görsel ve metin sırası dönüşümlü -->
        <article
          v-for="(line, i) in productionLines"
          :key="line.id"
          class="line-block rev"
          :class="{ flip: i % 2 === 1 }"
        >
          <div class="img-wrap l-img">
            <img
              :src="src(line.local, line.placeholder)"
              :data-img="line.file"
              :alt="t(`production.lines.${line.id}.imageAlt`)"
              loading="lazy"
            >
          </div>

          <div class="l-text">
            <span class="mono l-index">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3>{{ t(`production.lines.${line.id}.title`) }}</h3>
            <p>{{ t(`production.lines.${line.id}.body`) }}</p>

            <div class="l-specs">
              <div v-for="spec in line.specs" :key="spec" class="spec">
                <div class="v">{{ t(`production.lines.${line.id}.specs.${spec}.value`) }}</div>
                <span class="mono">
                  {{ t(`production.lines.${line.id}.specs.${spec}.label`) }}
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- ── 03 yüzey seçenekleri ───────────────────────────────── -->
    <section class="finish-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('production.finishEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2">{{ t('production.finishTitle') }}</h2>
          <p class="body-lg finish-body">{{ t('production.finishBody') }}</p>
        </div>

        <div class="finishes">
          <div v-for="finish in finishOptions" :key="finish.id" class="finish card rev">
            <div class="img-wrap f-img">
              <img
                :src="src(finish.local, finish.placeholder)"
                :data-img="finish.file"
                :alt="t('product.finishAlt', { finish: t(`stone.finish.${finish.id}`) })"
                loading="lazy"
              >
            </div>
            <div class="f-card-body">
              <h4>{{ t(`stone.finish.${finish.id}`) }}</h4>
              <span class="mono">{{ t(`product.finishDesc.${finish.id}`) }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 03b kenar profilleri ───────────────────────────────── -->
    <section class="edge-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('production.edgeEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2">{{ t('production.edgeTitle') }}</h2>
          <p class="body-lg finish-body">{{ t('production.edgeBody') }}</p>
        </div>

        <div class="edges">
          <div v-for="edge in edgeOptions" :key="edge.id" class="finish card rev">
            <div class="img-wrap f-img">
              <img
                :src="src(edge.local, edge.placeholder)"
                :data-img="edge.file"
                :alt="t('production.edgeAlt', { edge: t(`production.edge.${edge.id}`) })"
                loading="lazy"
              >
            </div>
            <div class="f-card-body">
              <h4>{{ t(`production.edge.${edge.id}`) }}</h4>
              <span class="mono">{{ t(`production.edgeDesc.${edge.id}`) }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 04 kalite kontrol ──────────────────────────────────── -->
    <section class="quality-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('production.qualityEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2 quality-h2">{{ t('production.qualityTitle') }}</h2>
        </div>

        <div class="quality-grid">
          <article v-for="step in qualitySteps" :key="step.id" class="q-card card rev">
            <iconify-icon :icon="step.icon" class="q-icon" />
            <h3>{{ t(`production.quality.${step.id}.title`) }}</h3>
            <p>{{ t(`production.quality.${step.id}.body`) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- ── tesis sayıları ─────────────────────────────────────── -->
    <section class="facility-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('production.statsEyebrow') }}</span>
            <span class="line" />
          </div>
        </div>

        <div class="facility-grid">
          <div v-for="stat in facilityStats" :key="stat" class="f-stat rev">
            <div class="num">{{ t(`production.stats.${stat}.value`) }}</div>
            <div class="mono lbl">{{ t(`production.stats.${stat}.label`) }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── tesisten kareler: kaydırmalı galeri ─────────────────── -->
    <ProductionGallery />

    <!-- ── kapanış: tesis gezisi ──────────────────────────────── -->
    <section class="visit-cta">
      <div class="cont rev">
        <p class="mono v-eyebrow">{{ t('production.ctaEyebrow') }}</p>
        <h2>{{ t('production.ctaTitle') }}</h2>
        <p class="v-body">{{ t('production.ctaBody') }}</p>

        <div class="v-btns">
          <NuxtLink :to="localePath('/iletisim')" class="btn btn-pri">
            {{ t('production.ctaPrimary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink :to="localePath('/iletisim')" class="btn btn-sec">
            {{ t('production.ctaSecondary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ── 01 akış ────────────────────────────────────────────────── */

.flow-body {
  margin-top: 1.5rem;
}

.flow {
  list-style: none;
  margin-top: clamp(2.5rem, 6vw, 4rem);
  border-top: 1px solid var(--hairline);
}

.flow-step {
  display: grid;
  grid-template-columns: 5rem 1fr;
  gap: clamp(1rem, 3vw, 2.5rem);
  padding: clamp(1.75rem, 4vw, 2.5rem) 0;
  border-bottom: 1px solid var(--hairline);
  /* sol kenarda sahipliği gösteren ince bronz/nötr şerit */
  border-left: 2px solid transparent;
  padding-left: clamp(1rem, 2vw, 1.75rem);
  transition: border-color 0.35s var(--ease-out), background 0.35s var(--ease-out);
}

.flow-step:hover {
  background: var(--ink-800);
}

/* tesiste yapılan adımlar bronz, dışarıdakiler nötr */
.flow-step.own-inhouse {
  border-left-color: var(--bronze-400);
}

.flow-step.own-outsourced,
.flow-step.own-supply {
  border-left-color: var(--hairline-strong);
}

.f-num {
  font-size: 0.75rem;
  color: var(--text-2);
  padding-top: 0.35rem;
}

.f-head {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
}

.f-head h3 {
  font-size: 1.5rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
}

.badge {
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  border: 1px solid var(--hairline-strong);
  font-size: 0.6rem;
  letter-spacing: 0.12em;
}

.own-inhouse .badge {
  background: var(--grad);
  border-color: transparent;
  color: var(--ink-900);
}

.f-body p {
  line-height: 1.7;
  max-width: 62ch;
}

.f-note {
  display: block;
  margin-top: 0.75rem;
  letter-spacing: 0.1em;
}

/* ── 02 hatlar ──────────────────────────────────────────────── */

.lines-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.lines-h2 {
  margin-bottom: clamp(2.5rem, 6vw, 4rem);
}

.line-block {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
}

.line-block + .line-block {
  margin-top: clamp(3rem, 7vw, 6rem);
  padding-top: clamp(3rem, 7vw, 6rem);
  border-top: 1px solid var(--hairline);
}

/* ikinci blokta görsel sağa geçer */
.line-block.flip .l-img {
  order: 2;
}

.l-img {
  aspect-ratio: 4 / 3;
  border: 1px solid var(--hairline);
  border-radius: 2px;
}

.line-block:hover :deep(.l-img img) {
  transform: scale(1);
  filter: grayscale(0);
}

.l-index {
  color: var(--bronze-400);
}

.l-text h3 {
  font-size: clamp(1.5rem, 2.5vw, 2.25rem);
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  margin: 0.75rem 0 1rem;
}

.l-text p {
  line-height: 1.7;
  max-width: 54ch;
}

.l-specs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--hairline);
}

.spec .v {
  font-family: 'Archivo', sans-serif;
  color: var(--bronze-400);
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 0.2rem;
}

/* ── 03 yüzeyler ────────────────────────────────────────────── */

.finish-body {
  margin-top: 1.5rem;
  margin-bottom: 3rem;
}

.finishes {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.edge-section {
  padding-top: 0;
}

.edges {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1.5rem;
}

.finish {
  overflow: hidden;
}

.f-img {
  aspect-ratio: 4 / 3;
}

.finish:hover :deep(.f-img img) {
  transform: scale(1);
  filter: grayscale(0);
}

.f-card-body {
  padding: 1.1rem 1.25rem 1.4rem;
}

.f-card-body h4 {
  font-family: 'Archivo', sans-serif;
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text-0);
  margin-bottom: 0.3rem;
}

/* ── 04 kalite ──────────────────────────────────────────────── */

.quality-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.quality-h2 {
  margin-bottom: 3rem;
}

.quality-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.q-card {
  padding: 2rem;
}

.q-icon {
  font-size: 1.75rem;
  color: var(--bronze-400);
  display: block;
  margin-bottom: 1.25rem;
}

.q-card h3 {
  font-size: 1.25rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin-bottom: 0.6rem;
}

.q-card p {
  line-height: 1.7;
  font-size: 0.95rem;
}

/* ── tesis sayıları ─────────────────────────────────────────── */

.facility-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid var(--hairline);
}

.f-stat {
  padding: 2rem 1.5rem;
  border-left: 1px solid var(--hairline);
}

.f-stat:first-child {
  border-left: none;
  padding-left: 0;
}

.f-stat .num {
  font-family: 'Archivo', sans-serif;
  font-weight: 800;
  color: var(--text-0);
  font-size: clamp(1.75rem, 3.5vw, 3rem);
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.f-stat .lbl {
  margin-top: 0.5rem;
}

/* ── kapanış ────────────────────────────────────────────────── */

.visit-cta {
  background: var(--marble-50);
  color: var(--ink-900);
  text-align: center;
}

.v-eyebrow {
  color: var(--bronze-600);
  display: flex;
  justify-content: center;
}

.visit-cta h2 {
  color: var(--ink-900);
  font-size: clamp(2.25rem, 5vw, 4.5rem);
  margin-top: 1.5rem;
}

.v-body {
  color: #454340;
  max-width: 52ch;
  margin: 1.5rem auto 2.5rem;
  font-size: 1.0625rem;
  line-height: 1.7;
}

.v-btns {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.visit-cta :deep(.btn-pri) {
  color: var(--ink-900);
}

.visit-cta :deep(.btn-sec) {
  border-color: rgba(7, 7, 7, 0.25);
  color: var(--ink-900);
}

.visit-cta :deep(.btn-sec:hover) {
  border-color: var(--bronze-600);
  color: var(--bronze-600);
}

/* ── duyarlı ────────────────────────────────────────────────── */

@media (max-width: 1024px) {
  .edges {
    grid-template-columns: repeat(3, 1fr);
  }

  .line-block {
    grid-template-columns: 1fr;
  }

  /* mobilde görsel her zaman üstte kalsın */
  .line-block.flip .l-img {
    order: 0;
  }

  .finishes {
    grid-template-columns: repeat(2, 1fr);
  }

  .quality-grid {
    grid-template-columns: 1fr;
  }

  .facility-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .f-stat {
    border-left: none;
    padding-left: 0;
    border-top: 1px solid var(--hairline);
  }
}

@media (max-width: 768px) {
  .flow-step {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }

  .f-num {
    padding-top: 0;
  }

  .l-specs {
    grid-template-columns: repeat(2, 1fr);
  }

  .edges {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .finishes,
  .edges {
    grid-template-columns: 1fr;
  }

  .v-btns .btn {
    flex: 1;
    justify-content: center;
  }
}
</style>
