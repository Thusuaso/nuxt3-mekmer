# Ürün nasıl eklenir

Siteye ürün eklemek için **sadece bu klasörde** çalışıyorsun. Kod dosyasına,
locale dosyasına, hiçbir yere dokunmuyorsun.

## Kategoriler sabit

> **Şu an sadece `traverten/` yayında.** Mermer, limestone, slabs ve cnc geçici
> olarak kapalı: bu klasörlere eklenen ürünler sitede görünmez. Geri açmak için
> `data/categories.ts` içinde ilgili kategoride `active: true` yapılır.

Products altında 5 kategori var ve bu liste kapalı. Ürün klasörü ancak
bunlardan birinin içine açılır:

| Klasör | Sitede görünen ad |
|---|---|
| `traverten/` | Travertine |
| `mermer/` | Marble |
| `limestone/` | Limestone - Myra |
| `slabs/` | Slabs |
| `cnc/` | 3D CNC |

Beş klasör zaten hazır. Başka bir adla klasör açarsan ürün kataloğa **girmez**
ve terminalde uyarı görürsün. Yeni bir kategori gerekiyorsa
`data/categories.ts` içine eklenmeli — söyle eklerim.

Ana sayfadaki ve menüdeki kategori kartlarına tıklanınca katalog o kategoriye
filtrelenmiş açılır (`/products?type=travertine`). Yani bir kategoriye hangi
ürünleri girdiysen, o karta basan ziyaretçi onları görür.

## Kural

```
public/images/urunler/
  traverten/                 ← kategori (hazır, sabit)
    bej-traverten/           ← ürün klasörü, adı URL'de görünür
      urun.json              ← ürünün her şeyi
    noce-traverten/
      urun.json
  limestone/
    myra/
      urun.json
```

`traverten/bej-traverten/` → `/products/bej-traverten`

Klasör adlarında **Türkçe harf, boşluk ve büyük harf kullanma**: `bej-traverten`
olur, `Bej Traverten` ya da `bej_travertén` olmaz. Sitede görünen adı
`urun.json` içindeki `name` belirler; klasör adı sadece adrestir.

## urun.json

`_ornek-sablon/urun.json` dosyasını kopyalayıp doldurman yeter.

```json
{
  "name": "Beige Travertine",
  "desc": "Warm beige tone with an even texture. Used for both flooring and cladding.",

  "images": [
    "https://ornek.com/bej-traverten-1.jpg",
    "https://ornek.com/bej-traverten-2.jpg"
  ],

  "color": "bej",
  "finish": "honed",
  "maxSize": "305×160 cm",
  "stock": "instock",
  "region": "Denizli",
  "lead": "10 – 15 gün",
  "order": 1,

  "finishes": ["polished", "honed", "brushed"],
  "edges": ["tumbled", "straight", "bullnose"],

  "specs": {
    "density": "2.400 – 2.500 kg/m³",
    "compressive": "45 – 60 MPa",
    "flexural": "8 – 14 MPa",
    "absorption": "%0,8 – 2,0",
    "frost": "< %10",
    "abrasion": "15 – 20 cm³/50 cm²"
  }
}
```

| Alan | Zorunlu mu | Ne işe yarar |
|---|---|---|
| `images` | **evet** | Fotoğraf linkleri, sırayla. İlki kart görseli ve galerinin ilk karesi olur. Kaç tane olduğu serbest. |
| `name` | hayır | Kartta ve sayfa başlığında görünen ad. Yazmazsan klasör adından türetilir (`bej-traverten` → `Bej Traverten`). |
| `desc` | hayır | Detay sayfasındaki **İngilizce** açıklama. Yazmazsan genel bir metin çıkar, sayfa kırılmaz. |
| `descTr` | hayır | Aynı açıklamanın **Türkçesi**, `/tr` sayfalarında görünür. |
| `nameTr` | hayır | Türkçe ad. Yazmazsan `name` kullanılır, sadece "Travertine" → "Traverten" olur. |
| `color` | hayır | Renk filtresi. Varsayılan `bej`. |
| `finish` | hayır | Kartta görünen öne çıkan yüzey. Varsayılan `honed`. |
| `maxSize` | hayır | Katalog kartında görünen ebat (detaydaki "Available Size" listesi tüm ürünlerde ortaktır: `data/products.ts` → `sizeOptions`). Yazmazsan `—` görünür. |
| `stock` | hayır | Stok etiketi. Varsayılan `instock`. |
| `region` | hayır | Taşın geldiği yöre. `/sourcing` sayfası bu alana göre gruplar. Varsayılan `Denizli`. |
| `finishes` | hayır | Bu üründe sunulan yüzeylerin **tamamı**. Detay sayfasındaki panelde "Finishes" satırı ve "Finish Options" kartları buna göre çıkar. Yazmazsan altısı da (polished, honed, brushed, split, filled, unfilled) sunuluyor kabul edilir. |
| `edges` | hayır | Bu üründe sunulan kenar profilleri. Panelde "Edges" satırı ve "Edge Profiles" kartları buna göre çıkar. Yazmazsan beşi de sunuluyor kabul edilir. |
| `lead` | hayır | Teslim süresi, serbest metin (`"7 – 10 days"`). Panelde "Lead time" satırında görünür. Yazmazsan genel değer (`10 – 15 days`) kullanılır. |
| `specs` | hayır | Ürüne özel teknik değerler. Yazmazsan kategorinin genel tablosu kullanılır (bkz. aşağıda). |
| `order` | hayır | Kategori içindeki sıra. Küçük olan önce. Yazmazsan ada göre alfabetik. |
| `hidden` | hayır | `true` yazarsan ürün siteden kalkar, klasörü silmene gerek kalmaz. |

### Kapalı listeler

Bu alanlara ancak şu değerler yazılabilir — başka bir şey yazarsan terminalde
uyarı görürsün ve varsayılan kullanılır:

- `color`: `beyaz`, `bej`, `gri`, `koyu`, `cokrenkli`
  *(İngilizce yazma: `silver`, `grey`, `white` çalışmaz. Gri taş için `gri`.)*
- `finish` ve `finishes`: `polished`, `honed`, `brushed`, `split`, `filled`, `unfilled`
- `edges`: `tumbled`, `straight`, `chipped`, `beveled`, `bullnose`
- `stock`: `instock`, `onrequest`

`finishes` ve `edges` listesinde yazdığın sıra önemsiz — sayfada her zaman
standart sıra kullanılır.

## Fotoğraflar

İki yol var, karışık da kullanabilirsin:

**1. Link ver (senin yöntemin).** `urun.json` içine `images` dizisini yaz.
`https://` ile başlayan herhangi bir adres olur.

**2. Dosyayı klasöre at.** `urun.json`'dan `images` alanını tamamen çıkar ve
fotoğrafları ürün klasörüne koy (`1.webp`, `2.webp`, `3.webp` …). Modül onları
kendisi bulur ve dosya adına göre sayısal sıralar — `10.webp`, `2.webp`'den
sonra gelir.

Kabul edilen uzantılar: `.webp`, `.avif`, `.jpg`, `.jpeg`, `.png`

> `images` yazdıysan klasördeki dosyalara hiç bakılmaz. Hangi fotoğrafın
> gösterildiği tek yerden belli olsun diye böyle.

## Teknik değer tablosu (Technical Properties)

> **Şu an kapalı:** teknik tablo ve teslim süresi (Lead time) ürün sayfasından
> kaldırıldı. `specs` ve `lead` yazılsa da sitede görünmez.

İki yol var:

**1. Ürüne özel yaz.** `urun.json` içine `specs` nesnesini koy. Sadece
doldurduğun satırlar gösterilir — altısını da yazmak zorunda değilsin:

```json
"specs": {
  "density": "2.450 kg/m³",
  "absorption": "%1,2"
}
```

Geçerli satır adları (sayfadaki sıra da bu):

| Anahtar | Sayfadaki etiket |
|---|---|
| `density` | Density |
| `compressive` | Compressive strength |
| `flexural` | Flexural strength |
| `absorption` | Water absorption |
| `frost` | Strength loss after frost |
| `abrasion` | Abrasion resistance |

Ürüne özel değer yazdığında "temsili aralıklardır" uyarısı otomatik kalkar —
çünkü artık o ürünün gerçek değerleri yazıyor.

**2. Hiç yazma, kategorinin genel tablosuna düşsün.**

- `traverten` ve `mermer` → genel tablo **çıkar** (temsili aralıklar, uyarı notuyla)
- `limestone`, `slabs`, `cnc` → o bölüm **hiç gösterilmez**

Son üçünde genel değerimiz olmadığı için tablo kapalı — uydurma değer
yazmıyoruz. O kategorilerde tablo istiyorsan ürüne `specs` yaz, yeter.

## Değişiklik ne zaman görünür

Dev sunucusu (`npm run dev`) açıkken klasör ya da `urun.json` eklediğinde
otomatik yeniden taranır, sayfayı yenilemen yeter. Sunucuyu kapatıp açmana
gerek yok.

Tarama sonucu `data/urun-katalogu.generated.json` dosyasına yazılır.
**O dosyayı elle düzenlemeyin** — her taramada üzerine yazılır.

## Örnek liste uyarısı

Hiç ürün klasörü yokken katalogda **örnek** 11 ürün görünür (Afyon Beyaz,
Milas Lilac, Bursa Bej …). Bunlar gerçek MEKMER ürünü değil, site boş
görünmesin diye duruyor. **İlk gerçek ürün klasörünü ekler eklemez örnek liste
tamamen kalkar.**

## Bir şey görünmüyorsa

Terminalde `npm run dev`'in çıktısına bak. Modül her taramada ne bulduğunu
yazar:

```
[ürün kataloğu] 4 ürün, 3 kategori: Travertine (2), Marble (1), Limestone - Myra (1)
```

Bir ürün listede yoksa sebebi de uyarı olarak yazılır: fotoğraf yok, JSON
bozuk, slug çakışıyor, tanınmayan kategori klasörü, geçersiz renk değeri gibi.

`_` ile başlayan klasörler yok sayılır — `_ornek-sablon/` içinde kopyalayıp
kullanabileceğin boş şablon var.
