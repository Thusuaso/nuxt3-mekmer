<script setup lang="ts">
import type { Project } from '~/data/projects'

/** Proje listesinde ve detaydaki "benzer projeler"de kullanılan kart. */
const props = defineProps<{ project: Project }>()

const { t } = useI18n()
const localePath = useLocalePath()
const { src } = useImage()

const metaLine = computed(() =>
  [t(`projects.types.${props.project.type}`), props.project.city, props.project.year].join(' · '),
)
</script>

<template>
  <NuxtLink
    :to="localePath(`/projects/${project.slug}`)"
    class="pr-card rev prod"
  >
    <div class="img-wrap">
      <img
        :src="src(project.local, project.placeholder)"
        :data-img="project.file"
        :alt="t(`projectCopy.${project.slug}.name`)"
        loading="lazy"
      >
      <div class="scrim" />

      <div class="overlay">
        <span class="mono area">{{ project.area }}</span>
      </div>
    </div>

    <span class="mono meta">{{ metaLine }}</span>
    <h3>{{ t(`projectCopy.${project.slug}.name`) }}</h3>
    <p>{{ t(`projectCopy.${project.slug}.body`) }}</p>
  </NuxtLink>
</template>

<style scoped>
.pr-card {
  display: block;
}

.img-wrap {
  aspect-ratio: 3 / 4;
  margin-bottom: 1.25rem;
  border: 1px solid var(--hairline);
  border-radius: 2px;
}

.pr-card:hover :deep(.img-wrap img) {
  transform: scale(1);
  filter: grayscale(0);
}

.scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(to top, rgba(7, 7, 7, 0.75), transparent 45%);
}

/* uygulama alanı m² — görselin sol altında mono etiket */
.overlay {
  position: absolute;
  inset: auto 0 0 0;
  z-index: 2;
  padding: 1rem 1.1rem;
}

.area {
  color: var(--text-0);
  letter-spacing: 0.14em;
}

.meta {
  color: var(--bronze-400);
}

.pr-card h3 {
  font-size: 1.375rem;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  margin: 0.6rem 0 0.4rem;
}

.pr-card p {
  line-height: 1.7;
  font-size: 0.95rem;
}
</style>
