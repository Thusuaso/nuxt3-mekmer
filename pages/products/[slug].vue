<script setup lang="ts">
import {
  edgeOptions,
  getProduct,
  productFinishOptions,
  products,
  sizeOptions,
  usageAreas,
} from '~/data/products'
import { projects, showProjects } from '~/data/site'

const { t, te, locale } = useI18n()
const { productName, productDesc, categoryName, sizeText } = useProductText()
const localePath = useLocalePath()
const route = useRoute()
const { src } = useImage()

const slug = computed(() => String(route.params.slug))
const product = computed(() => getProduct(slug.value))

// bilinmeyen slug → gerçek 404, boş sayfa değil
if (!product.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Product not found',
    fatal: true,
  })
}

const item = computed(() => product.value!)

/* ── galeri ────────────────────────────────────────────────────
   Kareler urun.json'daki `images` listesinden gelir (dış link ya da
   yerel yol). Kaç tane olduğu serbest; tek kare olan üründe thumbnail
   satırı hiç görünmez, kırık görsel oluşmaz. */

const gallery = computed(() =>
  item.value.images.map((url, index) => ({
    n: index + 1,
    local: url,
    // gerçek fotoğraf: placeholder = local, usePlaceholderImages açıkken
    // bile Unsplash'e düşmesin
    placeholder: url,
    file: url.split('/').pop() ?? item.value.slug,
  })),
)

const activeShot = ref(0)

// ürün değişirse galeri başa dönsün
watch(slug, () => (activeShot.value = 0))

/* ── açıklama ──────────────────────────────────────────────────
   Sıra: urun.json → desc, yoksa locale'deki ürüne özel metin, yoksa
   taş grubuna göre genel metin, yoksa adtan türeyen cümle. Böylece
   her ürün için metin yazılmasını beklemeden sayfa anlamlı kalır. */

const description = computed(() => {
  const own = productDesc(item.value)
  if (own) return own

  const specific = `productCopy.${item.value.slug}.body`
  if (te(specific)) return t(specific)

  const byType = `product.bodyByType.${item.value.specsType}`
  if (item.value.specsType && te(byType)) return t(byType)

  return t('product.bodyFallback', {
    name: productName(item.value),
    type: categoryName(item.value.category).toLocaleLowerCase(locale.value),
    region: item.value.region,
  })
})

/* ── yüzey / kenar ────────────────────────────────────
   Hepsi urun.json'dan geliyor. Yazılmamışsa tüm seçenekler sunuluyor
   kabul edilir. */

/** bu üründe sunulan yüzey kartları — urun.json → finishes */
const productFinishes = computed(() =>
  productFinishOptions.filter((option) => item.value.finishes.includes(option.id)),
)

/** bu üründe sunulan kenar kartları — urun.json → edges */
const productEdges = computed(() =>
  edgeOptions.filter((option) => item.value.edges.includes(option.id)),
)

/** panel satırı: "Polished · Honed · Brushed" */
const finishLine = computed(() =>
  item.value.finishes.map((id) => t(`stone.finish.${id}`)).join(' · '),
)

/** panel satırı: "Tumbled · Straight · Bullnose" */
const edgeLine = computed(() =>
  item.value.edges.map((id) => t(`production.edge.${id}`)).join(' · '),
)

/** aynı kategoriden 3 ürün; yetmezse katalogdan tamamla */
const similar = computed(() => {
  const sameCategory = products.filter(
    (p) => p.slug !== item.value.slug && p.category === item.value.category,
  )
  const others = products.filter(
    (p) => p.slug !== item.value.slug && p.category !== item.value.category,
  )
  return [...sameCategory, ...others].slice(0, 3)
})

/** ana sayfadaki referanslardan ilk ikisi */
const refProjects = computed(() => projects.slice(0, 2))

/** arama sonucunda kesilmesin: tam cümlelerle en fazla ~160 karakter */
const metaDescription = computed(() => {
  let out = ''
  for (const s of description.value.split(/(?<=[.!?])\s+/)) {
    if (out && out.length + s.length + 1 > 160) break
    out = out ? `${out} ${s}` : s
  }
  return out
})

const absolute = (path: string) => (path.startsWith('/') ? siteUrl + path : path)

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('product.breadcrumbHome'), item: siteUrl + localePath('/') },
          { '@type': 'ListItem', position: 2, name: t('product.breadcrumbCatalog'), item: siteUrl + localePath('/products') },
          { '@type': 'ListItem', position: 3, name: productName(item.value) },
        ],
      }),
    },
  ],
}))

useSeoMeta({
  title: () => productName(item.value),
  description: () => metaDescription.value,
  ogImage: () => absolute(item.value.images[0] ?? '/og-mekmer.jpg'),
  ogImageAlt: () => productName(item.value),
  ogTitle: () => `${productName(item.value)} — ${t('brand.name')}`,
  ogDescription: () => metaDescription.value,
})
</script>

<template>
  <div class="detail">
    <!-- ── breadcrumb ───────────────────────────────────────── -->
    <nav class="cont crumbs" aria-label="breadcrumb">
      <NuxtLink :to="localePath('/')" class="mono">{{ t('product.breadcrumbHome') }}</NuxtLink>
      <span class="mono sep" aria-hidden="true">/</span>
      <NuxtLink :to="localePath('/products')" class="mono">
        {{ t('product.breadcrumbCatalog') }}
      </NuxtLink>
      <span class="mono sep" aria-hidden="true">/</span>
      <span class="mono current" aria-current="page">{{ productName(item) }}</span>
    </nav>

    <!-- ── galeri + yapışkan bilgi paneli ───────────────────── -->
    <section class="top">
      <div class="cont split">
        <div class="gallery rev">
          <div class="shot img-wrap">
            <img
              v-for="(shot, i) in gallery"
              v-show="i === activeShot"
              :key="shot.file"
              :src="src(shot.local, shot.placeholder)"
              :data-img="shot.file"
              :alt="`${productName(item)} — ${t('catalog.imageAlt')}`"
              :fetchpriority="i === 0 ? 'high' : undefined"
              :loading="i === 0 ? undefined : 'lazy'"
            >
          </div>

          <div v-if="gallery.length > 1" class="thumbs">
            <button
              v-for="(shot, i) in gallery"
              :key="shot.file"
              type="button"
              class="thumb"
              :class="{ active: i === activeShot }"
              :aria-label="t('product.galleryThumbLabel', { name: productName(item), n: shot.n })"
              :aria-current="i === activeShot ? 'true' : undefined"
              @click="activeShot = i"
            >
              <img
                :src="src(shot.local, shot.placeholder)"
                :data-img="shot.file"
                alt=""
                loading="lazy"
              >
            </button>
          </div>

          <p class="mono gallery-note">{{ t('product.galleryNote') }}</p>
        </div>

        <aside class="panel rev">
          <div class="panel-card">
            <p class="mono meta">
              {{ categoryName(item.category) }} · {{ item.region }}
            </p>

            <h1>{{ productName(item) }}</h1>

            <span class="stock" :class="{ 'is-in': item.stock === 'instock' }">
              <span class="dot" aria-hidden="true" />
              {{ t(`stone.stock.${item.stock}`) }}
            </span>

            <p class="desc">{{ description }}</p>

            <dl class="mini-specs">
              <div>
                <dt class="mono">{{ t('product.panel.thickness') }}</dt>
                <dd>{{ t('product.sizes.thickness') }}</dd>
              </div>
              <div>
                <dt class="mono">{{ t('product.panel.availableSize') }}</dt>
                <dd>{{ sizeOptions.map(sizeText).join(' · ') }}</dd>
              </div>
              <div>
                <dt class="mono">{{ t('product.panel.finishes') }}</dt>
                <dd>{{ finishLine }}</dd>
              </div>
              <div>
                <dt class="mono">{{ t('product.panel.edges') }}</dt>
                <dd>{{ edgeLine }}</dd>
              </div>
            </dl>

            <div class="panel-btns">
              <NuxtLink :to="localePath('/contact')" class="btn btn-pri">
                {{ t('product.panel.primary') }}
                <span class="arw" aria-hidden="true">→</span>
              </NuxtLink>
              <NuxtLink :to="localePath('/contact')" class="btn btn-sec">
                {{ t('product.panel.secondary') }}
                <span class="arw" aria-hidden="true">→</span>
              </NuxtLink>
            </div>

            <p class="mono panel-note">{{ t('product.panel.note') }}</p>
          </div>
        </aside>
      </div>
    </section>

    <!-- ── 01 ebatlar ve yüzeyler ───────────────────────────── -->
    <section class="sizes-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('product.sizesEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2 sizes-h2">{{ t('product.sizesTitle') }}</h2>
        </div>

        <div class="sizes-split">
          <div class="rev">
            <h3 class="sub">{{ t('product.sizesHeading') }}</h3>

            <ul class="size-list">
              <li v-for="size in sizeOptions" :key="size">
                <span>{{ sizeText(size) }}</span>
              </li>
            </ul>

            <p class="mono size-note">{{ t('product.sizesNote') }}</p>
          </div>

          <div class="rev">
            <h3 class="sub">{{ t('product.finishHeading') }}</h3>

            <div class="finishes">
              <div v-for="finish in productFinishes" :key="finish.id" class="finish card">
                <div class="img-wrap f-img">
                  <img
                    :src="src(finish.local, finish.placeholder)"
                    :data-img="finish.file"
                    :alt="t('product.finishAlt', { finish: t(`stone.finish.${finish.id}`) })"
                    loading="lazy"
                  >
                </div>
                <div class="f-body">
                  <h4>{{ t(`stone.finish.${finish.id}`) }}</h4>
                  <span class="mono">{{ t(`product.finishDesc.${finish.id}`) }}</span>
                </div>
              </div>
            </div>

            <!-- kenar profilleri: urun.json → edges -->
            <h3 v-if="productEdges.length" class="sub edge-sub">
              {{ t('product.edgeHeading') }}
            </h3>

            <div v-if="productEdges.length" class="finishes">
              <div v-for="edge in productEdges" :key="edge.id" class="finish card">
                <div class="img-wrap f-img">
                  <img
                    :src="src(edge.local, edge.placeholder)"
                    :data-img="edge.file"
                    :alt="t('production.edgeAlt', { edge: t(`production.edge.${edge.id}`) })"
                    loading="lazy"
                  >
                </div>
                <div class="f-body">
                  <h4>{{ t(`production.edge.${edge.id}`) }}</h4>
                  <span class="mono">{{ t(`production.edgeDesc.${edge.id}`) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 02 kullanım alanları ─────────────────────────────── -->
    <section class="usage-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('product.usageEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2 usage-h2">{{ t('product.usageTitle') }}</h2>
        </div>

        <div class="usage-grid">
          <div v-for="area in usageAreas" :key="area.id" class="usage-tile rev">
            <iconify-icon :icon="area.icon" class="u-icon" />
            <span>{{ t(`product.usage.${area.id}`) }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ── 03 referanslar ───────────────────────────────────── -->
    <section v-if="showProjects" class="ref-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('product.projectsEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2 ref-h2">{{ t('product.projectsTitle') }}</h2>
        </div>

        <div class="ref-grid">
          <NuxtLink
            v-for="project in refProjects"
            :key="project.id"
            :to="localePath('/projects')"
            class="ref-card rev prod"
          >
            <div class="img-wrap">
              <img
                :src="src(project.local, project.placeholder)"
                :data-img="project.file"
                :alt="t(`projects.items.${project.id}.alt`)"
                loading="lazy"
              >
            </div>
            <span class="mono ref-meta">{{ t(`projects.items.${project.id}.meta`) }}</span>
            <h3>{{ t(`projects.items.${project.id}.title`) }}</h3>
            <p>{{ t(`projects.items.${project.id}.body`) }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ── 04 benzer ürünler ────────────────────────────────── -->
    <section class="similar-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ showProjects ? '04' : '03' }} — {{ t('product.similarEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2 similar-h2">{{ t('product.similarTitle') }}</h2>
        </div>

        <div class="similar-grid">
          <CatalogProductCard
            v-for="other in similar"
            :key="other.slug"
            :product="other"
          />
        </div>
      </div>
    </section>

    <HomeClosing />
  </div>
</template>

<style scoped>
/* ── breadcrumb ──────────────────────────────────────────────── */

.crumbs {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  /* fixed navbar'ın altında kalmasın */
  padding-top: calc(88px + clamp(1.5rem, 4vh, 2.5rem));
  padding-bottom: clamp(1.5rem, 4vw, 3rem);
}

.crumbs a {
  color: var(--text-2);
  transition: color 0.25s;
}

.crumbs a:hover {
  color: var(--bronze-400);
}

.crumbs .sep {
  color: var(--hairline-strong);
}

.crumbs .current {
  color: var(--text-0);
}

/* ── galeri + panel ─────────────────────────────────────────── */

.top {
  padding-top: 0;
  padding-bottom: clamp(3rem, 8vw, 7rem);
}

.split {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;
}

.shot {
  aspect-ratio: 4 / 3;
  border: 1px solid var(--hairline);
  border-radius: 2px;
}

/* galeride hover zoom'u istemiyoruz — ana görsel sabit dursun */
.shot :deep(img) {
  transform: none;
  animation: shot-in 0.35s var(--ease-out);
}

@keyframes shot-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.thumbs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
  margin-top: 0.75rem;
}

.thumb {
  aspect-ratio: 4 / 3;
  padding: 0;
  overflow: hidden;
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
  filter: grayscale(0.4) contrast(1.05);
  transition: filter 0.4s var(--ease-out);
}

.thumb:hover img,
.thumb.active img {
  filter: grayscale(0);
}

.thumb.active {
  border-color: var(--bronze-400);
}

.gallery-note {
  margin-top: 1rem;
  line-height: 1.6;
  letter-spacing: 0.1em;
}

.panel {
  position: sticky;
  top: 120px;
}

.panel-card {
  background: var(--ink-700);
  border: 1px solid var(--hairline);
  border-radius: 2px;
  padding: 2rem;
}

.panel h1 {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  line-height: 1.05;
  margin: 0.75rem 0 1rem;
}

.stock {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-2);
}

.stock .dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--text-2);
}

.stock.is-in {
  color: var(--success);
}

.stock.is-in .dot {
  background: var(--success);
}

.desc {
  margin-top: 1.25rem;
  line-height: 1.7;
  color: var(--text-1);
}

.mini-specs {
  margin-top: 1.75rem;
  border-top: 1px solid var(--hairline);
}

.mini-specs > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--hairline);
}

.mini-specs dd {
  font-family: 'Archivo', sans-serif;
  font-weight: 600;
  color: var(--text-0);
  font-size: 0.95rem;
  text-align: right;
}

.panel-btns {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.75rem;
}

.panel-btns .btn {
  justify-content: center;
}

.panel-note {
  margin-top: 1rem;
  text-align: center;
  line-height: 1.6;
}

/* ── ebatlar + yüzeyler ────────────────────────────────────── */

.sizes-h2,
.usage-h2,
.ref-h2,
.similar-h2 {
  margin-bottom: 3rem;
}

.sizes-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;
}

.sub {
  font-size: 1.25rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin-bottom: 1.25rem;
}

.size-list {
  list-style: none;
  border-top: 1px solid var(--hairline);
}

.size-list li {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--hairline);
  color: var(--text-1);
}

.size-note {
  margin-top: 1.25rem;
  line-height: 1.6;
  letter-spacing: 0.1em;
}

.edge-sub {
  margin-top: 2.5rem;
}

.finishes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.finish {
  overflow: hidden;
}

.f-img {
  aspect-ratio: 16 / 10;
}

.f-body {
  padding: 1rem 1.1rem 1.2rem;
}

.f-body h4 {
  font-family: 'Archivo', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-0);
  margin-bottom: 0.25rem;
}

/* ── kullanım alanları ─────────────────────────────────────── */

.usage-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.usage-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1rem;
}

.usage-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
  padding: 2rem 1rem;
  border: 1px solid var(--hairline);
  border-radius: 2px;
  color: var(--text-1);
  font-size: 0.9rem;
  transition: all 0.35s var(--ease-out);
}

.usage-tile:hover {
  border-color: var(--hairline-strong);
  color: var(--text-0);
}

.u-icon {
  font-size: 1.75rem;
  color: var(--bronze-400);
}

/* ── referanslar ───────────────────────────────────────────── */

.ref-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.ref-card {
  display: block;
}

.ref-card .img-wrap {
  aspect-ratio: 3 / 4;
  margin-bottom: 1.25rem;
}

.ref-card:hover :deep(.img-wrap img) {
  transform: scale(1);
  filter: grayscale(0);
}

.ref-meta {
  color: var(--bronze-400);
}

.ref-card h3 {
  font-size: 1.375rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin: 0.6rem 0 0.4rem;
}

/* ── benzer ürünler ────────────────────────────────────────── */

.similar-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.similar-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

/* ── duyarlı ───────────────────────────────────────────────── */

@media (max-width: 1024px) {
  .split {
    grid-template-columns: 1fr;
  }

  .panel {
    position: static;
  }

  .sizes-split {
    grid-template-columns: 1fr;
  }

  .usage-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .usage-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .ref-grid,
  .similar-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .finishes {
    grid-template-columns: 1fr;
  }

  .panel-card {
    padding: 1.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .shot :deep(img) {
    animation: none;
  }
}
</style>
