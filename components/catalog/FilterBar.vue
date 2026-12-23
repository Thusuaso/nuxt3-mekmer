<script setup lang="ts">
import { categoryLabels, filterGroups, sortOptions, type FilterGroupId } from '~/data/products'

/**
 * Navbar'ın altına yapışan filtre barı.
 *
 * Seçimler v-model ile sayfaya, sayfa da URL query string'ine yazıyor
 * (?type=traverten&finish=honlu) — link paylaşılabilir ve geri tuşu çalışır.
 * Her grupta tek seçim var, "Tümü" o grubu temizler.
 */
const props = defineProps<{
  /** grup id → seçili değer ('' = tümü) */
  selected: Record<FilterGroupId, string>
  sort: string
  shown: number
  total: number
}>()

const emit = defineEmits<{
  pick: [group: FilterGroupId, value: string]
  sort: [value: string]
  clear: []
}>()

const { t } = useI18n()

const hasActive = computed(() => Object.values(props.selected).some(Boolean))

/**
 * Çip etiketi.
 *
 * "type" grubunun seçenekleri ürün klasörlerinden gelen kategori adları,
 * locale'de karşılığı yok — etiketleri kategori.json'dan (ya da klasör
 * adından) türetilmiş categoryLabels'tan okuyoruz. Renk ve yüzey hâlâ
 * sabit enum, onlar locale'den çözülüyor.
 */
const optionLabel = (group: FilterGroupId, option: string) =>
  group === 'type' ? (categoryLabels[option] ?? option) : t(`stone.${group}.${option}`)
</script>

<template>
  <div class="filter-bar">
    <div class="cont fb-inner">
      <div class="groups">
        <div v-for="group in filterGroups" :key="group.id" class="group">
          <span class="mono g-label">{{ t(`catalog.groups.${group.id}`) }}</span>

          <div class="chips">
            <button
              type="button"
              class="chip"
              :class="{ active: !selected[group.id] }"
              @click="emit('pick', group.id, '')"
            >
              {{ t('catalog.all') }}
            </button>

            <button
              v-for="option in group.options"
              :key="option"
              type="button"
              class="chip"
              :class="{ active: selected[group.id] === option }"
              :aria-pressed="selected[group.id] === option"
              @click="emit('pick', group.id, option)"
            >
              {{ optionLabel(group.id, option) }}
            </button>
          </div>
        </div>
      </div>

      <div class="fb-right">
        <span class="mono count">
          {{ t('catalog.count', { shown, total }) }}
        </span>

        <label class="sort">
          <span class="mono sr-only">{{ t('catalog.sortLabel') }}</span>
          <select
            class="mono"
            :value="sort"
            :aria-label="t('catalog.sortLabel')"
            @change="emit('sort', ($event.target as HTMLSelectElement).value)"
          >
            <option v-for="option in sortOptions" :key="option" :value="option">
              {{ t(`catalog.sort.${option}`) }}
            </option>
          </select>
          <span class="chev" aria-hidden="true">
            <iconify-icon icon="lucide:chevron-down" />
          </span>
        </label>

        <button v-if="hasActive" type="button" class="mono clear" @click="emit('clear')">
          <iconify-icon icon="lucide:x" />
          {{ t('catalog.clearAll') }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filter-bar {
  position: sticky;
  /* scroll edilmiş navbar yüksekliği */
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

.groups {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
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
  font-weight: 400;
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

/* aktif chip bronz gradyanla dolar */
.chip.active {
  background: var(--grad);
  border-color: transparent;
  color: var(--ink-900);
  font-weight: 600;
}

.fb-right {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-shrink: 0;
  padding-bottom: 0.4rem;
}

.count {
  color: var(--text-2);
  white-space: nowrap;
}

.sort {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.sort select {
  appearance: none;
  background: transparent;
  border: 1px solid var(--hairline-strong);
  border-radius: 999px;
  color: var(--text-1);
  padding: 0.45rem 2.25rem 0.45rem 0.9rem;
  cursor: pointer;
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.sort select:hover {
  border-color: var(--bronze-400);
}

/* açılan liste tarayıcının kendi arayüzü — koyu zeminde okunur kalsın */
.sort option {
  background: var(--ink-700);
  color: var(--text-0);
}

.chev {
  position: absolute;
  right: 0.75rem;
  pointer-events: none;
  color: var(--text-2);
  display: flex;
}

.clear {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: none;
  border: none;
  color: var(--bronze-400);
  cursor: pointer;
  font: inherit;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
}

.clear:hover {
  color: var(--text-0);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (max-width: 1100px) {
  .fb-inner {
    flex-direction: column;
    align-items: stretch;
    gap: 1.25rem;
  }

  .fb-right {
    justify-content: space-between;
    padding-bottom: 0;
  }
}

@media (max-width: 768px) {
  .groups {
    gap: 1rem;
  }

  .group {
    gap: 0.4rem;
  }

  /* chip satırları yatay kaysın, bar yüksekliği patlamasın */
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
</style>
