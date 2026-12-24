<script setup lang="ts">
import {
  contactChannels,
  contactHeaderImage,
  departments,
  directionsUrl,
  mapConfig,
} from '~/data/contact'

const { t } = useI18n()

/** OpenStreetMap gömülü harita — API anahtarı gerekmez, ziyaretçiyi izlemez */
const mapSrc = computed(() => {
  const { lat, lon, zoomSpan } = mapConfig
  const bbox = [lon - zoomSpan, lat - zoomSpan / 2, lon + zoomSpan, lat + zoomSpan / 2]
  return (
    'https://www.openstreetmap.org/export/embed.html' +
    `?bbox=${bbox.join('%2C')}&layer=mapnik&marker=${lat}%2C${lon}`
  )
})

useSeoMeta({
  title: () => t('seo.contact'),
  description: () => t('seo.contactDesc'),
  ogTitle: () => `${t('seo.contact')} — ${t('brand.name')}`,
  ogDescription: () => t('seo.contactDesc'),
})
</script>

<template>
  <div>
    <SitePageHeader
      :eyebrow="t('contact.eyebrow')"
      :title="t('contact.title')"
      :lede="t('contact.lede')"
      :meta="t('contact.meta')"
      :image="contactHeaderImage"
      :image-alt="t('contact.imageAlt')"
    />

    <!-- ── iletişim kanalları ─────────────────────────────────── -->
    <section class="channels-section">
      <div class="cont channels">
        <component
          :is="channel.href ? 'a' : 'div'"
          v-for="channel in contactChannels"
          :key="channel.id"
          :href="channel.id === 'phone' ? `tel:${t('footer.phoneHref')}` : channel.href || undefined"
          class="channel card rev"
        >
          <iconify-icon :icon="channel.icon" class="ch-icon" />
          <span class="mono ch-label">{{ t(`contact.channels.${channel.id}.label`) }}</span>
          <strong class="ch-value">{{ t(`contact.channels.${channel.id}.value`) }}</strong>
          <span class="mono ch-note">{{ t(`contact.channels.${channel.id}.note`) }}</span>
        </component>
      </div>
    </section>

    <!-- ── 01 form ────────────────────────────────────────────── -->
    <section class="form-section">
      <div class="cont form-split">
        <div class="f-intro rev">
          <div class="eyebrow">
            <span class="mono">{{ t('contact.formEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2">{{ t('contact.formTitle') }}</h2>
        </div>

        <div class="f-wrap rev">
          <ContactForm />
        </div>
      </div>
    </section>

    <!-- ── 02 muhataplar ──────────────────────────────────────── -->
    <section class="dept-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('contact.deptEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2">{{ t('contact.deptTitle') }}</h2>
          <p class="body-lg intro">{{ t('contact.deptBody') }}</p>
        </div>

        <div class="dept-grid">
          <a
            v-for="dept in departments"
            :key="dept.id"
            :href="`mailto:${dept.email}`"
            class="dept card rev"
          >
            <iconify-icon :icon="dept.icon" class="d-icon" />
            <h3>{{ t(`contact.dept.${dept.id}.title`) }}</h3>
            <p>{{ t(`contact.dept.${dept.id}.body`) }}</p>
            <span class="mono d-mail">
              {{ dept.email }}
              <span class="arw" aria-hidden="true">→</span>
            </span>
          </a>
        </div>
      </div>
    </section>

    <!-- ── 03 konum ───────────────────────────────────────────── -->
    <section class="map-section">
      <div class="cont">
        <div class="map-head rev">
          <div>
            <div class="eyebrow">
              <span class="mono">{{ t('contact.mapEyebrow') }}</span>
              <span class="line" />
            </div>
            <h2 class="sec-h2">{{ t('contact.mapTitle') }}</h2>
            <p class="body-lg map-body">{{ t('contact.mapBody') }}</p>
          </div>

          <a
            :href="directionsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-sec dir-btn"
          >
            {{ t('contact.directions') }}
            <span class="arw" aria-hidden="true">→</span>
          </a>
        </div>

        <div class="map-frame rev">
          <iframe
            :src="mapSrc"
            :title="t('contact.mapFrameTitle')"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />
        </div>

        <!-- koordinat doğrulanmadığı sürece bunu açıkça söyle -->
        <p v-if="!mapConfig.verified" class="mono map-note rev">
          {{ t('contact.mapUnverified') }}
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro {
  margin-top: 1.5rem;
  margin-bottom: 3rem;
}

/* ── kanallar ───────────────────────────────────────────────── */

.channels-section {
  padding-block: clamp(3rem, 7vw, 5rem);
}

.channels {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.channel {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.75rem;
}

/* sadece tıklanabilir kanallar hover'da kalksın */
.channel:not(a):hover {
  transform: none;
  background: var(--ink-700);
  border-color: var(--hairline);
}

.ch-icon {
  font-size: 1.4rem;
  color: var(--bronze-400);
  margin-bottom: 0.75rem;
}

.ch-value {
  font-family: 'Archivo', sans-serif;
  font-weight: 600;
  font-size: 1.0625rem;
  color: var(--text-0);
  line-height: 1.4;
}

.ch-note {
  color: var(--text-2);
}

/* ── 01 form ────────────────────────────────────────────────── */

.form-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.form-split {
  display: grid;
  grid-template-columns: 4fr 7fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: start;
}

.f-intro {
  position: sticky;
  top: 120px;
}

/* ── 02 muhataplar ──────────────────────────────────────────── */

.dept-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.dept {
  display: flex;
  flex-direction: column;
  padding: 2rem;
}

.d-icon {
  font-size: 1.5rem;
  color: var(--bronze-400);
  margin-bottom: 1.25rem;
}

.dept h3 {
  font-size: 1.125rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin-bottom: 0.6rem;
}

.dept p {
  line-height: 1.7;
  font-size: 0.9rem;
  flex: 1;
}

.d-mail {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--hairline);
  color: var(--bronze-400);
  letter-spacing: 0.08em;
  transition: color 0.25s;
}

.dept:hover .d-mail {
  color: var(--text-0);
}

.dept:hover .arw {
  transform: translateX(4px);
}

.d-mail .arw {
  transition: transform 0.35s var(--ease-out);
}

/* ── 03 harita ──────────────────────────────────────────────── */

.map-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.map-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2.5rem;
}

.map-body {
  margin-top: 1.5rem;
}

.dir-btn {
  flex-shrink: 0;
}

.map-frame {
  border: 1px solid var(--hairline);
  border-radius: 2px;
  overflow: hidden;
  aspect-ratio: 21 / 9;
}

.map-frame iframe {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  /* koyu temaya oturması için haritayı biraz söndür */
  filter: grayscale(0.55) contrast(1.05) brightness(0.88);
  transition: filter 0.5s var(--ease-out);
}

.map-frame:hover iframe {
  filter: grayscale(0) contrast(1) brightness(1);
}

.map-note {
  margin-top: 1rem;
  letter-spacing: 0.1em;
}

/* ── duyarlı ────────────────────────────────────────────────── */

@media (max-width: 1024px) {
  .channels,
  .dept-grid {
    grid-template-columns: 1fr;
  }

  .form-split {
    grid-template-columns: 1fr;
  }

  .f-intro {
    position: static;
  }

  .map-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
  }

  .map-frame {
    aspect-ratio: 4 / 3;
  }
}

@media (max-width: 560px) {
  .dir-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
