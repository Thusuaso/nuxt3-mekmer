<script setup lang="ts">
/**
 * KVKK aydınlatma metni.
 *
 * Metin, formun gerçekten topladığı alanlar ve server/api/iletisim.post.ts
 * içindeki gerçek akış üzerinden yazıldı — uydurma değil. Yine de yayına
 * çıkmadan önce şirketin hukuk danışmanı gözden geçirmeli: saklama süresi
 * ve yurt dışı aktarım kısmı şirkete özgü.
 */
const { t, tm, rt } = useI18n()

/** locale dosyasındaki `privacy.sections` dizisini oku */
const sections = computed(() =>
  (tm('privacy.sections') as unknown[]).map((section) => {
    const item = section as { title: unknown; body: unknown }
    return { title: rt(item.title as string), body: rt(item.body as string) }
  }),
)

useSeoMeta({
  title: () => t('privacy.title'),
  description: () => t('privacy.lede'),
  // hukuki metin, arama sonucunda görünmesine gerek yok
  robots: 'noindex, follow',
})
</script>

<template>
  <div class="legal">
    <div class="cont">
      <header class="l-head">
        <div class="eyebrow">
          <span class="mono">{{ t('privacy.eyebrow') }}</span>
          <span class="line" />
        </div>

        <h1>{{ t('privacy.title') }}</h1>
        <p class="body-lg lede">{{ t('privacy.lede') }}</p>
        <p class="mono updated">{{ t('privacy.updated') }}</p>
      </header>

      <ol class="sections">
        <li v-for="(section, i) in sections" :key="i" class="section rev">
          <span class="mono s-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <div>
            <h2>{{ section.title }}</h2>
            <p>{{ section.body }}</p>
          </div>
        </li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.legal {
  /* fixed navbar'ın altında kalmasın */
  padding-top: calc(88px + clamp(2rem, 6vh, 4rem));
  padding-bottom: clamp(4rem, 10vw, 8rem);
}

.l-head {
  max-width: 62rem;
  padding-bottom: clamp(2rem, 5vw, 3.5rem);
  border-bottom: 1px solid var(--hairline);
}

h1 {
  font-size: clamp(2rem, 5vw, 4rem);
  line-height: 0.95;
}

.lede {
  margin-top: 1.5rem;
}

.updated {
  margin-top: 1.25rem;
}

.sections {
  list-style: none;
  max-width: 62rem;
}

.section {
  display: grid;
  grid-template-columns: 4rem 1fr;
  gap: clamp(1rem, 3vw, 2rem);
  padding: clamp(1.75rem, 4vw, 2.5rem) 0;
  border-bottom: 1px solid var(--hairline);
}

.s-num {
  color: var(--bronze-400);
  padding-top: 0.4rem;
}

.section h2 {
  font-size: 1.25rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin-bottom: 0.75rem;
}

.section p {
  line-height: 1.8;
  color: var(--text-1);
}

@media (max-width: 640px) {
  .section {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }

  .s-num {
    padding-top: 0;
  }
}
</style>
