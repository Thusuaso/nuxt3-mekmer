<script setup lang="ts">
import { heroImage } from '~/data/site'

const { t } = useI18n()
const localePath = useLocalePath()
const { src } = useImage()
const scrollY = useScrollY()

const reduced = ref(true)
/** h1 satırlarının maskeden yukarı kayması ve alt elemanların açılması */
const revealed = ref(false)
/** hero görselinin 1.12 → 1 ölçek girişi */
const zoomedIn = ref(false)

onMounted(() => {
  reduced.value = prefersReducedMotion()

  if (reduced.value) {
    revealed.value = true
    zoomedIn.value = true
    return
  }

  // iki frame bekle: ilk render 1.12 ölçekle boyanmalı ki geçiş görünsün
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      zoomedIn.value = true
    })
  })

  setTimeout(() => (revealed.value = true), 200)
})

/** arka plan scroll hızının %30'u kadar aşağı kayar */
const parallax = computed(() =>
  reduced.value ? undefined : `translateY(${scrollY.value * 0.3}px)`,
)
</script>

<template>
  <section class="hero">
    <div class="hero-bg" :style="{ transform: parallax }">
      <img
        :src="src(heroImage.local, heroImage.placeholder)"
        :data-img="heroImage.file"
        :alt="t('hero.imageAlt')"
        class="hero-img"
        :class="{ 'zoom-in': zoomedIn }"
        fetchpriority="high"
      >
    </div>

    <div class="hero-scrim" />

    <div class="cont hero-c">
      <p class="mono eyebrow-text">{{ t('hero.eyebrow') }}</p>

      <h1>
        <span class="line-mask">
          <span :class="{ in: revealed }" style="transition-delay: 0.1s">
            {{ t('hero.line1') }}
          </span>
        </span>
        <span class="line-mask">
          <span :class="{ in: revealed }" style="transition-delay: 0.2s">
            {{ t('hero.line2') }}
          </span>
        </span>
        <span class="line-mask">
          <span :class="{ in: revealed }" class="accent" style="transition-delay: 0.3s">
            {{ t('hero.line3') }}
          </span>
        </span>
      </h1>

      <p class="hero-lede rev" :class="{ in: revealed }">{{ t('hero.lede') }}</p>

      <div class="hero-ctas rev" :class="{ in: revealed }" style="transition-delay: 80ms">
        <NuxtLink :to="localePath('/products')" class="btn btn-pri">
          {{ t('hero.ctaPrimary') }}
          <span class="arw" aria-hidden="true">→</span>
        </NuxtLink>
        <NuxtLink :to="localePath('/production')" class="btn btn-sec">
          {{ t('hero.ctaSecondary') }}
          <span class="arw" aria-hidden="true">→</span>
        </NuxtLink>
      </div>

    </div>

    <div class="scroll-cue" aria-hidden="true">
      <span class="mono">{{ t('hero.scrollCue') }}</span>
      <span class="dot" />
    </div>
  </section>
</template>

<style scoped>
.hero {
  /* sabit 100vh değil: içerik sığmazsa kırpmak yerine bölüm büyür.
     Eskiden height:100vh + overflow:hidden idi, kısa ekranlarda
     eyebrow ve h1 yukarı taşıp navbar'ın altında kalıyordu. */
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  /* fixed navbar 88px; üstüne nefes payı */
  padding-top: calc(88px + clamp(1.5rem, 5vh, 3.5rem));
  padding-bottom: 0;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.25) contrast(1.05);
  transform: scale(1.12);
  transition: transform 1.6s var(--ease-out);
}

.hero-img.zoom-in {
  transform: scale(1);
}

.hero-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    to top,
    rgba(7, 7, 7, 0.92),
    rgba(7, 7, 7, 0.25) 55%,
    transparent
  );
}

.hero-c {
  position: relative;
  z-index: 2;
  width: 100%;
}

.eyebrow-text {
  color: var(--bronze-400);
}

.hero h1 {
  /* En uzun satır "DÖNÜŞTÜRÜYORUZ" (14 karakter). 8.5vw/10rem'de
     86rem'lik container'ı aşıyordu; bu ölçekte satır grid içinde kalıyor. */
  font-size: clamp(2.75rem, 7.4vw, 8.5rem);
  line-height: 0.92;
  margin: 1.5rem 0;
}

/* Türkçe: Ö/Ü noktaları üst satıra değmesin, uzun satır telefona sığsın */
.hero h1:lang(tr) {
  line-height: 1.02;
}

@media (max-width: 600px) {
  .hero h1:lang(tr) {
    font-size: 8.5vw;
  }
}

/* Her satır dikey maskede, alttan yukarı kayar.
   overflow:hidden KULLANILMIYOR: iki eksende kırptığı için satırın son
   harfini ("z") ve ö/ü üzerindeki noktaları yiyordu. clip-path sadece
   alttan kırpar (reveal öncesi satırı saklar), sağa ve yukarı serbest. */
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

.accent {
  color: var(--bronze-400);
}

.hero-lede {
  max-width: 46ch;
  margin: 1.5rem 0 2.5rem;
  color: var(--text-1);
  font-size: 1.0625rem;
  line-height: 1.7;
}

.hero-ctas {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.scroll-cue {
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  color: var(--text-2);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.scroll-cue .dot {
  width: 1px;
  height: 30px;
  background: var(--hairline-strong);
  position: relative;
  overflow: hidden;
}

.scroll-cue .dot::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 50%;
  background: var(--bronze-400);
  animation: cue 1.8s var(--ease-in-out) infinite;
}

@keyframes cue {
  0% {
    transform: translateY(-100%);
  }
  100% {
    transform: translateY(200%);
  }
}

@media (max-width: 560px) {
  .hero-ctas .btn {
    flex: 1;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-img {
    transform: none;
  }

  .line-mask > span {
    transform: none;
  }

  .scroll-cue .dot::after {
    animation: none;
  }
}
</style>
