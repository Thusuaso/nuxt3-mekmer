/**
 * Sayfa yapısı verisi.
 *
 * Buradaki her kayıt SADECE yapısal bilgi tutar: id, görsel yolu, kaç kolon
 * kaplayacağı gibi. Görünen tüm metinler i18n/locales/{tr,en}.json içinde,
 * burada tutulan `id` ile aynı anahtar altında.
 *
 * Yeni bir ürün kategorisi eklemek:
 *   1. buraya bir kayıt ekle
 *   2. tr.json ve en.json'daki products.items altına aynı id ile başlık/spec/alt yaz
 *   3. fotoğrafı public/images/urunler/ altına belirtilen isimle at
 */

import { CATEGORIES, isActiveCategory } from './categories'

export interface MediaItem {
  /** i18n anahtarı + Vue :key */
  id: string
  /** fotoğrafını public/ altına atacağın gerçek yol */
  local: string
  /** sen fotoğrafı atana kadar gösterilen Unsplash görseli */
  placeholder: string
  /** DOM'da hangi dosyanın geleceğini gösteren işaret — swap'ı kolaylaştırır */
  file: string
}

/* ── navbar ─────────────────────────────────────────────────── */

/**
 * PROJELER BÖLÜMÜ ŞİMDİLİK KAPALI (2026-12-23) — eldeki projeler örnek veriydi.
 * Gerçek projeler gelince `true` yap: menü, footer, ana sayfa, ürün detayı ve
 * /projects sayfaları geri gelir. Kapalıyken /projects adresleri 404 döner
 * (middleware/projects.global.ts).
 */
export const showProjects: boolean = false

/**
 * Sertifika bilgileri (kayan şerit, footer rozetleri ve linki, Kurumsal'daki
 * bölüm). Belgeler hazır olunca `true` yap, hepsi geri gelir.
 */
export const showCertificates: boolean = false

const allNavLinks = [
  { id: 'home', to: '/' },
  { id: 'products', to: '/products', hasMega: true },
  { id: 'production', to: '/production' },
  { id: 'supply', to: '/sourcing' },
  { id: 'corporate', to: '/about' },
  { id: 'projects', to: '/projects' },
  { id: 'contact', to: '/contact' },
] as const

export const navLinks = allNavLinks.filter((link) => link.id !== 'projects' || showProjects)

/* ── ürün kategorileri — hem mega menüde hem bento grid'de ─────── */

export interface ProductFamily extends MediaItem {
  /** bento grid'de 2 kolon kaplasın mı */
  wide?: boolean
  /** mega menüdeki küçük thumbnail */
  thumb: MediaItem
}

const allProductFamilies: ProductFamily[] = [
  {
    id: 'traverten',
    wide: true,
    local: '/images/urunler/urun-bej-traverten.webp',
    placeholder: '/images/urunler/urun-bej-traverten.webp',
    file: 'urun-bej-traverten.webp',
    thumb: {
      id: 'traverten',
      local: '/images/nav/urun-bej-traverten.webp',
      placeholder: '/images/nav/urun-bej-traverten.webp',
      file: 'urun-bej-traverten.webp',
    },
  },
  {
    id: 'mermer',
    local: '/images/urunler/urun-white-marble.webp',
    placeholder: '/images/urunler/urun-white-marble.webp',
    file: 'urun-white-marble.webp',
    thumb: {
      id: 'mermer',
      local: '/images/nav/urun-white-marble.webp',
      placeholder: '/images/nav/urun-white-marble.webp',
      file: 'urun-white-marble.webp',
    },
  },
  {
    id: 'limestone',
    local: '/images/urunler/urun-limestone.webp',
    placeholder: '/images/urunler/urun-limestone.webp',
    file: 'urun-limestone.webp',
    thumb: {
      id: 'limestone',
      local: '/images/nav/urun-limestone.webp',
      placeholder: '/images/nav/urun-limestone.webp',
      file: 'urun-limestone.webp',
    },
  },
  {
    id: 'slabs',
    local: '/images/urunler/urun-noche-traverten.webp',
    placeholder: '/images/urunler/urun-noche-traverten.webp',
    file: 'urun-noche-traverten.webp',
    thumb: {
      id: 'slabs',
      local: '/images/nav/urun-noche-traverten.webp',
      placeholder: '/images/nav/urun-noche-traverten.webp',
      file: 'urun-noche-traverten.webp',
    },
  },
  {
    id: 'cnc',
    local: '/images/urunler/urun-3d-cnc.jpg',
    placeholder: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=600',
    file: 'urun-3d-cnc.jpg',
    thumb: {
      id: 'cnc',
      local: '/images/nav/urun-3d-cnc.jpg',
      placeholder: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=600',
      file: 'urun-3d-cnc.jpg',
    },
  },
]

/** sadece yayındaki kategoriler — bkz. data/categories.ts → active */
export const productFamilies = allProductFamilies.filter((f) => isActiveCategory(f.id))

/* ── hero ───────────────────────────────────────────────────── */

export const heroImage: MediaItem = {
  id: 'hero',
  local: '/images/hero/hero-fabrika-genel.webp',
  placeholder: '/images/hero/hero-fabrika-genel.webp',
  file: 'hero-fabrika-genel.webp',
}

/** hero'nun altındaki ince istatistik şeridi — 4 kayıt */
/* ── 01 üretim kabiliyeti ──────────────────────────────────────
   Tesiste yapılan: ebatlama, yüzey işleme, kenar işlem.
   'fason': müşterinin gönderdiği stripi işlediğimiz hizmet (bize GELEN iş).
   Blokların stripe/plakaya kesimi dahil tüm işleme kendi tesislerimizde yapılır. */

export const capabilities = [
  { id: 'ebatlama', badge: 'A', specs: ['thickness', 'sizes', 'tolerance'] },
  { id: 'yuzey', badge: 'B', specs: ['finishes', 'polish', 'edge'] },
  { id: 'fason', badge: 'C', specs: ['input', 'scope', 'tolerance'] },
] as const

/* ── 03 üretim süreci — 5 adım ──────────────────────────────── */

export const processSteps = ['tedarik', 'fason', 'yuzey', 'ebatlama', 'seleksiyon', 'sevkiyat'] as const

/* ── 04 tedarik & işleme — scroll ile cross-fade eden 2 görsel ── */

export const showcaseImages: MediaItem[] = [
  {
    id: 'supply',
    local: '/images/tesis/ocak-genel-gorunum.webp',
    placeholder: '/images/tesis/ocak-genel-gorunum.webp',
    file: 'ocak-genel-gorunum.webp',
  },
  {
    id: 'processing',
    local: '/images/tesis/fabrika-ic-mekan.webp',
    placeholder: '/images/tesis/fabrika-ic-mekan.webp',
    file: 'fabrika-ic-mekan.webp',
  },
]

/* ── sayılarla mekmer ───────────────────────────────────────── */

export const counters = [
  { id: 'production', to: 120000 },
  // gerçek sayı HomeStats.vue'da katalogdan (products.length) okunur
  { id: 'stones', to: 0 },
  // tek kategori yayındayken "1 Product Categories" yazmasın
  ...(CATEGORIES.length > 1 ? [{ id: 'products', to: CATEGORIES.length }] : []),
  { id: 'years', to: 24, suffix: '+' },
] as const

/* ── 05 referanslar ─────────────────────────────────────────── */

export const projects: MediaItem[] = [
  {
    id: 'otel',
    local: '/images/projeler/proje-otel.jpg',
    placeholder: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700',
    file: 'proje-otel.jpg',
  },
  {
    id: 'havalimani',
    local: '/images/projeler/proje-havalimani.jpg',
    placeholder: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=700',
    file: 'proje-havalimani.jpg',
  },
  {
    id: 'rezidans',
    local: '/images/projeler/proje-rezidans.jpg',
    placeholder: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700',
    file: 'proje-rezidans.jpg',
  },
]

/* ── sertifika şeridi (marquee) ─────────────────────────────── */

const CERTIFICATE_IDS: readonly string[] = ['ce', 'iso9001', 'iso14001', 'tse']

const allMarqueeItems: { id: string; icon?: string }[] = [
  { id: 'ce', icon: 'lucide:badge-check' },
  { id: 'iso9001' },
  { id: 'iso14001' },
  { id: 'tse' },
  { id: 'birlik' },
  { id: 'export', icon: 'lucide:truck' },
]

export const marqueeItems = allMarqueeItems.filter(
  (item) => showCertificates || !CERTIFICATE_IDS.includes(item.id),
)

/* ── footer ─────────────────────────────────────────────────── */

export const footerColumns = [
  {
    id: 'products',
    links: [
      { id: 'traverten', to: '/products' },
      { id: 'mermer', to: '/products' },
      { id: 'limestone', to: '/products' },
      { id: 'slabs', to: '/products' },
      { id: 'cnc', to: '/products' },
    ].filter((link) => isActiveCategory(link.id)),
  },
  {
    id: 'corporate',
    links: [
      { id: 'about', to: '/about' },
      { id: 'certificates', to: '/about#certificates' },
      { id: 'projects', to: '/projects' },
      { id: 'career', to: '/about#career' },
    ].filter(
      (link) =>
        (link.id !== 'projects' || showProjects) &&
        (link.id !== 'certificates' || showCertificates),
    ),
  },
  {
    id: 'production',
    links: [
      { id: 'ebatlama', to: '/production' },
      { id: 'yuzey', to: '/production' },
      { id: 'fason', to: '/production' },
      { id: 'supply', to: '/sourcing' },
    ],
  },
  {
    id: 'contact',
    links: [
      { id: 'quote', to: '/contact' },
      { id: 'sample', to: '/contact' },
      { id: 'export', to: '/contact' },
      { id: 'location', to: '/contact' },
    ],
  },
] as const

export const socials = [
  { id: 'linkedin', icon: 'lucide:linkedin', href: 'https://www.linkedin.com/' },
  { id: 'instagram', icon: 'lucide:instagram', href: 'https://www.instagram.com/' },
  { id: 'facebook', icon: 'lucide:facebook', href: 'https://www.facebook.com/' },
  { id: 'youtube', icon: 'lucide:youtube', href: 'https://www.youtube.com/' },
] as const

export const certificates = ['CE', 'ISO 9001', 'ISO 14001'] as const

/* ── çalışma saatleri ───────────────────────────────────────── */

export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

/**
 * Fabrika çalışma saatleri, Europe/Istanbul saat dilimine göre.
 * `null` = o gün kapalı.
 *
 * DİKKAT: Sadece kapanış saati (17:00) teyit edildi. Açılış saati ve
 * cumartesi durumu varsayım — doğrusunu alınca burayı güncelle, footer'daki
 * "Açık / Kapalı" göstergesi otomatik düzelir.
 */
export const businessHours: Record<Weekday, { open: string; close: string } | null> = {
  mon: { open: '08:00', close: '17:00' },
  tue: { open: '08:00', close: '17:00' },
  wed: { open: '08:00', close: '17:00' },
  thu: { open: '08:00', close: '17:00' },
  fri: { open: '08:00', close: '17:00' },
  sat: null,
  sun: null,
}

/* ── /production sayfası ────────────────────────────────────────────
   Tüm işleme adımları kendi tesislerimizde yapılır; yalnızca taş
   temini dışarıdan (seçilmiş ocaklardan) gelir. */

/** processSteps'teki her adım: tesiste mi yapılıyor, temin mi? */
export const stepOwner: Record<string, 'inhouse' | 'supply'> = {
  tedarik: 'supply',
  fason: 'inhouse',
  ebatlama: 'inhouse',
  yuzey: 'inhouse',
  seleksiyon: 'inhouse',
  sevkiyat: 'inhouse',
}

/** 02 — Hatlarımız: iki üretim hattı, foto + teknik değerler */
export const productionLines = [
  {
    id: 'yuzey',
    specs: ['finishes', 'lines', 'capacity', 'calibration'],
    local: '/images/uretim/uretim-yuzey-isleme.webp',
    placeholder: '/images/uretim/uretim-yuzey-isleme.webp',
    file: 'uretim-yuzey-isleme.webp',
  },
  {
    id: 'ebatlama',
    specs: ['thickness', 'sizes', 'tolerance'],
    local: '/images/uretim/uretim-ebatlama.webp',
    placeholder: '/images/uretim/uretim-ebatlama.webp',
    file: 'uretim-ebatlama.webp',
  },
] as const

/** 03 — Tesisten kareler: /production sayfasındaki kaydırmalı galeri.
    Fotoğraflar public/images/tesis-galeri/ altında; her birinin açıklaması
    i18n'de production.gallery.<id> anahtarında. Yeni fotoğraf eklemek:
    dosyayı klasöre at, buraya bir satır ekle, locale'e açıklamasını yaz. */
export const facilityGallery = [
  { id: 's01', local: '/images/tesis-galeri/tesis-mekmer-01.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-01.webp', file: 'tesis-mekmer-01.webp' },
  { id: 's02', local: '/images/tesis-galeri/tesis-mekmer-02.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-02.webp', file: 'tesis-mekmer-02.webp' },
  { id: 's03', local: '/images/tesis-galeri/tesis-mekmer-03.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-03.webp', file: 'tesis-mekmer-03.webp' },
  { id: 's04', local: '/images/tesis-galeri/tesis-mekmer-04.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-04.webp', file: 'tesis-mekmer-04.webp' },
  { id: 's05', local: '/images/tesis-galeri/tesis-mekmer-05.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-05.webp', file: 'tesis-mekmer-05.webp' },
  { id: 's06', local: '/images/tesis-galeri/tesis-mekmer-06.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-06.webp', file: 'tesis-mekmer-06.webp' },
  { id: 's07', local: '/images/tesis-galeri/tesis-mekmer-07.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-07.webp', file: 'tesis-mekmer-07.webp' },
  { id: 's08', local: '/images/tesis-galeri/tesis-mekmer-08.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-08.webp', file: 'tesis-mekmer-08.webp' },
  { id: 's09', local: '/images/tesis-galeri/tesis-mekmer-09.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-09.webp', file: 'tesis-mekmer-09.webp' },
  { id: 's10', local: '/images/tesis-galeri/tesis-mekmer-10.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-10.webp', file: 'tesis-mekmer-10.webp' },
  { id: 's11', local: '/images/tesis-galeri/tesis-mekmer-11.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-11.webp', file: 'tesis-mekmer-11.webp' },
  { id: 's12', local: '/images/tesis-galeri/tesis-mekmer-12.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-12.webp', file: 'tesis-mekmer-12.webp' },
  { id: 's13', local: '/images/tesis-galeri/tesis-mekmer-13.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-13.webp', file: 'tesis-mekmer-13.webp' },
  { id: 's14', local: '/images/tesis-galeri/tesis-mekmer-14.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-14.webp', file: 'tesis-mekmer-14.webp' },
  { id: 's15', local: '/images/tesis-galeri/tesis-mekmer-15.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-15.webp', file: 'tesis-mekmer-15.webp' },
  { id: 's16', local: '/images/tesis-galeri/tesis-mekmer-16.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-16.webp', file: 'tesis-mekmer-16.webp' },
  { id: 's17', local: '/images/tesis-galeri/tesis-mekmer-17.webp', placeholder: '/images/tesis-galeri/tesis-mekmer-17.webp', file: 'tesis-mekmer-17.webp' },
] as const

/** 04 — Kalite kontrol adımları */
export const qualitySteps = [
  { id: 'measure', icon: 'lucide:ruler' },
  { id: 'surface', icon: 'lucide:scan-line' },
  { id: 'packing', icon: 'lucide:package-check' },
] as const

/** tesis sayıları şeridi */
export const facilityStats = ['area', 'lines', 'capacity', 'tolerance'] as const

export const productionHeaderImage: MediaItem = {
  id: 'uretim-header',
  local: '/images/uretim/uretim-header.webp',
  placeholder: '/images/uretim/uretim-header.webp',
  file: 'uretim-header.webp',
}

/* ── /about sayfası ──────────────────────────────────────────
   Buradaki her kayıt DOĞRULANABİLİR bir iddia üretiyor. Değerleri
   değiştirirken gerçeği yazdığından emin ol; kurumsal sayfada
   yanlış beyan ihracatta sorun açar. */

/** 01 — Biz kimiz: sağ kolondaki künye satırları */
export const companyFacts = ['what', 'where', 'model', 'scale'] as const

/** 02 — Çalışma ilkelerimiz */
export const companyPrinciples = [
  { id: 'transparency', icon: 'lucide:eye' },
  { id: 'tolerance', icon: 'lucide:ruler' },
  { id: 'single', icon: 'lucide:user-round' },
  { id: 'deadline', icon: 'lucide:calendar-check' },
] as const

/**
 * 03 — Sertifikalar.
 * Kullanıcı 2026-11-27'de dördünün de mevcut olduğunu teyit etti.
 * Belge numarası / geçerlilik tarihi eklenecekse `no` ve `valid`
 * alanlarını doldur, sayfa otomatik gösterir.
 */
export const certificateList = [
  { id: 'ce', label: 'CE', no: '', valid: '' },
  { id: 'iso9001', label: 'ISO 9001', no: '', valid: '' },
  { id: 'iso14001', label: 'ISO 14001', no: '', valid: '' },
  { id: 'tse', label: 'TSE', no: '', valid: '' },
] as const

/** 04 — İhracat: sayı şeridi */
export const exportStats = ['countries', 'continents', 'container'] as const

export const corporateHeaderImage: MediaItem = {
  id: 'kurumsal-header',
  local: '/images/kurumsal/kurumsal-header.webp',
  placeholder: '/images/kurumsal/kurumsal-header.webp',
  file: 'kurumsal-header.webp',
}

export const corporateTeamImage: MediaItem = {
  id: 'kurumsal-ekip',
  local: '/images/kurumsal/kurumsal-ekip.webp',
  placeholder: '/images/kurumsal/kurumsal-ekip.webp',
  file: 'kurumsal-ekip.webp',
}

