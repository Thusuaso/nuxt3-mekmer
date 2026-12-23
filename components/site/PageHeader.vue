<script setup lang="ts">
/**
 * Alt sayfaların üst bloğu — ana sayfadaki 100vh hero'nun daha sıkı hâli (60vh).
 * Fixed navbar'ın altında kalmasın diye üstten navbar yüksekliği kadar pay var,
 * karartma da ana sayfadakiyle aynı aşağıdan yukarı degrade.
 */
defineProps<{
  eyebrow: string
  title: string
  lede?: string
  /** sağ altta görünen mono sayaç satırı (ör. "12 ÜRÜN") */
  meta?: string
  image: { local: string; placeholder: string; file: string }
  imageAlt: string
}>()

const { src } = useImage()

const revealed = ref(false)

onMounted(() => {
  if (prefersReducedMotion()) {
    revealed.value = true
    return
  }
  requestAnimationFrame(() => {
    requestAnimationFrame(() => (revealed.value = true))
  })
})
</script>

<template>
  <section class="page-header">
    <div class="ph-bg">
      <img
        :src="src(image.local, image.placeholder)"
        :data-img="image.file"
        :alt="imageAlt"
        :class="{ 'zoom-in': revealed }"
        fetchpriority="high"
      >
    </div>

    <div class="ph-scrim" />

    <div class="cont ph-c">
      <p class="mono eyebrow-text">{{ eyebrow }}</p>

      <h1>
        <span class="line-mask">
          <span :class="{ in: revealed }">{{ title }}</span>
        </span>
      </h1>

      <div class="ph-foot">
        <p v-if="lede" class="ph-lede rev" :class="{ in: revealed }">{{ lede }}</p>
        <span v-if="meta" class="mono ph-meta rev" :class="{ in: revealed }">{{ meta }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-header {
  min-height: 60vh;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  /* fixed navbar 88px + nefes payı */
  padding-top: calc(88px + clamp(1.5rem, 5vh, 3.5rem));
  padding-bottom: clamp(2.5rem, 6vw, 5rem);
}

.ph-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.ph-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.25) contrast(1.05);
  transform: scale(1.1);
  transition: transform 1.6s var(--ease-out);
}

.ph-bg img.zoom-in {
  transform: scale(1);
}

.ph-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    to top,
    rgba(7, 7, 7, 0.94),
    rgba(7, 7, 7, 0.4) 55%,
    rgba(7, 7, 7, 0.15)
  );
}

.ph-c {
  position: relative;
  z-index: 2;
  width: 100%;
}

.eyebrow-text {
  color: var(--bronze-400);
}

h1 {
  /* tek satır, 86rem container'ı aşmayacak ölçek */
  font-size: clamp(2.25rem, 6vw, 6rem);
  line-height: 0.95;
  margin: 1.25rem 0 0;
}

/* overflow:hidden DEĞİL: iki eksende kırpıp son harfi yiyor.
   clip-path sadece alttan kırpar, sağa ve yukarı serbest. */
.line-mask {
  display: block;
  clip-path: inset(-0.2em -100% 0 0);
}

.line-mask > span {
  display: block;
  transform: translateY(110%);
  transition: transform 0.9s var(--ease-out);
}

.line-mask > span.in {
  transform: translateY(0);
}

.ph-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-top: clamp(1.5rem, 4vw, 2.5rem);
  padding-top: 1.5rem;
  border-top: 1px solid var(--hairline);
}

.ph-lede {
  max-width: 54ch;
  color: var(--text-1);
  font-size: 1.0625rem;
  line-height: 1.7;
  transition-delay: 120ms;
}

.ph-meta {
  flex-shrink: 0;
  transition-delay: 200ms;
}

@media (max-width: 768px) {
  .ph-foot {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ph-bg img {
    transform: none;
  }

  .line-mask > span {
    transform: none;
  }
}
</style>
