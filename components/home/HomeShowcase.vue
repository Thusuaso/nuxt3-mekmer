<script setup lang="ts">
import { showcaseImages } from '~/data/site'

const { t } = useI18n()
const { src } = useImage()
const scrollY = useScrollY()

const section = ref<HTMLElement | null>(null)

/**
 * Bölüm 200vh yüksekliğinde ve içindeki panel sticky.
 * Scroll ilerlemesi %50'yi geçince ocak görseli fabrikaya cross-fade olur
 * ve başlık/metin değişir.
 */
const progress = ref(0)

watch(scrollY, () => {
  const el = section.value
  if (!el) return

  const rect = el.getBoundingClientRect()
  const scrollable = rect.height - window.innerHeight
  if (scrollable <= 0) return

  progress.value = Math.min(Math.max(-rect.top / scrollable, 0), 1)
})

/** yarıyı geçince ocak görseli tesis görseline cross-fade olur */
const showProcessing = computed(() => progress.value > 0.5)
const activeKey = computed(() => (showProcessing.value ? 'processing' : 'supply'))
</script>

<template>
  <section id="sourcing" ref="section" class="showcase">
    <div class="sc-pin">
      <div
        v-for="(image, i) in showcaseImages"
        :key="image.id"
        class="sc-img"
        :class="{ off: i === 0 ? showProcessing : !showProcessing }"
      >
        <img
          :src="src(image.local, image.placeholder)"
          :data-img="image.file"
          :alt="t(`showcase.${image.id}.alt`)"
          loading="lazy"
        >
      </div>

      <div class="sc-scrim" />

      <div class="cont sc-cap">
        <div class="eyebrow">
          <span class="mono accent">{{ t('showcase.eyebrow') }}</span>
          <span class="line" />
        </div>

        <!-- metin de görselle birlikte değişir -->
        <h2>{{ t(`showcase.${activeKey}.title`) }}</h2>
        <p class="body-lg caption">{{ t(`showcase.${activeKey}.body`) }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.showcase {
  position: relative;
  height: 200vh;
  padding-block: 0;
}

.sc-pin {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.sc-img {
  position: absolute;
  inset: 0;
  transition: opacity 0.6s var(--ease-in-out);
}

.sc-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.25) contrast(1.05);
}

.sc-img.off {
  opacity: 0;
}

.sc-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(7, 7, 7, 0.9),
    rgba(7, 7, 7, 0.3) 60%,
    rgba(7, 7, 7, 0.5)
  );
}

.sc-cap {
  position: relative;
  z-index: 2;
  width: 100%;
}

.sc-cap h2 {
  font-size: clamp(2rem, 5vw, 4.5rem);
}

.accent {
  color: var(--bronze-400);
}

.caption {
  margin-top: 1rem;
  color: var(--text-0);
}

@media (max-width: 768px) {
  /* mobilde pin yerine tek sabit görsel — scroll jank'ı olmasın */
  .showcase {
    height: auto;
  }

  .sc-pin {
    position: static;
    height: 70vh;
  }

  .sc-img.off {
    opacity: 1;
    position: static;
  }

  .sc-img:nth-of-type(2) {
    display: none;
  }
}
</style>
