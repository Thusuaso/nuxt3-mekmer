/**
 * rAF ile throttle edilmiş scroll pozisyonu.
 * Hero parallax ve navbar durum değişimi bunu kullanır — her scroll
 * event'inde değil, frame başına en fazla bir kez okunur/yazılır.
 */
export function useScrollY() {
  const scrollY = ref(0)

  onMounted(() => {
    let ticking = false

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        scrollY.value = window.scrollY
        ticking = false
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
  })

  return scrollY
}
