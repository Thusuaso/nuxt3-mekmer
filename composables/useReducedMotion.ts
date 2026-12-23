/**
 * Kullanıcı "hareketi azalt" demiş mi?
 * Tüm animasyon composable'ları buna bakar; true ise hiç animasyon kurulmaz,
 * elemanlar doğrudan son hâlinde render edilir.
 */
export function prefersReducedMotion(): boolean {
  if (import.meta.server) return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
