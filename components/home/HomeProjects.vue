<script setup lang="ts">
import { projects } from '~/data/site'

const { t } = useI18n()
const localePath = useLocalePath()
const { src } = useImage()
</script>

<template>
  <section id="projects" class="projects-section">
    <div class="cont">
      <div class="rev">
        <div class="eyebrow">
          <span class="mono">{{ t('projects.eyebrow') }}</span>
          <span class="line" />
        </div>
        <h2 class="sec-h2 heading">{{ t('projects.title') }}</h2>
      </div>

      <div class="projects">
        <NuxtLink
          v-for="project in projects"
          :key="project.id"
          :to="localePath('/projects')"
          class="proj-card rev prod"
        >
          <div class="img-wrap">
            <img
              :src="src(project.local, project.placeholder)"
              :data-img="project.file"
              :alt="t(`projects.items.${project.id}.alt`)"
              loading="lazy"
            >
          </div>

          <span class="mono meta">{{ t(`projects.items.${project.id}.meta`) }}</span>
          <h3>{{ t(`projects.items.${project.id}.title`) }}</h3>
          <p>{{ t(`projects.items.${project.id}.body`) }}</p>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-section {
  background: var(--ink-800);
}

.heading {
  margin-bottom: 3rem;
}

.projects {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.proj-card {
  display: block;
}

.proj-card .img-wrap {
  aspect-ratio: 3 / 4;
  margin-bottom: 1.25rem;
}

/* .img-wrap img temel stilleri base.css'te; hover burada tetiklenir */
.proj-card:hover :deep(.img-wrap img) {
  transform: scale(1);
  filter: grayscale(0);
}

.meta {
  color: var(--bronze-400);
}

.proj-card h3 {
  font-size: 1.375rem;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 600;
  margin: 0.6rem 0 0.4rem;
}

@media (max-width: 768px) {
  .projects {
    grid-template-columns: 1fr;
  }
}
</style>
