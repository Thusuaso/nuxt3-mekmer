<script setup lang="ts">
import { navLinks, productFamilies } from '~/data/site'

const { t } = useI18n()
const localePath = useLocalePath()
const { src } = useImage()
const scrollY = useScrollY()

/** 80px'den sonra navbar camlaşır ve 88px → 68px küçülür */
const scrolled = computed(() => scrollY.value > 80)

/* ── mega menü ─────────────────────────────────────────────────
   Fare link ile panel arasından geçerken kapanmasın diye
   kapatma 150ms geciktirilir, panele girince iptal edilir. */
const megaOpen = ref(false)
let closeTimer: ReturnType<typeof setTimeout> | undefined

const openMega = () => {
  clearTimeout(closeTimer)
  megaOpen.value = true
}

const closeMegaSoon = () => {
  closeTimer = setTimeout(() => (megaOpen.value = false), 150)
}

const closeMegaNow = () => {
  clearTimeout(closeTimer)
  megaOpen.value = false
}

onBeforeUnmount(() => clearTimeout(closeTimer))

/* ── mobil overlay ─────────────────────────────────────────── */
const mobileOpen = ref(false)

// menü açıkken arkadaki sayfa kaymasın
watch(mobileOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

// rota değişince menüyü kapat
watch(() => useRoute().fullPath, () => {
  mobileOpen.value = false
  closeMegaNow()
})

onBeforeUnmount(() => {
  if (import.meta.client) document.body.style.overflow = ''
})
</script>

<template>
  <header>
    <nav class="nav" :class="{ scrolled }" @mouseleave="closeMegaSoon">
      <div class="cont nav-inner">
        <NuxtLink :to="localePath('/')" class="brand" :aria-label="t('brand.name')">
          <span class="sq" aria-hidden="true" />
          <span class="wm">{{ t('brand.name') }}</span>
        </NuxtLink>

        <div class="nav-links">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.id"
            :to="localePath(link.to)"
            :class="{ 'has-mega': link.hasMega }"
            @mouseenter="link.hasMega ? openMega() : closeMegaNow()"
          >
            {{ t(`nav.${link.id}`) }}
          </NuxtLink>
        </div>

        <div class="nav-right">
          <SiteLangSwitch />

          <NuxtLink :to="localePath('/contact')" class="btn btn-pri nav-cta">
            {{ t('nav.cta') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>

          <button
            class="burger"
            type="button"
            :aria-label="t('nav.openMenu')"
            aria-expanded="false"
            @click="mobileOpen = true"
          >
            <iconify-icon icon="lucide:menu" />
          </button>
        </div>
      </div>

      <!-- ÜRÜNLER mega menüsü -->
      <div
        class="mega"
        :class="{ open: megaOpen }"
        @mouseenter="openMega"
        @mouseleave="closeMegaNow"
      >
        <div class="mega-grid">
          <NuxtLink
            v-for="family in productFamilies"
            :key="family.id"
            :to="localePath({ path: '/products', query: { type: toQueryValue(family.id) } })"
            class="mega-item"
          >
            <div class="thumb">
              <img
                :src="src(family.thumb.local, family.thumb.placeholder)"
                :data-img="family.thumb.file"
                :alt="t(`products.items.${family.id}.alt`)"
                loading="lazy"
                width="72"
                height="56"
              >
            </div>
            <div>
              <h4>{{ t(`products.items.${family.id}.title`) }}</h4>
              <span class="mono">{{ t(`products.items.${family.id}.thumbSpec`) }}</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </nav>

    <!-- mobil tam ekran menü -->
    <div class="m-overlay" :class="{ open: mobileOpen }">
      <button
        class="m-close"
        type="button"
        :aria-label="t('nav.closeMenu')"
        @click="mobileOpen = false"
      >
        <iconify-icon icon="lucide:x" />
      </button>

      <NuxtLink
        v-for="(link, i) in navLinks"
        :key="link.id"
        :to="localePath(link.to)"
        :style="{ animationDelay: `${i * 40}ms` }"
        @click="mobileOpen = false"
      >
        {{ t(`nav.${link.id}`) }}
      </NuxtLink>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  height: 88px;
  display: flex;
  align-items: center;
  transition: all 0.35s var(--ease-in-out);
}

.nav.scrolled {
  height: 68px;
  background: rgba(7, 7, 7, 0.72);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--hairline);
}

/* Hero'nun karartması aşağıdan yukarı gidiyor, yani navbar'ın oturduğu
   en üst şerit şeffaf kalıyor. Bu degrade olmadan linkler parlak
   fotoğrafın üstünde okunmuyor. Scroll edilince cam efekti devralır. */
.nav::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(7, 7, 7, 0.8) 0%,
    rgba(7, 7, 7, 0.42) 58%,
    rgba(7, 7, 7, 0) 100%
  );
  pointer-events: none;
  opacity: 1;
  transition: opacity 0.35s var(--ease-in-out);
}

.nav.scrolled::before {
  opacity: 0;
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  position: relative;
  z-index: 2;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand .sq {
  width: 14px;
  height: 14px;
  background: var(--grad);
}

.brand .wm {
  font-family: 'Archivo', sans-serif;
  font-weight: 800;
  letter-spacing: 0.2em;
  color: var(--text-0);
  font-size: 1.25rem;
}

.nav-links {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-links a {
  font-size: 0.8125rem;
  letter-spacing: 0.04em;
  /* şeffaf durumda fotoğraf üstünde okunabilirlik için neredeyse tam beyaz */
  color: rgba(255, 255, 255, 0.94);
  position: relative;
  padding: 0.5rem 0;
  transition: color 0.25s;
  text-transform: uppercase;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
}

/* cam zemin yeterince koyu, orada ince gri yeniden devreye girer */
.nav.scrolled .nav-links a {
  color: var(--text-1);
  font-weight: 400;
}

.nav-links a::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1px;
  background: var(--bronze-400);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s var(--ease-out);
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: var(--text-0);
}

.nav-links a:hover::after,
.nav-links a.router-link-active::after {
  transform: scaleX(1);
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-cta {
  padding: 0.7rem 1.4rem;
}






/* ── mega menü ───────────────────────────────────────────────── */

/* panel nav'ın tamamı kadar genişlesin diye link konumlandırılmaz */
.has-mega {
  position: static;
}

.mega {
  position: absolute;
  left: 0;
  top: 100%;
  width: 100%;
  background: rgba(7, 7, 7, 0.9);
  backdrop-filter: blur(14px);
  border-top: 1px solid var(--hairline);
  border-bottom: 1px solid var(--hairline);
  opacity: 0;
  visibility: hidden;
  transform: translateY(8px);
  transition: all 0.26s var(--ease-out);
  padding: 3rem var(--pad);
  z-index: 99;
}

.mega.open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.mega-grid {
  max-width: var(--cont);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.mega-item {
  display: flex;
  gap: 1rem;
  align-items: center;
  padding: 0.75rem;
  border: 1px solid transparent;
  transition: all 0.3s;
}

.mega-item:hover {
  border-color: var(--hairline);
  background: var(--ink-700);
}

.mega-item .thumb {
  width: 72px;
  height: 56px;
  overflow: hidden;
  flex-shrink: 0;
  border-radius: 2px;
}

.mega-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.25) contrast(1.05);
}

.mega-item h4 {
  font-family: 'Archivo', sans-serif;
  font-size: 0.95rem;
  color: var(--text-0);
  text-transform: none;
  letter-spacing: 0;
  margin-bottom: 0.2rem;
  font-weight: 600;
}

/* ── mobil ───────────────────────────────────────────────────── */

.burger {
  display: none;
  background: none;
  border: none;
  color: var(--text-0);
  font-size: 1.6rem;
  cursor: pointer;
}

.m-overlay {
  position: fixed;
  inset: 0;
  background: var(--ink-900);
  z-index: 200;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: var(--pad);
  transform: translateX(100%);
  transition: transform 0.4s var(--ease-in-out);
}

.m-overlay.open {
  transform: translateX(0);
}

.m-overlay a {
  font-family: 'Archivo', sans-serif;
  font-size: 2rem;
  color: var(--text-0);
  text-transform: uppercase;
  padding: 0.6rem 0;
  opacity: 0;
  transform: translateY(30px);
}

/* linkler 40ms arayla alttan girer (gecikme inline style'dan) */
.m-overlay.open a {
  animation: m-in 0.5s var(--ease-out) forwards;
}

.m-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: none;
  border: none;
  color: var(--text-0);
  font-size: 2rem;
  cursor: pointer;
}

@keyframes m-in {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 1024px) {
  .nav-links {
    display: none;
  }

  .burger {
    display: block;
  }
}

.nav-cta {
  white-space: nowrap;
}

/* telefonda yer dar: teklif butonu gizlenir, dil seçici ve menü ikonu kalır */
@media (max-width: 560px) {
  .nav-right .nav-cta {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .m-overlay a {
    opacity: 1;
    transform: none;
  }
}
</style>
