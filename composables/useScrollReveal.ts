/**
 * Scroll reveal — `.rev` sınıfı taşıyan her eleman görünür alana girdiğinde
 * `.in` eklenir (opacity + translateY geçişi base.css'te tanımlı).
 *
 * Aynı ebeveyn içindeki kardeşler sırayla 80ms gecikmeyle açılır → stagger.
 * Bir eleman bir kez açılır, sonra gözlemden çıkarılır.
 *
 * Layout'ta BİR KEZ çağrılır ve tüm siteyi kapsar. Sonradan DOM'a eklenen
 * elemanları da yakalar: sayfa geçişleri ve katalog filtresi gibi durumlarda
 * yeni `.rev` kartları aksi halde sonsuza kadar görünmez kalırdı.
 */
export function useScrollReveal(options: { threshold?: number } = {}) {
  const { threshold = 0.15 } = options

  onMounted(() => {
    // hareket azaltma: gözlemci hiç kurulmaz, her şey son hâlinde
    if (prefersReducedMotion()) {
      const showAll = () =>
        document
          .querySelectorAll<HTMLElement>('.rev:not(.in)')
          .forEach((el) => el.classList.add('in'))

      showAll()
      const mo = new MutationObserver(showAll)
      mo.observe(document.body, { childList: true, subtree: true })
      onBeforeUnmount(() => mo.disconnect())
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        // Sıra, ebeveyndeki tüm kardeşlere göre değil AYNI ANDA görünenlere göre:
        // 27 ürünlük katalogda son kart yoksa 2 saniye geç açılırdı.
        const seen = new Map<Element | null, number>()

        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          const el = entry.target as HTMLElement
          const index = seen.get(el.parentElement) ?? 0
          seen.set(el.parentElement, index + 1)

          el.style.transitionDelay = `${index * 80}ms`
          el.classList.add('in')
          io.unobserve(el)
        })
      },
      { threshold },
    )

    /** henüz gözlenmemiş `.rev` elemanlarını gözleme al */
    const scan = () => {
      document
        .querySelectorAll<HTMLElement>('.rev:not(.in):not([data-rev-bound])')
        .forEach((el) => {
          el.dataset.revBound = ''
          io.observe(el)
        })
    }

    scan()

    // sayfa geçişi, filtre değişimi, v-if ile gelen bloklar — hepsi burada yakalanır
    const mo = new MutationObserver(() => scan())
    mo.observe(document.body, { childList: true, subtree: true })

    onBeforeUnmount(() => {
      mo.disconnect()
      io.disconnect()
    })
  })
}
