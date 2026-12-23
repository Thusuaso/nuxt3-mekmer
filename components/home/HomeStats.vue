<script setup lang="ts">
import { products } from '~/data/products'
import { counters } from '~/data/site'

const { t } = useI18n()
</script>

<template>
  <section>
    <div class="cont">
      <div class="rev">
        <div class="eyebrow">
          <span class="mono">{{ t('counters.eyebrow') }}</span>
          <span class="line" />
        </div>
      </div>

      <div class="counters" :style="{ '--cols': counters.length }">
        <HomeCounter
          v-for="item in counters"
          :key="item.id"
          :to="item.id === 'stones' ? products.length : item.to"
          :suffix="'suffix' in item ? item.suffix : undefined"
          :label="t(`counters.items.${item.id}`)"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.counters {
  display: grid;
  grid-template-columns: repeat(var(--cols), 1fr);
}

@media (max-width: 768px) {
  .counters {
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
}
</style>
