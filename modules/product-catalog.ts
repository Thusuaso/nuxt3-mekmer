/**
 * ÜRÜN KATALOĞU TARAYICISI
 * ========================
 *
 * public/images/urunler/ altındaki klasörleri tarar ve bulduğu her ürünü
 * data/urun-katalogu.generated.json dosyasına yazar. data/products.ts bu
 * dosyayı okur — yani siteye ürün eklemek için TEK yapılacak şey klasörü
 * oluşturup içine fotoğrafları ve bir urun.json koymak.
 *
 * Beklenen yapı:
 *
 *   public/images/urunler/
 *     traverten/                 ← KATEGORİ — kapalı liste, bkz. data/categories.ts
 *       bej-traverten/           ← ÜRÜN (klasör adı = URL slug'ı)
 *         urun.json              ← başlık, açıklama, teknik bilgiler, FOTO LİNKLERİ
 *
 * Kategoriler SABİT: traverten, mermer, limestone, slabs, cnc. Şu an sadece traverten
 * yayında; kapalı kategorilerin klasörleri atlanır (categories.ts → active). Bunların dışında
 * bir klasör adı kullanırsan ürün kataloğa girmez ve terminalde uyarı görürsün.
 * Kategorinin görünen adı ve sırası data/categories.ts içinde tanımlı.
 *
 * Fotoğraflar urun.json içindeki "images" dizisinden gelir ve dış link olabilir:
 *
 *   { "images": ["https://.../bej-traverten-1.jpg", "https://.../bej-traverten-2.jpg"] }
 *
 * İstersen klasörün içine yerel dosya da atabilirsin (1.webp, 2.webp …);
 * "images" yazmadıysan onlar kullanılır, yazdıysan link listesi geçerli olur.
 * Fotoğraf sayısı serbest: 1 tane de olur, 12 tane de. Yerel dosyalarda sıralama
 * dosya adına göre sayısal yapılır (1, 2, 10 — "10" ikinci sıraya düşmez).
 *
 * Dev sunucusu açıkken klasör/dosya eklerseniz yeniden tarar, sunucuyu
 * kapatmanıza gerek yok.
 */

import { defineNuxtModule } from '@nuxt/kit'
import { existsSync, readdirSync, readFileSync, statSync, watch, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { CATEGORIES, CATEGORY_BY_ID, FOLDER_TO_CATEGORY, acceptedFolders, isActiveCategory } from '../data/categories'

/** kataloğa alınan görsel uzantıları */
const IMAGE_EXT = ['.webp', '.avif', '.jpg', '.jpeg', '.png']

/** urun.json içinde kabul edilen enum değerleri — yanlış yazım sessizce geçmesin */
const COLORS = ['beyaz', 'bej', 'gri', 'koyu', 'cokrenkli']
// bushhammered ürünlerde sunulmuyor (sadece /production sayfasında işleme olarak geçer)
const FINISHES = ['polished', 'honed', 'brushed', 'split', 'filled', 'unfilled']
const EDGES = ['tumbled', 'straight', 'chipped', 'beveled', 'bullnose']
const STOCKS = ['instock', 'onrequest']

/** teknik tablo satırları — sıra burada ne ise sayfada da o sırada çıkar.
    Etiketleri locale'de: product.specs.<id> */
const SPEC_ROWS = [
  'density',
  'compressive',
  'flexural',
  'absorption',
  'frost',
  'abrasion',
]

export interface ScannedProduct {
  slug: string
  category: string
  categoryLabel: string
  name: string
  desc: string
  /** Türkçe sayfa için; boşsa ad İngilizceden türetilir, açıklama genel metne düşer */
  nameTr: string
  descTr: string
  color: string
  /** kartta gösterilen öne çıkan yüzey */
  finish: string
  /** bu üründe sunulan yüzeylerin tamamı — detay sayfasındaki panel ve
      "Finish Options" kartları bu listeye göre çıkar */
  finishes: string[]
  /** bu üründe sunulan kenar profilleri — panel ve kenar kartları buna bakar */
  edges: string[]
  /** teslim süresi, serbest metin ("10 – 15 days"). Boşsa locale'deki
      genel değer gösterilir. */
  lead: string
  /** ürüne özel teknik değerler. Boş dizi = urun.json'da yazılmamış,
      o zaman kategorinin genel tablosuna düşülür. */
  specs: { id: string; value: string }[]
  maxSize: string
  stock: string
  region: string
  /** galeri kareleri — dış link (https://…) ya da /images/… yerel yol, sıralı */
  images: string[]
  /** detay sayfasındaki teknik tablo anahtarı; yoksa tablo gizlenir */
  specsType: string | null
  order: number
}

export interface ScannedCategory {
  id: string
  label: string
  desc: string
  order: number
  count: number
}

export interface ScanResult {
  /** tarama zamanı — dosyayı elle düzenlediyseniz üzerine yazıldığı belli olsun */
  generatedAt: string
  categories: ScannedCategory[]
  products: ScannedProduct[]
  warnings: string[]
}

/** "bej-traverten" → "Bej Traverten" (urun.json'da name yoksa kullanılır) */
function prettify(slug: string): string {
  return slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toLocaleUpperCase('tr') + word.slice(1))
    .join(' ')
}

function readJson(path: string, warnings: string[]): Record<string, unknown> {
  if (!existsSync(path)) return {}
  try {
    return JSON.parse(readFileSync(path, 'utf8')) as Record<string, unknown>
  } catch (error) {
    warnings.push(`${path} okunamadı (geçersiz JSON): ${(error as Error).message}`)
    return {}
  }
}

function str(value: unknown, fallback = ''): string {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback
}

/** enum alanlarını doğrular; yanlış değer verilirse uyarır ve varsayılana döner */
function pick(
  value: unknown,
  allowed: string[],
  fallback: string,
  field: string,
  where: string,
  warnings: string[],
): string {
  const raw = str(value)
  if (!raw) return fallback
  if (allowed.includes(raw)) return raw
  warnings.push(
    `${where} → "${field}": "${raw}" tanınmıyor. Geçerli değerler: ${allowed.join(', ')}. "${fallback}" kullanıldı.`,
  )
  return fallback
}

/**
 * Enum dizisi alanlarını doğrular (urun.json → "finishes").
 * Hiç verilmemişse tüm seçenekler sunuluyor kabul edilir — eski davranış.
 */
function pickMany(
  value: unknown,
  allowed: string[],
  field: string,
  where: string,
  warnings: string[],
): string[] {
  if (!Array.isArray(value)) return [...allowed]

  const out: string[] = []

  for (const entry of value) {
    const raw = str(entry)
    if (!raw) continue

    if (!allowed.includes(raw)) {
      warnings.push(
        `${where} → "${field}": "${raw}" tanınmıyor. Geçerli değerler: ${allowed.join(', ')}. Atlandı.`,
      )
      continue
    }

    if (!out.includes(raw)) out.push(raw)
  }

  if (!out.length) {
    warnings.push(
      `${where} → "${field}" boş kaldı, tüm seçenekler sunuluyor kabul edildi (${allowed.join(', ')}).`,
    )
    return [...allowed]
  }

  // sıra her zaman sabit listedeki sıra olsun, urun.json'daki sıra değil
  return allowed.filter((option) => out.includes(option))
}

/**
 * urun.json → "specs" okur.
 *
 *   "specs": { "density": "2.400 – 2.500 kg/m³", "compressive": "45 – 60 MPa" }
 *
 * Sadece tanıdığımız satır adları alınır ve her zaman SPEC_ROWS sırasına
 * dizilir. Hiç yazılmamışsa boş dizi döner — o zaman detay sayfası
 * kategorinin genel tablosunu kullanır.
 */
function readSpecs(
  value: unknown,
  where: string,
  warnings: string[],
): { id: string; value: string }[] {
  if (value === undefined || value === null) return []

  if (typeof value !== 'object' || Array.isArray(value)) {
    warnings.push(
      `${where} → "specs" bir nesne olmalı, örn. { "density": "2.400 kg/m³" }. Yok sayıldı.`,
    )
    return []
  }

  const given = value as Record<string, unknown>

  for (const key of Object.keys(given)) {
    if (!SPEC_ROWS.includes(key)) {
      warnings.push(
        `${where} → "specs.${key}" tanınmıyor. Geçerli satırlar: ${SPEC_ROWS.join(', ')}. Atlandı.`,
      )
    }
  }

  return SPEC_ROWS.filter((id) => str(given[id])).map((id) => ({
    id,
    value: str(given[id]),
  }))
}

function listDirs(path: string): string[] {
  return readdirSync(path).filter((entry) => {
    // "." ve "_" ile başlayanlar yok sayılır — _ornek-sablon/ gibi
    // şablon klasörleri kataloğa girmesin
    if (entry.startsWith('.') || entry.startsWith('_')) return false
    return statSync(join(path, entry)).isDirectory()
  })
}

/** sayısal sıralama: 1, 2, 10 — alfabetik olsa 10 ikinci sıraya düşerdi */
const natural = new Intl.Collator('tr', { numeric: true, sensitivity: 'base' })

/**
 * Bir ürünün galeri karelerini bulur.
 *
 * Sıra önceliği:
 *   1. urun.json → "images": [...]  (dış link ya da /images/… ile başlayan yerel yol)
 *   2. urun.json → "image": "..."   (tek fotoğraf için kısayol)
 *   3. klasörün içindeki görsel dosyaları (1.webp, 2.webp …)
 *
 * urun.json'da link verdiysen klasördeki dosyalara bakılmaz — hangi fotoğrafın
 * gösterildiği tek yerden belli olsun diye.
 */
function resolveImages(
  meta: Record<string, unknown>,
  productPath: string,
  publicBase: string,
  where: string,
  warnings: string[],
): string[] {
  const declared = Array.isArray(meta.images)
    ? meta.images
    : typeof meta.image === 'string'
      ? [meta.image]
      : []

  if (declared.length) {
    const out: string[] = []

    for (const entry of declared) {
      const raw = str(entry)
      if (!raw) continue

      if (/^https?:\/\//i.test(raw) || raw.startsWith('/')) {
        out.push(raw)
        continue
      }

      // çıplak dosya adı verilmişse ürünün kendi klasöründe arar
      if (existsSync(join(productPath, raw))) {
        out.push(`${publicBase}/${raw}`)
        continue
      }

      warnings.push(
        `${where} → "${raw}" ne link (https://…) ne de klasörde bulunan bir dosya, atlandı.`,
      )
    }

    return out
  }

  if (!existsSync(productPath)) return []

  return readdirSync(productPath)
    .filter((file) => IMAGE_EXT.some((ext) => file.toLowerCase().endsWith(ext)))
    .sort(natural.compare)
    .map((file) => `${publicBase}/${file}`)
}

export function scanCatalog(root: string): ScanResult {
  const warnings: string[] = []
  const products: ScannedProduct[] = []
  /** kategori id → o kategoride bulunan ürün sayısı */
  const counts = new Map<string, number>()

  if (!existsSync(root)) {
    return { generatedAt: new Date().toISOString(), categories: [], products, warnings }
  }

  for (const folder of listDirs(root)) {
    const categoryId = FOLDER_TO_CATEGORY[folder.toLowerCase()]

    // Kategori listesi KAPALI: tanımadığımız bir klasör sessizce kataloğa
    // girmez, çünkü filtre barında etiketi, sıralamada yeri olmaz.
    if (!categoryId) {
      warnings.push(
        `images/urunler/${folder}/ tanınmayan bir kategori, atlandı. ` +
          `Kullanılabilecek klasör adları: ${acceptedFolders}. ` +
          `Yeni kategori gerekiyorsa data/categories.ts içine eklenmeli.`,
      )
      continue
    }

    const categoryPath = join(root, folder)
    const productDirs = listDirs(categoryPath)

    if (!productDirs.length) continue

    // kapalı kategori: ürünler durur ama siteye çıkmaz
    if (!isActiveCategory(categoryId)) {
      warnings.push(
        `images/urunler/${folder}/ kategorisi şu an kapalı, ${productDirs.length} ürün atlandı. ` +
          `Açmak için data/categories.ts → active: true.`,
      )
      continue
    }

    for (const slug of productDirs) {
      const productPath = join(categoryPath, slug)
      const where = `images/urunler/${folder}/${slug}`

      const meta = readJson(join(productPath, 'urun.json'), warnings)

      if (meta.hidden === true) continue

      const images = resolveImages(
        meta,
        productPath,
        `/images/urunler/${folder}/${slug}`,
        where,
        warnings,
      )

      if (!images.length) {
        warnings.push(
          `${where} için fotoğraf yok — urun.json içine "images": ["https://…"] ekle ` +
            `ya da klasöre bir görsel dosyası at (${IMAGE_EXT.join(', ')}). Ürün atlandı.`,
        )
        continue
      }

      if (products.some((p) => p.slug === slug)) {
        warnings.push(
          `"${slug}" slug'ı birden fazla kategoride var — URL çakışır, ${where} atlandı.`,
        )
        continue
      }

      const def = CATEGORY_BY_ID[categoryId]
      const finishes = pickMany(meta.finishes, FINISHES, 'finishes', where, warnings)
      const edges = pickMany(meta.edges, EDGES, 'edges', where, warnings)

      products.push({
        slug,
        category: categoryId,
        categoryLabel: def.label,
        name: str(meta.name, prettify(slug)),
        desc: str(meta.desc ?? meta.description),
        nameTr: str(meta.nameTr),
        descTr: str(meta.descTr),
        color: pick(meta.color, COLORS, 'bej', 'color', where, warnings),
        finish: pick(meta.finish, FINISHES, finishes[0], 'finish', where, warnings),
        finishes,
        edges,
        lead: str(meta.lead ?? meta.leadTime),
        specs: readSpecs(meta.specs, where, warnings),
        maxSize: str(meta.maxSize, '—'),
        stock: pick(meta.stock, STOCKS, 'instock', 'stock', where, warnings),
        region: str(meta.region, 'Denizli'),
        images,
        specsType: def.specs,
        order: typeof meta.order === 'number' ? meta.order : 999,
      })

      counts.set(categoryId, (counts.get(categoryId) ?? 0) + 1)
    }
  }

  // Kategori sırası data/categories.ts'teki sırayla aynı; ürünü olmayan
  // kategori filtre barında hiç görünmez (boş çipe basılmasın).
  const categories: ScannedCategory[] = CATEGORIES.filter((c) => counts.has(c.id)).map(
    (c, index) => ({
      id: c.id,
      label: c.label,
      desc: '',
      order: index,
      count: counts.get(c.id) ?? 0,
    }),
  )

  const categoryRank = new Map(categories.map((c, i) => [c.id, i]))
  products.sort(
    (a, b) =>
      (categoryRank.get(a.category) ?? 999) - (categoryRank.get(b.category) ?? 999) ||
      a.order - b.order ||
      natural.compare(a.name, b.name),
  )

  return { generatedAt: new Date().toISOString(), categories, products, warnings }
}

/* ══════════════════════════════════════════════════════════════
   PROJE GALERİSİ
   ══════════════════════════════════════════════════════════════

   public/images/projeler/<ulke>/<seleksiyon>/ altındaki fotoğrafları
   tarar. Ürünlerden farkı: başlık/açıklama YOK. Görünen ad klasör
   adından türetilir, gruplama ülkeye göre yapılır.

     public/images/projeler/
       turkey/
         ulke.json            ← opsiyonel: ülkenin görünen adı/sırası
         vein-cut/            ← SELEKSİYON — görünen ad klasör adından
           1.webp
           2.webp
         classic/
           1.webp
       germany/
         silver/
           1.webp

   Seleksiyon sayfası: /projects/turkey/vein-cut
   Aynı seleksiyon adı iki ülkede olabilir — adres ülkeyi içerdiği için
   çakışmaz.
*/

export interface ScannedSelection {
  /** URL'in ikinci parçası — seleksiyon klasörünün adı */
  slug: string
  /** görünen ad — klasör adından türer ("vein-cut" -> "Vein Cut") */
  label: string
  /** URL'in ilk parçası — ülke klasörünün adı */
  country: string
  /** ülkenin görünen adı */
  countryLabel: string
  /** fotoğraflar, sıralı */
  images: string[]
  order: number
}

export interface ScannedCountry {
  id: string
  label: string
  order: number
  /** bu ülkedeki seleksiyon sayısı */
  count: number
  /** bu ülkedeki toplam fotoğraf sayısı */
  photos: number
}

export interface ProjectScanResult {
  generatedAt: string
  countries: ScannedCountry[]
  selections: ScannedSelection[]
  warnings: string[]
}

export function scanProjects(root: string): ProjectScanResult {
  const warnings: string[] = []
  const countries: ScannedCountry[] = []
  const selections: ScannedSelection[] = []

  if (!existsSync(root)) {
    return { generatedAt: new Date().toISOString(), countries, selections, warnings }
  }

  for (const country of listDirs(root)) {
    const countryPath = join(root, country)
    const countryMeta = readJson(join(countryPath, 'ulke.json'), warnings)
    const countryLabel = str(countryMeta.name, prettify(country))

    const selectionDirs = listDirs(countryPath)
    if (!selectionDirs.length) continue

    let added = 0
    let photos = 0

    for (const slug of selectionDirs) {
      const selectionPath = join(countryPath, slug)
      const where = `images/projeler/${country}/${slug}`

      const meta = readJson(join(selectionPath, 'proje.json'), warnings)
      if (meta.hidden === true) continue

      const images = resolveImages(
        meta,
        selectionPath,
        `/images/projeler/${country}/${slug}`,
        where,
        warnings,
      )

      if (!images.length) {
        warnings.push(
          `${where} içinde fotoğraf yok (${IMAGE_EXT.join(', ')}), seleksiyon atlandı.`,
        )
        continue
      }

      selections.push({
        slug,
        label: str(meta.name, prettify(slug)),
        country,
        countryLabel,
        images,
        order: typeof meta.order === 'number' ? meta.order : 999,
      })

      added++
      photos += images.length
    }

    if (added) {
      countries.push({
        id: country,
        label: countryLabel,
        order: typeof countryMeta.order === 'number' ? countryMeta.order : 999,
        count: added,
        photos,
      })
    }
  }

  // ulke.json -> order, sonra ada gore
  countries.sort((a, b) => a.order - b.order || natural.compare(a.label, b.label))

  const countryRank = new Map(countries.map((c, i) => [c.id, i]))
  selections.sort(
    (a, b) =>
      (countryRank.get(a.country) ?? 999) - (countryRank.get(b.country) ?? 999) ||
      a.order - b.order ||
      natural.compare(a.label, b.label),
  )

  return { generatedAt: new Date().toISOString(), countries, selections, warnings }
}

export default defineNuxtModule({
  meta: { name: 'product-catalog' },

  setup(_options, nuxt) {
    const root = resolve(nuxt.options.rootDir, 'public/images/urunler')
    const outFile = resolve(nuxt.options.rootDir, 'data/urun-katalogu.generated.json')

    const projectRoot = resolve(nuxt.options.rootDir, 'public/images/projeler')
    const projectOutFile = resolve(nuxt.options.rootDir, 'data/proje-katalogu.generated.json')

    const generate = () => {
      const result = scanCatalog(root)
      writeFileSync(outFile, `${JSON.stringify(result, null, 2)}\n`, 'utf8')

      for (const warning of result.warnings) {
        console.warn(`[ürün kataloğu] ${warning}`)
      }

      if (result.products.length) {
        console.info(
          `[ürün kataloğu] ${result.products.length} ürün, ${result.categories.length} kategori: ` +
            result.categories.map((c) => `${c.label} (${c.count})`).join(', '),
        )
      } else {
        console.info(
          '[ürün kataloğu] public/images/urunler/ boş — katalog örnek verisiyle çalışıyor. ' +
            'Ekleme yöntemi: public/images/urunler/NASIL-URUN-EKLENIR.md',
        )
      }

      const projectResult = scanProjects(projectRoot)
      writeFileSync(projectOutFile, `${JSON.stringify(projectResult, null, 2)}\n`, 'utf8')

      for (const warning of projectResult.warnings) {
        console.warn(`[proje galerisi] ${warning}`)
      }

      if (projectResult.selections.length) {
        console.info(
          `[proje galerisi] ${projectResult.selections.length} seleksiyon, ` +
            `${projectResult.countries.length} ülke: ` +
            projectResult.countries.map((c) => `${c.label} (${c.count})`).join(', '),
        )
      } else {
        console.info(
          '[proje galerisi] public/images/projeler/ boş — projeler sayfası örnek verisiyle ' +
            'çalışıyor. Ekleme yöntemi: public/images/projeler/NASIL-PROJE-EKLENIR.md',
        )
      }
    }

    generate()

    // dev sunucusu açıkken klasör/dosya eklenince yeniden tara.
    // JSON değişince Vite HMR'ı data/products.ts'i kendiliğinden yeniler.
    if (nuxt.options.dev) {
      nuxt.hook('ready', () => {
        let timer: NodeJS.Timeout | undefined

        const rescan = () => {
          // bir klasör kopyalanırken onlarca olay gelir — son olaydan 300 ms
          // sonra tek seferde tara
          clearTimeout(timer)
          timer = setTimeout(generate, 300)
        }

        for (const dir of [root, projectRoot]) {
          if (existsSync(dir)) watch(dir, { recursive: true }, rescan)
        }
      })
    }
  },
})
