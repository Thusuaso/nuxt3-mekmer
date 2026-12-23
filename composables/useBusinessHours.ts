import { businessHours, type Weekday } from '~/data/site'

const ORDER: Weekday[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']

/** "08:00" → 480 (gün başından itibaren dakika) */
function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/**
 * Fabrika şu an açık mı?
 *
 * Saat her zaman Europe/Istanbul'a göre hesaplanır — ziyaretçi Almanya'dan
 * baksa da fabrikanın yerel saati doğru çıkar.
 *
 * SSR'da hesaplanmaz: sunucu ile tarayıcı farklı anda render edince
 * hydration uyuşmazlığı olurdu. `ready` false iken arayüz haftalık
 * saat özetini gösterir, mount sonrası canlı duruma geçer.
 */
export function useBusinessHours() {
  const ready = ref(false)
  const isOpen = ref(false)
  /** açıkken bugünün kapanışı, kapalıyken sıradaki açılış saati */
  const nextTime = ref('')
  /** kapalıyken sıradaki açık günün anahtarı (bugünse boş) */
  const nextDay = ref<Weekday | ''>('')

  const compute = () => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Istanbul',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date())

    const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon'
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)

    const todayIndex = ORDER.indexOf(weekdayPart.slice(0, 3).toLowerCase() as Weekday)
    const today = ORDER[todayIndex >= 0 ? todayIndex : 0]
    const now = hour * 60 + minute

    const todayHours = businessHours[today]

    if (todayHours && now >= toMinutes(todayHours.open) && now < toMinutes(todayHours.close)) {
      isOpen.value = true
      nextTime.value = todayHours.close
      nextDay.value = ''
      ready.value = true
      return
    }

    isOpen.value = false

    // bugün henüz açılmadıysa sıradaki açılış bugündür
    if (todayHours && now < toMinutes(todayHours.open)) {
      nextTime.value = todayHours.open
      nextDay.value = ''
      ready.value = true
      return
    }

    // yoksa haftada ilerleyip açık olan ilk günü bul
    for (let step = 1; step <= 7; step++) {
      const candidate = ORDER[(ORDER.indexOf(today) + step) % 7]
      const hours = businessHours[candidate]
      if (hours) {
        nextTime.value = hours.open
        nextDay.value = candidate
        break
      }
    }

    ready.value = true
  }

  onMounted(() => {
    compute()
    // dakika başı tazele: 16:59'da açılan sayfa 17:00'de "Kapalı" olsun
    const timer = setInterval(compute, 60_000)
    onBeforeUnmount(() => clearInterval(timer))
  })

  /** SSR'da ve mount öncesinde gösterilen statik özet için hafta içi aralığı */
  const weekdayRange = computed(() => businessHours.mon)

  return { ready, isOpen, nextTime, nextDay, weekdayRange }
}
