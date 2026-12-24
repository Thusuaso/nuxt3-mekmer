import type { Product } from '~/data/products'

/**
 * Ürün metinlerinin seçili dildeki hâli.
 * Türkçe metin urun.json'daki "nameTr" / "descTr" alanlarından gelir.
 * nameTr yoksa ticari ad korunur, sadece "Travertine" → "Traverten" olur.
 */
export function useProductText() {
  const { t, locale } = useI18n()
  const isTr = computed(() => locale.value === 'tr')

  const productName = (p: Product) =>
    isTr.value ? p.nameTr || p.name.replace(/\bTravertine\b/g, 'Traverten') : p.name

  /** Türkçe metin yazılmamışsa İngilizceye düşmez, boş döner (sayfa genel metni gösterir) */
  const productDesc = (p: Product) => (isTr.value ? p.descTr : p.desc)

  const categoryName = (id: string) => t(`products.items.${id}.title`)

  /** Türkçede ondalık virgül: 30.5×61 → 30,5×61 */
  const sizeText = (size: string) =>
    isTr.value
      ? size.replace(/(\d)\.(\d)/g, '$1,$2').replace('Special Sizes', 'Özel Ebat')
      : size

  return { productName, productDesc, categoryName, sizeText }
}
