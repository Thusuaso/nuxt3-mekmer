/**
 * Katalog filtrelerinin adres çubuğundaki İngilizce karşılıkları.
 * İçerideki kimlikler (urun.json'daki renkler, klasör adları) Türkçe kalır:
 * color: "bej" ↔ /products?color=beige
 */
const TO_QUERY: Record<string, string> = {
  beyaz: 'white',
  bej: 'beige',
  gri: 'grey',
  koyu: 'dark',
  cokrenkli: 'multicolour',
  traverten: 'travertine',
  mermer: 'marble',
}

const FROM_QUERY = Object.fromEntries(Object.entries(TO_QUERY).map(([id, value]) => [value, id]))

export const toQueryValue = (id: string) => TO_QUERY[id] ?? id
export const fromQueryValue = (value: string) => FROM_QUERY[value] ?? value
