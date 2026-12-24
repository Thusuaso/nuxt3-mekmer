<script setup lang="ts">
import { certificates, footerColumns, showCertificates, socials } from '~/data/site'

const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()

const { ready, isOpen, nextTime, nextDay, weekdayRange } = useBusinessHours()

/** açıkken "Kapanış saati: 17:00", kapalıyken sıradaki açılış */
const hoursDetail = computed(() => {
  if (isOpen.value) return t('footer.hoursClosesAt', { time: nextTime.value })
  if (nextDay.value) {
    return t('footer.hoursOpensOn', {
      day: t(`footer.days.${nextDay.value}`),
      time: nextTime.value,
    })
  }
  return t('footer.hoursOpensAt', { time: nextTime.value })
})
</script>

<template>
  <footer>
    <div class="cont">
      <!-- editöryel masthead: içi boş, 1px kontürlü dev wordmark -->
      <div class="f-mast" aria-hidden="true">{{ t('brand.name') }}</div>

      <div class="f-grid">
        <div class="f-contact">
          <div class="brand">
            <span class="sq" aria-hidden="true" />
            <span class="wm">{{ t('brand.name') }}</span>
          </div>

          <p>
            {{ t('footer.address') }}<br>
            {{ t('footer.city') }}
          </p>
          <p>
            <a :href="`tel:${t('footer.phoneHref')}`" class="strong">
              {{ t('footer.phone') }}
            </a>
          </p>
          <p>
            <a :href="`mailto:${t('footer.email')}`">{{ t('footer.email') }}</a>
          </p>

          <!-- Canlı açık/kapalı durumu sadece tarayıcıda hesaplanır; sunucu ile
               tarayıcı farklı dakikada render edince hydration uyuşmazlığı
               olmasın diye SSR'da haftalık özet gösterilir. -->
          <p class="hours">
            <ClientOnly>
              <template v-if="ready">
                <span class="status" :class="{ 'is-open': isOpen }">
                  <span class="dot" aria-hidden="true" />
                  {{ isOpen ? t('footer.hoursOpen') : t('footer.hoursClosed') }}
                </span>
                <span class="sep" aria-hidden="true">·</span>
                <span>{{ hoursDetail }}</span>
              </template>

              <template #fallback>
                <span v-if="weekdayRange">
                  {{ t('footer.hoursWeekdays', {
                    open: weekdayRange.open,
                    close: weekdayRange.close,
                  }) }}
                </span>
              </template>
            </ClientOnly>
          </p>

          <form class="news" @submit.prevent>
            <input
              type="email"
              name="email"
              autocomplete="email"
              :placeholder="t('footer.newsletterPlaceholder')"
              :aria-label="t('footer.newsletterLabel')"
            >
            <button type="submit" :aria-label="t('footer.newsletterSubmit')">
              <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>

        <div v-for="column in footerColumns" :key="column.id" class="f-col">
          <h4 class="mono">{{ t(`footer.columns.${column.id}.title`) }}</h4>
          <NuxtLink
            v-for="link in column.links"
            :key="link.id"
            :to="localePath(link.to)"
          >
            {{ t(`footer.columns.${column.id}.links.${link.id}`) }}
          </NuxtLink>
        </div>
      </div>

      <div class="f-bottom">
        <div class="links">
          <span class="mono">{{ t('footer.copyright', { year }) }}</span>
          <NuxtLink :to="localePath('/privacy')" class="mono">{{ t('footer.kvkk') }}</NuxtLink>
          <!-- takip çerezi yok; çerez bilgisi KVKK metninin son bölümünde -->
          <NuxtLink :to="localePath('/privacy')" class="mono">
            {{ t('footer.cookies') }}
          </NuxtLink>
        </div>

        <div v-if="showCertificates" class="certs">
          <span v-for="cert in certificates" :key="cert" class="cert-badge">
            <iconify-icon icon="lucide:check" />{{ cert }}
          </span>
        </div>

        <div class="socials">
          <a
            v-for="social in socials"
            :key="social.id"
            :href="social.href"
            :aria-label="social.id"
            target="_blank"
            rel="noopener noreferrer"
          >
            <iconify-icon :icon="social.icon" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
  padding-top: clamp(3rem, 7vw, 6rem);
}

.f-mast {
  font-family: 'Archivo', sans-serif;
  font-weight: 800;
  font-size: clamp(4rem, 16vw, 14rem);
  line-height: 0.85;
  letter-spacing: -0.02em;
  -webkit-text-stroke: 1px var(--hairline-strong);
  color: transparent;
  text-align: center;
  margin-bottom: clamp(2rem, 6vw, 5rem);
}

.f-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
  gap: 2rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid var(--hairline);
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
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

.f-contact p {
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--text-1);
  margin-bottom: 0.75rem;
}

.f-contact a {
  transition: color 0.25s;
}

.f-contact a:hover {
  color: var(--bronze-400);
}

.f-contact .strong {
  color: var(--text-0);
  font-weight: 500;
}

/* çalışma saatleri satırı */
.hours {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  font-size: 0.85rem;
}

.hours .status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--text-2);
}

.hours .status.is-open {
  color: var(--success);
}

.hours .dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--text-2);
}

.hours .status.is-open .dot {
  background: var(--success);
  /* açıkken hafif nabız — kapalıyken sabit */
  animation: pulse 2.4s var(--ease-in-out) infinite;
}

.hours .sep {
  color: var(--hairline-strong);
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hours .status.is-open .dot {
    animation: none;
  }
}

.f-col h4 {
  margin-bottom: 1.25rem;
}

.f-col a {
  display: block;
  color: var(--text-1);
  padding: 0.35rem 0;
  font-size: 0.9rem;
  transition: color 0.25s;
}

.f-col a:hover {
  color: var(--bronze-400);
}

.news {
  display: flex;
  border: 1px solid var(--hairline-strong);
  border-radius: 999px;
  overflow: hidden;
  margin-top: 1rem;
  max-width: 280px;
}

.news input {
  flex: 1;
  background: transparent;
  border: none;
  padding: 0.75rem 1.25rem;
  color: var(--text-0);
  font: inherit;
  font-size: 0.85rem;
}

.news input:focus {
  outline: none;
}

.news button {
  background: none;
  border: none;
  color: var(--bronze-400);
  padding: 0 1.25rem;
  cursor: pointer;
  font-size: 1.1rem;
}

.f-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding: 2rem 0;
}

.f-bottom .links {
  display: flex;
  gap: 1.5rem;
  align-items: center;
  flex-wrap: wrap;
}

.f-bottom .links a {
  transition: color 0.25s;
}

.f-bottom .links a:hover {
  color: var(--bronze-400);
}

.certs {
  display: flex;
  gap: 1rem;
}

.cert-badge {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  color: var(--text-2);
  border: 1px solid var(--hairline);
  padding: 0.35rem 0.6rem;
  border-radius: 2px;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.cert-badge iconify-icon {
  color: var(--success);
}

.socials {
  display: flex;
  gap: 0.75rem;
}

.socials a {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  border: 1px solid var(--hairline);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-1);
  transition: all 0.3s;
}

.socials a:hover {
  border-color: var(--bronze-400);
  color: var(--bronze-400);
}

@media (max-width: 1024px) {
  .f-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .f-grid {
    grid-template-columns: 1fr;
  }
}
</style>
