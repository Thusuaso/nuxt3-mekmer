/**
 * Ürün kataloğu.
 *
 * ÜRÜNLER BU DOSYAYA ELLE YAZILMAZ. Katalog şu klasörden okunur:
 *
 *   public/images/urunler/<kategori>/<urun-slug>/urun.json
 *
 * modules/product-catalog.ts bu klasörü tarar, bulduklarını
 * data/urun-katalogu.generated.json dosyasına yazar, burası da onu okur.
 * Yeni ürün eklemek için yapılacak tek şey o klasörü ve urun.json'u
 * oluşturmak — adım adım anlatımı:
 *   public/images/urunler/NASIL-URUN-EKLENIR.md
 *
 * Klasörde hiç ürün yoksa aşağıdaki ÖRNEK liste gösterilir, böylece site
 * boş kalmaz. İlk gerçek ürün klasörü eklendiği anda örnek liste tamamen
 * devre dışı kalır.
 *
 * MEKMER kendi ocağı olmayan, ocaklardan taş temin eden bir işleme firması —
 * bu yüzden her yöreden taş sunabilir ve gerçek ticari adlar kullanılır.
 */

import { CATEGORIES, categoryLabel, isActiveCategory } from './categories'
import catalogJson from './urun-katalogu.generated.json'

/**
 * Üretilen JSON'un şekli. Dosya boşken TypeScript dizileri `never[]`
 * çıkarırdı, bu yüzden tipi burada açıkça veriyoruz.
 * Üreten taraf: modules/product-catalog.ts
 */
interface ScannedCatalog {
  generatedAt: string
  categories: { id: string; label: string; desc: string; order: number; count: number }[]
  products: {
    slug: string
    category: string
    categoryLabel: string
    name: string
    desc: string
    nameTr: string
    descTr: string
    color: string
    finish: string
    finishes: string[]
    edges: string[]
    lead: string
    specs: { id: string; value: string }[]
    maxSize: string
    stock: string
    region: string
    images: string[]
    specsType: string | null
    order: number
  }[]
  warnings: string[]
}

const catalogData = catalogJson as ScannedCatalog

export type StoneType = 'mermer' | 'traverten' | 'oniks' | 'granit'
export type StoneColor = 'beyaz' | 'bej' | 'gri' | 'koyu' | 'cokrenkli'
export type StoneFinish = 'polished' | 'honed' | 'brushed' | 'split' | 'filled' | 'unfilled' | 'bushhammered'
export type StoneEdge = 'tumbled' | 'split' | 'straight' | 'chipped' | 'beveled' | 'bullnose'
export type StockState = 'instock' | 'onrequest'

export interface Product {
  /** URL'de görünen tekil anahtar — ürün klasörünün adı */
  slug: string
  /** ticari ad — çevrilmez */
  name: string
  /** kategori klasörünün adı; filtre barı ve "benzer ürünler" buna bakar */
  category: string
  /** kategorinin görünen adı — kategori.json → name, yoksa klasör adından türer */
  categoryLabel: string
  /** urun.json → desc. Boşsa detay sayfası genel metne düşer, sayfa kırılmaz. */
  desc: string
  /** urun.json → nameTr / descTr; okumak için useProductText() kullan */
  nameTr: string
  descTr: string
  /**
   * Detay sayfasındaki teknik değer tablosunun anahtarı.
   * null ise o bölüm hiç gösterilmez — tanımadığımız bir taş grubuna
   * uydurma teknik değer yazmıyoruz.
   */
  specsType: StoneType | null
  color: StoneColor
  /** kartta gösterilen öne çıkan yüzey */
  finish: StoneFinish
  /**
   * Bu üründe sunulan yüzeylerin tamamı. urun.json → "finishes".
   * Yazılmazsa altısı da (polished, honed, brushed, split, filled, unfilled) sunuluyor kabul edilir. Detay sayfasındaki
   * panel satırı ve "Finish Options" kartları bu listeye göre çıkar.
   */
  finishes: StoneFinish[]
  /**
   * Bu üründe sunulan kenar profilleri. urun.json → "edges".
   * Yazılmazsa beşi de sunuluyor kabul edilir.
   */
  edges: StoneEdge[]
  /**
   * Teslim süresi, serbest metin ("10 – 15 days"). urun.json → "lead".
   * Boşsa locale'deki genel değer (product.panel.leadValue) gösterilir.
   */
  lead: string
  /**
   * Ürüne özel teknik değerler. urun.json → "specs".
   * Boş bırakılırsa kategorinin genel tablosu (stoneTypeSpecs) kullanılır;
   * o da yoksa teknik bölüm hiç gösterilmez.
   */
  specs: { id: string; value: string }[]
  /** maksimum strip ebatı, cm */
  maxSize: string
  stock: StockState
  /** çıkarıldığı yöre — mono meta satırında görünür */
  region: string
  /**
   * Galeri kareleri. Dış link (https://…) ya da /images/… ile başlayan
   * yerel yol olabilir, karışık da olabilir. Sayısı serbest: tek kare olan
   * üründe thumbnail satırı hiç görünmez.
   */
  images: string[]
  /** images[0] — eski şablonların beklediği alanlar, geriye dönük uyum için */
  local: string
  placeholder: string
  file: string
}

const UNSPLASH = {
  white: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea',
  whiteMacro: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d',
  beige: 'https://images.unsplash.com/photo-1615529182904-14819c35db37',
  grey: 'https://images.unsplash.com/photo-1604147706283-d7119b5b822c',
  exotic: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6',
  onyx: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b',
  granite: 'https://images.unsplash.com/photo-1586105251261-72a756497a11',
}

const img = (u: string, w = 800) => `${u}?w=${w}`

/* ── örnek liste ────────────────────────────────────────────────
   Sadece public/images/urunler/ boşken gösterilir. Gerçek ürün klasörü
   eklendiği anda tamamen devre dışı kalır — fotoğrafları Unsplash'ten
   gelen temsili kayıtlardır, gerçek MEKMER ürünü değildir. */

interface DemoSeed {
  slug: string
  name: string
  /** sadece sabit kategori listesindeki id'ler — bkz. data/categories.ts */
  category: 'traverten' | 'mermer'
  categoryLabel: string
  color: StoneColor
  finish: StoneFinish
  maxSize: string
  stock: StockState
  region: string
  shot: string
}

const demoSeeds: DemoSeed[] = [
  { slug: 'afyon-beyaz', name: 'Afyon Beyaz', category: 'mermer', categoryLabel: 'Marble', color: 'beyaz', finish: 'polished', maxSize: '320×180 cm', stock: 'instock', region: 'Afyonkarahisar', shot: img(UNSPLASH.white) },
  { slug: 'mugla-beyaz', name: 'Muğla Beyaz', category: 'mermer', categoryLabel: 'Marble', color: 'beyaz', finish: 'honed', maxSize: '300×180 cm', stock: 'instock', region: 'Muğla', shot: img(UNSPLASH.whiteMacro) },
  { slug: 'marmara-beyaz', name: 'Marmara Beyaz', category: 'mermer', categoryLabel: 'Marble', color: 'beyaz', finish: 'polished', maxSize: '310×170 cm', stock: 'onrequest', region: 'Balıkesir', shot: img(UNSPLASH.white, 801) },
  { slug: 'bursa-bej', name: 'Bursa Bej', category: 'mermer', categoryLabel: 'Marble', color: 'bej', finish: 'honed', maxSize: '305×160 cm', stock: 'instock', region: 'Bursa', shot: img(UNSPLASH.beige) },
  { slug: 'sivas-bej', name: 'Sivas Bej', category: 'mermer', categoryLabel: 'Marble', color: 'bej', finish: 'polished', maxSize: '300×160 cm', stock: 'onrequest', region: 'Sivas', shot: img(UNSPLASH.beige, 801) },
  { slug: 'denizli-traverten-klasik', name: 'Denizli Traverten Klasik', category: 'traverten', categoryLabel: 'Travertine', color: 'bej', finish: 'honed', maxSize: '305×160 cm', stock: 'instock', region: 'Denizli', shot: img(UNSPLASH.beige, 802) },
  { slug: 'denizli-traverten-noce', name: 'Denizli Traverten Noce', category: 'traverten', categoryLabel: 'Travertine', color: 'koyu', finish: 'brushed', maxSize: '300×150 cm', stock: 'instock', region: 'Denizli', shot: img(UNSPLASH.exotic, 801) },
  { slug: 'denizli-traverten-silver', name: 'Denizli Traverten Silver', category: 'traverten', categoryLabel: 'Travertine', color: 'gri', finish: 'brushed', maxSize: '300×160 cm', stock: 'instock', region: 'Denizli', shot: img(UNSPLASH.grey) },
  { slug: 'milas-lilac', name: 'Milas Lilac', category: 'mermer', categoryLabel: 'Marble', color: 'cokrenkli', finish: 'polished', maxSize: '290×160 cm', stock: 'onrequest', region: 'Muğla', shot: img(UNSPLASH.exotic) },
  { slug: 'toros-siyah', name: 'Toros Siyah', category: 'mermer', categoryLabel: 'Marble', color: 'koyu', finish: 'polished', maxSize: '300×170 cm', stock: 'instock', region: 'Mersin', shot: img(UNSPLASH.grey, 801) },
  { slug: 'elazig-visne', name: 'Elazığ Vişne', category: 'mermer', categoryLabel: 'Marble', color: 'cokrenkli', finish: 'polished', maxSize: '280×150 cm', stock: 'onrequest', region: 'Elazığ', shot: img(UNSPLASH.exotic, 802) },
]

/** örnek kayıtlarda tüm seçenekler sunuluyor kabul edilir */
const ALL_FINISHES: StoneFinish[] = ['polished', 'honed', 'brushed', 'split', 'filled', 'unfilled']
const ALL_EDGES: StoneEdge[] = [
  'tumbled',
  'straight',
  'chipped',
  'beveled',
  'bullnose',
]

const demoProducts: Product[] = demoSeeds.filter((seed) => isActiveCategory(seed.category)).map((seed) => ({
  slug: seed.slug,
  name: seed.name,
  category: seed.category,
  categoryLabel: seed.categoryLabel,
  desc: '',
  nameTr: '',
  descTr: '',
  specsType: seed.category as StoneType,
  color: seed.color,
  finish: seed.finish,
  finishes: ALL_FINISHES,
  edges: ALL_EDGES,
  lead: '',
  specs: [],
  maxSize: seed.maxSize,
  stock: seed.stock,
  region: seed.region,
  images: [seed.shot],
  local: `/images/katalog/katalog-${seed.slug}.jpg`,
  placeholder: seed.shot,
  file: `katalog-${seed.slug}.jpg`,
}))

/* ── taranan katalog ────────────────────────────────────────────
   modules/product-catalog.ts tarafından üretilen JSON'u Product'a çevirir.
   Fotoğraflar gerçek olduğu için local = placeholder: usePlaceholderImages
   açık kalsa bile bu ürünlerde Unsplash'e düşülmez. */

const scannedProducts: Product[] = catalogData.products.map((entry) => ({
  slug: entry.slug,
  name: entry.name,
  category: entry.category,
  categoryLabel: categoryLabel(entry.category),
  desc: entry.desc,
  nameTr: entry.nameTr,
  descTr: entry.descTr,
  specsType: (entry.specsType as StoneType | null) ?? null,
  color: entry.color as StoneColor,
  finish: entry.finish as StoneFinish,
  finishes: entry.finishes as StoneFinish[],
  edges: entry.edges as StoneEdge[],
  lead: entry.lead,
  specs: entry.specs,
  maxSize: entry.maxSize,
  stock: entry.stock as StockState,
  region: entry.region,
  images: entry.images,
  local: entry.images[0],
  placeholder: entry.images[0],
  file: entry.images[0].split('/').pop() ?? entry.slug,
}))

/** Klasörde ürün varsa SADECE onlar; yoksa örnek liste. */
export const products: Product[] = scannedProducts.length ? scannedProducts : demoProducts

/** Katalog gerçek klasörden mi geliyor? (örnek veri uyarısı için) */
export const isDemoCatalog = scannedProducts.length === 0

/** kategori id → görünen ad; filtre barı etiketleri buradan çözülür */
export const categoryLabels: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label]),
)

/**
 * Katalogda gösterilen kategoriler — yayındaki kategorilerin tamamı,
 * data/categories.ts'teki sırayla. Ürünü olmayan kategori de filtre barında
 * durur: üstüne basınca "bu filtrelere uyan ürün yok" görünür, kategorinin
 * kendisi kaybolmaz.
 */
export const categories: { id: string; label: string; desc: string; count: number }[] =
  CATEGORIES.map((c) => ({
    id: c.id,
    label: c.label,
    desc: '',
    count: products.filter((p) => p.category === c.id).length,
  }))

/** bir kategorideki ürünler — kategori sayfası/linki için */
export const getCategoryProducts = (id: string) => products.filter((p) => p.category === id)

export { categoryLabel }

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)

/* ── filtre grupları ────────────────────────────────────────────
   Sıra burada ne ise filtre barında da o sırada görünür.
   "type" grubunun seçenekleri KLASÖRLERDEN gelir — yeni kategori klasörü
   açınca filtre barına kendiliğinden bir çip eklenir.
   Tek kategori yayındayken seçilecek bir şey yok, grup hiç gösterilmez. */

const hasManyCategories = categories.length > 1

export const filterGroups = [
  ...(hasManyCategories
    ? [{ id: 'type' as const, options: categories.map((c) => c.id) }]
    : []),
  { id: 'color', options: ['beyaz', 'bej', 'gri', 'koyu', 'cokrenkli'] },
] as const

export type FilterGroupId = 'type' | 'color'

export const sortOptions: readonly string[] = hasManyCategories
  ? ['recommended', 'name', 'type']
  : ['recommended', 'name']

/* ── detay sayfası ──────────────────────────────────────────────
   Teknik değerler TAŞ TİPİNE göre tutuluyor, ürün başına değil:
   doğal taşta değerler parti bazlı değişir, tek bir ürüne kesin
   sayı yazmak yanıltıcı olur. Hepsi aralık olarak gösteriliyor ve
   sayfada "temsili değerler" uyarısı var. */

export const stoneTypeSpecs: Record<StoneType, { id: string; value: string }[]> = {
  mermer: [
    { id: 'density', value: '2.600 – 2.700 kg/m³' },
    { id: 'compressive', value: '70 – 110 MPa' },
    { id: 'flexural', value: '10 – 18 MPa' },
    { id: 'absorption', value: '%0,1 – 0,5' },
    { id: 'frost', value: '< %10' },
    { id: 'abrasion', value: '12 – 18 cm³/50 cm²' },
  ],
  traverten: [
    { id: 'density', value: '2.400 – 2.500 kg/m³' },
    { id: 'compressive', value: '45 – 60 MPa' },
    { id: 'flexural', value: '8 – 14 MPa' },
    { id: 'absorption', value: '%0,8 – 2,0' },
    { id: 'frost', value: '< %10' },
    { id: 'abrasion', value: '15 – 20 cm³/50 cm²' },
  ],
  oniks: [
    { id: 'density', value: '2.550 – 2.700 kg/m³' },
    { id: 'compressive', value: '50 – 80 MPa' },
    { id: 'flexural', value: '7 – 12 MPa' },
    { id: 'absorption', value: '%0,2 – 0,6' },
    { id: 'frost', value: '< %10' },
    { id: 'abrasion', value: '18 – 24 cm³/50 cm²' },
  ],
  granit: [
    { id: 'density', value: '2.600 – 2.800 kg/m³' },
    { id: 'compressive', value: '120 – 200 MPa' },
    { id: 'flexural', value: '12 – 22 MPa' },
    { id: 'absorption', value: '%0,1 – 0,4' },
    { id: 'frost', value: '< %5' },
    { id: 'abrasion', value: '5 – 10 cm³/50 cm²' },
  ],
}

/** detay sayfasındaki yüzey seçeneği kartları — 3 bitiş.
    Fotoğraflar public/images/yuzey/ altında, aşağıdaki adlarla. */
export const finishOptions = [
  {
    id: 'polished',
    local: '/images/yuzey/yuzey-polished.webp',
    placeholder: '/images/yuzey/yuzey-polished.webp',
    file: 'yuzey-polished.webp',
  },
  {
    id: 'honed',
    local: '/images/yuzey/yuzey-honed.webp',
    placeholder: '/images/yuzey/yuzey-honed.webp',
    file: 'yuzey-honed.webp',
  },
  {
    id: 'brushed',
    local: '/images/yuzey/yuzey-brushed.webp',
    placeholder: '/images/yuzey/yuzey-brushed.webp',
    file: 'yuzey-brushed.webp',
  },
  {
    id: 'bushhammered',
    local: '/images/yuzey/yuzey-bushammered.webp',
    placeholder: '/images/yuzey/yuzey-bushammered.webp',
    file: 'yuzey-bushammered.webp',
  },
] as const

/** kenar profili kartları — /production sayfasında bitişlerin hemen altında.
    Fotoğraflar public/images/kenar/ altında, aşağıdaki adlarla. */
export const edgeOptions = [
  {
    id: 'tumbled',
    local: '/images/kenar/kenar-tumbled.webp',
    placeholder: '/images/kenar/kenar-tumbled.webp',
    file: 'kenar-tumbled.webp',
  },
  {
    id: 'split',
    local: '/images/kenar/kenar-split.webp',
    placeholder: '/images/kenar/kenar-split.webp',
    file: 'kenar-split.webp',
  },
  {
    id: 'straight',
    local: '/images/kenar/kenar-straight.webp',
    placeholder: '/images/kenar/kenar-straight.webp',
    file: 'kenar-straight.webp',
  },
  {
    id: 'chipped',
    local: '/images/kenar/kenar-kirik.webp',
    placeholder: '/images/kenar/kenar-kirik.webp',
    file: 'kenar-kirik.webp',
  },
  {
    id: 'beveled',
    local: '/images/kenar/kenar-beveled.webp',
    placeholder: '/images/kenar/kenar-beveled.webp',
    file: 'kenar-beveled.webp',
  },
  {
    id: 'bullnose',
    local: '/images/kenar/kenar-bullnose.webp',
    placeholder: '/images/kenar/kenar-bullnose.webp',
    file: 'kenar-bullnose.webp',
  },
] as const

/**
 * Ürün detayındaki "Finish Options" kartları.
 * Split ürünlerde kenar değil YÜZEY seçeneği sayılıyor; fotoğrafı kenar
 * listesinden alınıyor. /production sayfası finishOptions / edgeOptions'ı aynen kullanır.
 */
export const productFinishOptions = [
  ...finishOptions,
  ...edgeOptions.filter((option) => option.id === 'split'),
]

/** detay sayfası kullanım alanı kutucukları */
export const usageAreas = [
  { id: 'floor', icon: 'lucide:grid-3x3' },
  { id: 'wall', icon: 'lucide:layout-panel-left' },
  { id: 'bath', icon: 'lucide:droplets' },
  { id: 'facade', icon: 'lucide:building-2' },
  { id: 'pool', icon: 'lucide:waves' },
] as const

/** mevcut ebatlar (cm), tüm ürünlerde ortak; panelde ve "Sizes" listesinde görünür — ebatlama kendi tesiste yapıldığı için özel ölçü de var */
export const sizeOptions = [
  'Mini Set',
  '30.5×Free',
  '30.5×61',
  '30×60×2',
  '40×60×2',
  '40.6×61',
  '60×120×2',
  'Ant×Pat',
  'Special Sizes',
] as const

/** katalog sayfasının üst görseli */
export const catalogHeaderImage = {
  local: '/images/katalog/katalog-header.jpg',
  placeholder: img(UNSPLASH.whiteMacro, 1920),
  file: 'katalog-header.jpg',
}

/* ── /sourcing sayfası ───────────────────────────────────────────
   Tedarik bölgeleri ÜRÜN VERİSİNDEN türetiliyor — ayrı liste tutmuyoruz
   ki yeni ürün eklenince tedarik sayfası kendiliğinden güncellensin. */

export interface SupplyRegion {
  region: string
  items: Product[]
}

export function getSupplyRegions(): SupplyRegion[] {
  const map = new Map<string, Product[]>()

  for (const product of products) {
    const list = map.get(product.region) ?? []
    list.push(product)
    map.set(product.region, list)
  }

  return [...map.entries()]
    .map(([region, items]) => ({ region, items }))
    // çok taş çıkan yöre üstte, eşitlikte Türkçe alfabe
    .sort((a, b) => b.items.length - a.items.length || a.region.localeCompare(b.region, 'tr'))
}

/** 01 — Ocak seçerken neye bakıyoruz */
export const sourcingCriteria = [
  { id: 'block', icon: 'lucide:box' },
  { id: 'vein', icon: 'lucide:layers' },
  { id: 'reserve', icon: 'lucide:mountain' },
  { id: 'delivery', icon: 'lucide:truck' },
] as const

/** 03 — Tedarik süreci adımları */
export const sourcingSteps = ['brief', 'select', 'coordinate', 'intake'] as const

/** 04 — Bu modelin getirdikleri */
export const sourcingAdvantages = ['variety', 'flexibility', 'risk'] as const

export const supplyHeaderImage = {
  local: '/images/tedarik/tedarik-header.webp',
  placeholder: '/images/tedarik/tedarik-header.webp',
  file: 'tedarik-header.webp',
}

export const supplyBlockImage = {
  local: '/images/tedarik/tedarik-blok-secimi.webp',
  placeholder: '/images/tedarik/tedarik-blok-secimi.webp',
  file: 'tedarik-blok-secimi.webp',
}

