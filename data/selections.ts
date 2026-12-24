/**
 * PROJE GALERİSİ — ülke → seleksiyon
 * ===================================
 *
 * Veriler public/images/projeler/ klasöründen geliyor, bu dosyaya elle
 * ürün/proje yazılmaz. Ekleme yöntemi:
 *   public/images/projeler/NASIL-PROJE-EKLENIR.md
 *
 *   public/images/projeler/<ulke>/<seleksiyon>/1.webp, 2.webp …
 *
 * Başlık ve açıklama yok: seleksiyonun görünen adı klasör adından türer
 * ("vein-cut" → "Vein Cut"), ülkenin adı da öyle ("united-kingdom" →
 * "United Kingdom"). Beğenmediğin bir adı düzeltmek istersen o klasöre
 * proje.json / ulke.json koyup `name` yazabilirsin.
 *
 * Üreten taraf: modules/product-catalog.ts → scanProjects()
 */

import scanJson from './proje-katalogu.generated.json'

export interface Selection {
  /** URL'in ikinci parçası — /projects/<country>/<slug> */
  slug: string
  /** görünen ad */
  label: string
  /** URL'in ilk parçası */
  country: string
  /** ülkenin görünen adı */
  countryLabel: string
  /** fotoğraflar, sıralı */
  images: string[]
}

export interface Country {
  id: string
  label: string
  /** bu ülkedeki seleksiyon sayısı */
  count: number
  /** bu ülkedeki toplam fotoğraf sayısı */
  photos: number
}

interface ProjectScan {
  generatedAt: string
  countries: { id: string; label: string; order: number; count: number; photos: number }[]
  selections: {
    slug: string
    label: string
    country: string
    countryLabel: string
    images: string[]
    order: number
  }[]
  warnings: string[]
}

const scan = scanJson as ProjectScan

/** tüm seleksiyonlar — ülke sırası, sonra seleksiyon sırası */
export const selections: Selection[] = scan.selections.map((s) => ({
  slug: s.slug,
  label: s.label,
  country: s.country,
  countryLabel: s.countryLabel,
  images: s.images,
}))

/** ülkeler, klasör sırasına göre (ulke.json → order) */
export const countries: Country[] = scan.countries.map(({ id, label, count, photos }) => ({
  id,
  label,
  count,
  photos,
}))

/** klasörde hiç proje yok mu? (projeler sayfası örnek veriye düşer) */
export const hasSelections = selections.length > 0

/** bir ülkenin seleksiyonları */
export const getCountrySelections = (country: string) =>
  selections.filter((s) => s.country === country)

/** ülke + seleksiyon adresinden tek kayıt */
export const getSelection = (country: string, slug: string) =>
  selections.find((s) => s.country === country && s.slug === slug)

/**
 * Sayfanın çizdiği yapı: ülke başlığı → o ülkenin seleksiyon kartları.
 * Ülke filtresi seçiliyse sadece o ülke döner.
 */
export const selectionsByCountry = (countryFilter = ''): { country: Country; items: Selection[] }[] =>
  countries
    .filter((c) => !countryFilter || c.id === countryFilter)
    .map((country) => ({ country, items: getCountrySelections(country.id) }))
