<script setup lang="ts">
import {
  certificateList,
  companyFacts,
  companyPrinciples,
  corporateHeaderImage,
  corporateTeamImage,
  exportStats,
  showCertificates,
} from '~/data/site'

const { t } = useI18n()
const localePath = useLocalePath()
const { src } = useImage()

/** footer'daki "Özgeçmiş Gönder" ve kariyer bloğu aynı adrese yazıyor */
const careerMail = computed(
  () => `mailto:${t('footer.email')}?subject=${encodeURIComponent(t('corporate.careerCta'))}`,
)

useSeoMeta({
  title: () => t('seo.corporate'),
  description: () => t('seo.corporateDesc'),
  ogTitle: () => `${t('seo.corporate')} — ${t('brand.name')}`,
  ogDescription: () => t('seo.corporateDesc'),
})
</script>

<template>
  <div>
    <SitePageHeader
      :eyebrow="t('corporate.eyebrow')"
      :title="t('corporate.title')"
      :lede="t('corporate.lede')"
      :meta="t('corporate.meta')"
      :image="corporateHeaderImage"
      :image-alt="t('corporate.imageAlt')"
    />

    <!-- ── 01 biz kimiz ────────────────────────────────────────
         Sayfanın can alıcı bölümü: ne yaptığımızı değil, NE
         YAPMADIĞIMIZI de söylüyor. Tedarikçi seçerken en çok
         sorulan şey bu. -->
    <section class="who-section">
      <div class="cont who-split">
        <div class="who-text rev">
          <div class="eyebrow">
            <span class="mono">{{ t('corporate.whoEyebrow') }}</span>
            <span class="line" />
          </div>

          <h2 class="sec-h2">{{ t('corporate.whoTitle') }}</h2>
          <p class="body-lg">{{ t('corporate.whoBody1') }}</p>
          <p class="body-lg">{{ t('corporate.whoBody2') }}</p>
        </div>

        <aside class="who-facts rev">
          <dl>
            <div v-for="fact in companyFacts" :key="fact" class="fact">
              <dt class="mono">{{ t(`corporate.facts.${fact}.label`) }}</dt>
              <dd>{{ t(`corporate.facts.${fact}.value`) }}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>

    <!-- ── 02 çalışma ilkeleri ────────────────────────────────── -->
    <section class="principles-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('corporate.principlesEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2 p-h2">{{ t('corporate.principlesTitle') }}</h2>
        </div>

        <div class="p-grid">
          <article v-for="item in companyPrinciples" :key="item.id" class="p-card card rev">
            <iconify-icon :icon="item.icon" class="p-icon" />
            <h3>{{ t(`corporate.principles.${item.id}.title`) }}</h3>
            <p>{{ t(`corporate.principles.${item.id}.body`) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- ── 03 sertifikalar ────────────────────────────────────── -->
    <section v-if="showCertificates" id="sertifikalar" class="cert-section">
      <div class="cont">
        <div class="rev">
          <div class="eyebrow">
            <span class="mono">{{ t('corporate.certEyebrow') }}</span>
            <span class="line" />
          </div>
          <h2 class="sec-h2">{{ t('corporate.certTitle') }}</h2>
          <p class="body-lg intro">{{ t('corporate.certBody') }}</p>
        </div>

        <div class="cert-grid">
          <article v-for="cert in certificateList" :key="cert.id" class="cert card rev">
            <div class="c-head">
              <span class="c-mark mono">{{ cert.label }}</span>
              <iconify-icon icon="lucide:badge-check" class="c-tick" />
            </div>

            <h3>{{ t(`corporate.cert.${cert.id}.name`) }}</h3>
            <p>{{ t(`corporate.cert.${cert.id}.body`) }}</p>

            <!-- belge no / geçerlilik doldurulunca otomatik görünür,
                 boşken "talep üzerine paylaşılır" yazar -->
            <dl class="c-meta">
              <template v-if="cert.no || cert.valid">
                <div v-if="cert.no">
                  <dt class="mono">{{ t('corporate.certNo') }}</dt>
                  <dd class="mono">{{ cert.no }}</dd>
                </div>
                <div v-if="cert.valid">
                  <dt class="mono">{{ t('corporate.certValid') }}</dt>
                  <dd class="mono">{{ cert.valid }}</dd>
                </div>
              </template>
              <span v-else class="mono c-request">{{ t('corporate.certOnRequest') }}</span>
            </dl>
          </article>
        </div>
      </div>
    </section>

    <!-- ── 04 ihracat ─────────────────────────────────────────── -->
    <section class="export-section">
      <div class="cont export-split">
        <div class="e-text rev">
          <div class="eyebrow">
            <span class="mono">{{ `${showCertificates ? '04' : '03'} — ${t('corporate.exportEyebrow')}` }}</span>
            <span class="line" />
          </div>

          <h2 class="sec-h2">{{ t('corporate.exportTitle') }}</h2>
          <p class="body-lg">{{ t('corporate.exportBody') }}</p>

          <div class="e-stats">
            <div v-for="stat in exportStats" :key="stat" class="e-stat">
              <div class="num">{{ t(`corporate.exportStats.${stat}.value`) }}</div>
              <span class="mono lbl">{{ t(`corporate.exportStats.${stat}.label`) }}</span>
            </div>
          </div>
        </div>

        <div class="e-img img-wrap rev">
          <img
            :src="src(corporateTeamImage.local, corporateTeamImage.placeholder)"
            :data-img="corporateTeamImage.file"
            :alt="t('corporate.imageAlt')"
            loading="lazy"
          >
        </div>
      </div>
    </section>

    <!-- ── kariyer (footer'daki Kariyer linki buraya iner) ────── -->
    <section id="kariyer" class="career-section">
      <div class="cont career-inner rev">
        <div>
          <p class="mono career-eyebrow">{{ t('corporate.careerEyebrow') }}</p>
          <h2>{{ t('corporate.careerTitle') }}</h2>
          <p class="career-body">{{ t('corporate.careerBody') }}</p>
        </div>

        <a :href="careerMail" class="btn btn-sec career-btn">
          {{ t('corporate.careerCta') }}
          <span class="arw" aria-hidden="true">→</span>
        </a>
      </div>
    </section>

    <!-- ── kapanış ────────────────────────────────────────────── -->
    <section class="meet-cta">
      <div class="cont rev">
        <p class="mono m-eyebrow">{{ t('corporate.ctaEyebrow') }}</p>
        <h2>{{ t('corporate.ctaTitle') }}</h2>
        <p class="m-body">{{ t('corporate.ctaBody') }}</p>

        <div class="m-btns">
          <NuxtLink :to="localePath('/iletisim')" class="btn btn-pri">
            {{ t('corporate.ctaPrimary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink :to="localePath('/iletisim')" class="btn btn-sec">
            {{ t('corporate.ctaSecondary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro {
  margin-top: 1.5rem;
  margin-bottom: 3rem;
}

/* ── 01 biz kimiz ───────────────────────────────────────────── */

.who-split {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: start;
}

.who-text .body-lg + .body-lg {
  margin-top: 1.25rem;
}

.who-text .body-lg:first-of-type {
  margin-top: 1.5rem;
}

/* sağdaki künye: yapışkan, hairline bölmeli */
.who-facts {
  position: sticky;
  top: 120px;
  background: var(--ink-700);
  border: 1px solid var(--hairline);
  border-radius: 2px;
  padding: 2rem;
}

.fact {
  padding: 1rem 0;
  border-bottom: 1px solid var(--hairline);
}

.fact:first-child {
  padding-top: 0;
}

.fact:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.fact dd {
  font-family: 'Archivo', sans-serif;
  font-weight: 600;
  color: var(--text-0);
  font-size: 1.0625rem;
  margin-top: 0.4rem;
}

/* ── 02 ilkeler ─────────────────────────────────────────────── */

.principles-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.p-h2 {
  margin-bottom: 3rem;
}

.p-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.p-card {
  padding: 1.75rem;
}

.p-icon {
  font-size: 1.5rem;
  color: var(--bronze-400);
  display: block;
  margin-bottom: 1.25rem;
}

.p-card h3 {
  font-size: 1.125rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin-bottom: 0.6rem;
}

.p-card p {
  font-size: 0.9rem;
  line-height: 1.65;
}

/* ── 03 sertifikalar ────────────────────────────────────────── */

.cert-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.cert {
  padding: 2rem;
}

.c-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1.25rem;
  margin-bottom: 1.25rem;
  border-bottom: 1px solid var(--hairline);
}

.c-mark {
  font-size: 1.25rem;
  letter-spacing: 0.14em;
  color: var(--text-0);
}

.c-tick {
  font-size: 1.25rem;
  color: var(--success);
}

.cert h3 {
  font-size: 1.125rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin-bottom: 0.6rem;
}

.cert p {
  line-height: 1.7;
  font-size: 0.95rem;
}

.c-meta {
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--hairline);
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.c-meta dd {
  color: var(--text-0);
  margin-top: 0.3rem;
}

.c-request {
  color: var(--text-2);
}

/* ── 04 ihracat ─────────────────────────────────────────────── */

.export-section {
  background: var(--ink-800);
  border-top: 1px solid var(--hairline);
}

.export-split {
  display: grid;
  grid-template-columns: 6fr 6fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
}

.e-text .body-lg {
  margin-top: 1.5rem;
}

.e-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 2.5rem;
  border-top: 1px solid var(--hairline);
}

.e-stat {
  padding: 1.5rem 1rem 0;
  border-left: 1px solid var(--hairline);
}

.e-stat:first-child {
  border-left: none;
  padding-left: 0;
}

.e-stat .num {
  font-family: 'Archivo', sans-serif;
  font-weight: 800;
  color: var(--text-0);
  font-size: clamp(1.75rem, 3vw, 2.75rem);
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.e-stat .lbl {
  display: block;
  margin-top: 0.4rem;
}

.e-img {
  aspect-ratio: 4 / 3;
  border: 1px solid var(--hairline);
  border-radius: 2px;
}

.e-img:hover :deep(img) {
  transform: scale(1);
  filter: grayscale(0);
}

/* ── kariyer ────────────────────────────────────────────────── */

.career-section {
  border-top: 1px solid var(--hairline);
  padding-block: clamp(3rem, 7vw, 5rem);
}

.career-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2.5rem;
}

.career-eyebrow {
  color: var(--text-2);
}

.career-section h2 {
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  text-transform: none;
  letter-spacing: -0.01em;
  margin-top: 0.75rem;
}

.career-body {
  margin-top: 0.75rem;
  line-height: 1.7;
  max-width: 62ch;
}

.career-btn {
  flex-shrink: 0;
}

/* ── kapanış ────────────────────────────────────────────────── */

.meet-cta {
  background: var(--marble-50);
  color: var(--ink-900);
  text-align: center;
}

.m-eyebrow {
  color: var(--bronze-600);
  display: flex;
  justify-content: center;
}

.meet-cta h2 {
  color: var(--ink-900);
  font-size: clamp(2.25rem, 5vw, 4.5rem);
  margin-top: 1.5rem;
}

.m-body {
  color: #454340;
  max-width: 52ch;
  margin: 1.5rem auto 2.5rem;
  font-size: 1.0625rem;
  line-height: 1.7;
}

.m-btns {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.meet-cta :deep(.btn-pri) {
  color: var(--ink-900);
}

.meet-cta :deep(.btn-sec) {
  border-color: rgba(7, 7, 7, 0.25);
  color: var(--ink-900);
}

.meet-cta :deep(.btn-sec:hover) {
  border-color: var(--bronze-600);
  color: var(--bronze-600);
}

/* ── duyarlı ────────────────────────────────────────────────── */

@media (max-width: 1024px) {
  .who-split,
  .export-split {
    grid-template-columns: 1fr;
  }

  .who-facts {
    position: static;
  }

  .p-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .e-img {
    order: -1;
  }

  .career-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.75rem;
  }
}

@media (max-width: 768px) {
  .cert-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .p-grid {
    grid-template-columns: 1fr;
  }

  .e-stats {
    grid-template-columns: 1fr;
  }

  .e-stat {
    border-left: none;
    padding-left: 0;
    padding-top: 1.25rem;
    border-top: 1px solid var(--hairline);
  }

  .e-stat:first-child {
    border-top: none;
  }

  .m-btns .btn,
  .career-btn {
    flex: 1;
    justify-content: center;
  }
}
</style>
