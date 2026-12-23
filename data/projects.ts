/**
 * Referans projeler.
 *
 * ⚠️ DİKKAT — BUNLARIN HEPSİ ÖRNEK VERİ.
 * Gerçek referanslarınla değiştirilmeli. İsimler bilinçli olarak JENERİK
 * tutuldu ("Termal Otel Projesi" gibi): gerçek bir kurumun adını yazmak
 * (ör. bir havalimanı, bir otel zinciri) o kurumla iş yaptığınıza dair
 * asılsız bir iddia olur ve ihracatta ciddi sorun açar.
 *
 * Gerçek referans eklerken:
 *   1. Müşteriden isim kullanma izni al — izin yoksa jenerik bırak
 *      ("5 Yıldızlı Otel · İstanbul" gibi), bu da referans sayılır
 *   2. slug'ı tekil yap, URL'de kullanılıyor
 *   3. fotoğrafları public/images/projeler/ altına `file` ve galeri
 *      adlarıyla at
 *   4. metinleri iki locale dosyasına `projectCopy.<slug>` altına yaz
 */

import { products, type Product } from './products'

export type ProjectType = 'otel' | 'rezidans' | 'ticari' | 'konut' | 'kamu'

export interface Project {
  slug: string
  /** i18n'den gelmeyen tek alan değil — ad da çevrilir, bkz. projectCopy */
  type: ProjectType
  city: string
  year: string
  /** uygulama alanı, m² */
  area: string
  /** bu projede kullanılan taşların slug'ları — ürün sayfalarına bağlanır */
  stones: string[]
  /** galeride kaç kare var (proje-<slug>-1..N.jpg); 1 ise galeri gösterilmez */
  shots?: number
  local: string
  placeholder: string
  file: string
}

const U = {
  hotel: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
  interior: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0',
  office: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05',
  bath: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea',
  stone: 'https://images.unsplash.com/photo-1615529182904-14819c35db37',
  dark: 'https://images.unsplash.com/photo-1604147706283-d7119b5b822c',
}

const img = (u: string, w = 900) => `${u}?w=${w}`

export const projectList: Project[] = [
  {
    slug: 'termal-otel-denizli',
    type: 'otel',
    city: 'Denizli',
    year: '2025',
    area: '4.200 m²',
    stones: ['denizli-traverten-klasik', 'denizli-traverten-noce'],
    shots: 4,
    local: '/images/projeler/proje-termal-otel.jpg',
    placeholder: img(U.hotel),
    file: 'proje-termal-otel.jpg',
  },
  {
    slug: 'sahil-rezidansi-izmir',
    type: 'rezidans',
    city: 'İzmir',
    year: '2024',
    area: '6.800 m²',
    stones: ['denizli-traverten-klasik', 'bursa-bej'],
    local: '/images/projeler/proje-sahil-rezidansi.jpg',
    placeholder: img(U.interior),
    file: 'proje-sahil-rezidansi.jpg',
  },
  {
    slug: 'ofis-kulesi-istanbul',
    type: 'ticari',
    city: 'İstanbul',
    year: '2024',
    area: '9.500 m²',
    stones: ['afyon-beyaz', 'toros-siyah'],
    local: '/images/projeler/proje-ofis-kulesi.jpg',
    placeholder: img(U.office),
    file: 'proje-ofis-kulesi.jpg',
  },
  {
    slug: 'butik-otel-mugla',
    type: 'otel',
    city: 'Muğla',
    year: '2023',
    area: '1.350 m²',
    stones: ['mugla-beyaz', 'bal-oniks'],
    local: '/images/projeler/proje-butik-otel.jpg',
    placeholder: img(U.bath),
    file: 'proje-butik-otel.jpg',
  },
  {
    slug: 'villa-bodrum',
    type: 'konut',
    city: 'Muğla',
    year: '2023',
    area: '820 m²',
    stones: ['mugla-beyaz', 'denizli-traverten-silver'],
    local: '/images/projeler/proje-villa.jpg',
    placeholder: img(U.stone),
    file: 'proje-villa.jpg',
  },
  {
    slug: 'kultur-merkezi-ankara',
    type: 'kamu',
    city: 'Ankara',
    year: '2022',
    area: '5.600 m²',
    stones: ['toros-siyah', 'marmara-beyaz'],
    local: '/images/projeler/proje-kultur-merkezi.jpg',
    placeholder: img(U.dark),
    file: 'proje-kultur-merkezi.jpg',
  },
]

export const getProject = (slug: string) => projectList.find((p) => p.slug === slug)

/** proje kaydındaki taş slug'larını gerçek ürün kayıtlarına çevirir */
export function getProjectStones(project: Project): Product[] {
  return project.stones
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p))
}

/** aynı tipten, yoksa diğerlerinden 3 proje */
export function getSimilarProjects(project: Project): Project[] {
  const sameType = projectList.filter((p) => p.slug !== project.slug && p.type === project.type)
  const others = projectList.filter((p) => p.slug !== project.slug && p.type !== project.type)
  return [...sameType, ...others].slice(0, 3)
}

/** filtre barı için proje tipleri — sırası barda da aynı */
export const projectTypes = ['otel', 'rezidans', 'ticari', 'konut', 'kamu'] as const

/** detay sayfası: hangi alanda hangi ebat/yüzey kullanıldı */
export const applicationAreas = ['floor', 'wall', 'bath', 'facade'] as const

export const projectsHeaderImage = {
  local: '/images/projeler/projeler-header.jpg',
  placeholder: img(U.interior, 2000),
  file: 'projeler-header.jpg',
}
