/**
 * İletişim bilgileri.
 *
 * Adres ve telefon kullanıcı tarafından 2026-11-27'de verildi, gerçek.
 * E-posta adresleri ve harita koordinatı DOĞRULANMALI (aşağıdaki nota bak).
 */

/** üstteki 3 iletişim kanalı kartı */
export const contactChannels = [
  // numara dile göre değişir: locale → footer.phoneHref (contact.vue tel: linkini kurar)
  { id: 'phone', icon: 'lucide:phone', href: 'tel:' },
  { id: 'email', icon: 'lucide:mail', href: 'mailto:info@mekmer.com' },
  { id: 'address', icon: 'lucide:map-pin', href: '' },
] as const

/**
 * Departman / muhatap kartları.
 *
 * Departman adresleri kullanıcı tarafından verildi (2026-12-03):
 * satış → sergen@mekmer.com, sevkiyat → operasyon@mekmar.com (dikkat: mekmAr.com),
 * numune → info@mekmer.com.
 */
export const departments = [
  { id: 'sales', email: 'sergen@mekmer.com', icon: 'lucide:file-text' },
  { id: 'export', email: 'operasyon@mekmar.com', icon: 'lucide:truck' },
  { id: 'sample', email: 'info@mekmer.com', icon: 'lucide:package' },
] as const

/** form konusu seçenekleri — server route aynı listeyi doğruluyor */
export const contactSubjects = [
  'quote',
  'sample',
  'contract',
  'visit',
  'career',
  'other',
] as const

export type ContactSubject = (typeof contactSubjects)[number]

/**
 * Harita.
 *
 * Adres (kullanıcı teyit etti, 2026-12-03):
 * Akhan, Cafer Sadık Abalıoğlu Blv. No: 119, 20180 Pamukkale/Denizli
 *
 * Koordinat kullanıcının paylaştığı kısa bağlantıdan çözüldü:
 * https://maps.app.goo.gl/LuMgPyL6QZFXGoQw6
 *   → .../place/Mekmar/@37.8124962,29.1526394,17z
 * Google kaydı "Mekmar" adıyla görünüyor: aynı adreste iki şirket birlikte
 * faaliyet gösteriyor (Mekmar + MEKMER, ikisi de kullanıcının). Hata değil.
 */
export const mapConfig = {
  lat: 37.8124962,
  lon: 29.1526394,
  /** OpenStreetMap gömülü harita — API anahtarı gerekmez, takip etmez */
  zoomSpan: 0.012,
  verified: true,
}

/** Google Maps kaydı — kullanıcının paylaştığı bağlantı */
export const mapPlaceUrl = 'https://maps.app.goo.gl/LuMgPyL6QZFXGoQw6'

/** yol tarifi — tesisin koordinatına gider */
export const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=37.8124962%2C29.1526394'

export const contactHeaderImage = {
  local: '/images/iletisim/iletisim-header.jpg',
  placeholder: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=2000',
  file: 'iletisim-header.jpg',
}
