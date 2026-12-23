<script setup lang="ts">
import { selectionsByCountry } from '~/data/selections'

/**
 * Projeler sayfasının gövdesi: ülke başlığı → o ülkenin seleksiyon kartları.
 *
 * Sıralama data/selections.ts'ten geliyor; o da klasör yapısını yansıtıyor.
 * Ülke filtresi boşken bütün ülkeler alt alta, bir ülke seçiliyken sadece o
 * bölüm görünür.
 */
const props = defineProps<{ country: string }>()

const { t } = useI18n()

const groups = computed(() => selectionsByCountry(props.country))
</script>

<template>
  <section class="sections">
    <div class="cont">
      <div v-if="groups.length">
        <div v-for="group in groups" :key="group.country.id" class="c-block">
          <!-- ülke başlığı -->
          <div class="c-head rev">
            <h2 class="sec-h2">{{ group.country.label }}</h2>
            <span class="line" />
            <span class="mono c-meta">
              {{ t('projects.selectionCount', { n: group.country.count }, group.country.count) }}
              ·
              {{ t('projects.photoCount', { n: group.country.photos }, group.country.photos) }}
            </span>
          </div>

          <div class="grid">
            <ProjectsSelectionCard
              v-for="item in group.items"
              :key="`${item.country}/${item.slug}`"
              :selection="item"
            />
          </div>
        </div>
      </div>

      <div v-else class="empty">
        <p>{{ t('projects.empty') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sections {
  padding-block: clamp(3rem, 7vw, 6rem);
}

.c-block + .c-block {
  margin-top: clamp(3.5rem, 8vw, 6.5rem);
}

.c-head {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 2.25rem;
}

.c-head h2 {
  flex: none;
}

.c-head .line {
  flex: 1;
  height: 1px;
  background: var(--hairline);
}

.c-meta {
  flex: none;
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-2);
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.empty {
  padding-block: clamp(3rem, 8vw, 7rem);
  text-align: center;
  border: 1px solid var(--hairline);
  border-radius: 2px;
}

.empty p {
  color: var(--text-1);
  font-size: 1.0625rem;
}

@media (max-width: 1024px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .c-head {
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .c-head .line {
    display: none;
  }
}

@media (max-width: 560px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
