/**
 * ÜRÜN KATEGORİLERİ — SABİT LİSTE
 * ================================
 *
 * ŞU AN SADECE TRAVERTEN YAYINDA (2026-12-23). Diğer dördü silinmedi,
 * `active: false` ile kapatıldı; geri açmak için o satırı `true` yapmak yeter —
 * menü, ana sayfa kartları, footer, filtre barı ve sayaç kendiliğinden güncellenir.
 *
 * Bu liste kapalıdır: ürün klasörleri ancak
 * aşağıdaki kategorilerden birinin içine açılabilir. Yeni bir kategori
 * gerekiyorsa buraya bir kayıt eklenir — başka hiçbir yere dokunmak gerekmez
 * (filtre barı, katalog sırası, ana sayfa linkleri hepsi buradan beslenir).
 *
 * `id`      → kategori anahtarı; URL'de ?type=<id> olarak görünür
 * `label`   → sitede görünen ad
 * `active`  → false ise kategori ve içindeki ürünler sitede hiç görünmez
 * `folders` → public/images/urunler/ altında kabul edilen klasör adları.
 *             Birden fazla yazılabilir, hepsi aynı kategoriye düşer; böylece
 *             "travertine" da "traverten" de çalışır.
 * `specs`   → detay sayfasındaki teknik değer tablosunun anahtarı
 *             (data/products.ts → stoneTypeSpecs). null ise o bölüm hiç
 *             gösterilmez — tanımadığımız bir gruba uydurma değer yazmıyoruz.
 */

export interface CategoryDef {
  id: string
  label: string
  active: boolean
  folders: string[]
  specs: 'mermer' | 'traverten' | 'oniks' | 'granit' | null
}

const ALL_CATEGORIES: CategoryDef[] = [
  {
    id: 'traverten',
    label: 'Travertine',
    active: true,
    folders: ['traverten', 'travertine'],
    specs: 'traverten',
  },
  {
    id: 'mermer',
    label: 'Marble',
    active: false,
    folders: ['mermer', 'marble'],
    specs: 'mermer',
  },
  {
    id: 'limestone',
    label: 'Limestone - Myra',
    active: false,
    folders: ['limestone', 'limestone-myra', 'myra'],
    // limestone için gerçek teknik değerlerimiz yok → tablo gösterilmez
    specs: null,
  },
  {
    id: 'slabs',
    label: 'Slabs',
    active: false,
    folders: ['slabs', 'strip', 'plaka'],
    specs: null,
  },
  {
    id: 'cnc',
    label: '3D CNC',
    active: false,
    folders: ['cnc', '3d-cnc', '3dcnc'],
    specs: null,
  },
]

/** yayındaki kategoriler — site her yerde bunu kullanır */
export const CATEGORIES = ALL_CATEGORIES.filter((c) => c.active)

export const isActiveCategory = (id: string) => CATEGORIES.some((c) => c.id === id)

/** klasör adı (küçük harf) → kategori id; kapalı kategoriler de dahil, tarayıcı tanısın diye */
export const FOLDER_TO_CATEGORY: Record<string, string> = Object.fromEntries(
  ALL_CATEGORIES.flatMap((c) => c.folders.map((folder) => [folder.toLowerCase(), c.id])),
)

/** kategori id → tanım */
export const CATEGORY_BY_ID: Record<string, CategoryDef> = Object.fromEntries(
  ALL_CATEGORIES.map((c) => [c.id, c]),
)

/** kategori id → görünen ad */
export const categoryLabel = (id: string) => CATEGORY_BY_ID[id]?.label ?? id

/** kabul edilen klasör adlarının okunur listesi — uyarı metinlerinde kullanılır */
export const acceptedFolders = CATEGORIES.map(
  (c) => `${c.folders[0]} (${c.label})`,
).join(', ')
