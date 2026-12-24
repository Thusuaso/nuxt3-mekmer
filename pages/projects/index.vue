<script setup lang="ts">
import { projectList, projectTypes, projectsHeaderImage } from '~/data/projects'
import { countries, hasSelections, selections } from '~/data/selections'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const router = useRouter()

/* ── iki mod ───────────────────────────────────────────────────
   hasSelections: public/images/projeler/ altına gerçek klasörler
   eklenmiş → sayfa ülke bölümleri + seleksiyon kartları olur.
   Aksi hâlde eski ÖRNEK referans listesi (tip filtresi) gösterilir,
   sayfa boş kalmasın. İlk gerçek klasör eklenince örnek liste kalkar.

   Filtre tek gruplu olduğu için katalogdaki tam FilterBar'a gerek yok;
   durum yine URL'de tutuluyor (?ulke=turkey / ?tip=otel) ki link
   paylaşılabilsin. */

/** ülke modunda filtre çipleri, örnek modda proje tipleri */
const chips = computed<readonly string[]>(() =>
  hasSelections ? countries.map((c) => c.id) : projectTypes,
)

/** çip id'si → görünen etiket */
const chipLabel = (value: string) =>
  hasSelections
    ? (countries.find((c) => c.id === value)?.label ?? value)
    : t(`projects.types.${value}`)

const queryKey = hasSelections ? 'country' : 'type'

const selected = computed(() => {
  const raw = route.query[queryKey]
  const value = typeof raw === 'string' ? raw : ''
  return chips.value.includes(value) ? value : ''
})

const pick = (value: string) => {
  router.replace({ query: value ? { [queryKey]: value } : {} })
}

/** örnek mod ızgarası */
const filtered = computed(() =>
  selected.value ? projectList.filter((p) => p.type === selected.value) : projectList,
)

/** üst başlıktaki ve filtre barındaki sayaçlar */
const total = computed(() => (hasSelections ? selections.length : projectList.length))

const shown = computed(() => {
  if (!hasSelections) return filtered.value.length
  return selected.value
    ? selections.filter((s) => s.country === selected.value).length
    : selections.length
})

useSeoMeta({
  title: () => t('projects.title'),
  description: () => t('projects.lede'),
  ogTitle: () => `${t('projects.title')} — ${t('brand.name')}`,
  ogDescription: () => t('projects.lede'),
})
</script>

<template>
  <div>
    <SitePageHeader
      :eyebrow="t('projects.eyebrow')"
      :title="t('projects.title')"
      :lede="t('projects.lede')"
      :meta="t('projects.meta', { total })"
      :image="projectsHeaderImage"
      :image-alt="t('projects.imageAlt')"
    />

    <!-- ── tek gruplu filtre barı ─────────────────────────────── -->
    <div class="filter-bar">
      <div class="cont fb-inner">
        <div class="group">
          <span class="mono g-label">
            {{ hasSelections ? t('projects.countryLabel') : t('projects.typeLabel') }}
          </span>

          <div class="chips">
            <button
              type="button"
              class="chip"
              :class="{ active: !selected }"
              @click="pick('')"
            >
              {{ t('projects.all') }}
            </button>

            <button
              v-for="chip in chips"
              :key="chip"
              type="button"
              class="chip"
              :class="{ active: selected === chip }"
              :aria-pressed="selected === chip"
              @click="pick(chip)"
            >
              {{ chipLabel(chip) }}
            </button>
          </div>
        </div>

        <span class="mono count">
          {{ t('projects.count', { shown, total }) }}
        </span>
      </div>
    </div>

    <!-- ── ülke bölümleri: klasörden gelen gerçek seleksiyonlar ── -->
    <ProjectsCountrySections v-if="hasSelections" :country="selected" />

    <!-- ── örnek referans ızgarası (klasör boşken) ─────────────── -->
    <section v-else class="grid-section">
      <div class="cont">
        <div v-if="filtered.length" class="grid">
          <CatalogProjectCard
            v-for="project in filtered"
            :key="project.slug"
            :project="project"
          />
        </div>

        <div v-else class="empty">
          <p>{{ t('projects.empty') }}</p>
          <button type="button" class="btn btn-sec" @click="pick('')">
            {{ t('projects.all') }}
            <span class="arw" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>

    <!-- ── kapanış ────────────────────────────────────────────── -->
    <section class="next-cta">
      <div class="cont rev">
        <div class="eyebrow">
          <span class="mono">{{ t('projects.cta.eyebrow') }}</span>
          <span class="line" />
        </div>

        <h2 class="sec-h2">{{ t('projects.cta.title') }}</h2>
        <p class="body-lg cta-body">{{ t('projects.cta.body') }}</p>

        <div class="cta-btns">
          <NuxtLink :to="localePath('/contact')" class="btn btn-pri">
            {{ t('projects.cta.primary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink :to="localePath('/products')" class="btn btn-sec">
            {{ t('projects.cta.secondary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.filter-bar {
  position: sticky;
  top: 68px;
  z-index: 50;
  background: rgba(7, 7, 7, 0.82);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--hairline);
}

.fb-inner {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  padding-block: 1.25rem;
}

.group {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.g-label {
  color: var(--text-2);
}

.chips {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.chip {
  font-family: 'Inter', sans-serif;
  font-size: 0.8125rem;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  border: 1px solid var(--hairline-strong);
  background: transparent;
  color: var(--text-1);
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.25s var(--ease-out);
}

.chip:hover {
  border-color: var(--bronze-400);
  color: var(--text-0);
}

.chip.active {
  background: var(--grad);
  border-color: transparent;
  color: var(--ink-900);
  font-weight: 600;
}

.count {
  color: var(--text-2);
  white-space: nowrap;
  padding-bottom: 0.4rem;
}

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

.next-cta {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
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

  .fb-inner {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
  }

  .count {
    padding-bottom: 0;
  }
}

@media (max-width: 768px) {
  .chips {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    padding-bottom: 0.15rem;
  }

  .chips::-webkit-scrollbar {
    display: none;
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
