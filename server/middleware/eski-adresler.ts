/**
 * Eski adresleri yeni İngilizce sayfalara kalıcı olarak (301) yönlendirir:
 *   1. eski ASP sitesi (Google sonuçları, eski linkler, kataloglar)
 *   2. sitenin 2026-12-23'teki ilk yayınında kullanılan Türkçe adresler
 */
const ASP_PAGES: Record<string, string> = {
  '/about.asp': '/about',
  '/contact.asp': '/contact',
  '/quarry.asp': '/production',
  '/products.asp': '/products',
  '/search.asp': '/products',
}

/** Eski ürün detayı: /23-91-270-New-Products-….html */
const OLD_PRODUCT = /^\/\d+-\d+-\d+-.*\.html?$/i

/** Türkçe ilk adres parçası → İngilizcesi; devamı (ürün adı vb.) korunur */
const TURKISH: Record<string, string> = {
  urunler: 'products',
  uretim: 'production',
  tedarik: 'sourcing',
  kurumsal: 'about',
  iletisim: 'contact',
  kvkk: 'privacy',
  projeler: 'projects',
}

export default defineEventHandler((event) => {
  const path = (event.path.split('?')[0] ?? '').toLowerCase()
  const [first = '', ...rest] = path.slice(1).split('/')

  let target: string | undefined
  if (OLD_PRODUCT.test(path)) target = '/products'
  else if (path.endsWith('.asp')) target = ASP_PAGES[path] ?? '/'
  else if (path === '/index.html' || path === '/index.htm') target = '/'
  else if (Object.hasOwn(TURKISH, first)) {
    target = `/${[TURKISH[first], ...rest].filter(Boolean).join('/')}`
  }

  if (target) return sendRedirect(event, target, 301)
})
