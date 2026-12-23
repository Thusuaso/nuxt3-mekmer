/**
 * Sayaç animasyonu — eleman görünür alana girdiğinde 0'dan hedefe sayar.
 * 1800ms, ease-out (cubic), tr-TR binlik ayracıyla formatlanır.
 *
 * Kullanım:
 *   const el = ref<HTMLElement | null>(null)
 *   const shown = useCountUp(el, 180000)
 */
export function useCountUp(
  target: Ref<HTMLElement | null>,
  to: number,
  duration = 1800,
) {
  const display = ref(prefersReducedMotion() ? to.toLocaleString('tr-TR') : '0')

  onMounted(() => {
    // hareket azaltma: son değer baştan yazılı, animasyon kurma
    if (prefersReducedMotion() || !target.value) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          io.unobserve(entry.target)

          const start = performance.now()
          const step = (now: number) => {
            const linear = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - linear, 3)

            display.value = Math.floor(to * eased).toLocaleString('tr-TR')

            if (linear < 1) requestAnimationFrame(step)
            else display.value = to.toLocaleString('tr-TR')
          }
          requestAnimationFrame(step)
        })
      },
      { threshold: 0.5 },
    )

    io.observe(target.value)
    onBeforeUnmount(() => io.disconnect())
  })

  return display
}
