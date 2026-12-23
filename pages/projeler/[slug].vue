<script setup lang="ts">
import {
  applicationAreas,
  getProject,
  getProjectStones,
  getSimilarProjects,
} from '~/data/projects'

const { t, te } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { src } = useImage()

const slug = computed(() => String(route.params.slug))
const found = computed(() => getProject(slug.value))

// bilinmeyen slug → gerçek 404
if (!found.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const project = computed(() => found.value!)

const stones = computed(() => getProjectStones(project.value))
const similar = computed(() => getSimilarProjects(project.value))

const name = computed(() => t(`projectCopy.${project.value.slug}.name`))

/** proje metni yoksa tipten/konumdan genel metin üret */
const body = computed(() => {
  const key = `projectCopy.${project.value.slug}.body`
  if (te(key)) return t(key)

  return t('project.bodyFallback', {
    city: project.value.city,
    type: t(`projects.types.${project.value.type}`).toLocaleLowerCase('tr'),
    area: project.value.area,
  })
})

/* Galeri — proje kaydındaki `shots` kadar kare.
   1 ise galeri bölümü hiç çıkmaz, kırık görsel oluşmaz. */
const gallery = computed(() =>
  Array.from({ length: project.value.shots ?? 1 }, (_, i) => i + 1).map((n) => ({
    n,
    local: `/images/projeler/proje-${project.value.slug}-${n}.jpg`,
    placeholder: `${project.value.placeholder.split('?')[0]}?w=${1000 + n}`,
    file: `proje-${project.value.slug}-${n}.jpg`,
  })),
)

useSeoMeta({
  title: () => name.value,
  description: () => body.value,
  ogTitle: () => `${name.value} — ${t('brand.name')}`,
  ogDescription: () => body.value,
})
</script>

<template>
  <div>
    <!-- ── tam genişlik proje başlığı ──────────────────────────── -->
    <section class="p-hero">
      <div class="p-bg">
        <img
          :src="src(project.local, project.placeholder)"
          :data-img="project.file"
          :alt="name"
          fetchpriority="high"
        >
      </div>
      <div class="p-scrim" />

      <div class="cont p-hero-c">
        <nav class="crumbs" aria-label="breadcrumb">
          <NuxtLink :to="localePath('/')" class="mono">
            {{ t('project.breadcrumbHome') }}
          </NuxtLink>
          <span class="mono sep" aria-hidden="true">/</span>
          <NuxtLink :to="localePath('/projeler')" class="mono">
            {{ t('project.breadcrumbProjects') }}
          </NuxtLink>
        </nav>

        <h1>{{ name }}</h1>

        <div class="chips">
          <span class="mono chip">{{ t(`projects.types.${project.type}`) }}</span>
          <span class="mono chip">{{ project.city }}</span>
          <span class="mono chip">{{ project.year }}</span>
          <span class="mono chip">{{ project.area }}</span>
        </div>
      </div>
    </section>

    <!-- ── 01 proje hakkında ──────────────────────────────────── -->
    <section class="about-section">
      <div class="cont about-split">
        <div class="a-text rev">
          <div class="eyebrow">
            <span class="mono">{{ t('project.aboutEyebrow') }}</span>
            <span class="line" />
          </div>
          <p class="body-lg">{{ body }}</p>
        </div>

        <aside class="a-facts rev">
          <dl>
            <div class="fact">
              <dt class="mono">{{ t('project.factType') }}</dt>
              <dd>{{ t(`projects.types.${project.type}`) }}</dd>
            </div>
            <div class="fact">
              <dt class="mono">{{ t('project.factCity') }}</dt>
              <dd>{{ project.city }}</dd>
            </div>
            <div class="fact">
              <dt class="mono">{{ t('project.factYear') }}</dt>
              <dd>{{ project.year }}</dd>
            </div>
            <div class="fact">
              <dt class="mono">{{ t('project.factArea') }}</dt>
              <dd>{{ project.area }}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>

    <!-- ── 02 kullanılan taşlar (ürün sayfalarına bağlanır) ───── -->
    <section class="stones-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('project.stonesEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2">{{ t('project.stonesTitle') }}</h2>
          <p class="body-lg intro">{{ t('project.stonesBody') }}</p>
        </div>

        <div class="stones-grid">
          <CatalogProductCard
            v-for="stone in stones"
            :key="stone.slug"
            :product="stone"
          />
        </div>
      </div>
    </section>

    <!-- ── 03 uygulama ────────────────────────────────────────── -->
    <section class="app-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('project.appEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2 app-h2">{{ t('project.appTitle') }}</h2>
        </div>

        <dl class="app-list">
          <div v-for="area in applicationAreas" :key="area" class="app-row rev">
            <dt>{{ t(`project.app.${area}.label`) }}</dt>
            <dd class="mono">{{ t(`project.app.${area}.value`) }}</dd>
          </div>
        </dl>

        <p class="mono app-note rev">{{ t('project.appNote') }}</p>
      </div>
    </section>

    <!-- ── 04 galeri (sadece çok kareli projelerde) ───────────── -->
    <section v-if="gallery.length > 1" class="gallery-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('project.galleryEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2 g-h2">{{ t('project.galleryTitle') }}</h2>
        </div>

        <div class="gallery">
          <div
            v-for="(shot, i) in gallery"
            :key="shot.file"
            class="g-item img-wrap rev"
            :class="{ wide: i === 0 }"
          >
            <img
              :src="src(shot.local, shot.placeholder)"
              :data-img="shot.file"
              :alt="`${name} — ${shot.n}`"
              loading="lazy"
            >
          </div>
        </div>

        <p class="mono g-note rev">{{ t('project.galleryNote') }}</p>
      </div>
    </section>

    <!-- ── 05 benzer projeler ─────────────────────────────────── -->
    <section class="similar-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('project.similarEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2 s-h2">{{ t('project.similarTitle') }}</h2>
        </div>

        <div class="similar-grid">
          <CatalogProjectCard
            v-for="other in similar"
            :key="other.slug"
            :project="other"
          />
        </div>
      </div>
    </section>

    <HomeClosing />
  </div>
</template>

<style scoped>
/* ── proje başlığı ──────────────────────────────────────────── */

.p-hero {
  min-height: 70vh;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  padding-top: calc(88px + clamp(1.5rem, 5vh, 3.5rem));
  padding-bottom: clamp(2.5rem, 6vw, 4.5rem);
}

.p-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.p-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.25) contrast(1.05);
}

.p-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    to top,
    rgba(7, 7, 7, 0.94),
    rgba(7, 7, 7, 0.45) 55%,
    rgba(7, 7, 7, 0.2)
  );
}

.p-hero-c {
  position: relative;
  z-index: 2;
  width: 100%;
}

.crumbs {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.crumbs a {
  color: rgba(255, 255, 255, 0.72);
  transition: color 0.25s;
}

.crumbs a:hover {
  color: var(--bronze-400);
}

.crumbs .sep {
  color: var(--hairline-strong);
}

.p-hero h1 {
  font-size: clamp(2.25rem, 6vw, 5.5rem);
  line-height: 0.95;
  text-transform: none;
  letter-spacing: -0.02em;
}

.chips {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
  margin-top: 1.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--hairline);
}

.chip {
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--hairline-strong);
  background: rgba(7, 7, 7, 0.4);
  backdrop-filter: blur(8px);
  color: var(--text-0);
}

/* ── 01 hakkında ────────────────────────────────────────────── */

.about-split {
  display: grid;
  grid-template-columns: 7fr 4fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: start;
}

.a-facts {
  background: var(--ink-700);
  border: 1px solid var(--hairline);
  border-radius: 2px;
  padding: 1.75rem 2rem;
}

.fact {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--hairline);
}

.fact:first-child {
  padding-top: 0;
}

.fact:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.fact dd {
  font-family: 'Archivo', sans-serif;
  font-weight: 600;
  color: var(--text-0);
  text-align: right;
}

/* ── 02 taşlar ──────────────────────────────────────────────── */

.stones-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.intro {
  margin-top: 1.5rem;
  margin-bottom: 3rem;
}

.stones-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  max-width: 56rem;
}

/* ── 03 uygulama ────────────────────────────────────────────── */

.app-h2 {
  margin-bottom: 3rem;
}

.app-list {
  border-top: 1px solid var(--hairline);
}

.app-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--hairline);
}

.app-row dt {
  font-size: 1.0625rem;
  color: var(--text-1);
}

.app-row dd {
  color: var(--bronze-400);
  text-align: right;
  letter-spacing: 0.12em;
}

.app-note {
  margin-top: 1.5rem;
  line-height: 1.7;
  max-width: 70ch;
  letter-spacing: 0.1em;
}

/* ── 04 galeri ──────────────────────────────────────────────── */

.gallery-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.g-h2 {
  margin-bottom: 3rem;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.g-item {
  aspect-ratio: 4 / 3;
  border: 1px solid var(--hairline);
  border-radius: 2px;
}

/* ilk kare iki kolon kaplar */
.g-item.wide {
  grid-column: span 2;
  aspect-ratio: 16 / 9;
}

.g-item:hover :deep(img) {
  transform: scale(1);
  filter: grayscale(0);
}

.g-note {
  margin-top: 1.5rem;
  line-height: 1.7;
  letter-spacing: 0.1em;
}

/* ── 05 benzer ──────────────────────────────────────────────── */

.s-h2 {
  margin-bottom: 3rem;
}

.similar-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

/* ── duyarlı ────────────────────────────────────────────────── */

@media (max-width: 1024px) {
  .about-split {
    grid-template-columns: 1fr;
  }

  .similar-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stones-grid,
  .gallery {
    grid-template-columns: 1fr;
  }

  .g-item.wide {
    grid-column: span 1;
  }

  .similar-grid {
    grid-template-columns: 1fr;
  }

  .app-row {
    flex-direction: column;
    gap: 0.35rem;
  }

  .app-row dd {
    text-align: left;
  }
}
</style>
