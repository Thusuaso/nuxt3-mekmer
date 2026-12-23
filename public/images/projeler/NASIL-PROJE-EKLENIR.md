# Proje nasıl eklenir

Ürünlerden farklı: burada **başlık ve açıklama yazmıyorsun**. Sadece klasör
açıp fotoğrafları içine atıyorsun. İsimler klasör adlarından geliyor.

## Kural

```
public/images/projeler/
  <ulke>/                  ← ÜLKE
    <seleksiyon>/          ← SELEKSİYON
      1.webp
      2.webp
      3.webp
```

Sayfada ülkeye göre, ülke içinde de seleksiyona göre ayrılır.

## Örnek

```
public/images/projeler/
  turkey/
    vein-cut/
      1.webp
      2.webp
      3.webp
    classic/
      1.webp
      2.webp
  germany/
    silver/
      1.webp
      2.webp
      3.webp
      4.webp
  france/
    noce/
      1.webp
```

Bu yapı siteye şöyle çıkar:

```
/projeler

[ Turkey ]  [ Germany ]  [ France ]      ← ülke çipleri

TURKEY ──────────────────────────────
  Vein Cut        Classic
  3 fotoğraf      2 fotoğraf

GERMANY ─────────────────────────────
  Silver
  4 fotoğraf

FRANCE ──────────────────────────────
  Noce
  1 fotoğraf
```

Karta tıklayınca o seleksiyonun galerisi açılır:
`/projeler/turkey/vein-cut`

## İsimler

Görünen ad klasör adından türetilir, baş harfler büyütülür:

| Klasör | Sitede görünen |
|---|---|
| `turkey` | Turkey |
| `united-kingdom` | United Kingdom |
| `vein-cut` | Vein Cut |
| `silver-light` | Silver Light |

Klasör adlarında **Türkçe harf, boşluk ve büyük harf kullanma** — klasör adı
aynı zamanda adres oluyor:

```
doğru  → united-kingdom, vein-cut
yanlış → United Kingdom, vein_cut, türkiye
```

Türetilen ad hoşuna gitmezse o klasöre küçük bir dosya koyup düzeltebilirsin
(ikisi de **opsiyonel**, hiç koymazsan sorun olmaz):

`turkey/ulke.json` — ülkenin görünen adı ve sırası:

```json
{ "name": "Türkiye", "order": 1 }
```

`turkey/vein-cut/proje.json` — seleksiyonun görünen adı ve sırası:

```json
{ "name": "Vein Cut Silver", "order": 1 }
```

`order` küçük olan önce gelir. Yazmazsan alfabetik sıralanır.

## Fotoğraflar

Dosyaları doğrudan seleksiyon klasörüne at. Kaç tane olduğu serbest —
1 de olur, 20 de.

- **İlk fotoğraf kart görseli olur.** Hangisinin ilk olacağını dosya adıyla
  belirlersin: `1.webp`, `2.webp`, `3.webp` …
- Sıralama sayısaldır: `10.webp`, `2.webp`'den **sonra** gelir.
- Kabul edilen uzantılar: `.webp`, `.avif`, `.jpg`, `.jpeg`, `.png`

İstersen fotoğrafları link olarak da verebilirsin — o zaman klasöre
`proje.json` koyup içine `images` yaz, klasördeki dosyalara bakılmaz:

```json
{
  "images": [
    "https://cdn.ornek.com/vein-cut-1.webp",
    "https://cdn.ornek.com/vein-cut-2.webp"
  ]
}
```

## Fotoğrafı olmayan klasör

Seleksiyon klasöründe hiç fotoğraf yoksa o seleksiyon siteye **çıkmaz** ve
terminalde uyarı görürsün. Ülke klasörünün içinde hiç seleksiyon yoksa o ülke
de görünmez. Yani yarım bıraktığın bir klasör siteyi bozmaz.

Bir seleksiyonu geçici olarak kaldırmak istersen klasörü silmene gerek yok,
`proje.json` içine `{ "hidden": true }` yaz.

## Değişiklik ne zaman görünür

Dev sunucusu (`npm run dev`) açıkken klasör eklediğinde otomatik yeniden
taranır, sayfayı yenilemen yeter. Sunucuyu kapatıp açmana gerek yok.

Tarama sonucu `data/proje-katalogu.generated.json` dosyasına yazılır.
**O dosyayı elle düzenlemeyin** — her taramada üzerine yazılır.

## Örnek liste uyarısı

Hiç ülke/seleksiyon klasörü yokken `/projeler` sayfası eski **örnek**
referansları gösterir (Termal Otel Projesi, Sahil Rezidansı …). Bunlar gerçek
MEKMER referansı değil, sayfa boş kalmasın diye duruyor. **İlk gerçek
seleksiyon klasörünü ekler eklemez örnek liste kalkar** ve sayfa ülke
bölümlerine döner.

## Bir şey görünmüyorsa

Terminalde `npm run dev`'in çıktısına bak:

```
[proje galerisi] 4 seleksiyon, 3 ülke: Turkey (2), Germany (1), France (1)
```

Bir seleksiyon listede yoksa sebebi de uyarı olarak yazılır.

`_` ile başlayan klasörler yok sayılır — taslak bir şeyi `_deneme/` diye
adlandırırsan siteye çıkmaz.
