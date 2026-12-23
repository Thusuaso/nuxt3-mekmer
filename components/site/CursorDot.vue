<script setup lang="ts">
/**
 * İmleci gecikmeli takip eden bronz nokta.
 * `.prod` sınıflı bir karta girince 56px'e büyüyüp "GÖRÜNTÜLE" yazısını açar.
 * Sadece pointer:fine (fare/trackpad) cihazlarda çalışır; dokunmatikte CSS
 * ile zaten gizli.
 */
const { t } = useI18n()
const dot = ref<HTMLElement | null>(null)
const big = ref(false)

onMounted(() => {
  if (prefersReducedMotion()) return
  if (!window.matchMedia('(pointer: fine)').matches) return

  const el = dot.value
  if (!el) return

  let currentX = 0
  let currentY = 0
  let targetX = 0
  let targetY = 0
  let frame = 0

  const onMove = (e: MouseEvent) => {
    targetX = e.clientX
    targetY = e.clientY
  }

  // her frame hedefe %18 yaklaş → yumuşak gecikme
  const loop = () => {
    currentX += (targetX - currentX) * 0.18
    currentY += (targetY - currentY) * 0.18
    el.style.left = `${currentX}px`
    el.style.top = `${currentY}px`
    frame = requestAnimationFrame(loop)
  }

  const enter = () => (big.value = true)
  const leave = () => (big.value = false)

  const cards = Array.from(document.querySelectorAll<HTMLElement>('.prod'))
  cards.forEach((card) => {
    card.addEventListener('mouseenter', enter)
    card.addEventListener('mouseleave', leave)
  })

  document.addEventListener('mousemove', onMove, { passive: true })
  loop()

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    document.removeEventListener('mousemove', onMove)
    cards.forEach((card) => {
      card.removeEventListener('mouseenter', enter)
      card.removeEventListener('mouseleave', leave)
    })
  })
})
</script>

<template>
  <div ref="dot" class="cursor" :class="{ big }" aria-hidden="true">
    <span class="lbl">{{ t('cursor.view') }}</span>
  </div>
</template>

<style scoped>
.cursor {
  position: fixed;
  top: 0;
  left: 0;
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: var(--bronze-400);
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition:
    width 0.3s var(--ease-out),
    height 0.3s var(--ease-out),
    background 0.3s;
  mix-blend-mode: difference;
  display: none;
}

.cursor.big {
  width: 56px;
  height: 56px;
  background: rgba(217, 168, 104, 0.9);
  mix-blend-mode: normal;
}

.lbl {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.5rem;
  letter-spacing: 0.1em;
  color: var(--ink-900);
  opacity: 0;
  transition: opacity 0.2s;
  white-space: nowrap;
  text-transform: uppercase;
}

.cursor.big .lbl {
  opacity: 1;
}

@media (pointer: fine) {
  .cursor {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cursor {
    display: none !important;
  }
}
</style>
