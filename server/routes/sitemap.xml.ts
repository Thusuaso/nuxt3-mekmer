import { products } from '~/data/products'
import { siteUrl } from '~/utils/siteUrl'

/** Ürünler katalogdan gelir: yeni ürün eklenince site haritasına kendiliğinden girer. */
const PAGES = ['/', '/products', '/production', '/sourcing', '/about', '/contact']

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const abs = (p: string) => esc(p.startsWith('/') ? siteUrl + p : p)

export default defineEventHandler((event) => {
  const urls = [
    ...PAGES.map((p) => `  <url><loc>${abs(p)}</loc></url>`),
    ...products.map((p) => {
      const images = p.images
        .map((i) => `<image:image><image:loc>${abs(i)}</image:loc></image:image>`)
        .join('')
      return `  <url><loc>${abs(`/products/${p.slug}`)}</loc>${images}</url>`
    }),
  ]
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`
})
