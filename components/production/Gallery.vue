<script setup lang="ts">
/**
 * Tesisten kareler — yatay kaydırmalı galeri.
 *
 * Kaydırma native scroll + scroll-snap ile yapılıyor; oklar sadece track'i
 * bir kare ileri/geri sürüyor. Böylece telefonda parmakla kaydırma, masaüstünde
 * trackpad ve klavye kendiliğinden çalışıyor, ekstra paket gerekmiyor.
 */
import { facilityGallery } from '~/data/site'

const { t } = useI18n()
const { src } = useImage()

const track = ref<HTMLElement | null>(null)
const active = ref(0)
const atStart = ref(true)
const atEnd = ref(false)

/** görünür kareyi ve ok butonlarının durumunu scroll konumundan hesapla */
function sync() {
  const el = track.value
  if (!el) return
  const card = el.firstElementChild as HTMLElement | null
  const step = card ? card.offsetWidth + gap(el) : el.clientWidth
  active.value = Math.min(facilityGallery.length - 1, Math.round(el.scrollLeft / step))
  atStart.value = el.scrollLeft < 8
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
}

function gap(el: HTMLElement) {
  return Number.parseFloat(getComputedStyle(el).columnGap || '0') || 0
}

function go(dir: -1 | 1) {
  const el = track.value
  if (!el) return
  const card = el.firstElementChild as HTMLElement | null
  const step = card ? card.offsetWidth + gap(el) : el.clientWidth
  el.scrollBy({ left: dir * step, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

/* ── büyütme (lightbox) ──────────────────────────────────────
   Kareye tıklayınca tam ekran açılır: tekrar tıkla → yakınlaş,
   sürükle → gez, tekerlek → kademeli zoom, Esc → kapat. */
const open = ref<number | null>(null)
const zoom = ref(1)
const pan = reactive({ x: 0, y: 0 })
const dragging = ref(false)
let last = { x: 0, y: 0 }

const MAX_ZOOM = 4

function openAt(i: number) {
  open.value = i
  resetZoom()
}

function close() {
  open.value = null
}

function resetZoom() {
  zoom.value = 1
  pan.x = 0
  pan.y = 0
}

function step(dir: -1 | 1) {
  if (open.value === null) return
  const next = open.value + dir
  if (next < 0 || next >= facilityGallery.length) return
  open.value = next
  resetZoom()
}

function toggleZoom() {
  if (zoom.value > 1) resetZoom()
  else zoom.value = 2.5
}

function wheelZoom(e: WheelEvent) {
  e.preventDefault()
  const next = Math.min(MAX_ZOOM, Math.max(1, zoom.value - e.deltaY * 0.0015))
  zoom.value = next
  if (next === 1) {
    pan.x = 0
    pan.y = 0
  }
}

function dragStart(e: PointerEvent) {
  if (zoom.value === 1) return
  dragging.value = true
  last = { x: e.clientX, y: e.clientY }
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}

function dragMove(e: PointerEvent) {
  if (!dragging.value) return
  pan.x += e.clientX - last.x
  pan.y += e.clientY - last.y
  last = { x: e.clientX, y: e.clientY }
}

function dragEnd() {
  dragging.value = false
}

function onKey(e: KeyboardEvent) {
  if (open.value === null) return
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}

/** lightbox açıkken arka plan kaymasın */
watch(open, (v) => {
  if (import.meta.client) document.body.style.overflow = v === null ? '' : 'hidden'
})

onMounted(() => {
  sync()
  window.addEventListener('resize', sync)
  window.addEventListener('keydown', onKey)
  onBeforeUnmount(() => {
    window.removeEventListener('resize', sync)
    window.removeEventListener('keydown', onKey)
    document.body.style.overflow = ''
  })
})
</script>

<template>
  <section class="gallery-section">
    <div class="cont">
      <div class="g-head rev">
        <div class="eyebrow">
          <span class="mono">{{ t('production.galleryEyebrow') }}</span>
          <span class="line" />
        </div>
        <h2 class="sec-h2">{{ t('production.galleryTitle') }}</h2>
        <p class="body-lg g-body">{{ t('production.galleryBody') }}</p>
      </div>
    </div>

    <!-- oklar görselin üstünde duruyor: hangi ekran olursa olsun el altında -->
    <div class="g-stage">
      <button
        type="button"
        class="g-btn prev"
        :disabled="atStart"
        :aria-label="t('production.galleryPrev')"
        @click="go(-1)"
      >
        ←
      </button>

      <div ref="track" class="g-track" tabindex="0" @scroll.passive="sync">
        <figure
          v-for="(shot, i) in facilityGallery"
          :key="shot.id"
          class="g-card"
          :class="{ current: i === active }"
        >
          <button type="button" class="g-open" :aria-label="t('production.galleryOpen')" @click="openAt(i)">
            <img
              :src="src(shot.local, shot.placeholder)"
              :data-img="shot.file"
              :alt="t(`production.gallery.${shot.id}`)"
              loading="lazy"
              decoding="async"
            >
            <span class="g-zoom mono" aria-hidden="true">+</span>
          </button>
          <figcaption class="mono">
            <span class="c-no">{{ String(i + 1).padStart(2, '0') }}</span>
            {{ t(`production.gallery.${shot.id}`) }}
          </figcaption>
        </figure>
      </div>

      <button
        type="button"
        class="g-btn next"
        :disabled="atEnd"
        :aria-label="t('production.galleryNext')"
        @click="go(1)"
      >
        →
      </button>
    </div>

    <div class="cont">
      <div class="g-foot">
        <div class="g-bar" aria-hidden="true">
          <span
            class="g-bar-fill"
            :style="{
              width: `${100 / facilityGallery.length}%`,
              transform: `translateX(${active * 100}%)`,
            }"
          />
        </div>
        <span class="mono g-count">
          {{ String(active + 1).padStart(2, '0') }} / {{ facilityGallery.length }}
        </span>
      </div>
    </div>

    <!-- ── büyütülmüş görünüm ─────────────────────────────────── -->
    <Teleport to="body">
      <div
        v-if="open !== null"
        class="lb"
        role="dialog"
        aria-modal="true"
        :aria-label="t('production.galleryTitle')"
        @click.self="close"
      >
        <button type="button" class="lb-x" :aria-label="t('production.galleryClose')" @click="close">
          ✕
        </button>

        <button
          type="button"
          class="lb-arrow prev"
          :disabled="open === 0"
          :aria-label="t('production.galleryPrev')"
          @click.stop="step(-1)"
        >
          ←
        </button>

        <figure
          class="lb-figure"
          :class="{ zoomed: zoom > 1, dragging }"
          @wheel="wheelZoom"
          @pointerdown="dragStart"
          @pointermove="dragMove"
          @pointerup="dragEnd"
          @pointercancel="dragEnd"
        >
          <img
            :src="src(facilityGallery[open].local, facilityGallery[open].placeholder)"
            :alt="t(`production.gallery.${facilityGallery[open].id}`)"
            :style="{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }"
            draggable="false"
            @click.stop="toggleZoom"
          >
        </figure>

        <button
          type="button"
          class="lb-arrow next"
          :disabled="open === facilityGallery.length - 1"
          :aria-label="t('production.galleryNext')"
          @click.stop="step(1)"
        >
          →
        </button>

        <div class="lb-foot mono" @click.stop>
          <span class="c-no">{{ String(open + 1).padStart(2, '0') }} / {{ facilityGallery.length }}</span>
          <span>{{ t(`production.gallery.${facilityGallery[open].id}`) }}</span>
          <span class="lb-hint">{{ t('production.galleryHint') }}</span>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.gallery-section {
  padding-block: clamp(4rem, 9vw, 8rem);
  background: var(--ink-800);
  overflow: hidden;
}

.g-body {
  margin-top: 1.25rem;
  max-width: 54ch;
}

/* oklar görselin üstünde: şerit nereye kadar uzanırsa uzansın ekranda kalır */
.g-stage {
  position: relative;
}

.g-btn {
  position: absolute;
  top: calc(50% - 2.5rem);
  transform: translateY(-50%);
  z-index: 2;
  width: 52px;
  height: 52px;
  border-radius: 999px;
  border: 1px solid var(--hairline-strong);
  background: color-mix(in srgb, var(--ink-900) 72%, transparent);
  backdrop-filter: blur(6px);
  color: var(--text-0);
  font-size: 1.15rem;
  cursor: pointer;
  transition: border-color 0.3s var(--ease-out), color 0.3s var(--ease-out),
    background 0.3s var(--ease-out), opacity 0.3s var(--ease-out);
}

.g-btn.prev {
  left: clamp(0.75rem, 2vw, 1.75rem);
}

.g-btn.next {
  right: clamp(0.75rem, 2vw, 1.75rem);
}

.g-btn:hover:not(:disabled) {
  border-color: var(--bronze-400);
  color: var(--bronze-400);
  background: var(--ink-900);
}

.g-btn:disabled {
  opacity: 0;
  pointer-events: none;
}

.g-foot {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-top: 2.5rem;
}

.g-count {
  color: var(--text-1);
  flex-shrink: 0;
  min-width: 5.5ch;
  text-align: right;
}

.g-track {
  display: flex;
  gap: 1.5rem;
  margin-top: 3rem;
  padding-inline: max(var(--pad), calc((100vw - var(--cont)) / 2));
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.g-track::-webkit-scrollbar {
  display: none;
}

.g-track:focus-visible {
  outline: 1px solid var(--bronze-400);
  outline-offset: -1px;
}

.g-card {
  flex: 0 0 min(760px, 82vw);
  scroll-snap-align: start;
  margin: 0;
}

/* kare bir butona sarıldı: tıklayınca büyür */
.g-open {
  display: block;
  position: relative;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
}

.g-zoom {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  border: 1px solid var(--hairline-strong);
  background: color-mix(in srgb, var(--ink-900) 72%, transparent);
  color: var(--text-0);
  font-size: 1rem;
  opacity: 0;
  transition: opacity 0.3s var(--ease-out);
}

.g-card.current .g-open:hover .g-zoom,
.g-open:focus-visible .g-zoom {
  opacity: 1;
}

.g-card img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  display: block;
  filter: grayscale(0.35);
  transition: filter 0.6s var(--ease-out), opacity 0.5s var(--ease-out);
  opacity: 0.55;
}

.g-card.current img {
  filter: grayscale(0);
  opacity: 1;
}

.g-card figcaption {
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
  color: var(--text-1);
  font-size: 0.78rem;
  line-height: 1.5;
}

.c-no {
  color: var(--bronze-400);
}

.g-bar {
  position: relative;
  flex: 1;
  height: 1px;
  background: var(--hairline);
  overflow: hidden;
}

.g-bar-fill {
  position: absolute;
  inset-block: 0;
  left: 0;
  background: var(--bronze-400);
  transition: transform 0.5s var(--ease-out);
}

/* ── büyütülmüş görünüm ──────────────────────────────────── */
.lb {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: clamp(0.5rem, 2vw, 1.5rem);
  padding: clamp(1rem, 4vw, 3rem);
  background: color-mix(in srgb, var(--ink-900) 94%, transparent);
  backdrop-filter: blur(10px);
}

.lb-figure {
  grid-column: 2;
  margin: 0;
  overflow: hidden;
  display: grid;
  place-items: center;
  height: 100%;
  touch-action: none;
}

.lb-figure img {
  max-width: 100%;
  max-height: calc(100vh - 11rem);
  object-fit: contain;
  cursor: zoom-in;
  transition: transform 0.35s var(--ease-out);
  user-select: none;
}

.lb-figure.zoomed img {
  cursor: grab;
}

.lb-figure.dragging img {
  cursor: grabbing;
  transition: none;
}

.lb-x,
.lb-arrow {
  width: 52px;
  height: 52px;
  border-radius: 999px;
  border: 1px solid var(--hairline-strong);
  background: color-mix(in srgb, var(--ink-800) 80%, transparent);
  color: var(--text-0);
  font-size: 1.1rem;
  cursor: pointer;
  transition: border-color 0.3s var(--ease-out), color 0.3s var(--ease-out);
}

.lb-x:hover,
.lb-arrow:hover:not(:disabled) {
  border-color: var(--bronze-400);
  color: var(--bronze-400);
}

.lb-arrow:disabled {
  opacity: 0.25;
  cursor: default;
}

.lb-x {
  position: absolute;
  top: clamp(1rem, 3vw, 2rem);
  right: clamp(1rem, 3vw, 2rem);
  z-index: 2;
}

.lb-foot {
  position: absolute;
  left: 0;
  right: 0;
  bottom: clamp(1rem, 3vw, 2rem);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: baseline;
  gap: 0.75rem 1.25rem;
  padding-inline: clamp(1rem, 4vw, 3rem);
  font-size: 0.78rem;
  color: var(--text-1);
  text-align: center;
}

.lb-hint {
  color: var(--text-2, var(--text-1));
  opacity: 0.6;
}

@media (max-width: 768px) {
  .lb-arrow {
    width: 44px;
    height: 44px;
  }

  .lb-hint {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .g-card img,
  .g-bar-fill,
  .lb-figure img {
    transition: none;
  }
}

@media (max-width: 768px) {
  .g-card {
    flex: 0 0 86vw;
  }

  .g-card img {
    aspect-ratio: 4 / 3;
  }

  .g-btn {
    width: 44px;
    height: 44px;
    font-size: 1rem;
  }
}
</style>
