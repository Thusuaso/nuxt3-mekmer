<script setup lang="ts">
import { capabilities } from '~/data/site'

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section id="production">
    <div class="cont">
      <div class="split">
        <!-- sol kolon kartlar kayarken sabit durur -->
        <div class="split-left rev">
          <div class="eyebrow">
            <span class="mono">{{ t('capability.eyebrow') }}</span>
            <span class="line" />
          </div>

          <h2 class="sec-h2">{{ t('capability.title') }}</h2>
          <p class="body-lg intro">{{ t('capability.body') }}</p>

          <NuxtLink :to="localePath('/production')" class="btn btn-sec cta">
            {{ t('capability.cta') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
        </div>

        <div class="cap-cards">
          <article v-for="item in capabilities" :key="item.id" class="card cap-card rev">
            <div class="eyebrow badge">
              <span class="mono">{{ item.badge }}</span>
            </div>

            <h3>{{ t(`capability.items.${item.id}.title`) }}</h3>
            <p>{{ t(`capability.items.${item.id}.body`) }}</p>

            <div class="spec-row">
              <div v-for="spec in item.specs" :key="spec" class="spec">
                <div class="v">{{ t(`capability.items.${item.id}.specs.${spec}.value`) }}</div>
                <span class="mono">
                  {{ t(`capability.items.${item.id}.specs.${spec}.label`) }}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.split {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(2rem, 6vw, 6rem);
  align-items: start;
}

.split-left {
  position: sticky;
  top: 120px;
}

.intro {
  margin-top: 1.5rem;
}

.cta {
  margin-top: 2rem;
}

.cap-cards {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cap-card {
  padding: 2rem;
}

.badge {
  margin-bottom: 1rem;
}

.badge .mono {
  color: var(--bronze-400);
}

.cap-card h3 {
  font-size: 1.375rem;
  color: var(--text-0);
  text-transform: none;
  letter-spacing: 0;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.cap-card p {
  line-height: 1.7;
}

.spec-row {
  display: flex;
  gap: 1.5rem;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--hairline);
  flex-wrap: wrap;
}

.spec .v {
  font-family: 'Archivo', sans-serif;
  color: var(--bronze-400);
  font-weight: 700;
  font-size: 1.1rem;
}

@media (max-width: 1024px) {
  .split {
    grid-template-columns: 1fr;
  }

  .split-left {
    position: static;
  }
}
</style>
