<script setup lang="ts">
import { getCountrySelections, getSelection } from '~/data/selections'

/**
 * Seleksiyon galerisi — /projects/<ulke>/<seleksiyon>
 *
 * İçerik tamamen public/images/projeler/<ulke>/<seleksiyon>/ klasöründen
 * geliyor. Başlık/açıklama metni yok: ad klasör adından türüyor, sayfanın
 * gövdesi fotoğraflardan oluşuyor.
 *
 * Adres ülkeyi içerdiği için aynı seleksiyon adı iki ülkede olabilir.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const country = computed(() => String(route.params.country))
const secim = computed(() => String(route.params.selection))

const selection = computed(() => getSelection(country.value, secim.value))

// bilinmeyen adres → gerçek 404, boş sayfa değil
if (!selection.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Selection not found',
    fatal: true,
  })
}

const item = computed(() => selection.value!)

/** büyük gösterilen kare; thumbnail'a basınca değişir */
const active = ref(0)

watch([country, secim], () => (active.value = 0))

/** aynı ülkedeki diğer seleksiyonlar — en fazla 3 */
const siblings = computed(() =>
  getCountrySelections(country.value)
    .filter((s) => s.slug !== item.value.slug)
    .slice(0, 3),
)

useSeoMeta({
  title: () => `${item.value.label} — ${item.value.countryLabel}`,
  description: () =>
    t('projects.selectionMeta', {
      selection: item.value.label,
      country: item.value.countryLabel,
    }),
  ogTitle: () => `${item.value.label} — ${item.value.countryLabel}`,
})
</script>

<template>
  <div class="selection">
    <!-- ── breadcrumb ───────────────────────────────────────── -->
    <nav class="crumbs" :aria-label="t('project.breadcrumbHome')">
      <div class="cont">
        <NuxtLink :to="localePath('/')" class="mono">
          {{ t('project.breadcrumbHome') }}
        </NuxtLink>
        <span class="mono sep" aria-hidden="true">/</span>
        <NuxtLink :to="localePath('/projects')" class="mono">
          {{ t('nav.projects') }}
        </NuxtLink>
        <span class="mono sep" aria-hidden="true">/</span>
        <NuxtLink
          :to="localePath({ path: '/projects', query: { country: item.country } })"
          class="mono"
        >
          {{ item.countryLabel }}
        </NuxtLink>
        <span class="mono sep" aria-hidden="true">/</span>
        <span class="mono current">{{ item.label }}</span>
      </div>
    </nav>

    <!-- ── başlık ───────────────────────────────────────────── -->
    <header class="head">
      <div class="cont rev">
        <span class="mono eyebrow-txt">{{ item.countryLabel }}</span>
        <h1>{{ item.label }}</h1>
        <span class="mono photos">
          {{ t('projects.photoCount', { n: item.images.length }, item.images.length) }}
        </span>
      </div>
    </header>

    <!-- ── galeri ───────────────────────────────────────────── -->
    <section class="gallery">
      <div class="cont">
        <div class="stage rev">
          <img
            :src="item.images[active]"
            :alt="`${item.label}, ${item.countryLabel}`"
            :key="item.images[active]"
          >
        </div>

        <div v-if="item.images.length > 1" class="thumbs">
          <button
            v-for="(image, index) in item.images"
            :key="image"
            type="button"
            class="thumb"
            :class="{ active: index === active }"
            :aria-label="t('project.galleryThumbLabel', { name: item.label, n: index + 1 })"
            :aria-pressed="index === active"
            @click="active = index"
          >
            <img :src="image" :alt="''" loading="lazy">
          </button>
        </div>

        <p class="mono note rev">{{ t('project.galleryNote') }}</p>
      </div>
    </section>

    <!-- ── aynı ülkedeki diğerleri ──────────────────────────── -->
    <section v-if="siblings.length" class="siblings">
      <div class="cont">
        <div class="eyebrow rev">
          <span class="mono">{{ item.countryLabel }}</span>
          <span class="line" />
        </div>

        <div class="grid">
          <ProjectsSelectionCard
            v-for="sibling in siblings"
            :key="sibling.slug"
            :selection="sibling"
          />
        </div>
      </div>
    </section>

    <!-- ── kapanış ──────────────────────────────────────────── -->
    <section class="next-cta">
      <div class="cont rev">
        <h2 class="sec-h2">{{ t('projects.cta.title') }}</h2>
        <p class="body-lg cta-body">{{ t('projects.cta.body') }}</p>

        <div class="cta-btns">
          <NuxtLink :to="localePath('/contact')" class="btn btn-pri">
            {{ t('projects.cta.primary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink :to="localePath('/projects')" class="btn btn-sec">
            {{ t('projects.backToList') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.crumbs {
  padding-block: 1.5rem;
  border-bottom: 1px solid var(--hairline);
}

.crumbs .cont {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.crumbs a,
.crumbs .current {
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.crumbs a {
  color: var(--text-2);
  transition: color 0.3s var(--ease-out);
}

.crumbs a:hover {
  color: var(--bronze);
}

.crumbs .current {
  color: var(--text-0);
}

.sep {
  color: var(--text-3, var(--text-2));
}

.head {
  padding-block: clamp(2.5rem, 6vw, 4.5rem);
}

.eyebrow-txt {
  display: block;
  margin-bottom: 0.875rem;
  font-size: 0.6875rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--bronze);
}

.head h1 {
  font-family: var(--font-display);
  font-size: clamp(2.25rem, 5.5vw, 4rem);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.025em;
  color: var(--text-0);
}

.photos {
  display: block;
  margin-top: 1rem;
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-2);
}

.gallery {
  padding-bottom: clamp(3rem, 7vw, 6rem);
}

.stage {
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border: 1px solid var(--hairline);
  border-radius: 2px;
  background: var(--ink-700);
}

.stage img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: fade 0.5s var(--ease-out);
}

@keyframes fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.thumbs {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0.75rem;
  margin-top: 0.75rem;
}

.thumb {
  aspect-ratio: 1;
  overflow: hidden;
  padding: 0;
  border: 1px solid var(--hairline);
  border-radius: 2px;
  background: none;
  cursor: pointer;
  transition: border-color 0.3s var(--ease-out);
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.4);
  transition: filter 0.3s var(--ease-out);
}

.thumb:hover img,
.thumb.active img {
  filter: grayscale(0);
}

.thumb.active {
  border-color: var(--bronze);
}

.note {
  margin-top: 1.25rem;
  font-size: 0.6875rem;
  letter-spacing: 0.06em;
  color: var(--text-2);
}

.siblings {
  padding-block: clamp(3rem, 7vw, 6rem);
  border-top: 1px solid var(--hairline);
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 2.25rem;
}

.eyebrow .mono {
  flex: none;
  font-size: 0.6875rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--bronze);
}

.eyebrow .line {
  flex: 1;
  height: 1px;
  background: var(--hairline);
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.next-cta {
  padding-block: clamp(3rem, 7vw, 6rem);
  border-top: 1px solid var(--hairline);
  background: var(--ink-800);
}

.cta-body {
  max-width: 54ch;
  margin-top: 1.25rem;
  color: var(--text-1);
}

.cta-btns {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}

@media (max-width: 1024px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .thumbs {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 560px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .thumbs {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
