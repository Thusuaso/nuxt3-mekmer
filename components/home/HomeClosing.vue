<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <!-- sayfadaki tek açık bölüm: ritim kırıcı mermer beyazı band -->
  <section id="iletisim" class="closing">
    <div class="cont">
      <div class="rev">
        <p class="mono eyebrow-text">{{ t('closing.eyebrow') }}</p>
        <h2>{{ t('closing.title') }}</h2>
        <p class="lede">{{ t('closing.body') }}</p>

        <div class="closing-ctas">
          <NuxtLink :to="localePath('/iletisim')" class="btn btn-pri">
            {{ t('closing.ctaPrimary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink :to="localePath('/iletisim')" class="btn btn-sec">
            {{ t('closing.ctaSecondary') }}
            <span class="arw" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.closing {
  background: var(--marble-50);
  color: var(--ink-900);
  text-align: center;
}

.closing h2 {
  color: var(--ink-900);
  font-size: clamp(2.25rem, 5vw, 4.5rem);
  margin-top: 1.5rem;
}

.eyebrow-text {
  color: var(--bronze-600);
  display: flex;
  justify-content: center;
}

.lede {
  color: #454340;
  max-width: 50ch;
  margin: 1.5rem auto 2.5rem;
  font-size: 1.0625rem;
  line-height: 1.7;
}

.closing-ctas {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

/* açık zeminde buton kontrastları değişir */
.closing :deep(.btn-pri) {
  color: var(--ink-900);
}

.closing :deep(.btn-sec) {
  border-color: rgba(7, 7, 7, 0.25);
  color: var(--ink-900);
}

.closing :deep(.btn-sec:hover) {
  border-color: var(--bronze-600);
  color: var(--bronze-600);
}

@media (max-width: 560px) {
  .closing-ctas :deep(.btn) {
    flex: 1;
    justify-content: center;
  }
}
</style>
