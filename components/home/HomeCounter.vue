<script setup lang="ts">
/** Tek bir sayaç. Sayma mantığı useCountUp'ta; burası sadece sunum. */
const props = defineProps<{
  to: number
  label: string
  suffix?: string
}>()

const el = ref<HTMLElement | null>(null)
const value = useCountUp(el, props.to)
</script>

<template>
  <div ref="el" class="counter rev">
    <div class="num">
      <span>{{ value }}</span>
      <span v-if="suffix" class="u">{{ suffix }}</span>
    </div>
    <div class="mono lbl">{{ label }}</div>
  </div>
</template>

<style scoped>
.counter {
  padding: 2rem 1.5rem;
  border-left: 1px solid var(--hairline);
}

.counter:first-child {
  border-left: none;
  padding-left: 0;
}

.num {
  font-family: 'Archivo', sans-serif;
  font-weight: 800;
  color: var(--text-0);
  font-size: clamp(2.75rem, 6vw, 6rem);
  line-height: 0.9;
  /* sayılar sayarken genişlik zıplamasın */
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}

.u {
  color: var(--bronze-400);
}

.lbl {
  margin-top: 1rem;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .counter {
    border-left: none;
    padding-left: 0;
    border-top: 1px solid var(--hairline);
  }
}
</style>
