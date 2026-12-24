/**
 * Türkçe sayfa adresleri: /products ↔ /tr/urunler
 * nuxt.config.ts (i18n.pages), site haritası ve yönlendirmeler buradan okur.
 */
export const TR_PATHS = {
  products: 'urunler',
  production: 'uretim',
  sourcing: 'tedarik',
  about: 'kurumsal',
  contact: 'iletisim',
  privacy: 'kvkk',
  projects: 'projeler',
} as const

/** İngilizce adresin Türkçe karşılığı: /products/mina → /tr/urunler/mina */
export const toTrPath = (path: string) => {
  const [first = '', ...rest] = path.slice(1).split('/')
  const tr = TR_PATHS[first as keyof typeof TR_PATHS] ?? first
  return `/${['tr', tr, ...rest].filter(Boolean).join('/')}`
}
