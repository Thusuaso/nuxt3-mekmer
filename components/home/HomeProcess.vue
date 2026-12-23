<script setup lang="ts">
import { processSteps } from '~/data/site'

const { t } = useI18n()

/** adımları birleştiren hairline: görünür alana girince soldan sağa çizilir */
const line = ref<HTMLElement | null>(null)
const drawn = ref(false)

onMounted(() => {
  if (prefersReducedMotion() || !line.value) {
    drawn.value = true
    return
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        drawn.value = true
        io.unobserve(entry.target)
      })
    },
    { threshold: 0.3 },
  )

  io.observe(line.value)
  onBeforeUnmount(() => io.disconnect())
})
</script>

<template>
  <section>
    <div class="cont">
      <div class="rev">
        <div class="eyebrow">
          <span class="mono">{{ t('process.eyebrow') }}</span>
          <span class="line" />
        </div>
        <h2 class="sec-h2">{{ t('process.title') }}</h2>
      </div>

      <ol class="timeline">
        <div ref="line" class="tl-line" :class="{ in: drawn }" aria-hidden="true" />

        <li v-for="(step, i) in processSteps" :key="step" class="tl-step rev">
          <div class="tl-num">{{ String(i + 1).padStart(2, '0') }}</div>
          <h3>{{ t(`process.steps.${step}.title`) }}</h3>
          <p>{{ t(`process.steps.${step}.body`) }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.timeline {
  position: relative;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 1rem;
  margin-top: 3rem;
  list-style: none;
}

.tl-line {
  position: absolute;
  top: 22px;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--hairline);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.9s var(--ease-out);
}

.tl-line.in {
  transform: scaleX(1);
}

.tl-step {
  position: relative;
}

.tl-num {
  width: 44px;
  height: 44px;
  border-radius: 999px;
  border: 1px solid var(--hairline-strong);
  background: var(--ink-900);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  color: var(--bronze-400);
  margin-bottom: 1.25rem;
}

.tl-step h3 {
  font-size: 1.1rem;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.tl-step p {
  font-size: 0.9rem;
  color: var(--text-1);
  line-height: 1.6;
}

/* altı adım her zaman yan yana: dar ekranda kutular daralır, alta kaymaz */
@media (max-width: 1100px) {
  .timeline {
    gap: 0.75rem;
  }

  .tl-num {
    width: 38px;
    height: 38px;
    margin-bottom: 1rem;
  }

  .tl-step h3 {
    font-size: 0.98rem;
  }

  .tl-step p {
    font-size: 0.82rem;
    line-height: 1.5;
  }
}

@media (max-width: 768px) {
  .timeline {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  /* dikey yığında yatay çizginin anlamı kalmıyor */
  .tl-line {
    display: none;
  }
}
</style>
