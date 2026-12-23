# MEKMER — Hazırlaman Gereken Fotoğraflar

**18 fotoğraf** gerekiyor. Her birini aşağıdaki klasöre, **tam olarak yazdığım isimle** at —
kodda birebir eşleşiyor, başka hiçbir şey yapmana gerek kalmıyor.

Siteyi tarayıcıda açıp herhangi bir fotoğrafa sağ tık → "İncele" dersen, o `<img>` etiketinde
`data-img="dosya-adi.jpg"` yazdığını görürsün. Yani hangi kutuya hangi dosyanın geldiğini
sayfadan da takip edebilirsin.

**Genel kurallar**
- Format **JPG**, kalite ~80, renk profili **sRGB**
- Dosya boyutu 300 KB altı (hero için 500 KB'a kadar olur)
- Yatay/dikey yönü tabloda yazdığım gibi olmalı, yoksa kırpılır
- Mobil için ayrı dosya gerekmiyor, CSS zaten ölçekliyor

---

## 1 · Hero — açılıştaki tam ekran görsel

`public/images/hero/`

| # | Dosya adı | Ne olmalı | Ölçü |
|---|---|---|---|
| 1 | `hero-fabrika-genel.jpg` | Sayfanın en üstündeki tam ekran arka plan. En iyi seçenek: **ebatlama hattının geniş iç çekimi** ya da beyaz mermer damarının makro çekimi. Üstüne koyu degrade biniyor ve yazı okunacak — o yüzden **çok parlak ve çok kalabalık olmasın**. | 2880 × 1800 (yatay) |

---

## 2 · Ürün Aileleri — ana sayfadaki büyük ızgara

`public/images/urunler/`

Bunlar **taş yüzeyinin makro damar çekimi** olsun — plakanın tamamı değil, yüzeyin yakın çekimi.
Düz ve eşit ışık, gölge ve yansıma olmasın. Telefonla da çekilebilir, önemli olan dik açıdan
ve gölgesiz olması.

| # | Dosya adı | Taş | Ölçü |
|---|---|---|---|
| 2 | `urun-beyaz-mermer.jpg` | Beyaz mermer — **ilk kart, ızgarada 2 kolon kaplıyor**, en geniş ve en iyi kareyi buraya ayır | 2400 × 1600 |
| 3 | `urun-bej-traverten.jpg` | Bej / traverten | 1600 × 1200 |
| 4 | `urun-gri-antrasit.jpg` | Gri / antrasit | 1600 × 1200 |
| 5 | `urun-ekzotik-mermer.jpg` | Ekzotik mermer (hareketli damar) | 1600 × 1200 |
| 6 | `urun-oniks.jpg` | Oniks — **arkadan ışıklı çekim** çok etkili durur | 1600 × 1200 |
| 7 | `urun-granit.jpg` | Granit | 1600 × 1200 |

---

## 3 · Navbar Mega Menü — küçük kapaklar

`public/images/nav/`

Yukarıdaki **aynı 6 fotoğrafın küçültülmüş hâli**. Yeni çekim yapmana gerek yok, aynı
dosyaları 400 × 300'e küçültüp bu isimlerle kaydet.

| # | Dosya adı | Kaynak |
|---|---|---|
| 8 | `nav-urun-beyaz.jpg` | `urun-beyaz-mermer.jpg` küçültülmüş |
| 9 | `nav-urun-bej.jpg` | `urun-bej-traverten.jpg` küçültülmüş |
| 10 | `nav-urun-gri.jpg` | `urun-gri-antrasit.jpg` küçültülmüş |
| 11 | `nav-urun-ekzotik.jpg` | `urun-ekzotik-mermer.jpg` küçültülmüş |
| 12 | `nav-urun-oniks.jpg` | `urun-oniks.jpg` küçültülmüş |
| 13 | `nav-urun-granit.jpg` | `urun-granit.jpg` küçültülmüş |

Hepsi **400 × 300** (yatay).

---

## 4 · Tedarik & İşleme — scroll'da birbirine geçen iki görsel

`public/images/tesis/`

Bu ikisi sayfada kaydırdıkça birbirine cross-fade yapıyor, o yüzden **aynı en-boy oranında**
olmaları önemli. İkisi de 2400 × 1600 olursa geçiş kusursuz olur.

| # | Dosya adı | Ne olmalı | Ölçü |
|---|---|---|---|
| 14 | `ocak-genel-gorunum.jpg` | **Taş temin ettiğin ocağın** geniş çekimi — basamaklar ve blok istifi görünsün. Kendi ocağın olması gerekmiyor, metinde "seçilmiş ocaklardan temin ediyoruz" diyor. | 2400 × 1600 |
| 15 | `fabrika-ic-mekan.jpg` | **Kendi tesisinin** geniş iç çekimi — ebatlama köprüsü, yüzey işleme tezgâhı, istiflenmiş ebatlı ürünler | 2400 × 1600 |

---

## 5 · Projeler / Referanslar

`public/images/projeler/`

Bunlar **dikey** — bitmiş iş fotoğrafı. Taşın uygulandığı hâli görünsün, mekân fotoğrafı gibi.
Gerçek işlerinin fotoğrafı yoksa söyle, bu bölümü ürün odaklı bir şeye çeviririz.

| # | Dosya adı | Ne olmalı | Ölçü |
|---|---|---|---|
| 16 | `proje-otel.jpg` | Otel lobisi veya banyo — mermer uygulaması net görünsün | 1600 × 2000 (dikey) |
| 17 | `proje-havalimani.jpg` | Büyük hacimli zemin uygulaması (terminal, AVM, kamu binası) | 1600 × 2000 (dikey) |
| 18 | `proje-rezidans.jpg` | Rezidans / konut iç mekânı | 1600 × 2000 (dikey) |

---

## Opsiyonel — şu an yazı olarak duruyor, atarsan görsele çeviririm

Bunlar **zorunlu değil**, sayfada şu an metin olarak çalışıyor.

### Logo — `public/images/logo/`

Navbar ve footer'da şu an `MEKMER` yazısı + bronz kare işaret var.

| Dosya adı | Ne olmalı |
|---|---|
| `mekmer-logo-light.svg` | **Açık renkli** logo — koyu zeminde kullanılacak (navbar + footer) |
| `mekmer-logo-dark.svg` | Koyu logo — açık renkli kapanış bandı için |
| `favicon.png` | 512 × 512, tarayıcı sekmesi ikonu |

SVG yoksa PNG de olur: şeffaf zemin, en az 1000 px genişlik.

### Sertifikalar — `public/images/sertifikalar/`

Üstteki kayan şeritte ve footer'da şu an yazı olarak geçiyor (CE, ISO 9001, ISO 14001, TSE).

| Dosya adı |
|---|
| `ce.svg` |
| `iso-9001.svg` |
| `iso-14001.svg` |
| `tse.svg` |

Şeffaf zemin, tek renk beyaz tercih edilir.

> **Not:** `uretim/` klasörü artık opsiyonel değil — `/uretim` sayfası eklendi ve bu
> fotoğrafları kullanıyor. Detaylar aşağıdaki 3. parti bölümünde.

---

## Hepsini attıktan sonra tek adım

`nuxt.config.ts` dosyasında şu satırı `false` yap:

```ts
runtimeConfig: {
  public: {
    usePlaceholderImages: false,   // ← true: Unsplash · false: senin fotoğrafların
  },
},
```

Ya da proje köküne `.env` dosyası açıp şunu yaz:

```
NUXT_PUBLIC_USE_PLACEHOLDER_IMAGES=false
```

18 fotoğraf birlikte devreye girer. **Hepsini birden atmak zorunda değilsin** — tek tek de
geçebilirsin: `data/site.ts` içinde ilgili kaydın `placeholder` satırını `local` ile aynı yap,
sadece o fotoğraf senin dosyandan gelir.

---

## Kopyala-yapıştır: klasör ağacı

```
public/images/
├── hero/
│   └── hero-fabrika-genel.jpg          2880×1800
├── urunler/
│   ├── urun-beyaz-mermer.jpg           2400×1600  ← en geniş kare
│   ├── urun-bej-traverten.jpg          1600×1200
│   ├── urun-gri-antrasit.jpg           1600×1200
│   ├── urun-ekzotik-mermer.jpg         1600×1200
│   ├── urun-oniks.jpg                  1600×1200
│   └── urun-granit.jpg                 1600×1200
├── nav/
│   ├── nav-urun-beyaz.jpg              400×300
│   ├── nav-urun-bej.jpg                400×300
│   ├── nav-urun-gri.jpg                400×300
│   ├── nav-urun-ekzotik.jpg            400×300
│   ├── nav-urun-oniks.jpg              400×300
│   └── nav-urun-granit.jpg             400×300
├── tesis/
│   ├── ocak-genel-gorunum.jpg          2400×1600  ← ikisi aynı oranda olmalı
│   └── fabrika-ic-mekan.jpg            2400×1600
├── projeler/
│   ├── proje-otel.jpg                  1600×2000  dikey
│   ├── proje-havalimani.jpg            1600×2000  dikey
│   └── proje-rezidans.jpg              1600×2000  dikey
├── logo/                               (opsiyonel)
├── sertifikalar/                       (opsiyonel)
└── uretim/                             (opsiyonel)
```

---
---

# EK — Ürünler ve Ürün Detay Sayfası (2. parti)

Katalog ve ürün detay sayfaları eklendi. Bunlar **yukarıdaki 18'in üzerine** gerekiyor.
Toplam ikinci parti: **21 fotoğraf**.

## 6 · Katalog sayfası üst görseli — `public/images/katalog/`

| Dosya adı | Ne olmalı | Ölçü |
|---|---|---|
| `katalog-header.jpg` | Katalog sayfasının 60vh üst görseli. Taş yüzeyi makro ya da istiflenmiş plaka. Üstüne koyu degrade biniyor. | 2400 × 1400 (yatay) |

## 7 · Katalog kartları — `public/images/katalog/` · **12 dosya**

Her taşın **yüzey makro çekimi**. Kartlar 4:3 oranında kırpıyor.
Hepsi **1600 × 1200**, gölgesiz ve dik açıdan.

| Dosya adı | Taş | Yöre |
|---|---|---|
| `katalog-afyon-beyaz.jpg` | Afyon Beyaz | Afyonkarahisar |
| `katalog-mugla-beyaz.jpg` | Muğla Beyaz | Muğla |
| `katalog-marmara-beyaz.jpg` | Marmara Beyaz | Balıkesir |
| `katalog-bursa-bej.jpg` | Bursa Bej | Bursa |
| `katalog-sivas-bej.jpg` | Sivas Bej | Sivas |
| `katalog-traverten-klasik.jpg` | Denizli Traverten Klasik | Denizli |
| `katalog-traverten-noce.jpg` | Denizli Traverten Noce | Denizli |
| `katalog-traverten-silver.jpg` | Denizli Traverten Silver | Denizli |
| `katalog-milas-lilac.jpg` | Milas Lilac | Muğla |
| `katalog-toros-siyah.jpg` | Toros Siyah | Mersin |
| `katalog-elazig-visne.jpg` | Elazığ Vişne | Elazığ |
| `katalog-bal-oniks.jpg` | Bal Oniks | İthal |

> Bu 12 fotoğraf aynı zamanda ürün detay sayfasının **ana görseli** olarak da kullanılıyor.
> Yani tek fotoğrafla hem kart hem detay sayfası doluyor.

## 8 · Yüzey dokuları — `public/images/yuzey/` · **4 dosya**

Ürün detay sayfasındaki "Yüzey Seçenekleri" kartlarında. **Aynı taşın** dört farklı
bitişle çekilmiş yakın planı en iyi sonucu verir — fark gözle görülsün.

| Dosya adı | Yüzey | Nasıl görünmeli |
|---|---|---|
| `yuzey-cilali.jpg` | Cilalı | Parlak, yansımalı |
| `yuzey-honlu.jpg` | Honlu | Mat, pürüzsüz |
| `yuzey-patinato.jpg` | Patinato | Hafif dokulu, mat |
| `yuzey-eskitme.jpg` | Eskitme | Antik, yuvarlatılmış kenar |

Hepsi **800 × 500** (yatay), çok yakın plan.

## 9 · Ürün galerisi — `public/images/urun/` · **4 dosya**

Detay sayfasındaki büyük galeri + 4 thumbnail. **Sadece galeri açılacak ürünler için**
gerekiyor; şu an örnek olarak Denizli Traverten Klasik'te açık.

| Dosya adı | Ne olmalı |
|---|---|
| `urun-denizli-traverten-klasik-1.jpg` | Plaka geniş çekim |
| `urun-denizli-traverten-klasik-2.jpg` | Yüzey makro, damar detayı |
| `urun-denizli-traverten-klasik-3.jpg` | Uygulanmış hâli (zemin veya duvar) |
| `urun-denizli-traverten-klasik-4.jpg` | Kenar / kalınlık detayı |

Hepsi **1600 × 1200**.

**Başka bir ürüne de galeri açmak istersen:** `data/products.ts` içinde o ürünün kaydına
`shots: 4` satırını ekle, sonra 4 fotoğrafı `urun-<slug>-1..4.jpg` adlarıyla at.
`shots` yazmazsan o ürün katalog fotoğrafını tek kare olarak gösterir ve thumbnail satırı
hiç çıkmaz — yani **4 fotoğraf hazırlamak zorunda değilsin**, kırık görsel de oluşmaz.

---

## İkinci parti özet

```
public/images/
├── katalog/                            13 dosya
│   ├── katalog-header.jpg              2400×1400
│   ├── katalog-afyon-beyaz.jpg         1600×1200
│   ├── katalog-mugla-beyaz.jpg         1600×1200
│   ├── katalog-marmara-beyaz.jpg       1600×1200
│   ├── katalog-bursa-bej.jpg           1600×1200
│   ├── katalog-sivas-bej.jpg           1600×1200
│   ├── katalog-traverten-klasik.jpg    1600×1200
│   ├── katalog-traverten-noce.jpg      1600×1200
│   ├── katalog-traverten-silver.jpg    1600×1200
│   ├── katalog-milas-lilac.jpg         1600×1200
│   ├── katalog-toros-siyah.jpg         1600×1200
│   ├── katalog-elazig-visne.jpg        1600×1200
│   └── katalog-bal-oniks.jpg           1600×1200
├── yuzey/                              4 dosya
│   ├── yuzey-cilali.jpg                800×500
│   ├── yuzey-honlu.jpg                 800×500
│   ├── yuzey-patinato.jpg              800×500
│   └── yuzey-eskitme.jpg               800×500
└── urun/                               4 dosya (opsiyonel, galeri için)
    ├── urun-denizli-traverten-klasik-1.jpg   1600×1200
    ├── urun-denizli-traverten-klasik-2.jpg   1600×1200
    ├── urun-denizli-traverten-klasik-3.jpg   1600×1200
    └── urun-denizli-traverten-klasik-4.jpg   1600×1200
```

**Birinci parti 18 + ikinci parti 21 = 39 fotoğraf** (4'ü opsiyonel galeri, yani
zorunlu olan 35).

---
---

# EK — Üretim Sayfası (3. parti)

`/uretim` sayfası eklendi. **3 fotoğraf** gerekiyor — bunlar daha önce "opsiyonel" listesindeydi,
artık sayfa onları kullandığı için gerekli hâle geldi.

## 10 · Üretim sayfası — `public/images/uretim/`

| Dosya adı | Ne olmalı | Ölçü |
|---|---|---|
| `uretim-header.jpg` | Sayfanın 60vh üst görseli. Tesisin geniş iç çekimi — hatlar ve istiflenmiş plakalar görünsün. Üstüne koyu degrade biniyor, çok parlak olmasın. | 2400 × 1400 (yatay) |
| `uretim-ebatlama.jpg` | **Ebatlama köprüsü** çalışırken — tercihen su püskürürken, disk plakayı keserken | 1600 × 1200 |
| `uretim-yuzey-isleme.jpg` | **Polisaj / honlama tezgâhı** — plaka hattan geçerken, yüzey parlaklığı görünsün | 1600 × 1200 |

`yuzey/` klasöründeki 4 doku fotoğrafı (2. partideki `yuzey-cilali.jpg` vb.) bu sayfada da
kullanılıyor — ayrıca hazırlamana gerek yok, aynı dosyalar iki sayfaya birden hizmet ediyor.

---

## Kırık placeholder'lar düzeltildi

Fotoğrafları atmadan önce sitede gördüğün bazı kutular boş çıkıyor olabilirdi: iki Unsplash
placeholder adresi artık geçersizdi (`fabrika-ic-mekan.jpg` ve `urun-granit.jpg` kutularında
404 dönüyordu). İkisi de çalışan adreslerle değiştirildi, projedeki 13 placeholder'ın tamamı
tek tek test edildi.

Bu **senin fotoğraflarını etkilemiyor** — dosya adları aynı, sadece sen atana kadar görünen
geçici görseller düzeldi.

---

## GENEL TOPLAM

| Parti | Nerede | Zorunlu | Opsiyonel |
|---|---|---|---|
| 1 | Ana sayfa | 18 | logo (3) + sertifika (4) |
| 2 | Katalog + ürün detay | 17 | ürün galerisi (4) |
| 3 | Üretim sayfası | 3 | — |
| **Toplam** | | **38** | **11** |

---
---

# EK — Tedarik Sayfası (4. parti)

`/tedarik` sayfası eklendi. **2 fotoğraf** gerekiyor.

## 11 · Tedarik sayfası — `public/images/tedarik/`

| Dosya adı | Ne olmalı | Ölçü |
|---|---|---|
| `tedarik-header.jpg` | Sayfanın 60vh üst görseli. **Ocağın** geniş çekimi — basamaklar ve blok istifi görünsün. Taş aldığın ocaklardan biri olabilir, kendi ocağın olması gerekmiyor. | 2400 × 1400 (yatay) |
| `tedarik-blok-secimi.jpg` | **Dikey** görsel. Ocakta blok değerlendirme anı — blok yüzeyine bakan biri, ya da numaralanmış blok istifi. Sağ kolonda yapışkan duruyor. | 1200 × 1600 (dikey) |

Bu sayfadaki taş rozetleri (`katalog-*.jpg`) 2. partideki katalog fotoğraflarını kullanıyor —
ayrıca hazırlamana gerek yok.

---

## GÜNCEL TOPLAM

| Parti | Nerede | Zorunlu | Opsiyonel |
|---|---|---|---|
| 1 | Ana sayfa | 18 | logo (3) + sertifika (4) |
| 2 | Katalog + ürün detay | 17 | ürün galerisi (4) |
| 3 | Üretim sayfası | 3 | — |
| 4 | Tedarik sayfası | 2 | — |
| **Toplam** | | **40** | **11** |

---
---

# EK — Kurumsal Sayfası (5. parti)

`/kurumsal` sayfası eklendi. **2 fotoğraf** gerekiyor.

## 12 · Kurumsal sayfası — `public/images/kurumsal/`

| Dosya adı | Ne olmalı | Ölçü |
|---|---|---|
| `kurumsal-header.jpg` | Sayfanın 60vh üst görseli. Tesisin geniş iç çekimi ya da dış cephesi — firmayı temsil eden genel bir kare. | 2400 × 1400 (yatay) |
| `kurumsal-ekip.jpg` | İhracat bölümünün yanındaki görsel. **Paketleme / yükleme anı** en iyi durur: ahşap sandık, konteyner yüklemesi, forklift. Ekip fotoğrafı da olur. | 1600 × 1200 (yatay) |

Sertifika bölümü **görsel kullanmıyor** — belgeler mono rozet + açıklama kartı olarak
tasarlandı. Belge taramalarını (PDF/JPG) eklemek istersen `public/images/sertifikalar/`
klasörüne atabilirsin, kartlara "belgeyi görüntüle" linki eklerim.

---

## GÜNCEL TOPLAM

| Parti | Nerede | Zorunlu | Opsiyonel |
|---|---|---|---|
| 1 | Ana sayfa | 18 | logo (3) + sertifika logoları (4) |
| 2 | Katalog + ürün detay | 17 | ürün galerisi (4) |
| 3 | Üretim sayfası | 3 | — |
| 4 | Tedarik sayfası | 2 | — |
| 5 | Kurumsal sayfası | 2 | belge taramaları |
| **Toplam** | | **42** | **11+** |

---
---

# EK — Projeler + Proje Detay (6. parti)

`/projeler` ve `/projeler/:slug` eklendi. **8 fotoğraf** gerekiyor (3'ü opsiyonel galeri).

## 13 · Projeler — `public/images/projeler/`

Hepsi **dikey 1200 × 1600** (kartlar 3:4 kırpıyor), header hariç.
Bitmiş iş fotoğrafı: taşın uygulandığı mekân görünsün.

| Dosya adı | Proje | Ölçü |
|---|---|---|
| `projeler-header.jpg` | Liste sayfasının 60vh üst görseli — mermer uygulanmış etkileyici bir iç mekân | 2400 × 1400 **yatay** |
| `proje-termal-otel.jpg` | Termal otel — lobi/ıslak hacim, honlu traverten | 1200 × 1600 dikey |
| `proje-sahil-rezidansi.jpg` | Rezidans — iç zemin veya teras | 1200 × 1600 dikey |
| `proje-ofis-kulesi.jpg` | Ofis lobisi — beyaz zemin + siyah bordür | 1200 × 1600 dikey |
| `proje-butik-otel.jpg` | Otel banyosu / spa — oniks panel | 1200 × 1600 dikey |
| `proje-villa.jpg` | Villa — havuz çevresi veya iç mekân | 1200 × 1600 dikey |
| `proje-kultur-merkezi.jpg` | Fuaye / merdiven | 1200 × 1600 dikey |

> **Eski 3 dosya artık kullanılmıyor:** `proje-otel.jpg`, `proje-havalimani.jpg`,
> `proje-rezidans.jpg`. Ana sayfadaki referans kartları hâlâ bu adları kullanıyor,
> o yüzden silmeyin — ama proje listesi yukarıdaki yeni adları bekliyor.

### Opsiyonel — proje galerisi

Detay sayfasında galeri bölümü, sadece `shots` tanımlı projelerde çıkar. Şu an örnek
olarak Termal Otel'de 4 kare açık:

| Dosya adı |
|---|
| `proje-termal-otel-denizli-1.jpg` (ilk kare **16:9**, iki kolon kaplıyor) |
| `proje-termal-otel-denizli-2.jpg` (4:3) |
| `proje-termal-otel-denizli-3.jpg` (4:3) |
| `proje-termal-otel-denizli-4.jpg` (4:3) |

Başka projeye galeri açmak için `data/projects.ts` içinde o kayda `shots: 4` ekle ve
fotoğrafları `proje-<slug>-1..4.jpg` adlarıyla at. `shots` yazmazsan galeri bölümü hiç
görünmez, kırık görsel oluşmaz.

---

## ⚠️ PROJE METİNLERİ ÖRNEK VERİ

6 projenin **tamamı benim yazdığım örnek**. Gerçek referanslarınla değiştirilmeli.
İsimleri bilinçli olarak jenerik tuttum ("Termal Otel Projesi", "Ofis Kulesi") çünkü
gerçek bir kurumun adını yazmak o kurumla iş yaptığınıza dair asılsız iddia olur.

Gerçek referans eklerken: müşteriden isim kullanma izni al. İzin yoksa jenerik bırakmak
da referanstır — "5 Yıldızlı Otel · İstanbul · 4.200 m²" bilgi verir, kimseyi de
bağlamaz.

Metinler `i18n/locales/{tr,en}.json` → `projectCopy.<slug>` altında.

---

## GÜNCEL TOPLAM

| Parti | Nerede | Zorunlu | Opsiyonel |
|---|---|---|---|
| 1 | Ana sayfa | 18 | logo (3) + sertifika logoları (4) |
| 2 | Katalog + ürün detay | 17 | ürün galerisi (4) |
| 3 | Üretim sayfası | 3 | — |
| 4 | Tedarik sayfası | 2 | — |
| 5 | Kurumsal sayfası | 2 | belge taramaları |
| 6 | Projeler + detay | 7 | proje galerisi (4) |
| **Toplam** | | **49** | **15+** |

---
---

# EK — İletişim Sayfası (7. parti)

`/iletisim` ve `/kvkk` eklendi. **1 fotoğraf** gerekiyor.

## 14 · İletişim sayfası — `public/images/iletisim/`

| Dosya adı | Ne olmalı | Ölçü |
|---|---|---|
| `iletisim-header.jpg` | 60vh üst görsel. Tesisin **dış cephesi** ya da giriş kapısı en uygunu — ziyarete gelecek kişi neyi arayacağını görsün. | 2400 × 1400 (yatay) |

`/kvkk` sayfası görsel kullanmıyor (hukuki metin).

---

## GENEL TOPLAM

| Parti | Nerede | Zorunlu | Opsiyonel |
|---|---|---|---|
| 1 | Ana sayfa | 18 | logo (3) + sertifika logoları (4) |
| 2 | Katalog + ürün detay | 17 | ürün galerisi (4) |
| 3 | Üretim sayfası | 3 | — |
| 4 | Tedarik sayfası | 2 | — |
| 5 | Kurumsal sayfası | 2 | belge taramaları |
| 6 | Projeler + detay | 7 | proje galerisi (4) |
| 7 | İletişim sayfası | 1 | — |
| **Toplam** | | **50** | **15+** |
