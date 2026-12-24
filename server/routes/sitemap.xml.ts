import { products } from '~/data/products'
import { siteUrl } from '~/utils/siteUrl'
import { toTrPath } from '~/utils/trPaths'

/** Ürünler katalogdan gelir: yeni ürün eklenince site haritasına kendiliğinden girer. */
const PAGES = ['/', '/products', '/production', '/sourcing', '/about', '/contact']

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const abs = (p: string) => esc(p.startsWith('/') ? siteUrl + p : p)

/** her sayfa iki dilde ayrı kayıt, ikisi de birbirini hreflang ile gösterir */
const entries = (path: string, extra = '') => {
  const tr = toTrPath(path)
  const alternates = [
    ['en', path],
    ['tr', tr],
    ['x-default', path],
  ]
    .map(([lang, p]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${abs(p!)}"/>`)
    .join('')
  return [path, tr].map((p) => `  <url><loc>${abs(p)}</loc>${alternates}${extra}</url>`)
}

export default defineEventHandler((event) => {
  const urls = [
    ...PAGES.flatMap((p) => entries(p)),
    ...products.flatMap((p) => {
      const images = p.images
        .map((i) => `<image:image><image:loc>${abs(i)}</image:loc></image:image>`)
        .join('')
      return entries(`/products/${p.slug}`, images)
    }),
  ]
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`
})
