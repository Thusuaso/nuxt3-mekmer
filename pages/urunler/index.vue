<script setup lang="ts">
import {
  catalogHeaderImage,
  filterGroups,
  products,
  sortOptions,
  type FilterGroupId,
} from '~/data/products'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const router = useRouter()

/* ── filtre durumu ─────────────────────────────────────────────
   Tek doğruluk kaynağı URL: durum query string'den okunuyor, seçim
   yapınca router.replace ile geri yazılıyor. Böylece link paylaşılabilir,
   geri tuşu çalışır ve sayfa yenilenince seçim kaybolmaz. */

const groupIds = filterGroups.map((g) => g.id)

const readQuery = (key: string) => {
  const raw = route.query[key]
  return typeof raw === 'string' ? raw : ''
}

const selected = computed(() => {
  const out = {} as Record<FilterGroupId, string>
  for (const group of filterGroups) {
    const value = readQuery(group.id)
    // URL'de tanımsız bir değer varsa yok say — uydurma filtre uygulanmasın
    out[group.id] = (group.options as readonly string[]).includes(value) ? value : ''
  }
  return out
})

const sort = computed(() => {
  const value = readQuery('sirala')
  return (sortOptions as readonly string[]).includes(value) ? value : 'recommended'
})

const pushQuery = (next: Record<string, string>) => {
  const query: Record<string, string> = {}
  for (const [key, value] of Object.entries(next)) {
    if (value) query[key] = value
  }
  router.replace({ query })
}

const currentQuery = () => ({
  ...Object.fromEntries(groupIds.map((id) => [id, selected.value[id]])),
  sirala: sort.value === 'recommended' ? '' : sort.value,
})

const onPick = (group: FilterGroupId, value: string) => {
  pushQuery({ ...currentQuery(), [group]: value })
}

const onSort = (value: string) => {
  pushQuery({ ...currentQuery(), sirala: value === 'recommended' ? '' : value })
}

const onClear = () => pushQuery({ sirala: sort.value === 'recommended' ? '' : sort.value })

/* ── filtreleme + sıralama ─────────────────────────────────────
   Gruplar AND'le birleşir: tip VE renk VE yüzey. */

const filtered = computed(() => {
  const list = products.filter((product) => {
    const { type, color, finish } = selected.value
    if (type && product.category !== type) return false
    if (color && product.color !== color) return false
    // kartta yazan öne çıkan yüzeye değil, üründe sunulan TÜM yüzeylere bakar
    if (finish && !(product.finishes as string[]).includes(finish)) return false
    return true
  })

  if (sort.value === 'name') {
    // Türkçe alfabe sıralaması — "Ç" C'den, "İ" I'dan sonra gelsin
    return [...list].sort((a, b) => a.name.localeCompare(b.name, 'tr'))
  }

  if (sort.value === 'type') {
    return [...list].sort(
      (a, b) =>
        a.categoryLabel.localeCompare(b.categoryLabel, 'tr') ||
        a.name.localeCompare(b.name, 'tr'),
    )
  }

  return list
})

useSeoMeta({
  title: () => t('seo.catalog'),
  description: () => t('seo.catalogDesc', { count: products.length }),
  ogTitle: () => `${t('seo.catalog')} — ${t('brand.name')}`,
  ogDescription: () => t('seo.catalogDesc', { count: products.length }),
})
</script>

<template>
  <div>
    <SitePageHeader
      :eyebrow="t('catalog.eyebrow')"
      :title="t('catalog.title')"
      :lede="t('catalog.lede')"
      :meta="t('catalog.countShort', { total: products.length })"
      :image="catalogHeaderImage"
      :image-alt="t('catalog.imageAlt')"
    />

    <CatalogFilterBar
      :selected="selected"
      :sort="sort"
      :shown="filtered.length"
      :total="products.length"
      @pick="onPick"
      @sort="onSort"
      @clear="onClear"
    />

    <section class="grid-section">
      <div class="cont">
        <div v-if="filtered.length" class="grid">
          <CatalogProductCard
            v-for="product in filtered"
            :key="product.slug"
            :product="product"
          />
        </div>

        <div v-else class="empty">
          <p>{{ t('catalog.empty') }}</p>
          <button type="button" class="btn btn-sec" @click="onClear">
            {{ t('catalog.emptyAction') }}
            <span class="arw" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>

    <!-- özel ebat / numune bandı: ana sayfanın beyaz bandı değil,
         koyu kalıyor ki sayfa ritmi ana sayfayla çakışmasın -->
    <section class="custom-cta">
      <div class="cont rev">
        <div class="eyebrow">
          <span class="mono">{{ t('catalog.cta.eyebrow') }}</span>
          <span class="line" />
        </div>

        <h2 class="sec-h2">{{ t('catalog.cta.title') }}</h2>
        <p class="body-lg cta-body">{{ t('catalog.cta.body') }}</p>

        <div class="cta-btns">
          <NuxtLink :to="localePath('/iletisim')" class="btn btn-pri">
            {{ t('catalog.cta.primary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink :to="localePath('/iletisim')" class="btn btn-sec">
            {{ t('catalog.cta.secondary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.grid-section {
  padding-block: clamp(3rem, 7vw, 6rem);
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  padding-block: clamp(3rem, 8vw, 7rem);
  text-align: center;
  border: 1px solid var(--hairline);
  border-radius: 2px;
}

.empty p {
  color: var(--text-1);
  font-size: 1.0625rem;
}

.custom-cta {
  border-top: 1px solid var(--hairline);
  background: var(--ink-800);
}

.cta-body {
  margin-top: 1.5rem;
}

.cta-btns {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 2.5rem;
}

@media (max-width: 1024px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .cta-btns .btn {
    flex: 1;
    justify-content: center;
  }
}
</style>
