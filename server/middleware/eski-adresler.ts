/**
 * Eski ASP sitesinin adreslerini (Google sonuçları, eski linkler, kataloglar)
 * yeni sayfalara kalıcı olarak (301) yönlendirir.
 */
const PAGES: Record<string, string> = {
  '/about.asp': '/kurumsal',
  '/contact.asp': '/iletisim',
  '/quarry.asp': '/uretim',
  '/products.asp': '/urunler',
  '/search.asp': '/urunler',
}

/** Eski ürün detayı: /23-91-270-New-Products-….html */
const OLD_PRODUCT = /^\/\d+-\d+-\d+-.*\.html?$/i

export default defineEventHandler((event) => {
  const path = (event.path.split('?')[0] ?? '').toLowerCase()

  let target: string | undefined
  if (OLD_PRODUCT.test(path)) target = '/urunler'
  else if (path.endsWith('.asp')) target = PAGES[path] ?? '/'
  else if (path === '/index.html' || path === '/index.htm') target = '/'

  if (target) return sendRedirect(event, target, 301)
})
